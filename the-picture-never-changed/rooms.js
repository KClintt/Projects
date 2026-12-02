'use strict';

function createRoomArt(context) {
  let g = context;

  function paintLayer(width, height, paint) {
    const layer = document.createElement('canvas');
    layer.width = width;
    layer.height = height;
    g = layer.getContext('2d');
    try {
      paint();
    } finally {
      g = context;
    }
    return layer;
  }

  function rect(x,y,w,h,color) {g.fillStyle=color;g.fillRect(Math.round(x),Math.round(y),w,h);}
  function shape(color,...points) {
    g.fillStyle=color;g.beginPath();g.moveTo(...points[0]);
    for(const point of points.slice(1))g.lineTo(...point);
    g.closePath();g.fill();
  }
  function oval(x,y,rx,ry,color) {
    g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();
  }
  function line(color,weight,...points) {
    g.strokeStyle=color;g.lineWidth=weight;g.lineCap='round';g.beginPath();g.moveTo(...points[0]);
    for(const point of points.slice(1))g.lineTo(...point);
    g.stroke();
  }
  function gradient(x,y,x2,y2,a,b) {
    const fill=g.createLinearGradient(x,y,x2,y2);
    fill.addColorStop(0,a);fill.addColorStop(1,b);return fill;
  }
  function windowArt(x,y,w,h,night,t) {
    rect(x-8,y-8,w+16,h+17,night?'#252c3b':'#78463e');
    g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
    rect(x,y,w,h,night?gradient(x,y,x,y+h,'#24354f','#526685'):gradient(x,y,x,y+h,'#be746b','#ffcb8b'));
    oval(x+w*.68,y+h*.37,night?10:21,night?10:21,night?'#d7dce4':'#ffdd96');
    for(let i=0;i<10;i++){
      const top=y+h*.73+(i*13%31);
      rect(x+i*w/10,top,w/10+1,h,night?'#30405a':'#996368');
      if(night)rect(x+i*w/10+4,top+7,3,3,i%3?'#c7a87d':'#6c8397');
    }
    if(night)for(let i=0;i<35;i++){
      const xx=x+(i*47%w), yy=y+(i*31+t*49)%h;
      line('#c2d7e354',1,[xx,yy],[xx-4,yy+13]);
    }
    g.restore();
    rect(x+w/2-2,y,4,h,night?'#313747':'#875a50');
    rect(x-10,y+h,w+20,6,night?'#586373':'#aa7460');
  }
  function plant(x,y,s=1) {
    g.save();g.translate(x,y);g.scale(s,s);
    line('#526348',3,[0,0],[1,-48]);line('#526348',2,[1,-18],[-12,-35]);
    oval(-12,-36,10,5,'#788466');oval(9,-42,10,5,'#8d956b');oval(-5,-52,7,5,'#a4a477');
    shape('#b66955',[-15,-4],[15,-4],[10,17],[-10,17]);
    rect(-16,-5,32,5,'#db9570');g.restore();
  }
  function chair(x,y,col='#9b5847') {
    line('#483038',5,[x-25,y],[x-28,y+61]);line('#483038',5,[x+25,y],[x+28,y+61]);
    rect(x-28,y-2,56,35,col);rect(x-22,y+7,44,14,'#412c3566');
    shape('#ad7056',[x-27,y+35],[x+27,y+35],[x+34,y+48],[x-35,y+48]);
    rect(x-35,y+48,69,5,'#593b38');
  }
  function person(x,y,{shirt,skin,hair,silly=false,reach=false,bob=0,size=1,style=0}) {
    g.save();g.translate(Math.round(x),Math.round(y+bob));g.scale(size,size);
    oval(0,63,21,5,'#32253055');
    line('#443544',10,[-8,34],[-10,56],[-16,60]);line('#443544',10,[8,34],[11,54],[17,58]);
    shape(shirt,[-13,1],[13,1],[18,11],[15,39],[-16,39],[-18,12]);
    line(shirt,8,[-12,9],[-21,23],[-24,reach?2:27]);line(skin,6,[-23,reach?0:26],[-25,reach?-8:30]);
    line(shirt,8,[13,9],[22,21],[25,silly?1:26]);line(skin,6,[24,silly?0:25],[25,silly?-7:29]);
    rect(-4,-4,8,9,skin);
    oval(0,-16,18,18,hair);
    oval(-14,-13,5,6,skin);oval(14,-13,5,6,skin);oval(0,-14,15,16,skin);
    if(style===1){
      for(let i=0;i<7;i++)oval(-15+i*5,-25-(i%3),6,7,hair);
    }else{
      shape(hair,[-17,-15],[-18,-25],[-10,-34],[7,-35],[17,-27],[16,-20],[1,-24],[-8,-19],[-13,-15]);
      if(style===2)oval(12,-31,7,9,hair);
    }
    rect(-7,-17,3,3,'#352831');rect(5,-17,3,silly?1:3,'#352831');
    if(silly){oval(1,-8,6,4,'#512e36');oval(3,-5,3,3,'#e18484');}
    else shape('#633844',[-5,-9],[6,-9],[3,-5],[-2,-5]);
    rect(-12,-11,4,2,'#af525445');rect(9,-11,4,2,'#af525445');
    g.restore();
  }
  const family = [
    {shirt:'#43867d',skin:'#bd7956',hair:'#342735',style:1},
    {shirt:'#d08553',skin:'#e2a575',hair:'#53313c',style:2},
    {shirt:'#9c667d',skin:'#8f523f',hair:'#2f2632',style:1},
    {shirt:'#c45f59',skin:'#cd8a62',hair:'#412f38'},
    {shirt:'#be9b5a',skin:'#a9694d',hair:'#3e2a33',style:2}
  ];
  function dish(x,y,food) {
    oval(x,y,15,6,'#56353350');oval(x,y-2,14,5,'#f4dbc0');oval(x,y-3,8,3,food);
  }
  function cameraArt(x,y) {
    paperPiece('#35494a', [x,y+3], [x+50,y], [x+60,y+9], [x+59,y+28], [x+4,y+29]);
    shape('#142326', [x+6,y+8], [x+41,y+6], [x+41,y+23], [x+7,y+24]);
    shape('#688183', [x+9,y+10], [x+38,y+8], [x+38,y+20], [x+9,y+21]);
    oval(x+50,y+16,4,4,'#a5b9ab');
    line('#afbcaf',1,[x+10,y+4],[x+24,y+3]);
  }
  function paperPiece(color, ...points) {
    shape('#33251b38', ...points.map(([x, y]) => [x + 2, y + 3]));
    shape(color, ...points);
    line('#fff0c95c', 1, points[0], points[1]);
  }

  function makePaperGrain() {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 128;
    const ink = tile.getContext('2d');
    let seed = 31;
    function next() {
      seed = (seed * 48271) % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < 2200; i++) {
      ink.fillStyle = next() < .5 ? '#42271626' : '#fff2ce37';
      ink.fillRect(Math.floor(next() * 128), Math.floor(next() * 128), next() < .2 ? 2 : 1, 1);
    }
    return g.createPattern(tile, 'repeat');
  }

  const paperGrain = makePaperGrain();
  const childhoodBackdrop = paintLayer(720, 400, () => {
    rect(0, 0, 720, 400, '#e0bd8e');
    paperPiece('#edcea3', [-4, 2], [254, -3], [247, 205], [0, 217]);
    paperPiece('#d7ad7d', [246, -3], [498, 2], [501, 217], [249, 211]);
    paperPiece('#ecc399', [498, 0], [721, -3], [721, 220], [501, 210]);
    paperPiece('#bc8151', [-6, 215], [168, 211], [392, 217], [567, 214], [726, 219], [726, 404], [-6, 404]);
    paperPiece('#cc9864', [-6, 253], [175, 249], [360, 258], [553, 251], [724, 255], [724, 289], [359, 294], [0, 287]);
    paperPiece('#ce9460', [-6, 332], [209, 329], [362, 338], [567, 333], [726, 336], [726, 372], [358, 379], [-6, 369]);
    paperPiece('#835544', [-4, 205], [251, 207], [494, 205], [725, 209], [725, 218], [475, 215], [243, 217], [-4, 214]);
    windowArt(37,34,167,125,false,0);
    paperPiece('#edbd6966', [52,151], [191,152], [380,404], [115,404]);

    // The curtains are separate pieces so the folds have visible edges.
    line('#594238', 5, [22, 24], [215, 23]);
    paperPiece('#326b70', [26,27], [57,26], [51,82], [45,124], [56,168], [21,180], [25,103]);
    paperPiece('#46868a', [34,28], [43,28], [39,101], [35,162], [29,168]);
    paperPiece('#326b70', [185,27], [211,26], [217,98], [220,172], [184,165], [196,118]);
    paperPiece('#46868a', [194,27], [204,27], [204,106], [210,159], [201,154]);
    paperPiece('#ddbf8c', [269,100], [310,97], [314,133], [272,138]);
    paperPiece('#f3dcb0', [274,105], [306,102], [309,129], [276,132]);
    shape('#bf6c4d',[280,118],[291,110],[302,116],[298,116],[299,124],[284,125],[283,118]);
  });
  // Blur the group once. The whole paper piece can still sway in the room.
  const blurryGroup = paintLayer(128, 121, () => {
    g.translate(-382, -88);
    g.filter = 'blur(1.15px)';
    person(404,133,{...family[3],size:.9,reach:true});
    person(440,130,{...family[2],size:1.01});
    person(473,138,{...family[1],silly:true,size:.88});
  });
  function childhood(t) {
    g.drawImage(childhoodBackdrop, 0, 0);
    line('#74494a',2,[227,48],[285,61],[346,64],[402,60],[472,40]);
    ['#e8b86c','#808b76','#be7266','#e4ae79','#9a566a'].forEach((c,i)=>{
      const x=233+i*48,y=[50,59,64,62,51][i];paperPiece(c,[x,y],[x+23,y+4],[x+12,y+24]);
    });
    rect(525,40,163,89,'#466667');rect(530,45,153,80,'#7b9790');
    for(const x of [537,587,637]) {
      rect(x,52,43,66,'#60827c');rect(x+4,56,35,56,'#86a19a');rect(x+28,84,4,10,'#425952');
    }
    rect(513,157,194,57,'#4e6767');rect(511,151,200,9,'#e2b693');
    for(let i=0;i<5;i++){rect(520+i*37,165,34,43,'#668585');rect(529+i*37,171,15,2,'#4b4147');}
    rect(646,136,32,15,'#d3a883');oval(662,136,15,4,'#f2d1a2');rect(651,131,22,3,'#e5c29a');
    const bob=(i)=>Math.round(Math.sin(t*2.3+i)*2);
    person(567,124,{...family[4],reach:true,bob:bob(0),size:.94});
    person(603,127,{...family[0],silly:true,bob:bob(3),size:.89});
    if(Math.sin(t*2)>-.4) {
      line('#ffe5b5',2,[617,97],[624,91]);line('#ffe5b5',2,[625,106],[634,105]);
    }
    oval(368,324,113,31,'#794c4b');oval(368,324,104,26,'#c18c68');oval(368,324,86,18,'#985b58');
    paperPiece('#764748',[277,178],[492,172],[502,185],[500,232],[279,234]);
    paperPiece('#9d5744',[289,184],[487,179],[491,225],[290,231]);
    rect(270,211,238,30,'#874f50');rect(283,214,212,15,'#be694e');
    oval(281,207,12,21,'#bc6a50');oval(497,208,12,21,'#bc6a50');
    rect(316,189,33,23,'#d8a574');rect(356,189,34,22,'#d5a777');
    const groupMove=Math.round(Math.sin(t*4)*6);
    g.drawImage(blurryGroup, 382 + groupMove, 88);
    person(354,275,{...family[0],silly:true,reach:true,bob:bob(2),size:1.11});
    line('#efd18d',2,[323,242],[316,235]);line('#efd18d',2,[380,242],[387,236]);
    oval(143,299,112,24,'#6d45475c');
    chair(88,213);chair(180,203);
    person(98,196,{...family[2],bob:bob(0)});
    person(147,197,{...family[1],bob:bob(4)});
    person(205,210,{...family[4],bob:bob(1),size:.9});
    line('#623e39',10,[62,247],[52,297]);line('#623e39',10,[221,249],[228,298]);
    oval(143,245,106,23,'#79463d');
    paperPiece('#e4aa59',[37,236],[51,224],[101,215],[157,214],[220,220],[247,232],[244,244],[211,255],[150,262],[87,257],[53,250]);
    paperPiece('#c76b50',[105,219],[132,216],[177,257],[151,262]);
    dish(86,239,'#916e4d');dish(127,227,'#ac5b49');dish(166,244,'#8b8e58');dish(205,232,'#bd744f');
    rect(140,224,8,11,'#a7554f');rect(184,233,8,11,'#995d50');
    rect(135,248,19,4,'#eed2ab');
    oval(615,346,67,10,'#69484665');chair(620,253,'#307073');
    plant(690,243,1.16);
    paperPiece('#ecdbb1',[569,334],[578,332],[585,337],[576,341]);
    rect(5,173,29,42,'#704a48');plant(19,174,.75);
    if (paperGrain) rect(0, 0, 720, 400, paperGrain);
  }
  function later(t,adult,unpacking) {
    rect(0, 0, 720, 400, adult ? '#3c4c62' : '#a78488');
    paperPiece(adult ? '#506276' : '#b99593', [-4, -2], [366, 0], [358, 215], [-4, 220]);
    paperPiece(adult ? '#455569' : '#a07e88', [363, -2], [723, 0], [723, 220], [355, 215]);
    paperPiece(adult ? '#606070' : '#906b67', [-4, 211], [254, 216], [495, 210], [724, 216], [724, 402], [-4, 402]);
    paperPiece(adult ? '#6f6e79' : '#a77b70', [-4, 278], [197, 272], [457, 282], [724, 275], [724, 303], [459, 309], [195, 301], [-4, 307]);
    paperPiece(adult ? '#6a6977' : '#a17870', [-4, 357], [203, 351], [477, 360], [724, 355], [724, 386], [475, 389], [205, 382], [-4, 388]);
    windowArt(adult?428:64,33,adult?211:165,133,adult,t);
    if(adult){
      shape('#83a3bc1c',[426,167],[643,167],[704,400],[343,400]);
      rect(1,151,142,65,'#3b4253');rect(10,160,125,46,'#303647');
      for(let i=0;i<8;i++)rect(17+i*13,171+(i%3)*6,10,35-(i%3)*6,['#765966','#a88a73','#576a77'][i%3]);
      rect(180,210,14,89,'#58444c');rect(384,210,13,89,'#58444c');
      paperPiece('#9f765f',[165,200],[191,195],[401,197],[410,207],[397,213],[168,211]);
      shape('#f4b96d32',[225,134],[275,134],[376,199],[175,199]);
      line('#cc9b71',5,[266,126],[286,157],[278,194]);oval(277,197,21,4,'#735648');
      paperPiece('#d09c6d',[237,112],[258,104],[282,133],[218,135]);
      oval(251,134,31,4,'#ffe0a1');
      plant(624,161,.72);
      rect(617,230,103,64,'#434353');rect(607,221,113,12,'#6e6571');
      rect(653,196,43,25,'#9c7f7d');rect(650,194,48,5,'#be9a8b');
      oval(446,333,173,42,'#3d3f5266');oval(446,328,150,35,'#616579');
      for(const y of [316,323,330,337,344])line('#8c8d9b55',1,[357,y],[536,y]);
      if(unpacking){
        rect(290,267,108,64,'#886c61');paperPiece('#b2997d',[283,250],[371,248],[404,270],[289,272]);
        rect(333,271,19,60,'#b99a7c');cameraArt(299,247);
        rect(77,247,101,57,'#947561');rect(116,247,16,57,'#b29676');rect(75,244,108,7,'#ab8870');
      }else{
        cameraArt(300,179);rect(359,180,13,20,'#aa8a82');oval(365,180,7,2,'#dab8a0');
      }
      chair(527,236,'#676276');
    }else{
      shape('#ffc69428',[65,165],[220,165],[407,399],[151,399]);
      rect(295,76,174,8,'#513a54');rect(295,133,174,8,'#513a54');
      cameraArt(367,112);
      for(let i=0;i<6;i++)rect(306+i*10,109-(i%3)*4,8,24+(i%3)*4,['#d6aa83','#a76d7b','#787f8c'][i%3]);
      rect(298,70,13,6,'#ad7b72');plant(405,60,.74);
      rect(501,155,207,81,'#624758');rect(499,152,215,17,'#a68188');
      paperPiece('#c798a0',[488,181],[535,175],[586,179],[719,175],[721,222],[516,226],[491,220]);
      paperPiece('#637785',[582,180],[625,176],[722,175],[722,225],[584,227],[579,211]);
      for(let i=0;i<6;i++)rect(583+i*23,182,2,39,'#8192a0');
      rect(526,170,48,17,'#d8afb0');
      rect(60,181,164,13,'#9a6e69');rect(66,194,10,75,'#664759');rect(204,194,10,75,'#664759');
      rect(99,170,48,9,'#c3a0a6');rect(104,165,45,5,'#805e77');
      paperPiece('#c4a07d',[181,318],[217,296],[306,285],[404,298],[434,319],[410,343],[327,355],[231,347]);
      paperPiece('#947985',[201,317],[239,305],[309,296],[392,304],[417,319],[390,337],[323,346],[246,338]);
      line('#b88fa0',2,[220,315],[397,315]);line('#b88fa0',2,[214,326],[407,326]);
      rect(181,270,44,46,'#445466');oval(203,270,22,14,'#556e82');rect(187,290,32,19,'#6d8794');rect(189,298,28,2,'#364b62');
      rect(548,67,68,53,'#72516a');rect(552,71,60,45,'#d19d90');shape('#8d7188',[554,104],[576,79],[587,98],[596,86],[611,105],[611,115],[554,115]);
    }
    if (paperGrain) rect(0, 0, 720, 400, paperGrain);
  }

  return {childhood, later};
}
