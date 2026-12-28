/* 遊戲群島：開局介紹頁。
   每款遊戲的 showSetup() 仍然用原本的 openModal() 畫出設定畫面（開頭是 .setup-art 主視覺）。
   這支檔案偵測到設定畫面後，把它改成一整頁的「介紹＋開局設定」：
   - 背景不透明，遊戲盤面不會在後面露出來；
   - 寬螢幕左右兩欄（左：封面、故事、特色；右：玩家設定與開始鈕），窄螢幕單欄；
   - 開局前的其他對話框（加入房間、線上房間等）也維持不透明背景，直到遊戲真正開始。
   版面樣式在 ui.css 的「開局介紹頁」段落。 */
(function(){
  const LEFT=el=>el.classList.contains('setup-art')||el.tagName==='H2'||el.classList.contains('sub')||el.classList.contains('pitch');
  const m=location.pathname.match(/\/games\/([^/]+)\//);
  let cover=null;
  // 島號（和大廳 GAMES 的順序一樣）；LIGHT 是淺色封面，標題改用深色字
  const ORDER=['proxy-war','blank-agents','unsigned','seven-days','wealth-road','red-envelope','office-mole','er-24','cat-cafe','influencer','pudu','taipei-rent','magic-exam','claw-master','time-pawn','stock-tycoon','futures-warrior'];
  const LIGHT=['unsigned','wealth-road','cat-cafe','claw-master'];
  if(m){
    cover=new Image();cover.className='intro-cover';cover.alt='';cover.decoding='async';
    cover.onload=()=>cover.classList.add('ok');cover.onerror=()=>{cover=null;};
    cover.src='../../covers/'+m[1]+'.webp';
    // 封面標題用宋體；遊戲本身只載入黑體，這裡補上
    const f=document.createElement('link');f.rel='stylesheet';f.href='../../assets/fonts/noto-serif-tc.css';document.head.appendChild(f);
  }
  // 封面：遊戲名疊在左邊的留白，下面蓋一枚登島章
  function dress(l){
    const art=l.querySelector('.setup-art'),h=l.querySelector('h2'),id=m[1],no=ORDER.indexOf(id)+1;
    art.appendChild(cover);
    if(h){
      h.style.setProperty('--n',Math.max(4,[...h.textContent].reduce((n,c)=>n+(c.charCodeAt(0)<256?.6:1),0)));
      if(LIGHT.includes(id))h.classList.add('dark');
      art.appendChild(h);
    }
    const st=document.createElement('div');st.className='intro-stamp';
    const im=new Image();im.alt='';im.onerror=()=>im.remove();im.src='../../assets/atlas/'+id+'.webp';
    const b=document.createElement('b');b.textContent=no?'第 '+String(no).padStart(2,'0')+' 島':'登島';
    st.append(im,b);art.appendChild(st);
  }
  // 開始鈕上方的一行摘要：手機上還沒捲到設定，也看得到幾個人、幾個 AI
  function summary(r){
    const acts=r.querySelector('.acts'),seats=[...r.querySelectorAll('.seats .seat')];
    if(!acts||!seats.length)return;
    const ai=seats.filter(s=>{const on=s.querySelector('.seg button.on');return on&&on.textContent.trim()==='AI';}).length,hu=seats.length-ai;
    const p=document.createElement('p');p.className='intro-sum';
    const t=document.createElement('b');t.textContent=`${seats.length} 人`;
    p.append(t,` ${hu} 位真人${ai?`、${ai} 位 AI`:''}`);
    const go=document.createElement('button');go.type='button';go.textContent='改設定';
    go.addEventListener('click',()=>r.scrollIntoView({behavior:'smooth',block:'start'}));
    p.append(go);acts.prepend(p);
  }
  function build(modal){
    const first=modal.firstElementChild;
    if(!first||!first.classList.contains('setup-art'))return false;
    const kids=[...modal.children];
    const top=document.createElement('div');top.className='intro-top';
    const l=document.createElement('div');l.className='intro-l';
    const r=document.createElement('div');r.className='intro-r';
    const h=document.createElement('h3');h.className='intro-h';h.textContent='開局設定';r.appendChild(h);
    let left=true;
    kids.forEach(k=>{if(left&&!LEFT(k))left=false;(left?l:r).appendChild(k);});
    const home=r.querySelector('.acts a.btn[href]');
    if(home){home.classList.add('intro-home');top.appendChild(home);}
    if(cover)dress(l);
    summary(r);
    modal.append(top,l,r);
    return true;
  }
  function attach(){
    const ov=document.getElementById('overlay'),modal=document.getElementById('modal');
    if(!ov||!modal)return false;
    let busy=false;
    const sync=closed=>{
      const isSetup=!!modal.querySelector(':scope > .intro-l')||build(modal);
      ov.classList.toggle('intro',isSetup);
      if(isSetup)document.body.classList.add('pregame');
      else if(closed||ov.hidden)document.body.classList.remove('pregame');
    };
    const mo=new MutationObserver(recs=>{
      if(busy)return;
      const closed=recs.some(r=>r.type==='attributes'&&r.oldValue===null);
      busy=true;try{sync(closed);}finally{mo.takeRecords();busy=false;}
    });
    mo.observe(modal,{childList:true});
    mo.observe(ov,{attributes:true,attributeFilter:['hidden'],attributeOldValue:true});
    sync(false);
    return true;
  }
  if(!attach())document.addEventListener('DOMContentLoaded',attach);
})();
