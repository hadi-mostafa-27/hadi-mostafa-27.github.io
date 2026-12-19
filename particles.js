// A moving ribbon of points. Pointer ripples travel through it independently of the click trails.
(() => {
  'use strict';
  const hero=document.querySelector('#home'), field=document.querySelector('#field');
  const wave=field.getContext('2d'), fx=document.querySelector('#sparks').getContext('2d');
  if(!wave || !fx) return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let w,h,compact,visible=true,raf=0,lastDraw=0,lastWave=0,ink,palette;
  let points=[],drops=[],rings=[],cursor=null,previous=null;
  const clamp=x=>Math.max(0,Math.min(1,x));
  function colors(){
    ink=getComputedStyle(document.documentElement).getPropertyValue('--sky').trim();
    palette=document.documentElement.dataset.theme==='dark'
      ? ['#64dcff','#7a9cff','#bbadff','#edf4ff'] : ['#164dff','#416aff','#00acdc','#7a55ff'];
    redraw();
  }
  function fit(ctx,x,y){
    const ratio=Math.min(2,devicePixelRatio||1);
    ctx.canvas.width=Math.round(x*ratio);
    ctx.canvas.height=Math.round(y*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
  }
  function resize(){
    w=hero.clientWidth;h=hero.clientHeight;
    compact=matchMedia('(max-width:760px)').matches;
    fit(wave,w,h);fit(fx,innerWidth,innerHeight);
    const width=compact?w*1.54:Math.min(w,1760);
    const height=compact?hero.querySelector('.portrait').offsetHeight*1.17:h;
    const origin=compact?-width*.43:(w-width)/2;
    const rows=compact?28:41;
    const start=compact?.21:w<1050?.455:.39;
    points=[];
    for(let u=start;u<(w-origin)/width+.03;u+=(compact?4.8:5.55)/width){
      const fade=clamp((u-start)/(compact?.12:.225));
      const angle=14.8*(u-.555);
      for(let j=0;j<rows;j++){
        const v=j/(rows-1);
        const x=origin+width*(u+.022*Math.sin(angle*.85+v*2.6));
        const base=.774-(u-.45)*.51;
        const offset=-.19*Math.cos(angle+(v-.5)*2.45)+.065*Math.sin(angle*1.8-v*2.9);
        const y=h-height+height*(base+offset+(v-.5)*(.29+.09*Math.sin(angle*1.3)));
        const power=Math.pow(Math.sin(v*Math.PI),.63);
        const alpha=(.29+.64*power)*fade*(!compact&&w<1050?clamp((x/w-.495)*13):1);
        if(alpha>.014) points.push({x,y,phase:2.8*u+v*2.1,r:(compact?.84:1.05)*(.61+.56*power)*(.6+.4*fade),alpha});
      }
    }
    colors();
  }
  function drawRibbon(t){
    wave.clearRect(0,0,w,h);
    wave.fillStyle=ink;
    const time=t*.001;
    for(const p of points){
      let x=p.x,y=p.y,boost=0;
      if(!reduced.matches){
        y+=Math.sin(p.phase*2.8-time*1.12)*8+Math.sin(p.phase*1.6+time*.93)*6;
        x+=Math.cos(time*1.05+p.phase*2.2)*4;
        if(cursor){
          const dx=x-cursor.x,dy=y-cursor.y,d2=dx*dx+dy*dy;
          if(d2<30000){
            boost=1-Math.sqrt(d2/30000);
            x+=dx*boost*boost*1.5;y+=dy*boost*boost*1.5;
          }
        }
        for(const r of rings){
          const travel=(t-r.start)*.43;
          const distance=Math.hypot(x-r.x,y-r.y);
          const e=(distance-travel)/36;
          if(Math.abs(e)<2.5) y+=22*Math.cos(e*1.85)*Math.exp(-e*e)*(1-travel/535);
        }
      }
      wave.globalAlpha=clamp(p.alpha+boost*.38);
      wave.beginPath();wave.arc(x,y,p.r*(1+boost*.94),0,Math.PI*2);wave.fill();
    }
  }
  function emit(x,y,click){
    const count=click?(compact?20:35):2;
    for(let i=0;i<count;i++){
      const a=Math.random()*Math.PI*2, speed=(click?75:12)+Math.random()*(click?185:44);
      drops.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,age:0,
        size:1.1+Math.random()*(click?2.25:1.25),life:click?.49+Math.random()*.4:.23+Math.random()*.24,
        color:palette[i%4],click});
    }
    if(drops.length>150)drops.splice(0,drops.length-150);
    wake();
  }
  function animate(t){
    raf=0;
    if(document.hidden||reduced.matches)return;
    const dt=Math.min(.035,Math.max(0,(t-lastDraw)/1000));
    lastDraw=t;
    if(visible && t-lastWave>=(compact?40:30)){
      rings=rings.filter(r=>t-r.start<1220);
      drawRibbon(t);lastWave=t;
    }
    if(drops.length){
      fx.clearRect(0,0,innerWidth,innerHeight);
      for(const p of drops){
        p.age+=dt;const k=clamp(1-p.age/p.life);
        p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*1.9;p.vy+=dt*((p.click?92:-33)-p.vy*1.9);
        fx.strokeStyle=fx.fillStyle=p.color;fx.globalAlpha=k*.78;
        fx.lineWidth=p.size*k;fx.lineCap='round';
        fx.beginPath();fx.moveTo(p.x,p.y);fx.lineTo(p.x-p.vx*.029,p.y-p.vy*.029);fx.stroke();
        fx.beginPath();fx.arc(p.x,p.y,p.size*k,0,Math.PI*2);fx.fill();
      }
      drops=drops.filter(p=>p.age<p.life);
    }
    if(visible||drops.length)wake();
  }
  function wake(){
    if(!raf&&!document.hidden&&!reduced.matches)raf=requestAnimationFrame(animate);
  }
  function redraw(){
    drops=[];rings=[];cursor=previous=null;
    fx.clearRect(0,0,innerWidth,innerHeight);drawRibbon(0);
    if(visible)wake();
  }
  document.addEventListener('pointermove',e=>{
    if(reduced.matches || e.pointerType==='touch')return;
    const x=e.clientX,y=e.clientY;
    if(visible)cursor={x,y:y-hero.getBoundingClientRect().top};
    if(!previous||Math.hypot(x-previous.x,y-previous.y)>7){
      emit(x,y,false);previous={x,y};
    }
  },{passive:true});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)cursor=null});
  document.addEventListener('click',e=>{
    if(reduced.matches || !e.detail)return;
    const x=e.clientX,y=e.clientY;
    emit(x,y,true);
    if(visible){rings.push({x,y:y-hero.getBoundingClientRect().top,start:performance.now()});rings=rings.slice(-3)}
  },{capture:true,passive:true});
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake()}).observe(hero);
  new ResizeObserver(resize).observe(hero);
  addEventListener('resize',resize);
  addEventListener('themechange',colors);
  addEventListener('scroll',()=>cursor=null,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)redraw()});
  reduced.addEventListener('change',redraw);
  resize();
})();
