// Six miniature landscapes, drawn for the collection.
function scene(i,night){
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const pal=night?[
['#061228','#1c4672','#86b6c9','#f5964c','#113653','#07182b'],
['#041d2c','#185762','#7ed9bb','#ee8754','#0d4849','#081e2b'],
['#0b0f2d','#33377e','#c19bda','#e78379','#242455','#0b1431'],
['#190c28','#683357','#faa466','#ef7741','#432139','#190f24'],
['#100b2a','#592952','#f58ca4','#f3925b','#422337','#160d26'],
['#08152e','#1c4458','#76bbba','#fe9b51','#13323d','#081b2b']][i]:[
['#114974','#81baca','#ffc482','#ff814b','#1c7791','#062f49'],
['#126454','#90c0a8','#f9dd92','#ed8149','#28836e','#103c3e'],
['#343c81','#9298d5','#ffd4b1','#df8067','#4954a0','#192757'],
['#a54927','#eb8859','#ffdc90','#bf533e','#a64535','#582d35'],
['#6a233a','#db6263','#ffbe83','#f19566','#9b3e51','#431f38'],
['#3a5468','#a3bdba','#ffe7ab','#f9b04b','#35655c','#143643']][i]
const [top,middle,low,accent,sea,ink]=pal, sand='#fff1be',id='s'+i;
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>'
const path=(d,c=ink)=>'<path d="'+d+'" fill="'+c+'"/>'
const pen=(d,c=ink,w=3)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
const disk=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const group=(x,y,s,str)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+str+'</g>'
const tower=(x,y,h,b)=>group(x,y,1,pen('M0 0L'+(b/2-4)+' -'+h+'h8L'+b+' 0Z',ink,5)+seq(7,j=>{let l=j*b/15,y=-h*j/7;return pen('M'+l+' '+y+'L'+(b-l-b/15)+' '+(y-h/7)+' M'+(b-l)+' '+y+'L'+(l+b/15)+' '+(y-h/7)+' M'+l+' '+y+'H'+(b-l),ink,2)})+rect(b/2-9,-h-5,18,5,ink)+disk(b/2,-h-9,3,'#ff541c'))
const rig=group(327,320,1,
 seq(4,j=>rect(j*63,0,13,66,ink)+rect(j*63,32,13,10,accent)+pen('M'+(j*63)+' 0l10 65',ink,3))+
 seq(3,j=>pen('M'+(j*63)+' 0l70 62m-66 0l58 -62',ink,6))+
 rect(-27,-12,252,20,ink)+rect(-31,-16,267,4,ink)+rect(-23,-45,87,30,ink)+rect(-22,-47,87,5,accent)+rect(-10,-77,49,29,ink)+rect(-17,-82,64,6,ink)+rect(16,-96,5,17,ink)+
 seq(6,j=>rect(-17+j*13,-38,7,6,sand))+seq(4,j=>rect(-6+j*11,-70,6,6,sand))+
 tower(76,-14,181,70)+rect(152,-50,56,40,ink)+rect(148,-52,66,5,accent)+
 pen('M-4 -82v-53m-8 14h17M35 -81v-26m30 88v-43h88v43m-124-24v-38L-66 -158l-6 6 95 98m-8-9 -87 -89v57m0 -56 93 57M191 -50v-45l79 -52 5 7 -81 62m78 -67v76M180 -51v-69l92 -25',ink,3)+pen('M-72 -97v10h5M272 -70v12h-6',ink,4)+
 seq(31,j=>rect(-24+j*8,-24,1.6,10,ink))+rect(-25,-24,252,2,ink)+seq(15,j=>rect(-10+j*15,-10,6,4,j%4?middle:sand)))
const heli=group(137,158,.58,path('M-77 -16L-34 -9 -15 -17H17Q44 -16 54 7Q54 21 20 21H-9L-35 3 -78 -9 -87 -29H-80Z')+rect(-7,-24,4,10,ink)+rect(-70,-26,129,3,ink)+path('M18 -12Q37 -12 46 4L22 2Z',low)+rect(-1,-11,16,13,low,2)+pen('M-16 18l-2 9m44 -8 2 8m-57 1h70l6 -4m-128 -46 10 19m-14 -5 18 -9',ink,3))
const yacht=(x,y,s)=>group(x,y,s,path('M-50 0H56L32 15H-33Z')+path('M0 -94L-39 -6H0Z',sand)+path('M6 -75L42 -8H6Z',accent)+rect(2,-98,2,98,ink))
const palm=(x,y,s)=>group(x,y,s,path('M-15 0Q19 -126 1 -190Q30 -125 3 0Z')+seq(11,j=>'<g transform="translate(3 -176) rotate('+(j*29-132)+')">'+path('M0 0Q52 -47 98 3Q63 -8 61 -2L56 -10L53 -3L45 -9L44 -3Q24 -9 0 0')+'</g>'))
const blocks=(x,y,s)=>group(x,y,s,seq(14,j=>{let h=30+(23*j)%96;return rect(j*24,-h,24,h,ink)+rect(j*24,-h,5,h,sea)+seq(4,k=>rect(j*24+10,-h+k*7+3,8,3,k%2?sand:middle))}))
const peaks=path('M0 368L57 287 83 297 147 211 239 317 347 188 387 233 412 225 562 355 700 251V440H0Z',sea)+path('M0 399L168 271 260 330 404 255 501 311 599 199 700 284V405H0Z')+path('M404 255L364 319 402 291 391 315 502 311Z',middle)
const architecture=[
rig+'<g class="heli">'+heli+'</g>',
peaks+group(210,337,1.2,rect(-68,-60,136,82,ink,12)+rect(-32,-78,64,24,ink,6)+disk(0,-22,35,middle)+disk(0,-22,30,top)+disk(0,-22,20,sea)+disk(-9,-30,9,sand)+rect(36,-50,19,8,sand,2)),
blocks(330,385,1)+group(440,370,1,rect(-38,-150,76,151,ink)+rect(-26,-181,53,32,ink)+rect(-14,-209,28,28,ink)+rect(-2,-288,4,84,ink)+seq(16,j=>rect(-28,-142+j*9,53,3,j%3?middle:sand)))+yacht(200,364,.95),
blocks(84,381,.66)+path('M0 388V360Q345 287 700 355V390Z',sea)+group(420,380,1,rect(-110,-77,220,79,ink)+rect(-96,-119,175,46,ink)+seq(7,j=>rect(-91+j*25,-110,12,27,low))+seq(5,j=>rect(-97+j*40,-65,22,66,sea,10))+rect(-84,-151,43,34,ink)+rect(-86,-157,47,6,ink)+rect(-80,-146,7,23,sand))+palm(585,379,.96),
blocks(65,383,.76)+blocks(351,383,.92)+group(457,384,1,path('M-34 0l1 -141 21 -22 12 -142 6 139 19 15 17 151Z')+seq(13,j=>rect(-26,-130+j*10,45,2,middle)))+yacht(302,383,1.15),
path('M0 402Q194 319 392 364T700 310V399Z',sea)+palm(511,376,1.25)+palm(620,358,.78)+group(255,368,1,rect(-69,-68,138,71,ink)+path('M-88 -68L0 -130 88 -68Z')+rect(-64,-62,44,38,sand)+rect(6,-64,39,66,top)+rect(22,-55,4,53,low)+rect(-44,-63,3,43,ink))
][i]
return '<svg aria-hidden="true" aria-label="'+['Offshore','Camera','City','Courtyard','Harbour','Home'][i]+'" class="land" viewBox="0 0 700 470" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sky'+id+'" x2="0" y2="1"><stop stop-color="'+top+'"/><stop offset=".45" stop-color="'+middle+'"/><stop offset=".81" stop-color="'+low+'"/><stop offset="1" stop-color="'+accent+'"/></linearGradient><filter id="grain'+id+'"><feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="3" stitchTiles="stitch"/></filter></defs>'+
rect(0,0,700,470,'url(#sky'+id+')')+(night?'<g fill="#ebf8ff">'+seq(75,j=>disk(12+((j*293)%680),10+((j*j*31)%227),.65+j%4*.4,j%4?'#d1e3f5':'#ffde99'))+'</g>'+disk(154,273,69,'#fcf7dc17')+disk(154,273,55,'#fcf7dc27')+disk(154,273,42,'#fcf7dc'):disk(160,292,40,sand))+
'<g fill="#fff4df" opacity="'+(night?.09:.34)+'" >'+seq(12,j=>rect((j*151)%810-40,75+(j*41)%240,30+(j*37)%200,2+j%4,'#fff3d1',3))+'</g>'+
seq(night?0:5,j=>group(493+j*27,98+Math.sin(j)*15,.62+j%3*.17,pen('M-14 0Q-4 1 0 7Q3 0 14 -3',ink,2.4)))+
path('M0 359L98 338 190 356 274 331 382 359 488 341 678 352 700 340V390H0Z',middle)+path('M0 368L138 355 315 372 551 345 700 364V400H0Z',sea)+architecture+
rect(0,380,700,90,sea)+seq(74,j=>rect((j*83)%760-60,381+j*67%89,18+j*137%97,1+j%4,j%3?ink:middle))+seq(25,j=>rect(154+41*Math.sin(j),381+j*3.5,110-j*3,1.6,j%3?sand:accent))+
(i===0?group(112,413,.9,path('M-80 -8h160L52 10H-58Z')+rect(-31,-24,44,20,ink)+rect(-23,-36,30,14,ink)+rect(-25,-27,34,3,sand)+rect(-15,-59,2,28,ink)+pen('M-60 -10v-7h34',ink,2)):'')+
'<rect width="100%" height="100%" filter="url(#grain'+id+')" opacity=".15" style="mix-blend-mode:soft-light"/></svg>'
}
