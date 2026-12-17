// PeerJS provides signaling. The data channel carries turns, reaction codes and mutually approved review lines. No audio or private notes.
const prefix = "mini-debate-st-6-";
const random = () => crypto.getRandomValues(new Uint32Array(1))[0];
export const newCode = () => String(100000 + random()%900000);
export const newKey = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), x=>x.toString(16).padStart(2,"0")).join("");

async function loadPeer() {
  if (window.Peer) return;
  for (const src of [
    "https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js",
    "https://unpkg.com/peerjs@1.5.5/dist/peerjs.min.js"
  ]) {
    const ok = await new Promise(resolve=>{
      const script = document.createElement("script");
      script.src=src;
      script.referrerPolicy="no-referrer";
      const timer = setTimeout(()=>{script.remove();resolve(false)},7500);
      script.onload=()=>{clearTimeout(timer); resolve(!!window.Peer)};
      script.onerror=()=>{clearTimeout(timer); script.remove(); resolve(false)};
      document.head.append(script);
    });
    if (ok) return;
  }
  throw new Error("通信機能を読み込めません。回線を確認してください。");
}

export class Room {
  constructor(session, events) {
    this.s=session;
    this.events=events;
    this.host=session.seat==="host";
    this.tries=0;
    this.busy=false;
    this.closed=false;
    this.start();
  }
  async start() {
    try { await loadPeer(); }
    catch(e) { if(!this.closed) this.fail(e.message); return; }
    if (this.closed) return;
    this.connect();
    this.pulse=setInterval(()=>{
      if(!this.link?.open) return;
      if(Date.now()-this.seen>24000) return this.retry();
      this.send({t:"ping"});
    },4500);
  }
  connect() {
    if(this.closed) return;
    let peer;
    try {
      peer = new window.Peer(this.host?prefix+this.s.code:prefix+newKey(), {secure:true,debug:0});
    } catch { return this.fail("このブラウザでは接続できません。別のブラウザか1台での練習をお試しください。"); }
    this.peer=peer;
    const current=()=>!this.closed && this.peer===peer;
    this.timer=setTimeout(()=>this.retry("接続がタイムアウトしました。"),15000);
    peer.on("open",()=>{
      if (!current()) return;
      if(this.host) {
        clearTimeout(this.timer);
        if(!this.link) this.events.status(this.s.key?"reconnecting":"invite");
      } else if(!this.link){
        const conn=peer.connect(prefix+this.s.code, {
          serialization:"json",reliable:true,metadata:{version:6,key:this.s.key}
        });
        if(conn) this.listen(conn,peer);
        else this.retry();
      }
    });
    peer.on("connection",conn=>{
      if (!current() || !this.host) { conn.close(); return; }
      this.listen(conn,peer);
    });
    peer.on("error",e=>{
      if (!current()) return;
      if (e.type==="peer-unavailable" && !this.s.paired) {
        return this.fail("ルームが見つかりません。6桁のコードと、相手が入室を待っているかを確認してください。");
      }
      if (e.type==="unavailable-id" && this.host && !this.s.key) this.s.code=newCode();
      if (!this.link?.open && !(this.host && e.type==="webrtc")) this.retry();
    });
    peer.on("disconnected",()=>{
      if(!current()) return;
      if(!this.link?.open) return this.retry();
      // A signaling outage does not invalidate an established WebRTC channel.
      setTimeout(()=>{ if(current() && peer.disconnected && !peer.destroyed) {
        try { peer.reconnect(); } catch { /* retry on link loss */ }
      }},2200);
    });
    peer.on("close",()=>{ if(current()) this.retry(); });
  }
  listen(conn,peer) {
    const live=()=>!this.closed && peer===this.peer;
    const active=()=>live() && this.link===conn;
    conn.on("open",()=>{
      if(!live()) {conn.close();return;}
      if(this.host) {
        const meta=conn.metadata;
        if(this.link?.open || meta?.version!==6 || typeof meta.key!=="string" ||
          !/^[a-f0-9]{32}$/.test(meta.key) || (this.s.key && meta.key!==this.s.key)) {
          try { conn.send({t:"full"}); } finally { setTimeout(()=>conn.close(),600); }
          return;
        }
        this.s.key=meta.key;
      }
      this.link=conn;
      this.seen=Date.now();
      if(this.host) this.accept();
    });
    conn.on("data",d=>{
      if(!active() || !d || typeof d!=="object") return;
      this.seen=Date.now();
      if(d.t==="ping") return this.send({t:"pong"});
      if(d.t==="pong") return;
      if(d.t==="bye") { this.stop(); this.events.end(); return; }
      if(!this.host && d.t==="full") return this.fail("このルームはすでに2人で使用中です。新しいルームを作ってください。");
      if(!this.host && d.t==="state" && !this.busy) this.accept();
      if(this.busy) this.events.receive(d);
    });
    const lost=()=>{ if(active()) this.retry(); };
    conn.on("close",lost);
    conn.on("error",lost);
  }
  accept() {
    clearTimeout(this.timer);
    this.tries=0;
    this.s.paired=true;
    this.busy=true;
    this.events.status("online");
  }
  send(data) {
    if(this.link?.open) {
      try { this.link.send(data); return true; } catch { /* reconnect below */ }
    }
    this.retry();
    return false;
  }
  detach() {
    clearTimeout(this.timer);
    const old=this.peer;
    this.peer=null;
    this.link=null;
    this.busy=false;
    old?.destroy();
  }
  retry(reason) {
    if(this.closed || !this.peer) return;
    this.detach();
    if(++this.tries > (this.s.paired?5:1)) {
      return this.fail((reason||"相手と接続できませんでした。")+" 通信環境を確認し、再接続するか1台で練習してください。");
    }
    this.events.status(this.s.paired?"reconnecting":"connecting");
    this.timer=setTimeout(()=>this.connect(),Math.min(5000,1500*this.tries));
  }
  fail(message) {
    this.stop();
    this.events.error(message);
  }
  stop(notify=false) {
    if(this.closed) return;
    this.closed=true;
    clearInterval(this.pulse);
    clearTimeout(this.timer);
    if(notify && this.link?.open) {
      try { this.link.send({t:"bye"}); } catch {}
      setTimeout(()=>this.detach(),250);
    } else this.detach();
  }
}