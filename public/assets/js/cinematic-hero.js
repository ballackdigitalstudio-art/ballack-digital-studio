/* BDS cinematic particle field — canvas stays decorative and frame-rate aware. */
(() => {
  const hero=document.querySelector(".hero");
  if(!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas=document.createElement("canvas");
  canvas.className="bds-hero-canvas";
  canvas.setAttribute("aria-hidden","true");
  hero.prepend(canvas);
  const ctx=canvas.getContext("2d",{alpha:true});
  if(!ctx) return;
  const reduceData=window.matchMedia("(prefers-reduced-data: reduce)").matches;
  const mobile=window.matchMedia("(max-width: 720px)").matches;
  const count=reduceData?24:(mobile?34:76);
  let width=0,height=0,dpr=1,frame=0,raf=0,visible=true;
  let pointer={x:.72,y:.5,tx:.72,ty:.5};
  const particles=[];
  const rand=(min,max)=>Math.random()*(max-min)+min;
  function resize(){
    const rect=hero.getBoundingClientRect();
    width=rect.width;height=rect.height;dpr=Math.min(window.devicePixelRatio||1,1.7);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    canvas.style.width=width+"px";canvas.style.height=height+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function seed(){
    particles.length=0;
    for(let i=0;i<count;i++) particles.push({x:rand(0,1),y:rand(0,1),vx:rand(-.00012,.00012),vy:rand(-.00018,-.000035),r:rand(.7,1.9),a:rand(.22,.75),phase:rand(0,Math.PI*2)});
  }
  function draw(){
    if(!visible)return;
    ctx.clearRect(0,0,width,height);
    pointer.x+=(pointer.tx-pointer.x)*.025;pointer.y+=(pointer.ty-pointer.y)*.025;
    const px=pointer.x-.72,py=pointer.y-.5;
    const points=[];
    particles.forEach((p,i)=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.y<-.03){p.y=1.03;p.x=rand(0,1)}
      if(p.x<-.03)p.x=1.03;if(p.x>1.03)p.x=-.03;
      const x=p.x*width+px*16,y=p.y*height+py*12;
      const twinkle=.62+.38*Math.sin(frame*.018+p.phase);
      points.push({x,y,r:p.r,a:p.a*twinkle});
      ctx.beginPath();ctx.arc(x,y,p.r,0,Math.PI*2);
      ctx.fillStyle="rgba(185,247,255,"+(p.a*twinkle)+")";ctx.fill();
      if(i%4===0){ctx.beginPath();ctx.arc(x,y,p.r*3.8,0,Math.PI*2);ctx.fillStyle="rgba(32,217,255,"+(p.a*.075*twinkle)+")";ctx.fill()}
    });
    const maxDist=mobile?88:118;
    for(let i=0;i<points.length;i++){
      for(let j=i+1;j<points.length;j++){
        const dx=points[i].x-points[j].x,dy=points[i].y-points[j].y,d=Math.hypot(dx,dy);
        if(d<maxDist){ctx.beginPath();ctx.moveTo(points[i].x,points[i].y);ctx.lineTo(points[j].x,points[j].y);ctx.strokeStyle="rgba(62,197,255,"+((1-d/maxDist)*.12)+")";ctx.lineWidth=.65;ctx.stroke()}
      }
    }
    // Soft vertical light columns create a sense of scale without competing with copy.
    const glow=ctx.createRadialGradient(width*.76,height*.5,0,width*.76,height*.5,width*.42);
    glow.addColorStop(0,"rgba(8,123,255,.10)");glow.addColorStop(1,"rgba(8,123,255,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
    frame++;raf=requestAnimationFrame(draw);
  }
  function move(e){const rect=hero.getBoundingClientRect();pointer.tx=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));pointer.ty=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height))}
  function stop(){visible=false;if(raf)cancelAnimationFrame(raf)}
  function start(){if(visible)return;visible=true;raf=requestAnimationFrame(draw)}
  resize();seed();draw();
  hero.addEventListener("pointermove",move,{passive:true});
  window.addEventListener("resize",()=>{resize();seed()},{passive:true});
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
  if("IntersectionObserver"in window){new IntersectionObserver(entries=>entries.forEach(entry=>entry.isIntersecting?start():stop()),{threshold:0}).observe(hero)}
  else window.addEventListener("pagehide",stop);
  const core=document.createElement("div");core.className="bds-portal-core";core.setAttribute("aria-hidden","true");hero.append(core);
})();