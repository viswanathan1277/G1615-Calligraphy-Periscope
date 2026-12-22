export const W=960,H=540,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const LEVELS=[
{name:'01 / The Quiet Atelier',time:120,player:{x:90,y:430},gates:[{x:330,y:430,angle:-.48,gap:115},{x:610,y:430,angle:.38,gap:110}],sentries:[{x:330,y:250,range:95,speed:1.0,phase:0,r:18},{x:610,y:250,range:85,speed:.85,phase:2,r:18}],spills:[],battery:100},
{name:'02 / The Blotted Archive',time:145,player:{x:90,y:430},gates:[{x:270,y:430,angle:-.55,gap:105},{x:500,y:430,angle:.35,gap:100},{x:735,y:430,angle:-.12,gap:105}],sentries:[{x:270,y:240,range:105,speed:1.4,phase:0,r:18},{x:500,y:250,range:100,speed:1.2,phase:1.5,r:18},{x:735,y:235,range:110,speed:1.55,phase:3,r:18}],spills:[{x:390,y:425,r:26,phase:0},{x:650,y:425,r:30,phase:2}],battery:100}
];