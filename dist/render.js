export const CATEGORIES=[
{id:'album',name:'年度专辑',noun:'专辑',hint:'今年的循环播放',icon:'record',accent:'#ac3d2d',layout:'record',title:'专辑名',by:'歌手 / 乐队',prompt:'哪首歌最像你的这一年？'},
{id:'podcast',name:'年度播客',noun:'播客',hint:'耳机里的陪伴',icon:'headphones',accent:'#264dab',layout:'headphones',title:'播客名',by:'主播 / 最喜欢的一期',prompt:'哪一期让你舍不得摘下耳机？'},
{id:'book',name:'年度好书',noun:'好书',hint:'不想合上的那一本',icon:'book',accent:'#ac530f',layout:'book',title:'书名',by:'作者',prompt:'哪一页让你停了下来？'},
{id:'film',name:'年度电影',noun:'电影',hint:'散场后还在回味',icon:'film',accent:'#1c6b68',layout:'film',title:'电影名',by:'导演 / 看电影的地方',prompt:'散场后，你还在想哪一幕？'},
{id:'series',name:'年度剧集',noun:'剧集',hint:'舍不得按下暂停',icon:'film',accent:'#25696e',layout:'photo',title:'剧名',by:null,prompt:'你把哪一幕看了又看？'},
{id:'show',name:'年度综艺',noun:'综艺',hint:'给生活加一点笑声',icon:'cup',accent:'#2a5eae',layout:'photo',title:'综艺名',by:'季数 / 最喜欢的一期',prompt:'哪个片段让你笑出了声？'},
{id:'singer',name:'年度歌手',noun:'歌手',hint:'一开口就认得',icon:'record',accent:'#b34431',layout:'record',title:'歌手名',by:'最喜欢的一首歌',prompt:'哪首歌一响，你就会跟着唱？'},
{id:'live',name:'年度现场',noun:'现场',hint:'在人群里大声合唱',icon:'cassette',accent:'#f0b657',layout:'live',title:'演出名',by:'演出者 / 城市',prompt:'灯光亮起来时，你还记得什么？'},
{id:'exhibit',name:'年度展览',noun:'展览',hint:'遇见另一种看法',icon:'plant',accent:'#986133',layout:'gallery',title:'展览名',by:'艺术家 / 展览地点',prompt:'走出展厅，你还记得哪件作品？'},
{id:'documentary',name:'年度纪录片',noun:'纪录片',hint:'看见更大的世界',icon:'film',accent:'#a56520',layout:'photo',title:'纪录片名',by:'季数 / 最喜欢的一集',prompt:'看完以后，你想亲自去做什么？'},
{id:'essay',name:'年度散文',noun:'散文',hint:'字里行间的小日子',icon:'book',accent:'#7953a0',layout:'book',title:'篇名 / 书名',by:'作者',prompt:'读到哪一句，你想起了谁？'},
{id:'color',name:'年度颜色',noun:'颜色',hint:'给这一年选一抹色彩',icon:'color',accent:'#25537c',layout:'color',title:'颜色名',by:'遇见它的地方',prompt:'这一年，你在哪里见过它？'},
{id:'data',name:'年度数据',noun:'数据',hint:'给喜欢过的事记个数',icon:'cassette',accent:'#476638',layout:'data',prompt:'这些时间里，最想记住哪一刻？'},
{id:'recommend',name:'年度推荐',noun:'推荐',icon:'sofa',accent:'#a04b34',layout:'gallery',title:'推荐作品',by:'推荐给谁（选填）'},
{id:'custom',name:'还有一件',noun:'喜欢',hint:'留给你自己的偏爱',icon:'fan',accent:'#387357',layout:'photo',title:'想留下的名字',by:'关于它的一点补充',prompt:'它为什么值得你写进这一年？'}
];
const ASSET_NAMES=['paper','fan','cassette','cup','plant','sofa','headphones','record','film'];
const assets={}; let assetPromise;
export function assetURL(name){return window.ARTFUL_MEDIA?.[name]||('./assets/'+name+'.webp');}
const hand="Art, 'Kaiti SC', serif",body=hand;
export function loadImage(src){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(Error('图片暂时打不开，请换一张 JPG 或 PNG 试试。'));img.src=src;})}
export async function prepareRender(text='这一年有点艺术年度专辑播客好书电影'){
 if(!assetPromise)assetPromise=Promise.all(ASSET_NAMES.map(async k=>assets[k]=await loadImage(assetURL(k)))).catch(e=>{assetPromise=null;throw e});
 await assetPromise;
 if(window.ARTFUL_FONTS_READY)await window.ARTFUL_FONTS_READY;
 text+='2026艺术总结年度听了小时看了部读了本';
 await document.fonts.load('40px Art',text);
}
function font(ctx,size,family=hand){ctx.font=`400 ${size}px ${family}`;ctx.textBaseline='alphabetic';ctx.fillStyle='#293a35';}
function ink(ctx,txt,x,y,size=50,color='#293a35',angle=0,family=hand){ctx.save();ctx.translate(x,y);ctx.rotate(angle*Math.PI/180);font(ctx,size,family);ctx.fillStyle=color;ctx.fillText(txt,0,0);ctx.restore();}
function lines(ctx,text,width){const result=[];for(const para of String(text).split('\n')){let line='';for(const ch of Array.from(para)){if(ctx.measureText(line+ch).width>width&&line){if(/[，。！？、；：,.!?;:）】》」』]/u.test(ch)){line+=ch;result.push(line);line='';}else{result.push(line);line=ch;}}else line+=ch;}result.push(line);}return result;}
function block(ctx,text,x,baseline,w,maxLines,size,minSize,color,family=hand,leading=1.4){let ls=[];while(size>=minSize){font(ctx,size,family);ls=lines(ctx,text,w);if(ls.length<=maxLines)break;size-=2;}if(ls.length>maxLines)throw Error('文字有点多，请缩短几句再试。');for(let i=0;i<ls.length;i++)ink(ctx,ls[i],x,baseline+i*size*leading,size,color,0,family);return ls.length*size*leading;}
function paragraph(ctx,text,x,y,w,bottom,size,minSize,color,family=body,leading=1.48){let ls;for(;size>=minSize;size--){font(ctx,size,family);ls=lines(ctx,text,w);if(y+(ls.length-1)*size*leading<=bottom){ls.forEach((line,i)=>ink(ctx,line,x,y+i*size*leading,size,color,0,family));return y+(ls.length-1)*size*leading;}}throw Error('换行有点多，请合并几行再试。');}
function art(ctx,key,x,y,w,angle=0){const im=assets[key],h=w*im.height/im.width;ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(angle*Math.PI/180);ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();return h;}
function mount(ctx,x,y,w,h,angle=0){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(angle*Math.PI/180);ctx.shadowColor='#293a3525';ctx.shadowBlur=22;ctx.shadowOffsetY=11;ctx.fillStyle='#fffdf8';ctx.fillRect(-w/2-14,-h/2-14,w+28,h+28);ctx.restore();}
function textContrast(tone){const h=tone.replace('#','');const values=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*values[0]+.7152*values[1]+.0722*values[2]>.32?'#293a35':'#fffdf1';}
function frameLines(ctx,text,width){const result=[];for(const para of String(text).split('\n')){const tokens=para.match(/[A-Za-zÀ-ž0-9]+(?:['’\-][A-Za-zÀ-ž0-9]+)*|[ \t]+|./gu)||[''];let line='';for(const token of tokens){if(/^\s+$/.test(token)){if(line)line+=' ';continue;}if(ctx.measureText(token).width>width){for(const ch of Array.from(token)){if(line&&ctx.measureText(line+ch).width>width){result.push(line.trim());line=ch;}else line+=ch;}}else if(line&&ctx.measureText(line+token).width>width){if(/^[，。！？、；：,.!?;:）】》」』]+$/u.test(token)){result.push((line+token).trim());line='';}else{result.push(line.trim());line=token;}}else line+=token;}if(line.trim()||!para.trim())result.push(line.trim());}return result;}
function frameWords(ctx,text,w,h,color){const maxW=w*.79,maxH=h*.76;let size=Math.min(120,w*.19,h*.23),ls=[];for(;size>=14;size--){font(ctx,size);ls=frameLines(ctx,text,maxW);const limit=/[A-Za-z]/.test(text)&&!/[\u3400-\u9fff]/.test(text)&&text.length<=30?2:Infinity;if(ls.length<=limit&&ls.length*size*1.3<=maxH&&ls.every(l=>ctx.measureText(l).width<=maxW+size))break;}if(size<14)throw Error('图片框里的换行过多，请合并几行。');ctx.textAlign='center';const first=-(ls.length-1)*size*1.3/2+size*.34;ls.forEach((line,i)=>ink(ctx,line,0,first+i*size*1.3,size,color));}
function photo(ctx,img,entry,x,y,w,h,angle=0,tone='#d8e2dc',fallback=''){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(angle*Math.PI/180);ctx.beginPath();ctx.rect(-w/2,-h/2,w,h);ctx.clip();if(img){const zoom=Math.max(1,Math.min(2.5,+entry.zoom||1)),scale=Math.max(w/img.width,h/img.height)*zoom,sw=w/scale,sh=h/scale;const sx=(img.width-sw)*(Number.isFinite(+entry.x)?+entry.x:50)/100,sy=(img.height-sh)*(Number.isFinite(+entry.y)?+entry.y:50)/100;ctx.drawImage(img,sx,sy,sw,sh,-w/2,-h/2,w,h);}else{ctx.fillStyle=tone;ctx.fillRect(-w/2,-h/2,w,h);if(fallback)frameWords(ctx,fallback,w,h,textContrast(tone));}ctx.restore();}
function base(ctx,tint=null){ctx.fillStyle='#fbfaf7';ctx.fillRect(0,0,1200,1600);ctx.drawImage(assets.paper,0,0,1200,1600);if(tint){ctx.fillStyle=tint;ctx.fillRect(0,0,1200,1600);}}
function metadata(ctx,settings,color='#607064'){ink(ctx,'2026',86,1525,24,color,0,body);}
function heading(ctx,cat,dark=false){ink(ctx,'年度',86,203,90,dark?'#fffdf3':'#293a35');ink(ctx,cat.noun,292,195,cat.noun.length>3?103:125,cat.accent,-4);}
export async function renderPoster(cat,entry,settings,{width=600,preview=false,cover=false}={}){
 if(cat?.id==='series')entry={...entry,creator:''};
 if(cat?.id==='custom'&&entry.categoryName?.trim())cat={...cat,noun:entry.categoryName.trim(),name:'年度'+entry.categoryName.trim()};
 const owner=settings.owner||'';await prepareRender([cat?.name||'',entry.title||'',entry.creator||'',entry.note||'',owner,settings.year||'','这一年有点艺术我的年度文艺清单听了小时看了部读了本'].join(''));
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=Math.round(width*4/3);const ctx=canvas.getContext('2d');ctx.scale(width/1200,width/1200);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 if(cover){base(ctx);ink(ctx,'2026',100,253,175,'#294eac');ink(ctx,'艺术总结',94,458,185,'#bf483a',-3);art(ctx,'fan',134,530,906,2);return canvas;}
 const layout=cat.layout;let image=entry.image?await loadImage(entry.image):null;
 const frameField=!image?['title','creator','note'].find(k=>entry[k]?.trim()):null;
 const frameText=frameField?entry[frameField].trim():'';
 const dark=layout==='live';base(ctx,dark?'#14263dfd':layout==='book'?(cat.id==='essay'?'#e6e1fa70':'#fcf3da65'):layout==='photo'?'#e8f1f76a':null);heading(ctx,cat,dark);
 const isColor=layout==='color';let titleY=1128,noteY=1298,bodyColor=dark?'#fffdf1':'#293a35',titleColor=dark?'#fffdf1':cat.accent;
 switch(layout){
 case 'headphones':art(ctx,'headphones',85,274,1060);photo(ctx,image,entry,393,500,465,465,0,'#d6ddf2',frameText);break;
 case 'record':art(ctx,'record',70,333,1100);photo(ctx,image,entry,150,413,575,575,0,'#f0cc75',frameText);break;
 case 'film':art(ctx,'film',65,340,1080);photo(ctx,image,entry,112,476,933,343,0,'#d6e7e6',frameText);art(ctx,'cup',930,773,140,6);titleY=1052;noteY=1240;break;
 case 'book':mount(ctx,175,335,505,710,-5);photo(ctx,image,entry,175,335,505,710,-5,'#ded3c0',frameText);art(ctx,'plant',700,600,365);break;
 case 'gallery':mount(ctx,170,321,710,720,-3);photo(ctx,image,entry,170,321,710,720,-3,'#d7d2bc',frameText);if(cat.id==='recommend')art(ctx,'sofa',800,820,300);else art(ctx,'plant',853,791,210);break;
 case 'photo':mount(ctx,105,355,990,650,3);photo(ctx,image,entry,105,355,990,650,3,'#cbdfeb',frameText);art(ctx,'cup',918,820,165,-6);break;
 case 'live':mount(ctx,100,360,1000,645,-4);photo(ctx,image,entry,100,360,1000,645,-4,'#385674',frameText);break;
 case 'color':{const tone=/^#[0-9a-f]{6}$/i.test(entry.color)?entry.color:'#69abd0';photo(ctx,image,entry,0,295,1200,800,0,tone,frameText);ctx.fillStyle=tone;ctx.fillRect(860,960,240,105);titleY=1200;noteY=1375;break;}
 case 'data':{art(ctx,'cassette',64,308,1080,-3);const nums=[['听了',entry.hours,'小时','#274fae'],['看了',entry.watched,'部','#be4639'],['读了',entry.read,'本','#65752f']];nums.forEach(([v,num,u,c],i)=>{const y=1020+i*137;ink(ctx,v,150,y,45);ink(ctx,num!==undefined&&num!==''?String(num):(preview?'00':'—'),350,y+4,92,c);ink(ctx,u,875,y,43);});if(entry.note)paragraph(ctx,entry.note,100,1380,1000,1480,29,21,'#526b56',body,1.4);metadata(ctx,settings);return canvas;}
 }
 const title=frameField==='title'?'':(entry.title||'');
 let lastTitle=titleY;
 if(title){let size=layout==='color'?87:72; font(ctx,size);if(lines(ctx,title,1020).length>1)size=54;for(;size>=32;size--){font(ctx,size);const ls=lines(ctx,title,1020);if(ls.length<=2){ls.forEach((l,i)=>ink(ctx,l,90,titleY+i*size*1.25,size,titleColor));lastTitle=titleY+(ls.length-1)*size*1.25;break;}}}
 let end=lastTitle;
 if(entry.creator&&frameField!=='creator'){const y=title?Math.max(titleY+85,lastTitle+48):titleY+10;block(ctx,entry.creator,96,y,1005,1,30,22,bodyColor,body);end=y;}
 const note=frameField==='note'?'':(entry.note||'');
 if(note){const y=(!title&&!entry.creator)?titleY+20:Math.max(layout==='color'?1300:noteY,end+61);paragraph(ctx,note,96,y,1000,1480,38,21,bodyColor,body,1.48);}
 metadata(ctx,settings,dark?'#c6cfcd':'#607064');return canvas;
}
export function toBlob(canvas,type='image/jpeg',quality=.96){return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('图片未能保存，请再试一次。')),type,quality));}

// These 1920 × 1080 compositions follow the original presentation artwork.
function originalText(ctx,text,x,y,size,color='#293a35',angle=0){
 ctx.save();font(ctx,size);const ascent=ctx.measureText(text||'字').actualBoundingBoxAscent||size*.85;
 ink(ctx,text,x,y+ascent,size,color,angle);ctx.restore();
}
function originalHeading(ctx,cat,x,y,size=112,dark=false,rightEdge=1850){
 originalText(ctx,'年度',x,y,size,dark?'#fffdf3':'#233633');
 let nounSize=cat.noun.length>3?size*1.18:size*1.36;const nounX=x+size*2.16;
 font(ctx,nounSize);if(ctx.measureText(cat.noun).width>rightEdge-nounX)nounSize*=Math.max(.5,(rightEdge-nounX)/ctx.measureText(cat.noun).width);
 originalText(ctx,cat.noun,nounX,y-size*.34,nounSize,cat.accent,-4);
}
function originalCopy(ctx,e,box,omit=null,color='#293a35',accent=color){
 const values={title:omit==='title'?'':e.title||'',creator:omit==='creator'?'':e.creator||'',note:omit==='note'?'':e.note||''};
 const defaults={title:box.titleSize||80,creator:box.creatorSize||43,note:box.noteSize||41};let plan;
 for(let scale=1;scale>=.239;scale-=.02){
  const rows=[];let used=0;
  for(const key of ['title','creator','note'])if(values[key]){
   const size=defaults[key]*scale;font(ctx,size);const wrapped=frameLines(ctx,values[key],box.w);
   let top=used;
   if(scale>.98&&box[key+'Y']!==undefined)top=Math.max(top,box[key+'Y']-box.y);
   const height=wrapped.length*size*1.35;
   rows.push({key,lines:wrapped,size,top,height});used=top+height+24*scale;
  }
  if(used<=box.h+1){plan={rows,scale,usedHeight:used};break;}
 }
 if(!plan)throw Error('文字换行过多，请合并几行再试。');
 for(const row of plan.rows)row.lines.forEach((text,i)=>originalText(ctx,text,box.x,box.y+row.top+i*row.size*1.35,row.size,row.key==='title'?accent:color));
 return plan;
}
function originalFrame(ctx,img,e,rect,fallback,tone='#d6e7e6'){
 const [x,y,w,h,angle=0,mat=0]=rect;
 if(mat)mount(ctx,x,y,w,h,angle);
 photo(ctx,img,e,x,y,w,h,angle,tone,fallback);
}
function originalScene(ctx,cat,e,img){
 if(cat.id==='series')e={...e,creator:''};
 if(cat.id==='custom'&&e.categoryName?.trim())cat={...cat,name:'年度'+e.categoryName.trim(),noun:e.categoryName.trim()};
 const id=cat.id,omit=!img&&id!=='data'?['title','creator','note'].find(k=>e[k]?.trim()):null;
 const fallback=omit?e[omit].trim():'';
 ctx.fillStyle='#fbfaf7';ctx.fillRect(0,0,1920,1080);ctx.drawImage(assets.paper,0,0,1920,1080);
 if(['book','essay','show','live'].includes(id)){
  ctx.fillStyle={book:'#fcf3da73',essay:'#e6e1faa0',show:'#edf6fd70',live:'#13253efd'}[id];ctx.fillRect(0,0,1920,1080);
 }
 let box,inkColor='#293a35';
 switch(id){
 case 'album':
  art(ctx,'record',873,184,999.604);originalFrame(ctx,img,e,[945.462,256.462,523.027,523.027],fallback,'#f0cc75');
  originalHeading(ctx,cat,147,221,122.1);box={x:153,y:446,w:690,h:540,titleSize:79,creatorSize:47,noteSize:41,creatorY:574,noteY:733};break;
 case 'podcast':
  art(ctx,'headphones',776,95,1150);originalFrame(ctx,img,e,[1110,340,505,505],fallback,'#d6ddf2');
  originalHeading(ctx,cat,151,235,113);box={x:158,y:473,w:630,h:500,titleSize:81,noteY:650};break;
 case 'singer':
  art(ctx,'record',78,169,1076);originalFrame(ctx,img,e,[156,247,563,563],fallback,'#f0cc75');
  originalHeading(ctx,cat,1140,216,112);box={x:1225,y:467,w:620,h:530,titleSize:86,noteY:650};break;
 case 'film':
  art(ctx,'film',157,158,1610);originalFrame(ctx,img,e,[241,366,847,477],fallback,'#d6e7e6');
  originalHeading(ctx,cat,643,112,103);box={x:1130,y:451,w:500,h:370,titleSize:59,creatorSize:33,noteSize:37,noteY:589};break;
 case 'series':
  originalFrame(ctx,img,e,[80,75,1760,679],fallback,'#c5d9dc');originalHeading(ctx,cat,110,852,89.91);
  originalCopy(ctx,{title:omit==='title'?'':e.title},{x:605,y:850,w:430,h:170,titleSize:71});
  return originalCopy(ctx,{note:omit==='note'?'':e.note},{x:1092,y:827,w:700,h:210,noteSize:40});
 case 'show':
  originalFrame(ctx,img,e,[763,206,1016,572,3.5,18],fallback,'#bdd8ed');art(ctx,'cup',708,663,304);
  originalHeading(ctx,cat,136,215,116.55);box={x:142,y:465,w:595,h:510,titleSize:84,noteY:675};break;
 case 'book':
  originalFrame(ctx,img,e,[164,119,556,813.15,-5,1],fallback,'#daccc6');art(ctx,'plant',644,528,366);
  originalHeading(ctx,cat,1044,204,116.55);box={x:1047,y:446,w:775,h:550,titleSize:95,creatorY:594,noteY:755};break;
 case 'essay':
  originalFrame(ctx,img,e,[1110,109,545,851,5,1],fallback,'#e2dce9');
  originalHeading(ctx,cat,167,207,120.99);box={x:168,y:445,w:840,h:555,titleSize:88,creatorY:585,noteY:724};break;
 case 'documentary':
  originalFrame(ctx,img,e,[0,0,931,1080],fallback,'#e1d5bf');originalHeading(ctx,cat,1050,207,113.22);
  box={x:1059,y:443,w:760,h:570,titleSize:88,creatorY:578,noteY:742};break;
 case 'exhibit':
  originalFrame(ctx,img,e,[0,0,990,1080],fallback,'#dad4c5');originalHeading(ctx,cat,1134,204,114.33);
  box={x:1201,y:430,w:620,h:590,titleSize:77,creatorY:650,noteY:790};break;
 case 'live':
  originalFrame(ctx,img,e,[96,328,901,600,-4,15],fallback,'#385674');originalHeading(ctx,{...cat,accent:'#f4b359'},1233,252,107.67,true);
  box={x:1233,y:475,w:610,h:530,titleSize:86,creatorY:601,noteY:759};inkColor='#fffdf1';break;
 case 'color':{
  const tone=/^#[0-9a-f]{6}$/i.test(e.color)?e.color:'#69abd0';
  originalFrame(ctx,img,e,[0,0,1920,1080],fallback,tone);
  if(img){ctx.fillStyle=tone+'88';ctx.fillRect(0,0,1920,1080);}
  inkColor=textContrast(tone);originalHeading(ctx,{...cat,accent:inkColor},134,143,107.67,inkColor==='#fffdf1');
  box={x:1080,y:330,w:700,h:650,titleSize:95,noteSize:43};break;
 }
 case 'data':{
  art(ctx,'cassette',77,110,1740,4.8);originalText(ctx,'年度数据',352,287,91,'#293a35',4.8);
  [['听了',e.hours,'小时','#274fae'],['看了',e.watched,'部','#be4639'],['读了',e.read,'本','#65752f']].forEach(([label,value,unit,color],i)=>{
   const y=139+i*228;originalText(ctx,label,1095,y,57);font(ctx,103);
   const v=value!==undefined&&value!==''?String(value):'—';const size=Math.min(103,425/Math.max(1,ctx.measureText(v).width)*103);
   originalText(ctx,v,1260,y-27,size,color);originalText(ctx,unit,1720,y,56);
  });
  return originalCopy(ctx,{note:e.note},{x:1095,y:815,w:720,h:220,noteSize:37});
 }
 case 'recommend':
  originalFrame(ctx,img,e,[220,255,630,630,-4,12],fallback,'#d7d2bc');art(ctx,'sofa',1160,700,620);
  originalHeading(ctx,cat,1030,170,115);box={x:1035,y:390,w:735,h:375,titleSize:82,noteSize:38};break;
 default:
  originalFrame(ctx,img,e,[100,110,850,850,-3,12],fallback,'#cbdfeb');art(ctx,'fan',1600,715,260,3);
  originalHeading(ctx,cat,1070,205,108);box={x:1080,y:430,w:700,h:530,titleSize:85,noteY:700};
 }
 return originalCopy(ctx,e,box,omit,inkColor,id==='live'?'#fffdf1':cat.accent);
}
// Compact original-art compositions for an even six-item collection.
// Artwork is redrawn from independent assets; no slide or photo is stretched.
function balancedCollectionScene(ctx,cat,e,img,height=1000){
 if(cat.id==='series')e={...e,creator:''};
 if(cat.id==='custom'&&e.categoryName?.trim())cat={...cat,noun:e.categoryName.trim()};
 const id=cat.id,omit=!img&&id!=='data'?['title','creator','note'].find(k=>e[k]?.trim()):null;
 const fallback=omit?e[omit].trim():'',dark=id==='live';
 ctx.fillStyle='#fbfaf7';ctx.fillRect(0,0,1200,height);ctx.drawImage(assets.paper,0,0,1200,height);
 const tone={book:'#fcf3da73',essay:'#e6e1faa0',show:'#edf6fd70',live:'#13253efd'}[id];
 if(tone){ctx.fillStyle=tone;ctx.fillRect(0,0,1200,height);}
 const y=(height-1000)/2;
 ctx.save();ctx.translate(0,y);
 let box,color=dark?'#fffdf1':'#293a35';
 const head=(x=60,top=60,size=90)=>originalHeading(ctx,cat,x,top,size,dark,1140);
 switch(id){
 case 'album':case 'singer':
  head();art(ctx,'record',365,225,820);originalFrame(ctx,img,e,[424.5,284.5,429,429],fallback,'#f0cc75');
  originalCopy(ctx,{title:omit==='title'?'':e.title,creator:omit==='creator'?'':e.creator},{x:60,y:300,w:315,h:460,titleSize:70,creatorSize:44},null,color,cat.accent);
  box={x:60,y:805,w:1080,h:185,noteSize:52};e={note:omit==='note'?'':e.note};break;
 case 'podcast':
  head();art(ctx,'headphones',330,190,865);originalFrame(ctx,img,e,[581.2,374.3,379.8,379.8],fallback,'#d6ddf2');
  originalCopy(ctx,{title:omit==='title'?'':e.title,creator:omit==='creator'?'':e.creator},{x:60,y:360,w:375,h:395,titleSize:82,creatorSize:44},null,color,cat.accent);
  box={x:60,y:850,w:1080,h:145,noteSize:48};e={note:omit==='note'?'':e.note};break;
 case 'film':
  head(65,65,90);art(ctx,'film',5,220,1190);originalFrame(ctx,img,e,[67,374,628,351],fallback,'#d6e7e6');
  box={x:720,y:385,w:320,h:340,titleSize:52,creatorSize:36,noteSize:44};break;
 case 'series':
  originalFrame(ctx,img,e,[50,40,1100,640],fallback,'#c5d9dc');head(60,735,90);
  originalCopy(ctx,{title:omit==='title'?'':e.title},{x:610,y:738,w:530,h:125,titleSize:72});
  box={x:60,y:842,w:1080,h:150,noteSize:46};e={note:omit==='note'?'':e.note};break;
 case 'show':
  head();originalFrame(ctx,img,e,[90,170,1010,568,3,18],fallback,'#bdd8ed');art(ctx,'cup',50,650,280,-3);
  box={x:390,y:785,w:770,h:210,titleSize:70,creatorSize:40,noteSize:48};break;
 case 'book':
  originalFrame(ctx,img,e,[55,70,475,695,-5,1],fallback,'#daccc6');art(ctx,'plant',350,630,255);
  head(635,110,85);box={x:635,y:335,w:520,h:635,titleSize:80,creatorSize:44,noteSize:46,creatorY:475,noteY:615};break;
 case 'essay':
  originalFrame(ctx,img,e,[718,128,380,590,5,1],fallback,'#e2dce9');head(75,160,75);
  box={x:80,y:380,w:575,h:560,titleSize:62,creatorSize:34,noteSize:34};break;
 case 'exhibit':case 'documentary':
  originalFrame(ctx,img,e,[60,80,520,840],fallback,id==='exhibit'?'#dad4c5':'#e1d5bf');head(635,155,65);
  box={x:640,y:385,w:490,h:550,titleSize:62,creatorSize:33,noteSize:33};break;
 case 'live':
  head();originalFrame(ctx,img,e,[85,260,1030,500,-3,15],fallback,'#385674');
  box={x:90,y:820,w:1020,h:160,titleSize:47,creatorSize:27,noteSize:29};break;
 case 'color':{
  const c=/^#[0-9a-f]{6}$/i.test(e.color)?e.color:'#69abd0';
  originalFrame(ctx,img,e,[0,-y,1200,height],fallback,c);
  if(img){ctx.fillStyle=c+'88';ctx.fillRect(0,-y,1200,height);}
  color=textContrast(c);originalHeading(ctx,{...cat,accent:color},80,105,78,color==='#fffdf1');
  box={x:90,y:660,w:1020,h:310,titleSize:70,creatorSize:34,noteSize:35};break;
 }
 case 'data':
  art(ctx,'cassette',80,205,1040,-3);head();
  [['听了',e.hours,'小时','#274fae'],['看了',e.watched,'部','#be4639'],['读了',e.read,'本','#65752f']].forEach(([label,value,unit,c],i)=>{
   const x=80+i*370;originalText(ctx,label,x,790,35);originalText(ctx,value!==undefined&&value!==''?String(value):'—',x,835,58,c);originalText(ctx,unit,x+245,860,33);
  });box={x:85,y:940,w:1030,h:50,noteSize:27};e={note:e.note};break;
 case 'recommend':
  originalFrame(ctx,img,e,[85,235,510,590,-4,12],fallback,'#d7d2bc');head(640,150,69);art(ctx,'sofa',740,690,385);
  box={x:645,y:365,w:480,h:320,titleSize:59,creatorSize:31,noteSize:32};break;
 default:
  head();originalFrame(ctx,img,e,[88,260,1020,510,-2,12],fallback,'#cbdfeb');art(ctx,'fan',975,765,160);
  box={x:85,y:850,w:835,h:135,titleSize:46,creatorSize:28,noteSize:29};
 }
 const plan=originalCopy(ctx,e,box,omit,color,dark?'#fffdf1':cat.accent);ctx.restore();return plan;
}
function originalCover(ctx){
 ctx.fillStyle='#fbfaf7';ctx.fillRect(0,0,1920,1080);ctx.drawImage(assets.paper,0,0,1920,1080);
 art(ctx,'fan',57,75,925);originalText(ctx,'2026',1060,230,190,'#263835',-3);
 originalText(ctx,'艺术总结',930,490,190,'#bf483a',-3);
}
export async function renderLandscape(cat,e,{width=1920}={}){
 await prepareRender(cat.name+Object.values(e).filter(v=>typeof v==='string'&&!v.startsWith('data:')).join(''));
 const cv=document.createElement('canvas');cv.width=width;cv.height=Math.round(width*9/16);const ctx=cv.getContext('2d');ctx.scale(width/1920,width/1920);
 originalScene(ctx,cat,e,e.image?await loadImage(e.image):null);return cv;
}
function originalCollectionSlots(count,footer=0){
 const margin=24,gap=16,w=1152,ratio=9/16,slots=[];let header=110,cover=false;
 if(count<=2){header=180;const h=w*ratio;for(let i=0;i<2;i++)slots.push({x:margin,y:header+i*(h+38),w,h});cover=count===1;}
 else if(count===3){header=80;const h=(1600-header-24-gap*2)/3,cw=h/ratio;for(let i=0;i<3;i++)slots.push({x:(1200-cw)/2,y:header+i*(h+gap),w:cw,h});}
 else if(count===4||count===5){cover=count===4;header=180;const h=w*ratio,cw=(w-gap)/2,ch=cw*ratio;slots.push({x:margin,y:header,w,h});for(let i=0;i<4;i++)slots.push({x:margin+(i%2)*(cw+gap),y:header+h+24+Math.floor(i/2)*(ch+24),w:cw,h:ch});}
 else if(count===6){
  const cw=(w-gap)/2,ch=(1600-header-24-gap*2)/3;
  for(let i=0;i<6;i++)slots.push({x:margin+(i%2)*(cw+gap),y:header+Math.floor(i/2)*(ch+gap),w:cw,h:ch,balanced:true});
 }else{
  const cols=count<=10?2:3,rows=Math.ceil(count/cols),cw=Math.min((w-gap*(cols-1))/cols,(1420-gap*(rows-1))/rows/ratio),ch=cw*ratio;
  const contentH=rows*ch+(rows-1)*gap;header=1600-24-contentH;
  for(let i=0;i<count;i++){const row=Math.floor(i/cols),n=Math.min(cols,count-row*cols),rowW=n*cw+(n-1)*gap;slots.push({x:(1200-rowW)/2+(i%cols)*(cw+gap),y:header+row*(ch+gap),w:cw,h:ch});}
 }
 if(footer){const scale=(1600-footer)/1600;slots.forEach(s=>{s.x=600+(s.x-600)*scale;s.y*=scale;s.w*=scale;s.h*=scale;});header*=scale;}
 return {slots,header,cover};
}
export async function renderOverview(selected,entries,{width=2400,footer=0}={}){
 let cats=CATEGORIES.filter(c=>selected.includes(c.id));
 const sixOrder=['album','film','series','podcast','book','show'];
 if(cats.length===6&&sixOrder.every(id=>selected.includes(id)))cats=sixOrder.map(id=>cats.find(c=>c.id===id));
 if(!cats.length)throw Error('请先选择内容。');
 await prepareRender('2026艺术总结'+cats.map(c=>c.name+Object.values(entries[c.id]||{}).filter(v=>typeof v==='string'&&!v.startsWith('data:')).join('')).join(''));
 const cv=document.createElement('canvas');cv.width=width;cv.height=Math.round(width*4/3);const ctx=cv.getContext('2d');ctx.scale(width/1200,width/1200);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
 ctx.fillStyle='#cfe0e9';ctx.fillRect(0,0,1200,1600);
 const layout=originalCollectionSlots(cats.length,footer),trace=[];
 if(layout.header>340){const h=layout.header-36;art(ctx,'fan',55,26,h*.88);originalText(ctx,'2026',Math.max(430,h*.9),h*.2,100,'#263835',-2);originalText(ctx,'艺术总结',Math.max(400,h*.88),h*.5,130,'#bf483a',-2);}
 else{const top=layout.header<100?14:26;originalText(ctx,'2026',30,top,63,'#263835');originalText(ctx,'艺术总结',215,top-8,72,'#bf483a');}
 for(let i=0;i<layout.slots.length;i++){
  const slot=layout.slots[i],isCover=layout.cover&&i===0,cat=cats[i-(layout.cover?1:0)];
  let e=cat?entries[cat.id]||{}:{};const img=e.image?await loadImage(e.image):null;
  ctx.save();ctx.translate(slot.x,slot.y);ctx.beginPath();ctx.rect(0,0,slot.w,slot.h);ctx.clip();
  let plan;
  if(slot.balanced){ctx.scale(slot.w/1200,slot.w/1200);plan=balancedCollectionScene(ctx,cat,e,img,slot.h*1200/slot.w);}
  else{ctx.scale(slot.w/1920,slot.h/1080);plan=isCover?(originalCover(ctx),null):originalScene(ctx,cat,e,img);}
  ctx.restore();
  trace.push({id:isCover?'cover':cat.id,slot,textScale:plan?.scale||1,usedHeight:slot.h});
 }
 cv.layoutReport=trace;return cv;
}
