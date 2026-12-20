(()=>{
'use strict';
class SmoothScroll{
constructor(opts={}){
this.lerp=typeof opts.lerp==='number'?opts.lerp:.09;
this.smoothWheel=opts.smoothWheel!==false;
this.wheelMultiplier=typeof opts.wheelMultiplier==='number'?opts.wheelMultiplier:.9;
this.stopped=false;
this._dragging=false;
this.current=window.scrollY||0;
this.target=this.current;
this.anim=null;
document.documentElement.classList.add('lenis');
this._onWheel=e=>{
if(this.stopped){e.preventDefault();return}
if(!this.smoothWheel||e.ctrlKey||e.metaKey||e.target?.closest?.('[data-lenis-prevent]'))return;
if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaY)<2)return;
const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
const mult=e.deltaMode===1?32:e.deltaMode===2?window.innerHeight:1;
if(!this.anim&&Math.abs(window.scrollY-this.current)>4){this.current=this.target=window.scrollY}
this.anim=null;
this.target=Math.max(0,Math.min(max,this.target+e.deltaY*mult*this.wheelMultiplier));
e.preventDefault();
};
this._onScroll=()=>{
if(this.stopped)return;
if(this._dragging){this.current=this.target=window.scrollY||0;return}
if(this.anim)return;
const sy=window.scrollY||0;
if((Math.abs(sy-this.current)>2&&Math.abs(this.target-this.current)<1)||Math.abs(sy-this.current)>24){this.current=this.target=sy}
};
this._onMouseDown=e=>{
if(e.clientX>=document.documentElement.clientWidth){this._dragging=true;this.anim=null;this.current=this.target=window.scrollY||0}
};
this._onMouseUp=()=>{
if(this._dragging){this._dragging=false;this.current=this.target=window.scrollY||0}
};
this._onKey=e=>{
if(['PageDown','PageUp','Home','End','ArrowDown','ArrowUp','Space'].includes(e.code)&&!e.defaultPrevented){this.anim=null;this.current=this.target=window.scrollY||0}
};
this._onTouch=()=>{this.anim=null};
window.addEventListener('wheel',this._onWheel,{passive:false});
window.addEventListener('scroll',this._onScroll,{passive:true});
window.addEventListener('mousedown',this._onMouseDown,{passive:true});
window.addEventListener('mouseup',this._onMouseUp,{passive:true});
window.addEventListener('keydown',this._onKey,{passive:true});
window.addEventListener('touchstart',this._onTouch,{passive:true});
}
raf(t){
if(this.stopped||this._dragging)return;
if(this.anim){
const k=Math.min(1,Math.max(0,(t-this.anim.t0)/this.anim.dur));
const e=1-Math.pow(1-k,3);
const y=this.anim.from+(this.anim.to-this.anim.from)*e;
this.current=this.target=y;
window.scrollTo(0,y);
if(k>=1)this.anim=null;
return;
}
const diff=this.target-this.current;
if(Math.abs(diff)>.4){
this.current+=diff*this.lerp;
window.scrollTo(0,this.current);
}else if(diff!==0){
this.current=this.target;
window.scrollTo(0,this.current);
}
}
scrollTo(y,opts={}){
const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
const to=Math.max(0,Math.min(max,Number(y)||0));
const dur=Math.max(180,(Number(opts.duration)||.9)*1000);
this.anim={from:window.scrollY||0,to,t0:performance.now(),dur};
}
stop(){this.stopped=true;this.anim=null}
start(){this.stopped=false;this.current=this.target=window.scrollY||0}
}
window.Lenis=SmoothScroll;
})();
