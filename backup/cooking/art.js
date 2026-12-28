// 요리 그림: look {v:그릇, c:바탕색, top:[고명]} 으로 접시를 그린다. 단계 그림은 동작별로 그린다.
const ART = {
 // 고명 하나. 원점 기준으로 그림
 tofu:'<path d="M-22-14h38l8 7v24h-38l-8-7z" fill="#e6d2ad"/><path d="M-22-14h38v24h-38z" fill="#fff8e8"/>',
 meat:'<path d="M-24-4c4-16 24-14 36-8s16 18 4 22-44 6-40-14z" fill="#8a4226"/><path d="M-16-4c8-8 20-6 28 0" stroke="#d99a74" stroke-width="5" fill="none" stroke-linecap="round"/>',
 chicken:'<path d="M-28 4c0-22 24-26 40-18s18 28 0 32-40 6-40-14z" fill="#d9772e"/><path d="M-16-2c8-10 20-10 28-4" stroke="#ffc07c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M16 12l16 10" stroke="#fff0d8" stroke-width="8" stroke-linecap="round"/>',
 kimchi:'<path d="M-24 6c0-18 16-10 20-18s22-2 24 8-12 6-16 14-28 8-28-4z" fill="#a81e08"/><path d="M-14 4c8-2 14-10 26-8" stroke="#ffc3a0" stroke-width="5" fill="none" stroke-linecap="round"/>',
 egg:'<path d="M-40 4c-4-26 20-36 40-32s44 8 40 30-22 32-44 28-34-8-36-26z" fill="#fffdf6"/><circle cx="2" r="16" fill="#ffb91f"/><circle cx="-4" cy="-6" r="4.500" fill="#ffe7a0"/>',
 'boiled egg':'<ellipse rx="22" ry="17" fill="#fffdf6"/><circle cx="2" r="10" fill="#ffb91f"/>',
 scallion:'<circle r="7" fill="none" stroke="#5da637" stroke-width="5"/><circle cx="20" cy="9" r="6" fill="none" stroke="#86c556" stroke-width="4"/>',
 chili:'<ellipse rx="9" ry="7" fill="#d92110"/><ellipse rx="4" ry="3" fill="#ffd9a0"/>',
 zucchini:'<circle r="16" fill="#5f9c36"/><circle r="12.500" fill="#e6f0b4"/>',
 mushroom:'<path d="M-6 0h12v18h-12z" fill="#f4e3c6"/><path d="M-20 2c0-24 40-24 40 0z" fill="#8c5b38"/>',
 onion:'<path d="M-20 8c4-22 32-24 40-6" fill="none" stroke="#fff3dd" stroke-width="7" stroke-linecap="round"/>',
 carrot:'<rect x="-14" y="-8" width="28" height="15" rx="5" fill="#f2801d"/>',
 potato:'<path d="M-20 0c0-18 36-22 42-4s-10 22-22 20-20-6-20-16z" fill="#f4cd6a"/><path d="M-10-4c6-6 14-6 20-2" stroke="#fff0b8" stroke-width="4" fill="none" stroke-linecap="round"/>',
 seaweed:'<path d="M-24-4c14-14 20 8 32-4s16 6 10 14-20 0-26 6-24-6-16-16z" fill="#23402a"/>',
 sesame:'<g fill="#fff0c4"><ellipse rx="4" ry="2.500"/><ellipse cx="14" cy="8" rx="4" ry="2.500"/><ellipse cx="-12" cy="10" rx="2.500" ry="4"/></g>',
 garlic:'<path d="M-9 6c-4-14 6-18 10-14s14 12 4 18-12 2-14-4z" fill="#fff0c0" stroke="#d99b34" stroke-width="2"/>',
 'rice cake':'<rect x="-25" y="-8" width="50" height="17" rx="8" fill="#ff8a5c"/><path d="M-16-3h26" stroke="#ffd3b8" stroke-width="4" stroke-linecap="round"/>',
 fishcake:'<path d="M-20 12l18-28 24 24z" fill="#d99a4a"/><path d="M-10 7l10-15 12 13z" fill="#f2c47e"/>',
 tuna:'<path d="M-22 4c0-14 16-18 28-12s20 16 8 20-36 6-36-8z" fill="#e9b596"/><path d="M-12 0c8-6 16-2 22 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>',
 shrimp:'<path d="M-14 12c-14-24 26-36 28-8" fill="none" stroke="#ff8552" stroke-width="13" stroke-linecap="round"/>',
 cheese:'<path d="M-20-8l36-6 6 20-38 8z" fill="#ffc533"/>',
 greens:'<path d="M-24 6c4-24 34-28 46-14-6 20-28 26-46 14z" fill="#4f9a34"/><path d="M-20 5c12-4 24-8 34-12" stroke="#b9e08c" stroke-width="3" fill="none"/>'
};
const WHOLE = { // 그릇 전체를 채우는 것
 rice:'<g fill="#f7ead0"><circle cx="160" cy="118" r="62"/><circle cx="118" cy="110" r="26"/><circle cx="202" cy="124" r="26"/></g><g stroke="#fffdf4" stroke-width="4" stroke-linecap="round"><path d="M130 88l7 3M176 80l6-4M190 146l7 2M128 146l6-4M112 116l6 2M206 108l5-4"/></g>',
 noodle:'<g fill="none" stroke-width="7" stroke-linecap="round"><path stroke="#fff0b0" d="M100 118c10-50 110-52 120 0s-96 50-98 4 70-34 72 0-46 26-44 2"/><path stroke="#e3ad3c" d="M110 90c40-34 96-18 108 22M106 140c30 40 90 34 108 4"/></g>',
 roll:[104,142,180,218].map(x=>`<g transform="translate(${x} 118)"><ellipse cx="4" cy="5" rx="21" ry="34" fill="#d99b1c"/><ellipse rx="21" ry="34" fill="#ffdc60"/><path d="M0 22c-14-4-14-40 0-40s10 30 2 28-6-16-1-18" fill="none" stroke="#f0a91e" stroke-width="4"/><circle cx="-5" cy="-24" r="3" fill="#5da637"/><circle cx="8" cy="18" r="3" fill="#f2801d"/></g>`).join(''),
 fries:'<g stroke-width="8" stroke-linecap="round">'+[...Array(26)].map((_,i)=>{const a=i*2.4,r=8*Math.sqrt(i+1),x=160+r*Math.cos(a)*1.3,y=118+r*Math.sin(a);return `<path stroke="${i%2?'#ffe48a':'#e9b93f'}" d="M${x-16*Math.cos(i)|0} ${y-16*Math.sin(i)|0}l${32*Math.cos(i)|0} ${32*Math.sin(i)|0}"/>`}).join('')+'</g>'
};
const TOPS=[...Object.keys(ART),...Object.keys(WHOLE)];
function dish(l,alt=''){
 const c=/^#[0-9a-f]{6}$/i.test(l?.c)?l.c:'#e9a04a',v=l?.v,top=(l?.top||[]).filter(t=>TOPS.includes(t)).slice(0,6);
 const cloth={pot:'#ffc533',pan:'#ffdf8f',bowl:'#e8562c',plate:'#c9310f'}[v]||'#c9310f',str={pot:'#f5ad12',pan:'#ffc94c',bowl:'#d3431c',plate:'#ad230a'}[v]||'#ad230a';
 const rim={pot:['#3a221c','#5d3b31'],pan:['#26262a','#45454b'],bowl:['#e9ddcb','#fffaf1'],plate:['#e5dccf','#fffdf8']}[v]||['#e5dccf','#fffdf8'];
 let s=`<svg class="pic" viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${alt}"><path fill="${cloth}" d="M0 0h320v220H0z"/><path d="M0 40h320M0 180h320M44 0v220M276 0v220" stroke="${str}" stroke-width="14"/>`;
 s+='<ellipse cx="170" cy="130" rx="106" ry="100" fill="#2b110b" opacity=".22"/>';
 if(v==='pan')s+='<path d="M250 100h90v28h-90z" fill="#26262a"/><path d="M262 106h80" stroke="#6a6a72" stroke-width="4"/>';
 if(v==='pot')s+='<path d="M44 96h32v40H44zM244 96h32v40h-32z" fill="#24130f"/>';
 s+=`<circle cx="160" cy="114" r="102" fill="${rim[0]}"/><circle cx="160" cy="112" r="98" fill="${rim[1]}"/><circle cx="160" cy="114" r="82" fill="${c}"/><path d="M78 114a82 82 0 0 1 164 0c-14-46-46-66-82-66s-68 20-82 66z" fill="#2b110b" opacity=".18"/>`;
 const small=top.filter(t=>ART[t]);
 top.filter(t=>WHOLE[t]).forEach(t=>s+=WHOLE[t]);
 const onWhole=small.length<top.length,egg=small.includes('egg');
 if(small.length){const n=onWhole?Math.max(7,small.length*3):13,list=small.filter(t=>t!=='egg');
  if(list.length)for(let i=0;i<n;i++){const a=i*2.4+1,r=(egg||onWhole?34+30*((i*.618)%1):62*Math.sqrt((i+.4)/n)),t=list[i%list.length];
   s+=`<g transform="translate(${(160+r*Math.cos(a)).toFixed(0)} ${(116+r*Math.sin(a)).toFixed(0)}) rotate(${(i*47)%70-35}) scale(${onWhole?.8:1})">${ART[t]}</g>`}
  if(egg)s+=`<g transform="translate(162 114)">${ART.egg}</g>`}
 return s+'<path d="M92 66c14-22 36-34 62-36" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".45"/></svg>';
}
const STEAM='<g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path class="st" d="M128 66c-14-14 12-22 0-40"/><path class="st" d="M160 62c-14-14 12-24 0-44"/><path class="st" d="M192 66c-14-14 12-22 0-40"/></g>';
const FIRE='<path d="M112 166c-6-14 10-16 8-30 14 8 12 18 8 30zM150 168c-8-16 12-20 8-36 18 10 14 24 8 36zM190 166c-6-14 10-16 8-30 14 8 12 18 8 30z" fill="#ffc533"/>';
const SCENE={
 cut:['#7ab648','<rect x="36" y="82" width="248" height="78" rx="12" fill="#c98a4b"/><rect x="36" y="82" width="248" height="66" rx="12" fill="#e6ae6c"/><path d="M66 100h70M180 134h72" stroke="#d1965a" stroke-width="4"/><g fill="#f2801d"><ellipse cx="86" cy="118" rx="12" ry="19"/><ellipse cx="112" cy="118" rx="12" ry="19"/><path d="M130 99h62c30 0 48 12 56 19-8 9-26 19-56 19h-62z"/></g><g fill="#ffab57"><ellipse cx="86" cy="118" rx="6" ry="11"/><ellipse cx="112" cy="118" rx="6" ry="11"/></g><path d="M250 118l26-14M250 118l28 2M250 118l24 14" stroke="#2f7a2c" stroke-width="6" stroke-linecap="round"/><path d="M128 18h26v110c-18-14-26-50-26-110z" fill="#eef2f4"/><path d="M146 18h8v110l-8-8z" fill="#b9c4ca"/><rect x="126" y="-20" width="30" height="42" rx="6" fill="#3a221c"/>'],
 boil:['#e8562c',FIRE+STEAM+'<path d="M58 88h204v18H58z" fill="#54606a"/><path d="M80 78h160v52a18 18 0 0 1-18 18H98a18 18 0 0 1-18-18z" fill="#c7d0d6"/><path d="M212 78h28v52a18 18 0 0 1-18 18h-20c8-20 10-44 10-70z" fill="#9aa6ae"/><ellipse cx="160" cy="78" rx="80" ry="15" fill="#eef2f4"/><ellipse cx="160" cy="79" rx="69" ry="10" fill="#d9360f"/><circle cx="130" cy="77" r="5" fill="#ff9a6e"/><circle cx="184" cy="80" r="6" fill="#ff9a6e"/><circle cx="158" cy="75" r="4" fill="#ffc9a8"/>'],
 fry:['#ffc533','<path d="M112 172c-6-14 10-16 8-30 14 8 12 18 8 30zM150 174c-8-16 12-20 8-36 18 10 14 24 8 36zM190 172c-6-14 10-16 8-30 14 8 12 18 8 30z" fill="#e8431b"/><path d="M222 98l104-26v20l-100 26z" fill="#3a221c"/><path d="M62 96h176c-4 32-24 44-46 44h-84c-22 0-42-12-46-44z" fill="#2c2c31"/><ellipse cx="150" cy="96" rx="88" ry="17" fill="#4b4b52"/><ellipse cx="150" cy="97" rx="74" ry="11" fill="#7d3116"/><g fill="#d9772e"><ellipse cx="116" cy="92" rx="17" ry="9"/><ellipse cx="160" cy="98" rx="18" ry="8"/><ellipse cx="192" cy="90" rx="14" ry="8"/></g><g fill="#5da637"><ellipse cx="140" cy="88" rx="8" ry="4"/><ellipse cx="180" cy="100" rx="8" ry="4"/></g><g fill="#d9772e"><ellipse cx="124" cy="48" rx="14" ry="8" transform="rotate(-24 124 48)"/><ellipse cx="172" cy="34" rx="14" ry="8" transform="rotate(20 172 34)"/></g><circle cx="150" cy="60" r="6" fill="#5da637"/><circle cx="202" cy="58" r="5" fill="#5da637"/>'],
 mix:['#c9310f','<ellipse cx="160" cy="160" rx="96" ry="12" fill="#8f1408"/><path d="M214 14l12 8-52 78-14-8z" fill="#c98a4b"/><path d="M66 82h188c0 50-40 78-72 78h-44c-32 0-72-28-72-78z" fill="#fffaf1"/><path d="M220 82h34c0 50-40 78-72 78h-12c30-16 50-42 50-78z" fill="#e5d8c6"/><ellipse cx="160" cy="82" rx="94" ry="19" fill="#fff"/><ellipse cx="160" cy="84" rx="80" ry="13" fill="#e8562c"/><path d="M110 84c24-12 76-10 88 0s-42 12-50 4" stroke="#ffb08a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M190 50l12 8-20 32c-10 2-16-4-12-12z" fill="#e6ae6c"/>'],
 wait:['#ffb0a0','<ellipse cx="160" cy="160" rx="66" ry="10" fill="#e5806c"/><circle cx="160" cy="96" r="64" fill="#b81f0f"/><circle cx="160" cy="96" r="50" fill="#fffaf1"/><path d="M160 96V46a50 50 0 0 1 43 75z" fill="#ffc533"/><path d="M160 60v36l24 14" stroke="#2b110b" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="146" y="14" width="28" height="16" rx="5" fill="#8f1408"/>'],
 plate:['#7ab648',STEAM+'<ellipse cx="160" cy="154" rx="120" ry="14" fill="#5a9430"/><ellipse cx="160" cy="138" rx="122" ry="20" fill="#e5dccf"/><ellipse cx="160" cy="132" rx="122" ry="20" fill="#fffdf8"/><path d="M92 128c6-44 44-54 68-54s62 10 68 54c-30 12-106 12-136 0z" fill="#e8562c"/><path d="M200 86c18 8 26 24 28 42-14 6-40 8-62 9 20-14 32-32 34-51z" fill="#c22c0d"/><g fill="none" stroke="#a5dc70" stroke-width="5"><circle cx="138" cy="96" r="7"/><circle cx="168" cy="88" r="7"/><circle cx="184" cy="110" r="7"/><circle cx="122" cy="116" r="7"/></g><g fill="#fff0c4"><ellipse cx="152" cy="112" rx="4" ry="2.500"/><ellipse cx="200" cy="124" rx="4" ry="2.500"/></g>']
};
const scene=a=>{const s=SCENE[a]||SCENE.mix;return `<svg viewBox="0 0 320 180" aria-hidden="true"><path fill="${s[0]}" d="M0 0h320v180H0z"/>${s[1]}</svg>`};
// 재료와 이름으로 그림을 짐작 (직접 등록한 레시피용)
function guessLook(r){
 const s=r.title+' '+r.ing.map(i=>i.n).join(' '),t=r.title,has=x=>x.test(s);
 const v=/찌개|탕|전골|찜/.test(t)?'pot':/국|죽|덮밥|비빔|라면|우동|국수/.test(t)?'bowl':/볶|전$|구이|떡볶이/.test(t)?'pan':'plate';
 const c=has(/고추장|고춧|김치|토마토/)?'#d43a14':has(/된장|카레/)?'#b9802f':has(/간장|짜장|불고기/)?'#8f5426':'#f2d48a';
 const m=[[/면|국수|파스타|스파게티/,'noodle'],[/밥|죽/,'rice'],[/두부/,'tofu'],[/닭/,'chicken'],[/고기|소시지|햄|베이컨|삼겹|목살/,'meat'],[/김치/,'kimchi'],[/달걀|계란/,'egg'],[/새우/,'shrimp'],[/참치/,'tuna'],[/어묵/,'fishcake'],[/감자/,'potato'],[/버섯/,'mushroom'],[/호박/,'zucchini'],[/당근/,'carrot'],[/치즈/,'cheese'],[/미역|김가루/,'seaweed'],[/상추|시금치|배추|나물|깻잎/,'greens'],[/대파|쪽파/,'scallion'],[/양파/,'onion']];
 const top=m.filter(x=>has(x[0])).map(x=>x[1]).slice(0,5);return {v,c,top:top.length?top:['greens','sesame']};
}
