var ju=Object.defineProperty;var Zu=(i,e,t)=>e in i?ju(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ae=(i,e,t)=>Zu(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="175",$u=0,bc=1,Ju=2,ql=1,Qu=2,On=3,ai=0,Dt=1,qt=2,qn=0,$i=1,Ei=2,Sc=3,wc=4,eh=5,_i=100,th=101,nh=102,ih=103,rh=104,sh=200,oh=201,ah=202,ch=203,jo=204,Zo=205,lh=206,uh=207,hh=208,fh=209,dh=210,ph=211,mh=212,gh=213,vh=214,$o=0,Jo=1,Qo=2,nr=3,ea=4,ta=5,na=6,ia=7,Xl=0,xh=1,_h=2,oi=0,yh=1,Mh=2,bh=3,Sh=4,wh=5,Eh=6,Th=7,Yl=300,ir=301,rr=302,ra=303,sa=304,Ks=306,ci=1e3,Mi=1001,oa=1002,sn=1003,Ah=1004,Jr=1005,Kt=1006,oo=1007,An=1008,Kn=1009,Kl=1010,jl=1011,Or=1012,Ha=1013,jn=1014,Rn=1015,Pn=1016,Wa=1017,qa=1018,Br=1020,Zl=35902,$l=1021,Jl=1022,_n=1023,Ql=1024,eu=1025,kr=1026,Vr=1027,js=1028,Xa=1029,tu=1030,Ya=1031,Ka=1033,Rs=33776,Cs=33777,Ps=33778,Ds=33779,aa=35840,ca=35841,la=35842,ua=35843,ha=36196,fa=37492,da=37496,pa=37808,ma=37809,ga=37810,va=37811,xa=37812,_a=37813,ya=37814,Ma=37815,ba=37816,Sa=37817,wa=37818,Ea=37819,Ta=37820,Aa=37821,Ls=36492,Ra=36494,Ca=36495,nu=36283,Pa=36284,Da=36285,La=36286,Rh=3200,Ch=3201,Ph=0,Dh=1,ri="",tn="srgb",sr="srgb-linear",Bs="linear",rt="srgb",Pi=7680,Ec=519,Lh=512,Ih=513,Uh=514,ja=515,Nh=516,Fh=517,zh=518,Oh=519,Tc=35044,Ac="300 es",Gn=2e3,ks=2001;class ur{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Rc=1234567;const Dr=Math.PI/180,or=180/Math.PI;function Ai(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Za(i,e){return(i%e+e)%e}function Bh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function kh(i,e,t){return i!==e?(t-i)/(e-i):0}function Lr(i,e,t){return(1-t)*i+t*e}function Vh(i,e,t,n){return Lr(i,e,1-Math.exp(-t*n))}function Gh(i,e=1){return e-Math.abs(Za(i,e*2)-e)}function Hh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function qh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xh(i,e){return i+Math.random()*(e-i)}function Yh(i){return i*(.5-Math.random())}function Kh(i){i!==void 0&&(Rc=i);let e=Rc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jh(i){return i*Dr}function Zh(i){return i*or}function $h(i){return(i&i-1)===0&&i!==0}function Jh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ef(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Bn={DEG2RAD:Dr,RAD2DEG:or,generateUUID:Ai,clamp:He,euclideanModulo:Za,mapLinear:Bh,inverseLerp:kh,lerp:Lr,damp:Vh,pingpong:Gh,smoothstep:Hh,smootherstep:Wh,randInt:qh,randFloat:Xh,randFloatSpread:Yh,seededRandom:Kh,degToRad:jh,radToDeg:Zh,isPowerOfTwo:$h,ceilPowerOfTwo:Jh,floorPowerOfTwo:Qh,setQuaternionFromProperEuler:ef,normalize:Vt,denormalize:Yi};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ve{constructor(e,t,n,r,s,o,a,c,l){Ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=r[0],m=r[3],p=r[6],y=r[1],_=r[4],x=r[7],R=r[2],w=r[5],A=r[8];return s[0]=o*v+a*y+c*R,s[3]=o*m+a*_+c*w,s[6]=o*p+a*x+c*A,s[1]=l*v+h*y+u*R,s[4]=l*m+h*_+u*w,s[7]=l*p+h*x+u*A,s[2]=f*v+d*y+g*R,s[5]=f*m+d*_+g*w,s[8]=f*p+d*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ao.makeScale(e,t)),this}rotate(e){return this.premultiply(ao.makeRotation(-e)),this}translate(e,t){return this.premultiply(ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new Ve;function iu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){const i=Vs("canvas");return i.style.display="block",i}const Cc={};function Is(i){i in Cc||(Cc[i]=!0,console.warn(i))}function nf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function rf(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pc=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function of(){const i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===rt&&(r.r=Xn(r.r),r.g=Xn(r.g),r.b=Xn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(r.r=Ji(r.r),r.g=Ji(r.g),r.b=Ji(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ri?Bs:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:e,whitePoint:n,transfer:Bs,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:Pc,fromXYZ:Dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const Qe=of();function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Di;class af{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Di===void 0&&(Di=Vs("canvas")),Di.width=e.width,Di.height=e.height;const r=Di.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Di}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Xn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xn(t[n]/255)*255):t[n]=Xn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cf=0;class $a{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(co(r[o].image)):s.push(co(r[o]))}else s=co(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lf=0;class Lt extends ur{constructor(e=Lt.DEFAULT_IMAGE,t=Lt.DEFAULT_MAPPING,n=Mi,r=Mi,s=Kt,o=An,a=_n,c=Kn,l=Lt.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ai(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ci:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ci:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Yl;Lt.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,n=0,r=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(d+1)/2,R=(p+1)/2,w=(h+f)/4,A=(u+v)/4,C=(g+m)/4;return _>x&&_>R?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=w/n,s=A/n):x>R?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=w/r,s=C/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=A/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends ur{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Lt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class St extends uf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ru extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class su extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yn{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3];const f=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==g){let m=1-a;const p=c*f+l*d+h*g+u*v,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const R=Math.sqrt(_),w=Math.atan2(R,p*y);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}const x=a*y;if(c=c*m+f*x,l=l*m+d*x,h=h*m+g*x,u=u*m+v*x,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lo.copy(this).projectOnVector(e),this.sub(lo)}reflect(e){return this.sub(lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new D,Lc=new Yn;class Yt{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,dn):dn.fromBufferAttribute(s,o),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qr.copy(n.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),es.subVectors(this.max,xr),Li.subVectors(e.a,xr),Ii.subVectors(e.b,xr),Ui.subVectors(e.c,xr),Zn.subVectors(Ii,Li),$n.subVectors(Ui,Ii),hi.subVectors(Li,Ui);let t=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-hi.z,hi.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,hi.z,0,-hi.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-hi.y,hi.x,0];return!uo(t,Li,Ii,Ui,es)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,Li,Ii,Ui,es))?!1:(ts.crossVectors(Zn,$n),t=[ts.x,ts.y,ts.z],uo(t,Li,Ii,Ui,es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const In=[new D,new D,new D,new D,new D,new D,new D,new D],dn=new D,Qr=new Yt,Li=new D,Ii=new D,Ui=new D,Zn=new D,$n=new D,hi=new D,xr=new D,es=new D,ts=new D,fi=new D;function uo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){fi.fromArray(i,s);const a=r.x*Math.abs(fi.x)+r.y*Math.abs(fi.y)+r.z*Math.abs(fi.z),c=e.dot(fi),l=t.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const hf=new Yt,_r=new D,ho=new D;class hr{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):hf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);const t=_r.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(_r,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(ho)),this.expandByPoint(_r.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new D,fo=new D,ns=new D,Jn=new D,po=new D,is=new D,mo=new D;class Ja{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fo.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(fo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ns),a=Jn.dot(this.direction),c=-Jn.dot(ns),l=Jn.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=s*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fo).addScaledVector(ns,f),d}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const n=Un.dot(this.direction),r=Un.dot(Un)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,r,s){po.subVectors(t,e),is.subVectors(n,e),mo.crossVectors(po,is);let o=this.direction.dot(mo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);const c=a*this.direction.dot(is.crossVectors(Jn,is));if(c<0)return null;const l=a*this.direction.dot(po.cross(Jn));if(l<0||c+l>o)return null;const h=-a*Jn.dot(mo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,m){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,m)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,g,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ni.setFromMatrixColumn(e,0).length(),s=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f+v*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,g=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-v*u}else if(e.order==="XZY"){const f=o*c,d=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,df)}lookAt(e,t,n){const r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Qn.crossVectors(n,Jt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Qn.crossVectors(n,Jt)),Qn.normalize(),rs.crossVectors(Jt,Qn),r[0]=Qn.x,r[4]=rs.x,r[8]=Jt.x,r[1]=Qn.y,r[5]=rs.y,r[9]=Jt.y,r[2]=Qn.z,r[6]=rs.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],_=n[7],x=n[11],R=n[15],w=r[0],A=r[4],C=r[8],M=r[12],b=r[1],P=r[5],I=r[9],F=r[13],V=r[2],Y=r[6],B=r[10],ee=r[14],k=r[3],se=r[7],he=r[11],ye=r[15];return s[0]=o*w+a*b+c*V+l*k,s[4]=o*A+a*P+c*Y+l*se,s[8]=o*C+a*I+c*B+l*he,s[12]=o*M+a*F+c*ee+l*ye,s[1]=h*w+u*b+f*V+d*k,s[5]=h*A+u*P+f*Y+d*se,s[9]=h*C+u*I+f*B+d*he,s[13]=h*M+u*F+f*ee+d*ye,s[2]=g*w+v*b+m*V+p*k,s[6]=g*A+v*P+m*Y+p*se,s[10]=g*C+v*I+m*B+p*he,s[14]=g*M+v*F+m*ee+p*ye,s[3]=y*w+_*b+x*V+R*k,s[7]=y*A+_*P+x*Y+R*se,s[11]=y*C+_*I+x*B+R*he,s[15]=y*M+_*F+x*ee+R*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+m*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=u*m*l-v*f*l+v*c*d-a*m*d-u*c*p+a*f*p,_=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,x=h*v*l-g*u*l+g*a*d-o*v*d-h*a*p+o*u*p,R=g*u*c-h*v*c-g*a*f+o*v*f+h*a*m-o*u*m,w=t*y+n*_+r*x+s*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=y*A,e[1]=(v*f*s-u*m*s-v*r*d+n*m*d+u*r*p-n*f*p)*A,e[2]=(a*m*s-v*c*s+v*r*l-n*m*l-a*r*p+n*c*p)*A,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*A,e[4]=_*A,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*A,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*A,e[8]=x*A,e[9]=(g*u*s-h*v*s-g*n*d+t*v*d+h*n*p-t*u*p)*A,e[10]=(o*v*s-g*a*s+g*n*l-t*v*l-o*n*p+t*a*p)*A,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=R*A,e[13]=(h*v*r-g*u*r+g*n*f-t*v*f-h*n*m+t*u*m)*A,e[14]=(g*a*r-o*v*r-g*n*c+t*v*c+o*n*m-t*a*m)*A,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,g=s*u,v=o*h,m=o*u,p=a*u,y=c*l,_=c*h,x=c*u,R=n.x,w=n.y,A=n.z;return r[0]=(1-(v+p))*R,r[1]=(d+x)*R,r[2]=(g-_)*R,r[3]=0,r[4]=(d-x)*w,r[5]=(1-(f+p))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+_)*A,r[9]=(m-y)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ni.set(r[0],r[1],r[2]).length();const o=Ni.set(r[4],r[5],r[6]).length(),a=Ni.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],pn.copy(this);const l=1/s,h=1/o,u=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Gn){const c=this.elements,l=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r);let d,g;if(a===Gn)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ks)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Gn){const c=this.elements,l=1/(t-e),h=1/(n-r),u=1/(o-s),f=(t+e)*l,d=(n+r)*h;let g,v;if(a===Gn)g=(o+s)*u,v=-2*u;else if(a===ks)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new D,pn=new Ke,ff=new D(0,0,0),df=new D(1,1,1),Qn=new D,rs=new D,Jt=new D,Ic=new Ke,Uc=new Yn;class Cn{constructor(e=0,t=0,n=0,r=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ic.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ic,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Qa{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pf=0;const Nc=new D,Fi=new Yn,Nn=new Ke,ss=new D,yr=new D,mf=new D,gf=new Yn,Fc=new D(1,0,0),zc=new D(0,1,0),Oc=new D(0,0,1),Bc={type:"added"},vf={type:"removed"},zi={type:"childadded",child:null},go={type:"childremoved",child:null};class Mt extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new D,t=new Cn,n=new Yn,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ve}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(Fc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(Oc,e)}translateOnAxis(e,t){return Nc.copy(e).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(Oc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ss.copy(e):ss.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(yr,ss,this.up):Nn.lookAt(ss,yr,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Fi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bc),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vf),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,mf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,gf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Mt.DEFAULT_UP=new D(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new D,Fn=new D,vo=new D,zn=new D,Oi=new D,Bi=new D,kc=new D,xo=new D,_o=new D,yo=new D,Mo=new st,bo=new st,So=new st;class xn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),mn.subVectors(e,t),r.cross(mn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){mn.subVectors(r,t),Fn.subVectors(n,t),vo.subVectors(e,t);const o=mn.dot(mn),a=mn.dot(Fn),c=mn.dot(vo),l=Fn.dot(Fn),h=Fn.dot(vo),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Mo.setScalar(0),bo.setScalar(0),So.setScalar(0),Mo.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Mo,s.x),o.addScaledVector(bo,s.y),o.addScaledVector(So,s.z),o}static isFrontFacing(e,t,n,r){return mn.subVectors(n,t),Fn.subVectors(e,t),mn.cross(Fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),mn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Oi.subVectors(r,n),Bi.subVectors(s,n),xo.subVectors(e,n);const c=Oi.dot(xo),l=Bi.dot(xo);if(c<=0&&l<=0)return t.copy(n);_o.subVectors(e,r);const h=Oi.dot(_o),u=Bi.dot(_o);if(h>=0&&u<=h)return t.copy(r);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Oi,o);yo.subVectors(e,s);const d=Oi.dot(yo),g=Bi.dot(yo);if(g>=0&&d<=g)return t.copy(s);const v=d*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Bi,a);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return kc.subVectors(s,r),a=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(kc,a);const p=1/(m+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Oi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},os={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Qe.workingColorSpace){if(e=Za(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=wo(o,s,e+1/3),this.g=wo(o,s,e),this.b=wo(o,s,e-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,t=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){const n=ou[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return Qe.fromWorkingColorSpace(Nt.copy(this),e),Math.round(He(Nt.r*255,0,255))*65536+Math.round(He(Nt.g*255,0,255))*256+Math.round(He(Nt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Nt.copy(this),t);const n=Nt.r,r=Nt.g,s=Nt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=tn){Qe.fromWorkingColorSpace(Nt.copy(this),e);const t=Nt.r,n=Nt.g,r=Nt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(os);const n=Lr(ei.h,os.h,t),r=Lr(ei.s,os.s,t),s=Lr(ei.l,os.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nt=new Ye;Ye.NAMES=ou;let xf=0;class Kr extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=$i,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Zo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ec extends Kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kn=_f();function _f(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}const s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function yf(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=He(i,-65504,65504),kn.floatView[0]=i;const e=kn.uint32View[0],t=e>>23&511;return kn.baseTable[t]+((e&8388607)>>kn.shiftTable[t])}function Mf(i){const e=i>>10;return kn.uint32View[0]=kn.mantissaTable[kn.offsetTable[e]+(i&1023)]+kn.exponentTable[e],kn.floatView[0]}class bf{static toHalfFloat(e){return yf(e)}static fromHalfFloat(e){return Mf(e)}}const yt=new D,as=new ue;let Sf=0;class Bt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)as.fromBufferAttribute(this,t),as.applyMatrix3(e),this.setXY(t,as.x,as.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tc&&(e.usage=this.usage),e}}class au extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class cu extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class De extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let wf=0;const cn=new Ke,Eo=new Mt,ki=new D,Qt=new Yt,Mr=new Yt,Tt=new D;class ct extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?cu:au)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(Qt.min,Mr.min),Qt.expandByPoint(Tt),Tt.addVectors(Qt.max,Mr.max),Qt.expandByPoint(Tt)):(Qt.expandByPoint(Mr.min),Qt.expandByPoint(Mr.max))}Qt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Tt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Tt.fromBufferAttribute(a,l),c&&(ki.fromBufferAttribute(e,l),Tt.add(ki)),r=Math.max(r,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new D,c[C]=new D;const l=new D,h=new D,u=new D,f=new ue,d=new ue,g=new ue,v=new D,m=new D;function p(C,M,b){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(v),a[M].add(v),a[b].add(v),c[C].add(m),c[M].add(m),c[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,M=y.length;C<M;++C){const b=y[C],P=b.start,I=b.count;for(let F=P,V=P+I;F<V;F+=3)p(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const _=new D,x=new D,R=new D,w=new D;function A(C){R.fromBufferAttribute(r,C),w.copy(R);const M=a[C];_.copy(M),_.sub(R.multiplyScalar(R.dot(M))).normalize(),x.crossVectors(w,M);const P=x.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,M=y.length;C<M;++C){const b=y[C],P=b.start,I=b.count;for(let F=P,V=P+I;F<V;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new Bt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ct,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=e(c,n);t.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(t))}const s=e.morphAttributes;for(const l in s){const h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Vc=new Ke,di=new Ja,cs=new hr,Gc=new D,ls=new D,us=new D,hs=new D,To=new D,fs=new D,Hc=new D,ds=new D;class vt extends Mt{constructor(e=new ct,t=new ec){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){fs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],u=s[c];h!==0&&(To.fromBufferAttribute(u,e),o?fs.addScaledVector(To,h):fs.addScaledVector(To.sub(t),h))}t.add(fs)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(s),di.copy(e.ray).recast(e.near),!(cs.containsPoint(di.origin)===!1&&(di.intersectSphere(cs,Gc)===null||di.origin.distanceToSquared(Gc)>(e.far-e.near)**2))&&(Vc.copy(s).invert(),di.copy(e.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,R=_;x<R;x+=3){const w=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);r=ps(this,p,e,n,l,h,u,w,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);r=ps(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,R=_;x<R;x+=3){const w=x,A=x+1,C=x+2;r=ps(this,p,e,n,l,h,u,w,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const y=m,_=m+1,x=m+2;r=ps(this,o,e,n,l,h,u,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Ef(i,e,t,n,r,s,o,a){let c;if(e.side===Dt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===ai,a),c===null)return null;ds.copy(a),ds.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(ds);return l<t.near||l>t.far?null:{distance:l,point:ds.clone(),object:i}}function ps(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,ls),i.getVertexPosition(c,us),i.getVertexPosition(l,hs);const h=Ef(i,e,t,n,ls,us,hs,Hc);if(h){const u=new D;xn.getBarycoord(Hc,ls,us,hs,u),r&&(h.uv=xn.getInterpolatedAttribute(r,a,c,l,u,new ue)),s&&(h.uv1=xn.getInterpolatedAttribute(s,a,c,l,u,new ue)),o&&(h.normal=xn.getInterpolatedAttribute(o,a,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new D,materialIndex:0};xn.getNormal(ls,us,hs,f.normal),h.face=f,h.barycoord=u}return h}class Ri extends ct{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2));function g(v,m,p,y,_,x,R,w,A,C,M){const b=x/A,P=R/C,I=x/2,F=R/2,V=w/2,Y=A+1,B=C+1;let ee=0,k=0;const se=new D;for(let he=0;he<B;he++){const ye=he*P-F;for(let Ie=0;Ie<Y;Ie++){const We=Ie*b-I;se[v]=We*y,se[m]=ye*_,se[p]=V,l.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[p]=w>0?1:-1,h.push(se.x,se.y,se.z),u.push(Ie/A),u.push(1-he/C),ee+=1}}for(let he=0;he<C;he++)for(let ye=0;ye<A;ye++){const Ie=f+ye+Y*he,We=f+ye+Y*(he+1),Z=f+(ye+1)+Y*(he+1),re=f+(ye+1)+Y*he;c.push(Ie,We,re),c.push(We,Z,re),k+=6}a.addGroup(d,k,M),d+=k,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ar(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Gt(i){const e={};for(let t=0;t<i.length;t++){const n=ar(i[t]);for(const r in n)e[r]=n[r]}return e}function Tf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Af={clone:ar,merge:Gt};var Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ht extends Kr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Cf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class jr extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Gn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new D,Wc=new ue,qc=new ue;class Ot extends jr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,qc),t.subVectors(qc,Wc)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Vi=-90,Gi=1;class Us extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ot(Vi,Gi,e,t);r.layers=this.layers,this.add(r);const s=new Ot(Vi,Gi,e,t);s.layers=this.layers,this.add(s);const o=new Ot(Vi,Gi,e,t);o.layers=this.layers,this.add(o);const a=new Ot(Vi,Gi,e,t);a.layers=this.layers,this.add(a);const c=new Ot(Vi,Gi,e,t);c.layers=this.layers,this.add(c);const l=new Ot(Vi,Gi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(const l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class uu extends Lt{constructor(e=[],t=ir,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ns extends St{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ri(5,5,5),s=new ht({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:qn});s.uniforms.tEquirect.value=t;const o=new vt(r,s),a=t.minFilter;return t.minFilter===An&&(t.minFilter=Kt),new Us(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Hn extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pf={type:"move"};class Ao{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pf)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Df extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Lf extends Lt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=sn,h=sn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xc extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hi=new Ke,Yc=new Ke,ms=[],Kc=new Yt,If=new Ke,br=new vt,Sr=new hr;class Uf extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,If)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),Kc.copy(e.boundingBox).applyMatrix4(Hi),this.boundingBox.union(Kc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hi),Sr.copy(e.boundingSphere).applyMatrix4(Hi),this.boundingSphere.union(Sr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),e.ray.intersectsSphere(Sr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Hi),Yc.multiplyMatrices(n,Hi),br.matrixWorld=Yc,br.raycast(e,ms);for(let o=0,a=ms.length;o<a;o++){const c=ms[o];c.instanceId=s,c.object=this,t.push(c)}ms.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lf(new Float32Array(r*this.count),r,this.count,js,Rn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ro=new D,Nf=new D,Ff=new Ve;class wn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Ro.subVectors(n,t).cross(Nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ro),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Ff.getNormalMatrix(e),r=this.coplanarPoint(Ro).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new hr,gs=new D;class fr{constructor(e=new wn,t=new wn,n=new wn,r=new wn,s=new wn,o=new wn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn){const n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],h=r[5],u=r[6],f=r[7],d=r[8],g=r[9],v=r[10],m=r[11],p=r[12],y=r[13],_=r[14],x=r[15];if(n[0].setComponents(c-s,f-l,m-d,x-p).normalize(),n[1].setComponents(c+s,f+l,m+d,x+p).normalize(),n[2].setComponents(c+o,f+h,m+g,x+y).normalize(),n[3].setComponents(c-o,f-h,m-g,x-y).normalize(),n[4].setComponents(c-a,f-u,m-v,x-_).normalize(),t===Gn)n[5].setComponents(c+a,f+u,m+v,x+_).normalize();else if(t===ks)n[5].setComponents(a,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(e){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(gs.x=r.normal.x>0?e.max.x:e.min.x,gs.y=r.normal.y>0?e.max.y:e.min.y,gs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(gs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zf extends Kr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const jc=new Ke,Ia=new Ja,vs=new hr,xs=new D;class Of extends Mt{constructor(e=new ct,t=new zf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vs.copy(n.boundingSphere),vs.applyMatrix4(r),vs.radius+=s,e.ray.intersectsSphere(vs)===!1)return;jc.copy(r).invert(),Ia.copy(e.ray).applyMatrix4(jc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,v=d;g<v;g++){const m=l.getX(g);xs.fromBufferAttribute(u,m),Zc(xs,m,c,r,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,v=d;g<v;g++)xs.fromBufferAttribute(u,g),Zc(xs,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Zc(i,e,t,n,r,s,o){const a=Ia.distanceSqToPoint(i);if(a<t){const c=new D;Ia.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class hu extends Lt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zs extends Lt{constructor(e,t,n=jn,r,s,o,a=sn,c=sn,l,h=kr){if(h!==kr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ue:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,r=[],s=[],o=[],a=new D,c=new Ke;for(let d=0;d<=e;d++){const g=d/e;r[d]=this.getTangentAt(g,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(He(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(He(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $s extends Dn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Bf extends $s{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function tc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const _s=new D,Co=new tc,Po=new tc,Do=new tc;class nc extends Dn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(_s.subVectors(r[0],r[1]).add(r[0]),l=_s);const u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(_s.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=_s),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Co.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,v,m),Po.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,v,m),Do.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Po.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Do.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Co.calc(c),Po.calc(c),Do.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $c(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function kf(i,e){const t=1-i;return t*t*e}function Vf(i,e){return 2*(1-i)*i*e}function Gf(i,e){return i*i*e}function Ir(i,e,t,n){return kf(i,e)+Vf(i,t)+Gf(i,n)}function Hf(i,e){const t=1-i;return t*t*t*e}function Wf(i,e){const t=1-i;return 3*t*t*i*e}function qf(i,e){return 3*(1-i)*i*i*e}function Xf(i,e){return i*i*i*e}function Ur(i,e,t,n,r){return Hf(i,e)+Wf(i,t)+qf(i,n)+Xf(i,r)}class fu extends Dn{constructor(e=new ue,t=new ue,n=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ue){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,r.x,s.x,o.x,a.x),Ur(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yf extends Dn{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,r.x,s.x,o.x,a.x),Ur(e,r.y,s.y,o.y,a.y),Ur(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class du extends Dn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kf extends Dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pu extends Dn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ir(e,r.x,s.x,o.x),Ir(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mu extends Dn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ir(e,r.x,s.x,o.x),Ir(e,r.y,s.y,o.y),Ir(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gu extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set($c(a,c.x,l.x,h.x,u.x),$c(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ue().fromArray(r))}return this}}var Gs=Object.freeze({__proto__:null,ArcCurve:Bf,CatmullRomCurve3:nc,CubicBezierCurve:fu,CubicBezierCurve3:Yf,EllipseCurve:$s,LineCurve:du,LineCurve3:Kf,QuadraticBezierCurve:pu,QuadraticBezierCurve3:mu,SplineCurve:gu});class jf extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gs[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Gs[r.type]().fromJSON(r))}return this}}class Jc extends jf{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new du(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new pu(this.currentPoint.clone(),new ue(e,t),new ue(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new fu(this.currentPoint.clone(),new ue(e,t),new ue(n,r),new ue(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new gu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){const l=new $s(e,t,n,r,s,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ic extends ct{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=He(r,0,Math.PI*2);const s=[],o=[],a=[],c=[],l=[],h=1/t,u=new D,f=new ue,d=new D,g=new D,v=new D;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),c.push(d.x,d.y,d.z),v.copy(g)}for(let y=0;y<=t;y++){const _=n+y*h*r,x=Math.sin(_),R=Math.cos(_);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*x,u.y=e[w].y,u.z=e[w].x*R,o.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);const A=c[3*w+0]*x,C=c[3*w+1],M=c[3*w+0]*R;l.push(A,C,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,R=x,w=x+e.length,A=x+e.length+1,C=x+1;s.push(R,w,C),s.push(A,C,w)}this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.points,e.segments,e.phiStart,e.phiLength)}}class rc extends ct{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],c=[],l=new D,h=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class sc extends ct{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],f=[],d=[];let g=0;const v=[],m=n/2;let p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function y(){const x=new D,R=new D;let w=0;const A=(t-e)/n;for(let C=0;C<=s;C++){const M=[],b=C/s,P=b*(t-e)+e;for(let I=0;I<=r;I++){const F=I/r,V=F*c+a,Y=Math.sin(V),B=Math.cos(V);R.x=P*Y,R.y=-b*n+m,R.z=P*B,u.push(R.x,R.y,R.z),x.set(Y,A,B).normalize(),f.push(x.x,x.y,x.z),d.push(F,1-b),M.push(g++)}v.push(M)}for(let C=0;C<r;C++)for(let M=0;M<s;M++){const b=v[M][C],P=v[M+1][C],I=v[M+1][C+1],F=v[M][C+1];(e>0||M!==0)&&(h.push(b,P,F),w+=3),(t>0||M!==s-1)&&(h.push(P,I,F),w+=3)}l.addGroup(p,w,0),p+=w}function _(x){const R=g,w=new ue,A=new D;let C=0;const M=x===!0?e:t,b=x===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;const P=g;for(let I=0;I<=r;I++){const V=I/r*c+a,Y=Math.cos(V),B=Math.sin(V);A.x=M*B,A.y=m*b,A.z=M*Y,u.push(A.x,A.y,A.z),f.push(0,b,0),w.x=Y*.5+.5,w.y=B*.5*b+.5,d.push(w.x,w.y),g++}for(let I=0;I<r;I++){const F=R+I,V=P+I;x===!0?h.push(V,V+1,F):h.push(V+1,V,F),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Js extends ct{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(s.slice(),3)),this.setAttribute("uv",new De(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new D,x=new D,R=new D;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],x),d(t[w+2],R),c(_,x,R,y)}function c(y,_,x,R){const w=R+1,A=[];for(let C=0;C<=w;C++){A[C]=[];const M=y.clone().lerp(x,C/w),b=_.clone().lerp(x,C/w),P=w-C;for(let I=0;I<=P;I++)I===0&&C===w?A[C][I]=M:A[C][I]=M.clone().lerp(b,I/P)}for(let C=0;C<w;C++)for(let M=0;M<2*(w-C)-1;M++){const b=Math.floor(M/2);M%2===0?(f(A[C][b+1]),f(A[C+1][b]),f(A[C][b])):(f(A[C][b+1]),f(A[C+1][b+1]),f(A[C+1][b]))}}function l(y){const _=new D;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){const y=new D;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];const x=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;o.push(x,1-R)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){const _=o[y+0],x=o[y+2],R=o[y+4],w=Math.max(_,x,R),A=Math.min(_,x,R);w>.9&&A<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){const y=new D,_=new D,x=new D,R=new D,w=new ue,A=new ue,C=new ue;for(let M=0,b=0;M<s.length;M+=9,b+=6){y.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),x.set(s[M+6],s[M+7],s[M+8]),w.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),C.set(o[b+4],o[b+5]),R.copy(y).add(_).add(x).divideScalar(3);const P=m(R);v(w,b+0,y,P),v(A,b+2,_,P),v(C,b+4,x,P)}}function v(y,_,x,R){R<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.vertices,e.indices,e.radius,e.details)}}class Gr extends Js{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gr(e.radius,e.detail)}}class vu extends Jc{constructor(e){super(e),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Jc().fromJSON(r))}return this}}function Zf(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=xu(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=td(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){const d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Hr(s,o,t,a,c,l,0),o}function xu(i,e,t,n,r){let s;if(r===fd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Qc(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Qc(o/n|0,i[o],i[o+1],s);return s&&cr(s,s.next)&&(qr(s),s=s.next),s}function Ti(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(cr(t,t.next)||ft(t.prev,t,t.next)===0)){if(qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hr(i,e,t,n,r,s,o){if(!i)return;!o&&s&&od(i,n,r,s);let a=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(s?Jf(i,n,r,s):$f(i)){e.push(c.i,i.i,l.i),qr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Qf(Ti(i),e),Hr(i,e,t,n,r,s,2)):o===2&&ed(i,e,t,n,r,s):Hr(Ti(i),e,t,n,r,s,1);break}}}function $f(i){const e=i.prev,t=i,n=i.next;if(ft(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Cr(r,a,s,c,o,l,g.x,g.y)&&ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jf(i,e,t,n){const r=i.prev,s=i,o=i.next;if(ft(r,s,o)>=0)return!1;const a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),v=Math.max(a,c,l),m=Math.max(h,u,f),p=Ua(d,g,e,t,n),y=Ua(v,m,e,t,n);let _=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Cr(a,h,c,u,l,f,_.x,_.y)&&ft(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Cr(a,h,c,u,l,f,x.x,x.y)&&ft(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Cr(a,h,c,u,l,f,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Cr(a,h,c,u,l,f,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Qf(i,e){let t=i;do{const n=t.prev,r=t.next.next;!cr(n,r)&&yu(n,t,t.next,r)&&Wr(n,r)&&Wr(r,n)&&(e.push(n.i,t.i,r.i),qr(t),qr(t.next),t=i=r),t=t.next}while(t!==i);return Ti(t)}function ed(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ld(o,a)){let c=Mu(o,a);o=Ti(o,o.next),c=Ti(c,c.next),Hr(o,e,t,n,r,s,0),Hr(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function td(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=xu(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(cd(l))}r.sort(nd);for(let s=0;s<r.length;s++)t=id(r[s],t);return t}function nd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function id(i,e){const t=rd(i,e);if(!t)return e;const n=Mu(t,i);return Ti(n,n.next),Ti(t,t.next)}function rd(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(cr(i,t))return t;do{if(cr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&_u(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);Wr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&sd(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function sd(i,e){return ft(i.prev,i,e.prev)<0&&ft(e.next,i,i.next)<0}function od(i,e,t,n){let r=i;do r.z===0&&(r.z=Ua(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ad(r)}function ad(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ua(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function cd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _u(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Cr(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&_u(i,e,t,n,r,s,o,a)}function ld(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!ud(i,e)&&(Wr(i,e)&&Wr(e,i)&&hd(i,e)&&(ft(i.prev,i,e.prev)||ft(i,e.prev,e))||cr(i,e)&&ft(i.prev,i,i.next)>0&&ft(e.prev,e,e.next)>0)}function ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function cr(i,e){return i.x===e.x&&i.y===e.y}function yu(i,e,t,n){const r=Ms(ft(i,e,t)),s=Ms(ft(i,e,n)),o=Ms(ft(t,n,i)),a=Ms(ft(t,n,e));return!!(r!==s&&o!==a||r===0&&ys(i,t,e)||s===0&&ys(i,n,e)||o===0&&ys(t,i,n)||a===0&&ys(t,e,n))}function ys(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ms(i){return i>0?1:i<0?-1:0}function ud(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&yu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wr(i,e){return ft(i.prev,i,i.next)<0?ft(i,e,i.next)>=0&&ft(i,i.prev,e)>=0:ft(i,e,i.prev)<0||ft(i,i.next,e)<0}function hd(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mu(i,e){const t=Na(i.i,i.x,i.y),n=Na(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Qc(i,e,t,n){const r=Na(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Na(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class dd{static triangulate(e,t,n=2){return Zf(e,t,n)}}class Nr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Nr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];el(e),tl(n,e);let o=e.length;t.forEach(el);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,tl(n,t[c]);const a=dd.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}}function el(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function tl(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class oc extends ct{constructor(e=new vu([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new De(r,3)),this.setAttribute("uv",new De(s,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:pd;let _,x=!1,R,w,A,C;p&&(_=p.getSpacedPoints(h),x=!0,f=!1,R=p.computeFrenetFrames(h,!1),w=new D,A=new D,C=new D),f||(m=0,d=0,g=0,v=0);const M=a.extractPoints(l);let b=M.shape;const P=M.holes;if(!Nr.isClockWise(b)){b=b.reverse();for(let Q=0,te=P.length;Q<te;Q++){const K=P[Q];Nr.isClockWise(K)&&(P[Q]=K.reverse())}}function F(Q){const K=10000000000000001e-36;let fe=Q[0];for(let $=1;$<=Q.length;$++){const T=$%Q.length,S=Q[T],U=S.x-fe.x,q=S.y-fe.y,J=U*U+q*q,X=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(fe.x),Math.abs(fe.y)),we=K*X*X;if(J<=we){Q.splice(T,1),$--;continue}fe=S}}F(b),P.forEach(F);const V=P.length,Y=b;for(let Q=0;Q<V;Q++){const te=P[Q];b=b.concat(te)}function B(Q,te,K){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(te,K)}const ee=b.length;function k(Q,te,K){let fe,$,T;const S=Q.x-te.x,U=Q.y-te.y,q=K.x-Q.x,J=K.y-Q.y,X=S*S+U*U,we=S*J-U*q;if(Math.abs(we)>Number.EPSILON){const ie=Math.sqrt(X),ve=Math.sqrt(q*q+J*J),Xe=te.x-U/ie,ae=te.y+S/ie,be=K.x-J/ve,W=K.y+q/ve,le=((be-Xe)*J-(W-ae)*q)/(S*J-U*q);fe=Xe+S*le-Q.x,$=ae+U*le-Q.y;const de=fe*fe+$*$;if(de<=2)return new ue(fe,$);T=Math.sqrt(de/2)}else{let ie=!1;S>Number.EPSILON?q>Number.EPSILON&&(ie=!0):S<-Number.EPSILON?q<-Number.EPSILON&&(ie=!0):Math.sign(U)===Math.sign(J)&&(ie=!0),ie?(fe=-U,$=S,T=Math.sqrt(X)):(fe=S,$=U,T=Math.sqrt(X/2))}return new ue(fe/T,$/T)}const se=[];for(let Q=0,te=Y.length,K=te-1,fe=Q+1;Q<te;Q++,K++,fe++)K===te&&(K=0),fe===te&&(fe=0),se[Q]=k(Y[Q],Y[K],Y[fe]);const he=[];let ye,Ie=se.concat();for(let Q=0,te=V;Q<te;Q++){const K=P[Q];ye=[];for(let fe=0,$=K.length,T=$-1,S=fe+1;fe<$;fe++,T++,S++)T===$&&(T=0),S===$&&(S=0),ye[fe]=k(K[fe],K[T],K[S]);he.push(ye),Ie=Ie.concat(ye)}const We=[],Z=[];for(let Q=0;Q<m;Q++){const te=Q/m,K=d*Math.cos(te*Math.PI/2),fe=g*Math.sin(te*Math.PI/2)+v;for(let $=0,T=Y.length;$<T;$++){const S=B(Y[$],se[$],fe);je(S.x,S.y,-K),te==0&&We.push(S)}for(let $=0,T=V;$<T;$++){const S=P[$];ye=he[$];const U=[];for(let q=0,J=S.length;q<J;q++){const X=B(S[q],ye[q],fe);je(X.x,X.y,-K),te==0&&U.push(X)}te==0&&Z.push(U)}}const re=Nr.triangulateShape(We,Z),pe=re.length,oe=g+v;for(let Q=0;Q<ee;Q++){const te=f?B(b[Q],Ie[Q],oe):b[Q];x?(A.copy(R.normals[0]).multiplyScalar(te.x),w.copy(R.binormals[0]).multiplyScalar(te.y),C.copy(_[0]).add(A).add(w),je(C.x,C.y,C.z)):je(te.x,te.y,0)}for(let Q=1;Q<=h;Q++)for(let te=0;te<ee;te++){const K=f?B(b[te],Ie[te],oe):b[te];x?(A.copy(R.normals[Q]).multiplyScalar(K.x),w.copy(R.binormals[Q]).multiplyScalar(K.y),C.copy(_[Q]).add(A).add(w),je(C.x,C.y,C.z)):je(K.x,K.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){const te=Q/m,K=d*Math.cos(te*Math.PI/2),fe=g*Math.sin(te*Math.PI/2)+v;for(let $=0,T=Y.length;$<T;$++){const S=B(Y[$],se[$],fe);je(S.x,S.y,u+K)}for(let $=0,T=P.length;$<T;$++){const S=P[$];ye=he[$];for(let U=0,q=S.length;U<q;U++){const J=B(S[U],ye[U],fe);x?je(J.x,J.y+_[h-1].y,_[h-1].x+K):je(J.x,J.y,u+K)}}}Re(),qe();function Re(){const Q=r.length/3;if(f){let te=0,K=ee*te;for(let fe=0;fe<pe;fe++){const $=re[fe];et($[2]+K,$[1]+K,$[0]+K)}te=h+m*2,K=ee*te;for(let fe=0;fe<pe;fe++){const $=re[fe];et($[0]+K,$[1]+K,$[2]+K)}}else{for(let te=0;te<pe;te++){const K=re[te];et(K[2],K[1],K[0])}for(let te=0;te<pe;te++){const K=re[te];et(K[0]+ee*h,K[1]+ee*h,K[2]+ee*h)}}n.addGroup(Q,r.length/3-Q,0)}function qe(){const Q=r.length/3;let te=0;Ce(Y,te),te+=Y.length;for(let K=0,fe=P.length;K<fe;K++){const $=P[K];Ce($,te),te+=$.length}n.addGroup(Q,r.length/3-Q,1)}function Ce(Q,te){let K=Q.length;for(;--K>=0;){const fe=K;let $=K-1;$<0&&($=Q.length-1);for(let T=0,S=h+m*2;T<S;T++){const U=ee*T,q=ee*(T+1),J=te+fe+U,X=te+$+U,we=te+$+q,ie=te+fe+q;Ue(J,X,we,ie)}}}function je(Q,te,K){c.push(Q),c.push(te),c.push(K)}function et(Q,te,K){L(Q),L(te),L(K);const fe=r.length/3,$=y.generateTopUV(n,r,fe-3,fe-2,fe-1);lt($[0]),lt($[1]),lt($[2])}function Ue(Q,te,K,fe){L(Q),L(te),L(fe),L(te),L(K),L(fe);const $=r.length/3,T=y.generateSideWallUV(n,r,$-6,$-3,$-2,$-1);lt(T[0]),lt(T[1]),lt(T[3]),lt(T[1]),lt(T[2]),lt(T[3])}function L(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function lt(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return md(t,n,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];n.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gs[r.type]().fromJSON(r)),new oc(n,e.options)}}const pd={generateTopUV:function(i,e,t,n,r){const s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new ue(s,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-u),new ue(f,1-g),new ue(v,1-p)]:[new ue(a,1-c),new ue(h,1-u),new ue(d,1-g),new ue(m,1-p)]}};function md(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){const s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ac extends Js{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ac(e.radius,e.detail)}}class bn extends ct{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const y=p*f-o;for(let _=0;_<l;_++){const x=_*u-s;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const _=y+l*p,x=y+l*(p+1),R=y+1+l*(p+1),w=y+1+l*p;d.push(_,x,w),d.push(x,R,w)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class dr extends ct{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const y=[],_=p/n;let x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){const w=R/t;u.x=-e*Math.cos(r+w*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(r+w*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-_),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const _=h[p][y+1],x=h[p][y],R=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(_,x,w),(p!==n-1||c<Math.PI)&&d.push(x,R,w)}this.setIndex(d),this.setAttribute("position",new De(g,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class pr extends ct{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const o=[],a=[],c=[],l=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){const v=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){const v=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,y=(r+1)*d+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Qs extends ct{constructor(e=new mu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,c=new D,l=new ue;let h=new D;const u=[],f=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(d,2));function v(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),y(),p()}function m(_){h=e.getPointAt(_/t,h);const x=o.normals[_],R=o.binormals[_];for(let w=0;w<=r;w++){const A=w/r*Math.PI*2,C=Math.sin(A),M=-Math.cos(A);c.x=M*x.x+C*R.x,c.y=M*x.y+C*R.y,c.z=M*x.z+C*R.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){const R=(r+1)*(_-1)+(x-1),w=(r+1)*_+(x-1),A=(r+1)*_+x,C=(r+1)*(_-1)+x;g.push(R,w,C),g.push(w,A,C)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)l.x=_/t,l.y=x/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Qs(new Gs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class gd extends Kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vd extends Kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class bu extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Lo=new Ke,nl=new D,il=new D;class Su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;nl.setFromMatrixPosition(e.matrixWorld),t.position.copy(nl),il.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(il),t.updateMatrixWorld(),Lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class xd extends Su{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=or*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class _d extends bu{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new xd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class wu extends jr{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yd extends Su{constructor(){super(new wu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rl extends bu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new yd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Md extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const sl=new Ke;class Eu{constructor(e,t,n=0,r=1/0){this.ray=new Ja(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Qa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sl),this}intersectObject(e,t=!0,n=[]){return Fa(e,this,n,t),n.sort(ol),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Fa(e[r],this,n,t);return n.sort(ol),n}}function ol(i,e){return i.distance-e.distance}function Fa(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)Fa(s[o],e,t,!0)}}function al(i,e,t,n){const r=bd(n);switch(t){case $l:return i*e;case Ql:return i*e;case eu:return i*e*2;case js:return i*e/r.components*r.byteLength;case Xa:return i*e/r.components*r.byteLength;case tu:return i*e*2/r.components*r.byteLength;case Ya:return i*e*2/r.components*r.byteLength;case Jl:return i*e*3/r.components*r.byteLength;case _n:return i*e*4/r.components*r.byteLength;case Ka:return i*e*4/r.components*r.byteLength;case Rs:case Cs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ps:case Ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:case ua:return Math.max(i,16)*Math.max(e,8)/4;case aa:case la:return Math.max(i,8)*Math.max(e,8)/2;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ta:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ls:case Ra:case Ca:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nu:case Pa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case La:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bd(i){switch(i){case Kn:case Kl:return{byteLength:1,components:1};case Or:case jl:case Pn:return{byteLength:2,components:1};case Wa:case qa:return{byteLength:2,components:4};case jn:case Ha:case Rn:return{byteLength:4,components:1};case Zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Sd(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var wd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ed=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Td=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Od=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Yd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,jd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,np=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,gp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ip=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Np=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,c0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,h0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,P0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,D0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,L0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,F0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,z0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,O0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,G0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,W0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,q0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,K0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,J0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Q0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,tm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:wd,alphahash_pars_fragment:Ed,alphamap_fragment:Td,alphamap_pars_fragment:Ad,alphatest_fragment:Rd,alphatest_pars_fragment:Cd,aomap_fragment:Pd,aomap_pars_fragment:Dd,batching_pars_vertex:Ld,batching_vertex:Id,begin_vertex:Ud,beginnormal_vertex:Nd,bsdfs:Fd,iridescence_fragment:zd,bumpmap_pars_fragment:Od,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Hd,color_pars_fragment:Wd,color_pars_vertex:qd,color_vertex:Xd,common:Yd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Zd,displacementmap_vertex:$d,emissivemap_fragment:Jd,emissivemap_pars_fragment:Qd,colorspace_fragment:ep,colorspace_pars_fragment:tp,envmap_fragment:np,envmap_common_pars_fragment:ip,envmap_pars_fragment:rp,envmap_pars_vertex:sp,envmap_physical_pars_fragment:gp,envmap_vertex:op,fog_vertex:ap,fog_pars_vertex:cp,fog_fragment:lp,fog_pars_fragment:up,gradientmap_pars_fragment:hp,lightmap_pars_fragment:fp,lights_lambert_fragment:dp,lights_lambert_pars_fragment:pp,lights_pars_begin:mp,lights_toon_fragment:vp,lights_toon_pars_fragment:xp,lights_phong_fragment:_p,lights_phong_pars_fragment:yp,lights_physical_fragment:Mp,lights_physical_pars_fragment:bp,lights_fragment_begin:Sp,lights_fragment_maps:wp,lights_fragment_end:Ep,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Dp,map_particle_fragment:Lp,map_particle_pars_fragment:Ip,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Np,morphinstance_vertex:Fp,morphcolor_vertex:zp,morphnormal_vertex:Op,morphtarget_pars_vertex:Bp,morphtarget_vertex:kp,normal_fragment_begin:Vp,normal_fragment_maps:Gp,normal_pars_fragment:Hp,normal_pars_vertex:Wp,normal_vertex:qp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Zp,opaque_fragment:$p,packing:Jp,premultiplied_alpha_fragment:Qp,project_vertex:e0,dithering_fragment:t0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:s0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:c0,skinbase_vertex:l0,skinning_pars_vertex:u0,skinning_vertex:h0,skinnormal_vertex:f0,specularmap_fragment:d0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:v0,transmission_pars_fragment:x0,uv_pars_fragment:_0,uv_pars_vertex:y0,uv_vertex:M0,worldpos_vertex:b0,background_vert:S0,background_frag:w0,backgroundCube_vert:E0,backgroundCube_frag:T0,cube_vert:A0,cube_frag:R0,depth_vert:C0,depth_frag:P0,distanceRGBA_vert:D0,distanceRGBA_frag:L0,equirect_vert:I0,equirect_frag:U0,linedashed_vert:N0,linedashed_frag:F0,meshbasic_vert:z0,meshbasic_frag:O0,meshlambert_vert:B0,meshlambert_frag:k0,meshmatcap_vert:V0,meshmatcap_frag:G0,meshnormal_vert:H0,meshnormal_frag:W0,meshphong_vert:q0,meshphong_frag:X0,meshphysical_vert:Y0,meshphysical_frag:K0,meshtoon_vert:j0,meshtoon_frag:Z0,points_vert:$0,points_frag:J0,shadow_vert:Q0,shadow_frag:em,sprite_vert:tm,sprite_frag:nm},ge={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},En={basic:{uniforms:Gt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Gt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Gt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Gt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Gt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Gt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Gt([ge.points,ge.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Gt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Gt([ge.common,ge.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Gt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Gt([ge.sprite,ge.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Gt([ge.common,ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Gt([ge.lights,ge.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};En.physical={uniforms:Gt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};const bs={r:0,b:0,g:0},mi=new Cn,im=new Ke;function rm(i,e,t,n,r,s,o){const a=new Ye(0);let c=s===!0?0:1,l,h,u=null,f=0,d=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1;const R=g(_);R===null?p(a,c):R&&R.isColor&&(p(R,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,x){const R=g(x);R&&(R.isCubeTexture||R.mapping===Ks)?(h===void 0&&(h=new vt(new Ri(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:ar(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),mi.copy(x.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(im.makeRotationFromEuler(mi)),h.material.toneMapped=Qe.getTransfer(R.colorSpace)!==rt,(u!==R||f!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new vt(new bn(2,2),new ht({name:"BackgroundMaterial",uniforms:ar(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(R.colorSpace)!==rt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||f!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,f=R.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(bs,lu(i)),n.buffers.color.setClear(bs.r,bs.g,bs.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:m,dispose:y}}function sm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(b,P,I,F,V){let Y=!1;const B=u(F,I,P);s!==B&&(s=B,l(s.object)),Y=d(b,F,I,V),Y&&g(b,F,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,x(b,P,I,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,P,I){const F=I.wireframe===!0;let V=n[b.id];V===void 0&&(V={},n[b.id]=V);let Y=V[P.id];Y===void 0&&(Y={},V[P.id]=Y);let B=Y[F];return B===void 0&&(B=f(c()),Y[F]=B),B}function f(b){const P=[],I=[],F=[];for(let V=0;V<t;V++)P[V]=0,I[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:F,object:b,attributes:{},index:null}}function d(b,P,I,F){const V=s.attributes,Y=P.attributes;let B=0;const ee=I.getAttributes();for(const k in ee)if(ee[k].location>=0){const he=V[k];let ye=Y[k];if(ye===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),he===void 0||he.attribute!==ye||ye&&he.data!==ye.data)return!0;B++}return s.attributesNum!==B||s.index!==F}function g(b,P,I,F){const V={},Y=P.attributes;let B=0;const ee=I.getAttributes();for(const k in ee)if(ee[k].location>=0){let he=Y[k];he===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(he=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(he=b.instanceColor));const ye={};ye.attribute=he,he&&he.data&&(ye.data=he.data),V[k]=ye,B++}s.attributes=V,s.attributesNum=B,s.index=F}function v(){const b=s.newAttributes;for(let P=0,I=b.length;P<I;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const I=s.newAttributes,F=s.enabledAttributes,V=s.attributeDivisors;I[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),V[b]!==P&&(i.vertexAttribDivisor(b,P),V[b]=P)}function y(){const b=s.newAttributes,P=s.enabledAttributes;for(let I=0,F=P.length;I<F;I++)P[I]!==b[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function _(b,P,I,F,V,Y,B){B===!0?i.vertexAttribIPointer(b,P,I,V,Y):i.vertexAttribPointer(b,P,I,F,V,Y)}function x(b,P,I,F){v();const V=F.attributes,Y=I.getAttributes(),B=P.defaultAttributeValues;for(const ee in Y){const k=Y[ee];if(k.location>=0){let se=V[ee];if(se===void 0&&(ee==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),ee==="instanceColor"&&b.instanceColor&&(se=b.instanceColor)),se!==void 0){const he=se.normalized,ye=se.itemSize,Ie=e.get(se);if(Ie===void 0)continue;const We=Ie.buffer,Z=Ie.type,re=Ie.bytesPerElement,pe=Z===i.INT||Z===i.UNSIGNED_INT||se.gpuType===Ha;if(se.isInterleavedBufferAttribute){const oe=se.data,Re=oe.stride,qe=se.offset;if(oe.isInstancedInterleavedBuffer){for(let Ce=0;Ce<k.locationSize;Ce++)p(k.location+Ce,oe.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ce=0;Ce<k.locationSize;Ce++)m(k.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Ce=0;Ce<k.locationSize;Ce++)_(k.location+Ce,ye/k.locationSize,Z,he,Re*re,(qe+ye/k.locationSize*Ce)*re,pe)}else{if(se.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)p(k.location+oe,se.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let oe=0;oe<k.locationSize;oe++)m(k.location+oe);i.bindBuffer(i.ARRAY_BUFFER,We);for(let oe=0;oe<k.locationSize;oe++)_(k.location+oe,ye/k.locationSize,Z,he,ye*re,ye/k.locationSize*oe*re,pe)}}else if(B!==void 0){const he=B[ee];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(k.location,he);break;case 3:i.vertexAttrib3fv(k.location,he);break;case 4:i.vertexAttrib4fv(k.location,he);break;default:i.vertexAttrib1fv(k.location,he)}}}}y()}function R(){C();for(const b in n){const P=n[b];for(const I in P){const F=P[I];for(const V in F)h(F[V].object),delete F[V];delete P[I]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const I in P){const F=P[I];for(const V in F)h(F[V].object),delete F[V];delete P[I]}delete n[b.id]}function A(b){for(const P in n){const I=n[P];if(I[b.id]===void 0)continue;const F=I[b.id];for(const V in F)h(F[V].object),delete F[V];delete I[b.id]}}function C(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function om(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function am(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==_n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const C=A===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:R,maxSamples:w}}function cm(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new wn,a=new Ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{const y=s?0:n,_=y*4;let x=p.clippingState||null;c.value=x,x=h(g,f,_,d);for(let R=0;R!==_;++R)x[R]=t[R];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=d+v*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=d;_!==v;++_,x+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function lm(i){let e=new WeakMap;function t(o,a){return a===ra?o.mapping=ir:a===sa&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ra||a===sa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Ns(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ji=4,cl=[.125,.215,.35,.446,.526,.582],yi=20,Io=new wu,ll=new Ye;let Uo=null,No=0,Fo=0,zo=!1;const xi=(1+Math.sqrt(5))/2,Wi=1/xi,ul=[new D(-xi,Wi,0),new D(xi,Wi,0),new D(-Wi,0,xi),new D(Wi,0,xi),new D(0,xi,-Wi),new D(0,xi,Wi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],um=new D;class hl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=um}=s;Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uo,No,Fo),this._renderer.xr.enabled=zo,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uo=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Fo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:Pn,format:_n,colorSpace:sr,depthBuffer:!1},r=fl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hm(s)),this._blurMaterial=fm(s,e,t)}return r}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Io)}_sceneToCubeUV(e,t,n,r,s){const c=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ll),u.toneMapping=oi,u.autoClear=!1;const g=new ec({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),v=new vt(new Ri,g);let m=!1;const p=e.background;p?p.isColor&&(g.color.copy(p),e.background=null,m=!0):(g.color.copy(ll),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));const x=this._cubeSize;Ss(r,_*x,y>2?x:0,x,x),u.setRenderTarget(r),m&&u.render(v,c),u.render(e,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ir||e.mapping===rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const c=this._cubeSize;Ss(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Io)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ul[(r-s-1)%ul.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new vt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*yi-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):yi;m>yi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);const p=[];let y=0;for(let A=0;A<yi;++A){const C=A/v,M=Math.exp(-C*C/2);p.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;const x=this._sizeLods[r],R=3*x*(r>_-ji?r-_+ji:0),w=4*(this._cubeSize-x);Ss(t,R,w,3*x,2*x),c.setRenderTarget(t),c.render(u,Io)}}function hm(i){const e=[],t=[],n=[];let r=i;const s=i-ji+1+cl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let c=1/a;o>i-ji?c=cl[o-i+ji-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*d),_=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let w=0;w<d;w++){const A=w%3*2/3-1,C=w>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(M,v*g*w),_.set(f,m*g*w);const b=[w,w,w,w,w,w];x.set(b,p*g*w)}const R=new ct;R.setAttribute("position",new Bt(y,v)),R.setAttribute("uv",new Bt(_,m)),R.setAttribute("faceIndex",new Bt(x,p)),e.push(R),r>ji&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fl(i,e,t){const n=new St(i,e,t);return n.texture.mapping=Ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function fm(i,e,t){const n=new Float32Array(yi),r=new D(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function dl(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function pl(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function cc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ra||c===sa,h=c===ir||c===rr;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new hl(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new hl(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function pm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function mm(i,e,t,n){const r={},s=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const y=d.array;v=d.version;for(let _=0,x=y.length;_<x;_+=3){const R=y[_+0],w=y[_+1],A=y[_+2];f.push(R,w,w,A,A,R)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const R=_+0,w=_+1,A=_+2;f.push(R,w,w,A,A,R)}}else return;const m=new(iu(f)?cu:au)(f,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){const f=s.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function gm(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,v){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*v[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function xm(i,e,t){const n=new WeakMap,r=new st;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,R=1;x>e.maxTextureSize&&(R=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const w=new Float32Array(x*R*4*u),A=new ru(w,x,R,u);A.type=Rn,A.needsUpdate=!0;const C=_*4;for(let b=0;b<u;b++){const P=m[b],I=p[b],F=y[b],V=x*R*4*b;for(let Y=0;Y<P.count;Y++){const B=Y*C;d===!0&&(r.fromBufferAttribute(P,Y),w[V+B+0]=r.x,w[V+B+1]=r.y,w[V+B+2]=r.z,w[V+B+3]=0),g===!0&&(r.fromBufferAttribute(I,Y),w[V+B+4]=r.x,w[V+B+5]=r.y,w[V+B+6]=r.z,w[V+B+7]=0),v===!0&&(r.fromBufferAttribute(F,Y),w[V+B+8]=r.x,w[V+B+9]=r.y,w[V+B+10]=r.z,w[V+B+11]=F.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new ue(x,R)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];const g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function _m(i,e,t,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}const Au=new Lt,ml=new Zs(1,1),Ru=new ru,Cu=new su,Pu=new uu,gl=[],vl=[],xl=new Float32Array(16),_l=new Float32Array(9),yl=new Float32Array(4);function mr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=gl[r];if(s===void 0&&(s=new Float32Array(r),gl[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function eo(i,e){let t=vl[e];t===void 0&&(t=new Int32Array(e),vl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ym(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function Sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function wm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;yl.set(n),i.uniformMatrix2fv(this.addr,!1,yl),Et(t,n)}}function Em(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;_l.set(n),i.uniformMatrix3fv(this.addr,!1,_l),Et(t,n)}}function Tm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;xl.set(n),i.uniformMatrix4fv(this.addr,!1,xl),Et(t,n)}}function Am(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Dm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Um(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Nm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ml.compareFunction=ja,s=ml):s=Au,t.setTexture2D(e||s,r)}function Fm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cu,r)}function zm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pu,r)}function Om(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ru,r)}function Bm(i){switch(i){case 5126:return ym;case 35664:return Mm;case 35665:return bm;case 35666:return Sm;case 35674:return wm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Dm;case 36294:return Lm;case 36295:return Im;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Om}}function km(i,e){i.uniform1fv(this.addr,e)}function Vm(i,e){const t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function Gm(i,e){const t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hm(i,e){const t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Wm(i,e){const t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qm(i,e){const t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xm(i,e){const t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ym(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function jm(i,e){i.uniform3iv(this.addr,e)}function Zm(i,e){i.uniform4iv(this.addr,e)}function $m(i,e){i.uniform1uiv(this.addr,e)}function Jm(i,e){i.uniform2uiv(this.addr,e)}function Qm(i,e){i.uniform3uiv(this.addr,e)}function eg(i,e){i.uniform4uiv(this.addr,e)}function tg(i,e,t){const n=this.cache,r=e.length,s=eo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Au,s[o])}function ng(i,e,t){const n=this.cache,r=e.length,s=eo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Cu,s[o])}function ig(i,e,t){const n=this.cache,r=e.length,s=eo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Pu,s[o])}function rg(i,e,t){const n=this.cache,r=e.length,s=eo(t,r);wt(n,s)||(i.uniform1iv(this.addr,s),Et(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ru,s[o])}function sg(i){switch(i){case 5126:return km;case 35664:return Vm;case 35665:return Gm;case 35666:return Hm;case 35674:return Wm;case 35675:return qm;case 35676:return Xm;case 5124:case 35670:return Ym;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Zm;case 5125:return $m;case 36294:return Jm;case 36295:return Qm;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}class og{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bm(t.type)}}class ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}}class cg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Oo=/(\w+)(\])?(\[|\.)?/g;function Ml(i,e){i.seq.push(e),i.map[e.id]=e}function lg(i,e,t){const n=i.name,r=n.length;for(Oo.lastIndex=0;;){const s=Oo.exec(n),o=Oo.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Ml(t,l===void 0?new og(a,i,e):new ag(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new cg(a),Ml(t,u)),t=u}}}class Fs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);lg(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function bl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ug=37297;let hg=0;function fg(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Sl=new Ve;function dg(i){Qe._getMatrix(Sl,Qe.workingColorSpace,i);const e=`mat3( ${Sl.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Bs:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+fg(i.getShaderSource(e),o)}else return r}function pg(i,e){const t=dg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mg(i,e){let t;switch(e){case yh:t="Linear";break;case Mh:t="Reinhard";break;case bh:t="Cineon";break;case Sh:t="ACESFilmic";break;case Eh:t="AgX";break;case Th:t="Neutral";break;case wh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ws=new D;function gg(){Qe.getLuminanceCoefficients(ws);const i=ws.x.toFixed(4),e=ws.y.toFixed(4),t=ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function xg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _g(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pr(i){return i!==""}function El(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(i){return i.replace(yg,bg)}const Mg=new Map;function bg(i,e){let t=Ge[e];if(t===void 0){const n=Mg.get(e);if(n!==void 0)t=Ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return za(t)}const Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Al(i){return i.replace(Sg,wg)}function wg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ql?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function Tg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case rr:e="ENVMAP_TYPE_CUBE";break;case Ks:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ag(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rr:e="ENVMAP_MODE_REFRACTION";break}return e}function Rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xl:e="ENVMAP_BLENDING_MULTIPLY";break;case xh:e="ENVMAP_BLENDING_MIX";break;case _h:e="ENVMAP_BLENDING_ADD";break}return e}function Cg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pg(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=Eg(t),l=Tg(t),h=Ag(t),u=Rg(t),f=Cg(t),d=vg(t),g=xg(s),v=r.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[Rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[Rl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Ge.tonemapping_pars_fragment:"",t.toneMapping!==oi?mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,pg("linearToOutputTexel",t.outputColorSpace),gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),o=za(o),o=El(o,t),o=Tl(o,t),a=za(a),a=El(a,t),a=Tl(a,t),o=Al(o),a=Al(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+o,x=y+p+a,R=bl(r,r.VERTEX_SHADER,_),w=bl(r,r.FRAGMENT_SHADER,x);r.attachShader(v,R),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(P){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(v).trim(),F=r.getShaderInfoLog(R).trim(),V=r.getShaderInfoLog(w).trim();let Y=!0,B=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,R,w);else{const ee=wl(r,R,"vertex"),k=wl(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+ee+`
`+k)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||V==="")&&(B=!1);B&&(P.diagnostics={runnable:Y,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(R),r.deleteShader(w),C=new Fs(r,v),M=_g(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,ug)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=w,this}let Dg=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ig(e),t.set(e,n)),n}}class Ig{constructor(e){this.id=Dg++,this.code=e,this.usedTimes=0}}function Ug(i,e,t,n,r,s,o){const a=new Qa,c=new Lg,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,P,I,F){const V=I.fog,Y=F.geometry,B=M.isMeshStandardMaterial?I.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||B),k=ee&&ee.mapping===Ks?ee.image.height:null,se=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ye=he!==void 0?he.length:0;let Ie=0;Y.morphAttributes.position!==void 0&&(Ie=1),Y.morphAttributes.normal!==void 0&&(Ie=2),Y.morphAttributes.color!==void 0&&(Ie=3);let We,Z,re,pe;if(se){const it=En[se];We=it.vertexShader,Z=it.fragmentShader}else We=M.vertexShader,Z=M.fragmentShader,c.update(M),re=c.getVertexShaderID(M),pe=c.getFragmentShaderID(M);const oe=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),qe=F.isInstancedMesh===!0,Ce=F.isBatchedMesh===!0,je=!!M.map,et=!!M.matcap,Ue=!!ee,L=!!M.aoMap,lt=!!M.lightMap,Q=!!M.bumpMap,te=!!M.normalMap,K=!!M.displacementMap,fe=!!M.emissiveMap,$=!!M.metalnessMap,T=!!M.roughnessMap,S=M.anisotropy>0,U=M.clearcoat>0,q=M.dispersion>0,J=M.iridescence>0,X=M.sheen>0,we=M.transmission>0,ie=S&&!!M.anisotropyMap,ve=U&&!!M.clearcoatMap,Xe=U&&!!M.clearcoatNormalMap,ae=U&&!!M.clearcoatRoughnessMap,be=J&&!!M.iridescenceMap,W=J&&!!M.iridescenceThicknessMap,le=X&&!!M.sheenColorMap,de=X&&!!M.sheenRoughnessMap,Be=!!M.specularMap,Fe=!!M.specularColorMap,Ze=!!M.specularIntensityMap,N=we&&!!M.transmissionMap,me=we&&!!M.thicknessMap,j=!!M.gradientMap,ne=!!M.alphaMap,Me=M.alphaTest>0,_e=!!M.alphaHash,ke=!!M.extensions;let dt=oi;M.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(dt=i.toneMapping);const It={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:We,fragmentShader:Z,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:pe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&F._colorsTexture!==null,instancing:qe,instancingColor:qe&&F.instanceColor!==null,instancingMorph:qe&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:sr,alphaToCoverage:!!M.alphaToCoverage,map:je,matcap:et,envMap:Ue,envMapMode:Ue&&ee.mapping,envMapCubeUVHeight:k,aoMap:L,lightMap:lt,bumpMap:Q,normalMap:te,displacementMap:f&&K,emissiveMap:fe,normalMapObjectSpace:te&&M.normalMapType===Dh,normalMapTangentSpace:te&&M.normalMapType===Ph,metalnessMap:$,roughnessMap:T,anisotropy:S,anisotropyMap:ie,clearcoat:U,clearcoatMap:ve,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ae,dispersion:q,iridescence:J,iridescenceMap:be,iridescenceThicknessMap:W,sheen:X,sheenColorMap:le,sheenRoughnessMap:de,specularMap:Be,specularColorMap:Fe,specularIntensityMap:Ze,transmission:we,transmissionMap:N,thicknessMap:me,gradientMap:j,opaque:M.transparent===!1&&M.blending===$i&&M.alphaToCoverage===!1,alphaMap:ne,alphaTest:Me,alphaHash:_e,combine:M.combine,mapUv:je&&v(M.map.channel),aoMapUv:L&&v(M.aoMap.channel),lightMapUv:lt&&v(M.lightMap.channel),bumpMapUv:Q&&v(M.bumpMap.channel),normalMapUv:te&&v(M.normalMap.channel),displacementMapUv:K&&v(M.displacementMap.channel),emissiveMapUv:fe&&v(M.emissiveMap.channel),metalnessMapUv:$&&v(M.metalnessMap.channel),roughnessMapUv:T&&v(M.roughnessMap.channel),anisotropyMapUv:ie&&v(M.anisotropyMap.channel),clearcoatMapUv:ve&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:W&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:le&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:de&&v(M.sheenRoughnessMap.channel),specularMapUv:Be&&v(M.specularMap.channel),specularColorMapUv:Fe&&v(M.specularColorMap.channel),specularIntensityMapUv:Ze&&v(M.specularIntensityMap.channel),transmissionMapUv:N&&v(M.transmissionMap.channel),thicknessMapUv:me&&v(M.thicknessMap.channel),alphaMapUv:ne&&v(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(te||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(je||ne),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:je&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===qt,flipSided:M.side===Dt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){const b=g[M.type];let P;if(b){const I=En[b];P=Af.clone(I.uniforms)}else P=M.uniforms;return P}function R(M,b){let P;for(let I=0,F=h.length;I<F;I++){const V=h[I];if(V.cacheKey===b){P=V,++P.usedTimes;break}}return P===void 0&&(P=new Pg(i,b,M,s),h.push(P)),P}function w(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:R,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:C}}function Ng(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Cl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pl(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,g,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,g,v,m){const p=o(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||Fg),n.length>1&&n.sort(f||Cl),r.length>1&&r.sort(f||Cl)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function zg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Pl,i.set(n,[o])):r>=s.length?(o=new Pl,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Og(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ye};break;case"SpotLight":t={position:new D,direction:new D,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Bg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let kg=0;function Vg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gg(i){const e=new Og,t=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const r=new D,s=new Ke,o=new Ke;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,y=0,_=0,x=0,R=0,w=0,A=0;l.sort(Vg);for(let M=0,b=l.length;M<b;M++){const P=l[M],I=P.color,F=P.intensity,V=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*F,u+=I.g*F,f+=I.b*F;else if(P.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(P.sh.coefficients[B],F);A++}else if(P.isDirectionalLight){const B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const ee=P.shadow,k=t.get(P);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=Y,n.directionalShadowMatrix[d]=P.shadow.matrix,y++}n.directional[d]=B,d++}else if(P.isSpotLight){const B=e.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(I).multiplyScalar(F),B.distance=V,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,n.spot[v]=B;const ee=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,ee.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=ee.matrix,P.castShadow){const k=t.get(P);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Y,x++}v++}else if(P.isRectAreaLight){const B=e.get(P);B.color.copy(I).multiplyScalar(F),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=B,m++}else if(P.isPointLight){const B=e.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){const ee=P.shadow,k=t.get(P);k.shadowIntensity=ee.intensity,k.shadowBias=ee.bias,k.shadowNormalBias=ee.normalBias,k.shadowRadius=ee.radius,k.shadowMapSize=ee.mapSize,k.shadowCameraNear=ee.camera.near,k.shadowCameraFar=ee.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=B,g++}else if(P.isHemisphereLight){const B=e.get(P);B.skyColor.copy(P.color).multiplyScalar(F),B.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==R||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=R,C.numLightProbes=A,n.version=kg++)}function c(l,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(_.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),d++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Dl(i){const e=new Gg(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Hg(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Dl(i),e.set(r,[a])):s>=o.length?(a=new Dl(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Xg(i,e,t){let n=new fr;const r=new ue,s=new ue,o=new st,a=new gd({depthPacking:Ch}),c=new vd,l={},h=t.maxTextureSize,u={[ai]:Dt,[Dt]:ai,[qt]:qt},f=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Wg,fragmentShader:qg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ct;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new vt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let p=this.type;this.render=function(w,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(qn),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const F=p!==On&&this.type===On,V=p===On&&this.type!==On;for(let Y=0,B=w.length;Y<B;Y++){const ee=w[Y],k=ee.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const se=k.getFrameExtents();if(r.multiply(se),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/se.x),r.x=s.x*se.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/se.y),r.y=s.y*se.y,k.mapSize.y=s.y)),k.map===null||F===!0||V===!0){const ye=this.type!==On?{minFilter:sn,magFilter:sn}:{};k.map!==null&&k.map.dispose(),k.map=new St(r.x,r.y,ye),k.map.texture.name=ee.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const he=k.getViewportCount();for(let ye=0;ye<he;ye++){const Ie=k.getViewport(ye);o.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),I.viewport(o),k.updateMatrices(ee,ye),n=k.getFrustum(),x(A,C,k.camera,ee,this.type)}k.isPointLightShadow!==!0&&this.type===On&&y(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,P)};function y(w,A){const C=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new St(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function _(w,A,C,M){let b=null;const P=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const I=b.uuid,F=A.uuid;let V=l[I];V===void 0&&(V={},l[I]=V);let Y=V[F];Y===void 0&&(Y=b.clone(),V[F]=Y,A.addEventListener("dispose",R)),b=Y}if(b.visible=A.visible,b.wireframe=A.wireframe,M===On?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=i.properties.get(b);I.light=C}return b}function x(w,A,C,M,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===On)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const F=e.update(w),V=w.material;if(Array.isArray(V)){const Y=F.groups;for(let B=0,ee=Y.length;B<ee;B++){const k=Y[B],se=V[k.materialIndex];if(se&&se.visible){const he=_(w,se,M,b);w.onBeforeShadow(i,w,A,C,F,he,k),i.renderBufferDirect(C,null,F,he,w,k),w.onAfterShadow(i,w,A,C,F,he,k)}}}else if(V.visible){const Y=_(w,V,M,b);w.onBeforeShadow(i,w,A,C,F,Y,null),i.renderBufferDirect(C,null,F,Y,w,null),w.onAfterShadow(i,w,A,C,F,Y,null)}}const I=w.children;for(let F=0,V=I.length;F<V;F++)x(I[F],A,C,M,b)}function R(w){w.target.removeEventListener("dispose",R);for(const C in l){const M=l[C],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const Yg={[$o]:Jo,[Qo]:na,[ea]:ia,[nr]:ta,[Jo]:$o,[na]:Qo,[ia]:ea,[ta]:nr};function Kg(i,e){function t(){let N=!1;const me=new st;let j=null;const ne=new st(0,0,0,0);return{setMask:function(Me){j!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),j=Me)},setLocked:function(Me){N=Me},setClear:function(Me,_e,ke,dt,It){It===!0&&(Me*=dt,_e*=dt,ke*=dt),me.set(Me,_e,ke,dt),ne.equals(me)===!1&&(i.clearColor(Me,_e,ke,dt),ne.copy(me))},reset:function(){N=!1,j=null,ne.set(-1,0,0,0)}}}function n(){let N=!1,me=!1,j=null,ne=null,Me=null;return{setReversed:function(_e){if(me!==_e){const ke=e.get("EXT_clip_control");_e?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),me=_e;const dt=Me;Me=null,this.setClear(dt)}},getReversed:function(){return me},setTest:function(_e){_e?oe(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(_e){j!==_e&&!N&&(i.depthMask(_e),j=_e)},setFunc:function(_e){if(me&&(_e=Yg[_e]),ne!==_e){switch(_e){case $o:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case ea:i.depthFunc(i.EQUAL);break;case ta:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ne=_e}},setLocked:function(_e){N=_e},setClear:function(_e){Me!==_e&&(me&&(_e=1-_e),i.clearDepth(_e),Me=_e)},reset:function(){N=!1,j=null,ne=null,Me=null,me=!1}}}function r(){let N=!1,me=null,j=null,ne=null,Me=null,_e=null,ke=null,dt=null,It=null;return{setTest:function(it){N||(it?oe(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(it){me!==it&&!N&&(i.stencilMask(it),me=it)},setFunc:function(it,hn,Ln){(j!==it||ne!==hn||Me!==Ln)&&(i.stencilFunc(it,hn,Ln),j=it,ne=hn,Me=Ln)},setOp:function(it,hn,Ln){(_e!==it||ke!==hn||dt!==Ln)&&(i.stencilOp(it,hn,Ln),_e=it,ke=hn,dt=Ln)},setLocked:function(it){N=it},setClear:function(it){It!==it&&(i.clearStencil(it),It=it)},reset:function(){N=!1,me=null,j=null,ne=null,Me=null,_e=null,ke=null,dt=null,It=null}}}const s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,R=null,w=null,A=new Ye(0,0,0),C=0,M=!1,b=null,P=null,I=null,F=null,V=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,ee=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=ee>=1):k.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=ee>=2);let se=null,he={};const ye=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),We=new st().fromArray(ye),Z=new st().fromArray(Ie);function re(N,me,j,ne){const Me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(N,_e),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<j;ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ne,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(me+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return _e}const pe={};pe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(nr),Q(!1),te(bc),oe(i.CULL_FACE),L(qn);function oe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Re(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function qe(N,me){return u[N]!==me?(i.bindFramebuffer(N,me),u[N]=me,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Ce(N,me){let j=d,ne=!1;if(N){j=f.get(me),j===void 0&&(j=[],f.set(me,j));const Me=N.textures;if(j.length!==Me.length||j[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,ke=Me.length;_e<ke;_e++)j[_e]=i.COLOR_ATTACHMENT0+_e;j.length=Me.length,ne=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ne=!0);ne&&i.drawBuffers(j)}function je(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const et={[_i]:i.FUNC_ADD,[th]:i.FUNC_SUBTRACT,[nh]:i.FUNC_REVERSE_SUBTRACT};et[ih]=i.MIN,et[rh]=i.MAX;const Ue={[sh]:i.ZERO,[oh]:i.ONE,[ah]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[dh]:i.SRC_ALPHA_SATURATE,[hh]:i.DST_COLOR,[lh]:i.DST_ALPHA,[ch]:i.ONE_MINUS_SRC_COLOR,[Zo]:i.ONE_MINUS_SRC_ALPHA,[fh]:i.ONE_MINUS_DST_COLOR,[uh]:i.ONE_MINUS_DST_ALPHA,[ph]:i.CONSTANT_COLOR,[mh]:i.ONE_MINUS_CONSTANT_COLOR,[gh]:i.CONSTANT_ALPHA,[vh]:i.ONE_MINUS_CONSTANT_ALPHA};function L(N,me,j,ne,Me,_e,ke,dt,It,it){if(N===qn){v===!0&&(Re(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),N!==eh){if(N!==m||it!==M){if((p!==_i||x!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,x=_i),it)switch(N){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,R=null,w=null,A.set(0,0,0),C=0,m=N,M=it}return}Me=Me||me,_e=_e||j,ke=ke||ne,(me!==p||Me!==x)&&(i.blendEquationSeparate(et[me],et[Me]),p=me,x=Me),(j!==y||ne!==_||_e!==R||ke!==w)&&(i.blendFuncSeparate(Ue[j],Ue[ne],Ue[_e],Ue[ke]),y=j,_=ne,R=_e,w=ke),(dt.equals(A)===!1||It!==C)&&(i.blendColor(dt.r,dt.g,dt.b,It),A.copy(dt),C=It),m=N,M=!1}function lt(N,me){N.side===qt?Re(i.CULL_FACE):oe(i.CULL_FACE);let j=N.side===Dt;me&&(j=!j),Q(j),N.blending===$i&&N.transparent===!1?L(qn):L(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const ne=N.stencilWrite;a.setTest(ne),ne&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){b!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),b=N)}function te(N){N!==$u?(oe(i.CULL_FACE),N!==P&&(N===bc?i.cullFace(i.BACK):N===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),P=N}function K(N){N!==I&&(B&&i.lineWidth(N),I=N)}function fe(N,me,j){N?(oe(i.POLYGON_OFFSET_FILL),(F!==me||V!==j)&&(i.polygonOffset(me,j),F=me,V=j)):Re(i.POLYGON_OFFSET_FILL)}function $(N){N?oe(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function T(N){N===void 0&&(N=i.TEXTURE0+Y-1),se!==N&&(i.activeTexture(N),se=N)}function S(N,me,j){j===void 0&&(se===null?j=i.TEXTURE0+Y-1:j=se);let ne=he[j];ne===void 0&&(ne={type:void 0,texture:void 0},he[j]=ne),(ne.type!==N||ne.texture!==me)&&(se!==j&&(i.activeTexture(j),se=j),i.bindTexture(N,me||pe[N]),ne.type=N,ne.texture=me)}function U(){const N=he[se];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function q(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function X(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ie(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ve(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Xe(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function W(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function le(N){We.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),We.copy(N))}function de(N){Z.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Z.copy(N))}function Be(N,me){let j=l.get(me);j===void 0&&(j=new WeakMap,l.set(me,j));let ne=j.get(N);ne===void 0&&(ne=i.getUniformBlockIndex(me,N.name),j.set(N,ne))}function Fe(N,me){const ne=l.get(me).get(N);c.get(me)!==ne&&(i.uniformBlockBinding(me,ne,N.__bindingPointIndex),c.set(me,ne))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},se=null,he={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,y=null,_=null,x=null,R=null,w=null,A=new Ye(0,0,0),C=0,M=!1,b=null,P=null,I=null,F=null,V=null,We.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:Re,bindFramebuffer:qe,drawBuffers:Ce,useProgram:je,setBlending:L,setMaterial:lt,setFlipSided:Q,setCullFace:te,setLineWidth:K,setPolygonOffset:fe,setScissorTest:$,activeTexture:T,bindTexture:S,unbindTexture:U,compressedTexImage2D:q,compressedTexImage3D:J,texImage2D:be,texImage3D:W,updateUBOMapping:Be,uniformBlockBinding:Fe,texStorage2D:Xe,texStorage3D:ae,texSubImage2D:X,texSubImage3D:we,compressedTexSubImage2D:ie,compressedTexSubImage3D:ve,scissor:le,viewport:de,reset:Ze}}function jg(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,S){return d?new OffscreenCanvas(T,S):Vs("canvas")}function v(T,S,U){let q=1;const J=$(T);if((J.width>U||J.height>U)&&(q=U/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor(q*J.width),we=Math.floor(q*J.height);u===void 0&&(u=g(X,we));const ie=S?g(X,we):u;return ie.width=X,ie.height=we,ie.getContext("2d").drawImage(T,0,0,X,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+X+"x"+we+")."),ie}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,S,U,q,J=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=S;if(S===i.RED&&(U===i.FLOAT&&(X=i.R32F),U===i.HALF_FLOAT&&(X=i.R16F),U===i.UNSIGNED_BYTE&&(X=i.R8)),S===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.R8UI),U===i.UNSIGNED_SHORT&&(X=i.R16UI),U===i.UNSIGNED_INT&&(X=i.R32UI),U===i.BYTE&&(X=i.R8I),U===i.SHORT&&(X=i.R16I),U===i.INT&&(X=i.R32I)),S===i.RG&&(U===i.FLOAT&&(X=i.RG32F),U===i.HALF_FLOAT&&(X=i.RG16F),U===i.UNSIGNED_BYTE&&(X=i.RG8)),S===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RG8UI),U===i.UNSIGNED_SHORT&&(X=i.RG16UI),U===i.UNSIGNED_INT&&(X=i.RG32UI),U===i.BYTE&&(X=i.RG8I),U===i.SHORT&&(X=i.RG16I),U===i.INT&&(X=i.RG32I)),S===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGB8UI),U===i.UNSIGNED_SHORT&&(X=i.RGB16UI),U===i.UNSIGNED_INT&&(X=i.RGB32UI),U===i.BYTE&&(X=i.RGB8I),U===i.SHORT&&(X=i.RGB16I),U===i.INT&&(X=i.RGB32I)),S===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),U===i.UNSIGNED_INT&&(X=i.RGBA32UI),U===i.BYTE&&(X=i.RGBA8I),U===i.SHORT&&(X=i.RGBA16I),U===i.INT&&(X=i.RGBA32I)),S===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),S===i.RGBA){const we=J?Bs:Qe.getTransfer(q);U===i.FLOAT&&(X=i.RGBA32F),U===i.HALF_FLOAT&&(X=i.RGBA16F),U===i.UNSIGNED_BYTE&&(X=we===rt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(T,S){let U;return T?S===null||S===jn||S===Br?U=i.DEPTH24_STENCIL8:S===Rn?U=i.DEPTH32F_STENCIL8:S===Or&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===jn||S===Br?U=i.DEPTH_COMPONENT24:S===Rn?U=i.DEPTH_COMPONENT32F:S===Or&&(U=i.DEPTH_COMPONENT16),U}function R(T,S){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==sn&&T.minFilter!==Kt?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){const S=T.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&h.delete(S)}function A(T){const S=T.target;S.removeEventListener("dispose",A),b(S)}function C(T){const S=n.get(T);if(S.__webglInit===void 0)return;const U=T.source,q=f.get(U);if(q){const J=q[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(T),Object.keys(q).length===0&&f.delete(U)}n.remove(T)}function M(T){const S=n.get(T);i.deleteTexture(S.__webglTexture);const U=T.source,q=f.get(U);delete q[S.__cacheKey],o.memory.textures--}function b(T){const S=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let J=0;J<S.__webglFramebuffer[q].length;J++)i.deleteFramebuffer(S.__webglFramebuffer[q][J]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const U=T.textures;for(let q=0,J=U.length;q<J;q++){const X=n.get(U[q]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(U[q])}n.remove(T)}let P=0;function I(){P=0}function F(){const T=P;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),P+=1,T}function V(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Y(T,S){const U=n.get(T);if(T.isVideoTexture&&K(T),T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){const q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(U,T,S);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+S)}function B(T,S){const U=n.get(T);if(T.version>0&&U.__version!==T.version){Z(U,T,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+S)}function ee(T,S){const U=n.get(T);if(T.version>0&&U.__version!==T.version){Z(U,T,S);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+S)}function k(T,S){const U=n.get(T);if(T.version>0&&U.__version!==T.version){re(U,T,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+S)}const se={[ci]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},he={[sn]:i.NEAREST,[Ah]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[An]:i.LINEAR_MIPMAP_LINEAR},ye={[Lh]:i.NEVER,[Oh]:i.ALWAYS,[Ih]:i.LESS,[ja]:i.LEQUAL,[Uh]:i.EQUAL,[zh]:i.GEQUAL,[Nh]:i.GREATER,[Fh]:i.NOTEQUAL};function Ie(T,S){if(S.type===Rn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kt||S.magFilter===oo||S.magFilter===Jr||S.magFilter===An||S.minFilter===Kt||S.minFilter===oo||S.minFilter===Jr||S.minFilter===An)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,se[S.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,se[S.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,se[S.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,he[S.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,he[S.minFilter]),S.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ye[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==Jr&&S.minFilter!==An||S.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function We(T,S){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",w));const q=S.source;let J=f.get(q);J===void 0&&(J={},f.set(q,J));const X=V(S);if(X!==T.__cacheKey){J[X]===void 0&&(J[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),J[X].usedTimes++;const we=J[T.__cacheKey];we!==void 0&&(J[T.__cacheKey].usedTimes--,we.usedTimes===0&&M(S)),T.__cacheKey=X,T.__webglTexture=J[X].texture}return U}function Z(T,S,U){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const J=We(T,S),X=S.source;t.bindTexture(q,T.__webglTexture,i.TEXTURE0+U);const we=n.get(X);if(X.version!==we.__version||J===!0){t.activeTexture(i.TEXTURE0+U);const ie=Qe.getPrimaries(Qe.workingColorSpace),ve=S.colorSpace===ri?null:Qe.getPrimaries(S.colorSpace),Xe=S.colorSpace===ri||ie===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ae=v(S.image,!1,r.maxTextureSize);ae=fe(S,ae);const be=s.convert(S.format,S.colorSpace),W=s.convert(S.type);let le=_(S.internalFormat,be,W,S.colorSpace,S.isVideoTexture);Ie(q,S);let de;const Be=S.mipmaps,Fe=S.isVideoTexture!==!0,Ze=we.__version===void 0||J===!0,N=X.dataReady,me=R(S,ae);if(S.isDepthTexture)le=x(S.format===Vr,S.type),Ze&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,le,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,le,ae.width,ae.height,0,be,W,null));else if(S.isDataTexture)if(Be.length>0){Fe&&Ze&&t.texStorage2D(i.TEXTURE_2D,me,le,Be[0].width,Be[0].height);for(let j=0,ne=Be.length;j<ne;j++)de=Be[j],Fe?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,de.width,de.height,be,W,de.data):t.texImage2D(i.TEXTURE_2D,j,le,de.width,de.height,0,be,W,de.data);S.generateMipmaps=!1}else Fe?(Ze&&t.texStorage2D(i.TEXTURE_2D,me,le,ae.width,ae.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,be,W,ae.data)):t.texImage2D(i.TEXTURE_2D,0,le,ae.width,ae.height,0,be,W,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,le,Be[0].width,Be[0].height,ae.depth);for(let j=0,ne=Be.length;j<ne;j++)if(de=Be[j],S.format!==_n)if(be!==null)if(Fe){if(N)if(S.layerUpdates.size>0){const Me=al(de.width,de.height,S.format,S.type);for(const _e of S.layerUpdates){const ke=de.data.subarray(_e*Me/de.data.BYTES_PER_ELEMENT,(_e+1)*Me/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,_e,de.width,de.height,1,be,ke)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,de.width,de.height,ae.depth,be,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,le,de.width,de.height,ae.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,de.width,de.height,ae.depth,be,W,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,j,le,de.width,de.height,ae.depth,0,be,W,de.data)}else{Fe&&Ze&&t.texStorage2D(i.TEXTURE_2D,me,le,Be[0].width,Be[0].height);for(let j=0,ne=Be.length;j<ne;j++)de=Be[j],S.format!==_n?be!==null?Fe?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,de.width,de.height,be,de.data):t.compressedTexImage2D(i.TEXTURE_2D,j,le,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,de.width,de.height,be,W,de.data):t.texImage2D(i.TEXTURE_2D,j,le,de.width,de.height,0,be,W,de.data)}else if(S.isDataArrayTexture)if(Fe){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,le,ae.width,ae.height,ae.depth),N)if(S.layerUpdates.size>0){const j=al(ae.width,ae.height,S.format,S.type);for(const ne of S.layerUpdates){const Me=ae.data.subarray(ne*j/ae.data.BYTES_PER_ELEMENT,(ne+1)*j/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,ae.width,ae.height,1,be,W,Me)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,W,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,ae.width,ae.height,ae.depth,0,be,W,ae.data);else if(S.isData3DTexture)Fe?(Ze&&t.texStorage3D(i.TEXTURE_3D,me,le,ae.width,ae.height,ae.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,W,ae.data)):t.texImage3D(i.TEXTURE_3D,0,le,ae.width,ae.height,ae.depth,0,be,W,ae.data);else if(S.isFramebufferTexture){if(Ze)if(Fe)t.texStorage2D(i.TEXTURE_2D,me,le,ae.width,ae.height);else{let j=ae.width,ne=ae.height;for(let Me=0;Me<me;Me++)t.texImage2D(i.TEXTURE_2D,Me,le,j,ne,0,be,W,null),j>>=1,ne>>=1}}else if(Be.length>0){if(Fe&&Ze){const j=$(Be[0]);t.texStorage2D(i.TEXTURE_2D,me,le,j.width,j.height)}for(let j=0,ne=Be.length;j<ne;j++)de=Be[j],Fe?N&&t.texSubImage2D(i.TEXTURE_2D,j,0,0,be,W,de):t.texImage2D(i.TEXTURE_2D,j,le,be,W,de);S.generateMipmaps=!1}else if(Fe){if(Ze){const j=$(ae);t.texStorage2D(i.TEXTURE_2D,me,le,j.width,j.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,W,ae)}else t.texImage2D(i.TEXTURE_2D,0,le,be,W,ae);m(S)&&p(q),we.__version=X.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function re(T,S,U){if(S.image.length!==6)return;const q=We(T,S),J=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);const X=n.get(J);if(J.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+U);const we=Qe.getPrimaries(Qe.workingColorSpace),ie=S.colorSpace===ri?null:Qe.getPrimaries(S.colorSpace),ve=S.colorSpace===ri||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Xe=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,be=[];for(let ne=0;ne<6;ne++)!Xe&&!ae?be[ne]=v(S.image[ne],!0,r.maxCubemapSize):be[ne]=ae?S.image[ne].image:S.image[ne],be[ne]=fe(S,be[ne]);const W=be[0],le=s.convert(S.format,S.colorSpace),de=s.convert(S.type),Be=_(S.internalFormat,le,de,S.colorSpace),Fe=S.isVideoTexture!==!0,Ze=X.__version===void 0||q===!0,N=J.dataReady;let me=R(S,W);Ie(i.TEXTURE_CUBE_MAP,S);let j;if(Xe){Fe&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Be,W.width,W.height);for(let ne=0;ne<6;ne++){j=be[ne].mipmaps;for(let Me=0;Me<j.length;Me++){const _e=j[Me];S.format!==_n?le!==null?Fe?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,0,0,_e.width,_e.height,le,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,Be,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,0,0,_e.width,_e.height,le,de,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me,Be,_e.width,_e.height,0,le,de,_e.data)}}}else{if(j=S.mipmaps,Fe&&Ze){j.length>0&&me++;const ne=$(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Be,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ae){Fe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,be[ne].width,be[ne].height,le,de,be[ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Be,be[ne].width,be[ne].height,0,le,de,be[ne].data);for(let Me=0;Me<j.length;Me++){const ke=j[Me].image[ne].image;Fe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,0,0,ke.width,ke.height,le,de,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,Be,ke.width,ke.height,0,le,de,ke.data)}}else{Fe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,le,de,be[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Be,le,de,be[ne]);for(let Me=0;Me<j.length;Me++){const _e=j[Me];Fe?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,0,0,le,de,_e.image[ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Me+1,Be,le,de,_e.image[ne])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),X.__version=J.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function pe(T,S,U,q,J,X){const we=s.convert(U.format,U.colorSpace),ie=s.convert(U.type),ve=_(U.internalFormat,we,ie,U.colorSpace),Xe=n.get(S),ae=n.get(U);if(ae.__renderTarget=S,!Xe.__hasExternalTextures){const be=Math.max(1,S.width>>X),W=Math.max(1,S.height>>X);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,X,ve,be,W,S.depth,0,we,ie,null):t.texImage2D(J,X,ve,be,W,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,J,ae.__webglTexture,0,Q(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,J,ae.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(T,S,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),S.depthBuffer){const q=S.depthTexture,J=q&&q.isDepthTexture?q.type:null,X=x(S.stencilBuffer,J),we=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=Q(S);te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,X,S.width,S.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,X,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,X,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,T)}else{const q=S.textures;for(let J=0;J<q.length;J++){const X=q[J],we=s.convert(X.format,X.colorSpace),ie=s.convert(X.type),ve=_(X.internalFormat,we,ie,X.colorSpace),Xe=Q(S);U&&te(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,ve,S.width,S.height):te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,ve,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ve,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const J=q.__webglTexture,X=Q(S);if(S.depthTexture.format===kr)te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(S.depthTexture.format===Vr)te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function qe(T){const S=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=q}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Re(S.__webglFramebuffer,T)}else if(U){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),oe(S.__webglDepthbuffer[q],T,!1);else{const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),oe(S.__webglDepthbuffer,T,!1);else{const q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(T,S,U){const q=n.get(T);S!==void 0&&pe(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&qe(T)}function je(T){const S=T.texture,U=n.get(T),q=n.get(S);T.addEventListener("dispose",A);const J=T.textures,X=T.isWebGLCubeRenderTarget===!0,we=J.length>1;if(we||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,o.memory.textures++),X){U.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer[ie]=[];for(let ve=0;ve<S.mipmaps.length;ve++)U.__webglFramebuffer[ie][ve]=i.createFramebuffer()}else U.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){U.__webglFramebuffer=[];for(let ie=0;ie<S.mipmaps.length;ie++)U.__webglFramebuffer[ie]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,ve=J.length;ie<ve;ie++){const Xe=n.get(J[ie]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&te(T)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ie=0;ie<J.length;ie++){const ve=J[ie];U.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ie]);const Xe=s.convert(ve.format,ve.colorSpace),ae=s.convert(ve.type),be=_(ve.internalFormat,Xe,ae,ve.colorSpace,T.isXRRenderTarget===!0),W=Q(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,be,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,U.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,S);for(let ie=0;ie<6;ie++)if(S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)pe(U.__webglFramebuffer[ie][ve],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve);else pe(U.__webglFramebuffer[ie],T,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ie=0,ve=J.length;ie<ve;ie++){const Xe=J[ie],ae=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Ie(i.TEXTURE_2D,Xe),pe(U.__webglFramebuffer,T,Xe,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,0),m(Xe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,q.__webglTexture),Ie(ie,S),S.mipmaps&&S.mipmaps.length>0)for(let ve=0;ve<S.mipmaps.length;ve++)pe(U.__webglFramebuffer[ve],T,S,i.COLOR_ATTACHMENT0,ie,ve);else pe(U.__webglFramebuffer,T,S,i.COLOR_ATTACHMENT0,ie,0);m(S)&&p(ie),t.unbindTexture()}T.depthBuffer&&qe(T)}function et(T){const S=T.textures;for(let U=0,q=S.length;U<q;U++){const J=S[U];if(m(J)){const X=y(T),we=n.get(J).__webglTexture;t.bindTexture(X,we),p(X),t.unbindTexture()}}}const Ue=[],L=[];function lt(T){if(T.samples>0){if(te(T)===!1){const S=T.textures,U=T.width,q=T.height;let J=i.COLOR_BUFFER_BIT;const X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(T),ie=S.length>1;if(ie)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);const Xe=n.get(S[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,U,q,0,0,U,q,J,i.NEAREST),c===!0&&(Ue.length=0,L.length=0,Ue.push(i.COLOR_ATTACHMENT0+ve),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ue.push(X),L.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);const Xe=n.get(S[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const S=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Q(T){return Math.min(r.maxSamples,T.samples)}function te(T){const S=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function K(T){const S=o.render.frame;h.get(T)!==S&&(h.set(T,S),T.update())}function fe(T,S){const U=T.colorSpace,q=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==sr&&U!==ri&&(Qe.getTransfer(U)===rt?(q!==_n||J!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),S}function $(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=B,this.setTexture3D=ee,this.setTextureCube=k,this.rebindTextures=Ce,this.setupRenderTarget=je,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=te}function Zg(i,e){function t(n,r=ri){let s;const o=Qe.getTransfer(r);if(n===Kn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return i.BYTE;if(n===jl)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Jl)return i.RGB;if(n===_n)return i.RGBA;if(n===Ql)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===kr)return i.DEPTH_COMPONENT;if(n===Vr)return i.DEPTH_STENCIL;if(n===js)return i.RED;if(n===Xa)return i.RED_INTEGER;if(n===tu)return i.RG;if(n===Ya)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===Rs||n===Cs||n===Ps||n===Ds)if(o===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Rs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Rs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ps)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ds)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===aa||n===ca||n===la||n===ua)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===aa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===fa||n===da)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ha||n===fa)return o===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===da)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===va||n===xa||n===_a||n===ya||n===Ma||n===ba||n===Sa||n===wa||n===Ea||n===Ta||n===Aa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===pa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===va)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_a)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ma)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ea)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ta)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ls||n===Ra||n===Ca)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ls)return o===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ra)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nu||n===Pa||n===Da||n===La)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ls)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Pa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===La)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Lt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ht({vertexShader:$g,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ev extends ur{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const v=new Qg,m=t.getContextAttributes();let p=null,y=null;const _=[],x=[],R=new ue;let w=null;const A=new Ot;A.viewport=new st;const C=new Ot;C.viewport=new st;const M=[A,C],b=new Md;let P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let re=_[Z];return re===void 0&&(re=new Ao,_[Z]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Z){let re=_[Z];return re===void 0&&(re=new Ao,_[Z]=re),re.getGripSpace()},this.getHand=function(Z){let re=_[Z];return re===void 0&&(re=new Ao,_[Z]=re),re.getHandSpace()};function F(Z){const re=x.indexOf(Z.inputSource);if(re===-1)return;const pe=_[re];pe!==void 0&&(pe.update(Z.inputSource,Z.frame,l||o),pe.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<_.length;Z++){const re=x[Z];re!==null&&(x[Z]=null,_[Z].disconnect(re))}P=null,I=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,r=null,y=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,oe=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=m.stencil?Vr:kr,oe=m.stencil?Br:jn);const qe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(qe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new St(f.textureWidth,f.textureHeight,{format:_n,type:Kn,depthTexture:new Zs(f.textureWidth,f.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new St(d.framebufferWidth,d.framebufferHeight,{format:_n,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),We.setContext(r),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(Z){for(let re=0;re<Z.removed.length;re++){const pe=Z.removed[re],oe=x.indexOf(pe);oe>=0&&(x[oe]=null,_[oe].disconnect(pe))}for(let re=0;re<Z.added.length;re++){const pe=Z.added[re];let oe=x.indexOf(pe);if(oe===-1){for(let qe=0;qe<_.length;qe++)if(qe>=x.length){x.push(pe),oe=qe;break}else if(x[qe]===null){x[qe]=pe,oe=qe;break}if(oe===-1)break}const Re=_[oe];Re&&Re.connect(pe)}}const B=new D,ee=new D;function k(Z,re,pe){B.setFromMatrixPosition(re.matrixWorld),ee.setFromMatrixPosition(pe.matrixWorld);const oe=B.distanceTo(ee),Re=re.projectionMatrix.elements,qe=pe.projectionMatrix.elements,Ce=Re[14]/(Re[10]-1),je=Re[14]/(Re[10]+1),et=(Re[9]+1)/Re[5],Ue=(Re[9]-1)/Re[5],L=(Re[8]-1)/Re[0],lt=(qe[8]+1)/qe[0],Q=Ce*L,te=Ce*lt,K=oe/(-L+lt),fe=K*-L;if(re.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(fe),Z.translateZ(K),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Re[10]===-1)Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{const $=Ce+K,T=je+K,S=Q-fe,U=te+(oe-fe),q=et*je/T*$,J=Ue*je/T*$;Z.projectionMatrix.makePerspective(S,U,q,J,$,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function se(Z,re){re===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(re.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let re=Z.near,pe=Z.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(pe=v.depthFar)),b.near=C.near=A.near=re,b.far=C.far=A.far=pe,(P!==b.near||I!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,I=b.far),A.layers.mask=Z.layers.mask|2,C.layers.mask=Z.layers.mask|4,b.layers.mask=A.layers.mask|C.layers.mask;const oe=Z.parent,Re=b.cameras;se(b,oe);for(let qe=0;qe<Re.length;qe++)se(Re[qe],oe);Re.length===2?k(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),he(Z,b,oe)};function he(Z,re,pe){pe===null?Z.matrix.copy(re.matrixWorld):(Z.matrix.copy(pe.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(re.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(re.projectionMatrix),Z.projectionMatrixInverse.copy(re.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=or*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ye=null;function Ie(Z,re){if(h=re.getViewerPose(l||o),g=re,h!==null){const pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let oe=!1;pe.length!==b.cameras.length&&(b.cameras.length=0,oe=!0);for(let Ce=0;Ce<pe.length;Ce++){const je=pe[Ce];let et=null;if(d!==null)et=d.getViewport(je);else{const L=u.getViewSubImage(f,je);et=L.viewport,Ce===0&&(e.setRenderTargetTextures(y,L.colorTexture,L.depthStencilTexture),e.setRenderTarget(y))}let Ue=M[Ce];Ue===void 0&&(Ue=new Ot,Ue.layers.enable(Ce),Ue.viewport=new st,M[Ce]=Ue),Ue.matrix.fromArray(je.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(je.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(et.x,et.y,et.width,et.height),Ce===0&&(b.matrix.copy(Ue.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),oe===!0&&b.cameras.push(Ue)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){const Ce=u.getDepthInformation(pe[0]);Ce&&Ce.isValid&&Ce.texture&&v.init(e,Ce,r.renderState)}}for(let pe=0;pe<_.length;pe++){const oe=x[pe],Re=_[pe];oe!==null&&Re!==void 0&&Re.update(oe,re,l||o)}ye&&ye(Z,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}const We=new Tu;We.setAnimationLoop(Ie),this.setAnimationLoop=function(Z){ye=Z},this.dispose=function(){}}}const gi=new Cn,tv=new Ke;function nv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,lu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,gi.copy(x),gi.x*=-1,gi.y*=-1,gi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(gi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function iv(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function l(y,_){let x=r[y.id];x===void 0&&(g(y),x=h(y),r[y.id]=x,y.addEventListener("dispose",m));const R=_.program;n.updateUBOMapping(y,R);const w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function h(y){const _=u();y.__bindingPointIndex=_;const x=i.createBuffer(),R=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,R,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const _=r[y.id],x=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=x.length;w<A;w++){const C=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,b=C.length;M<b;M++){const P=C[M];if(d(P,w,M,R)===!0){const I=P.__offset,F=Array.isArray(P.value)?P.value:[P.value];let V=0;for(let Y=0;Y<F.length;Y++){const B=F[Y],ee=v(B);typeof B=="number"||typeof B=="boolean"?(P.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+V,P.__data)):B.isMatrix3?(P.__data[0]=B.elements[0],P.__data[1]=B.elements[1],P.__data[2]=B.elements[2],P.__data[3]=0,P.__data[4]=B.elements[3],P.__data[5]=B.elements[4],P.__data[6]=B.elements[5],P.__data[7]=0,P.__data[8]=B.elements[6],P.__data[9]=B.elements[7],P.__data[10]=B.elements[8],P.__data[11]=0):(B.toArray(P.__data,V),V+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,x,R){const w=y.value,A=_+"_"+x;if(R[A]===void 0)return typeof w=="number"||typeof w=="boolean"?R[A]=w:R[A]=w.clone(),!0;{const C=R[A];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return R[A]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(y){const _=y.uniforms;let x=0;const R=16;for(let A=0,C=_.length;A<C;A++){const M=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,P=M.length;b<P;b++){const I=M[b],F=Array.isArray(I.value)?I.value:[I.value];for(let V=0,Y=F.length;V<Y;V++){const B=F[V],ee=v(B),k=x%R,se=k%ee.boundary,he=k+se;x+=se,he!==0&&R-he<ee.storage&&(x+=R-he),I.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=ee.storage}}}const w=x%R;return w>0&&(x+=R-w),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class rv{constructor(e={}){const{canvas:t=tf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let R=!1;this._outputColorSpace=tn;let w=0,A=0,C=null,M=-1,b=null;const P=new st,I=new st;let F=null;const V=new Ye(0);let Y=0,B=t.width,ee=t.height,k=1,se=null,he=null;const ye=new st(0,0,B,ee),Ie=new st(0,0,B,ee);let We=!1;const Z=new fr;let re=!1,pe=!1;const oe=new Ke,Re=new Ke,qe=new D,Ce=new st,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function Ue(){return C===null?k:1}let L=n;function lt(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ga}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),L===null){const z="webgl2";if(L=lt(z,E),L===null)throw lt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Q,te,K,fe,$,T,S,U,q,J,X,we,ie,ve,Xe,ae,be,W,le,de,Be,Fe,Ze,N;function me(){Q=new pm(L),Q.init(),Fe=new Zg(L,Q),te=new am(L,Q,e,Fe),K=new Kg(L,Q),te.reverseDepthBuffer&&f&&K.buffers.depth.setReversed(!0),fe=new vm(L),$=new Ng,T=new jg(L,Q,K,$,te,Fe,fe),S=new lm(x),U=new dm(x),q=new Sd(L),Ze=new sm(L,q),J=new mm(L,q,fe,Ze),X=new _m(L,J,q,fe),le=new xm(L,te,T),ae=new cm($),we=new Ug(x,S,U,Q,te,Ze,ae),ie=new nv(x,$),ve=new zg,Xe=new Hg(Q),W=new rm(x,S,U,K,X,d,c),be=new Xg(x,X,te),N=new iv(L,fe,te,K),de=new om(L,Q,fe),Be=new gm(L,Q,fe),fe.programs=we.programs,x.capabilities=te,x.extensions=Q,x.properties=$,x.renderLists=ve,x.shadowMap=be,x.state=K,x.info=fe}me();const j=new ev(x,L);this.xr=j,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(E){E!==void 0&&(k=E,this.setSize(B,ee,!1))},this.getSize=function(E){return E.set(B,ee)},this.setSize=function(E,z,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=E,ee=z,t.width=Math.floor(E*k),t.height=Math.floor(z*k),G===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(B*k,ee*k).floor()},this.setDrawingBufferSize=function(E,z,G){B=E,ee=z,k=G,t.width=Math.floor(E*G),t.height=Math.floor(z*G),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,z,G,H){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,z,G,H),K.viewport(P.copy(ye).multiplyScalar(k).round())},this.getScissor=function(E){return E.copy(Ie)},this.setScissor=function(E,z,G,H){E.isVector4?Ie.set(E.x,E.y,E.z,E.w):Ie.set(E,z,G,H),K.scissor(I.copy(Ie).multiplyScalar(k).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){K.setScissorTest(We=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,G=!0){let H=0;if(E){let O=!1;if(C!==null){const ce=C.texture.format;O=ce===Ka||ce===Ya||ce===Xa}if(O){const ce=C.texture.type,xe=ce===Kn||ce===jn||ce===Or||ce===Br||ce===Wa||ce===qa,Ee=W.getClearColor(),Te=W.getClearAlpha(),ze=Ee.r,Ne=Ee.g,Pe=Ee.b;xe?(g[0]=ze,g[1]=Ne,g[2]=Pe,g[3]=Te,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=ze,v[1]=Ne,v[2]=Pe,v[3]=Te,L.clearBufferiv(L.COLOR,0,v))}else H|=L.COLOR_BUFFER_BIT}z&&(H|=L.DEPTH_BUFFER_BIT),G&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),W.dispose(),ve.dispose(),Xe.dispose(),$.dispose(),S.dispose(),U.dispose(),X.dispose(),Ze.dispose(),N.dispose(),we.dispose(),j.dispose(),j.removeEventListener("sessionstart",mc),j.removeEventListener("sessionend",gc),li.stop()};function ne(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const E=fe.autoReset,z=be.enabled,G=be.autoUpdate,H=be.needsUpdate,O=be.type;me(),fe.autoReset=E,be.enabled=z,be.autoUpdate=G,be.needsUpdate=H,be.type=O}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ke(E){const z=E.target;z.removeEventListener("dispose",ke),dt(z)}function dt(E){It(E),$.remove(E)}function It(E){const z=$.get(E).programs;z!==void 0&&(z.forEach(function(G){we.releaseProgram(G)}),E.isShaderMaterial&&we.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,G,H,O,ce){z===null&&(z=je);const xe=O.isMesh&&O.matrixWorld.determinant()<0,Ee=Hu(E,z,G,H,O);K.setMaterial(H,xe);let Te=G.index,ze=1;if(H.wireframe===!0){if(Te=J.getWireframeAttribute(G),Te===void 0)return;ze=2}const Ne=G.drawRange,Pe=G.attributes.position;let $e=Ne.start*ze,tt=(Ne.start+Ne.count)*ze;ce!==null&&($e=Math.max($e,ce.start*ze),tt=Math.min(tt,(ce.start+ce.count)*ze)),Te!==null?($e=Math.max($e,0),tt=Math.min(tt,Te.count)):Pe!=null&&($e=Math.max($e,0),tt=Math.min(tt,Pe.count));const _t=tt-$e;if(_t<0||_t===1/0)return;Ze.setup(O,H,Ee,G,Te);let pt,Je=de;if(Te!==null&&(pt=q.get(Te),Je=Be,Je.setIndex(pt)),O.isMesh)H.wireframe===!0?(K.setLineWidth(H.wireframeLinewidth*Ue()),Je.setMode(L.LINES)):Je.setMode(L.TRIANGLES);else if(O.isLine){let Le=H.linewidth;Le===void 0&&(Le=1),K.setLineWidth(Le*Ue()),O.isLineSegments?Je.setMode(L.LINES):O.isLineLoop?Je.setMode(L.LINE_LOOP):Je.setMode(L.LINE_STRIP)}else O.isPoints?Je.setMode(L.POINTS):O.isSprite&&Je.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Je.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Le=O._multiDrawStarts,Rt=O._multiDrawCounts,nt=O._multiDrawCount,fn=Te?q.get(Te).bytesPerElement:1,Ci=$.get(H).currentProgram.getUniforms();for(let $t=0;$t<nt;$t++)Ci.setValue(L,"_gl_DrawID",$t),Je.render(Le[$t]/fn,Rt[$t])}else if(O.isInstancedMesh)Je.renderInstances($e,_t,O.count);else if(G.isInstancedBufferGeometry){const Le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Rt=Math.min(G.instanceCount,Le);Je.renderInstances($e,_t,Rt)}else Je.render($e,_t)};function it(E,z,G){E.transparent===!0&&E.side===qt&&E.forceSinglePass===!1?(E.side=Dt,E.needsUpdate=!0,$r(E,z,G),E.side=ai,E.needsUpdate=!0,$r(E,z,G),E.side=qt):$r(E,z,G)}this.compile=function(E,z,G=null){G===null&&(G=E),p=Xe.get(G),p.init(z),_.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const H=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ce=O.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){const Ee=ce[xe];it(Ee,G,O),H.add(Ee)}else it(ce,G,O),H.add(ce)}),p=_.pop(),H},this.compileAsync=function(E,z,G=null){const H=this.compile(E,z,G);return new Promise(O=>{function ce(){if(H.forEach(function(xe){$.get(xe).currentProgram.isReady()&&H.delete(xe)}),H.size===0){O(E);return}setTimeout(ce,10)}Q.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let hn=null;function Ln(E){hn&&hn(E)}function mc(){li.stop()}function gc(){li.start()}const li=new Tu;li.setAnimationLoop(Ln),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(E){hn=E,j.setAnimationLoop(E),E===null?li.stop():li.start()},j.addEventListener("sessionstart",mc),j.addEventListener("sessionend",gc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,z,C),p=Xe.get(E,_.length),p.init(z),_.push(p),Re.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Re),pe=this.localClippingEnabled,re=ae.init(this.clippingPlanes,pe),m=ve.get(E,y.length),m.init(),y.push(m),j.enabled===!0&&j.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&ro(ce,z,-1/0,x.sortObjects)}ro(E,z,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(se,he),et=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,et&&W.addToRenderList(m,E),this.info.render.frame++,re===!0&&ae.beginShadows();const G=p.state.shadowsArray;be.render(G,E,z),re===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ce=z.cameras;if(O.length>0)for(let xe=0,Ee=ce.length;xe<Ee;xe++){const Te=ce[xe];xc(H,O,E,Te)}et&&W.render(E);for(let xe=0,Ee=ce.length;xe<Ee;xe++){const Te=ce[xe];vc(m,E,Te,Te.viewport)}}else O.length>0&&xc(H,O,E,z),et&&W.render(E),vc(m,E,z);C!==null&&A===0&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(x,E,z),Ze.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],re===!0&&ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ro(E,z,G,H){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Z.intersectsSprite(E)){H&&Ce.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Re);const xe=X.update(E),Ee=E.material;Ee.visible&&m.push(E,xe,Ee,G,Ce.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Z.intersectsObject(E))){const xe=X.update(E),Ee=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ce.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ce.copy(xe.boundingSphere.center)),Ce.applyMatrix4(E.matrixWorld).applyMatrix4(Re)),Array.isArray(Ee)){const Te=xe.groups;for(let ze=0,Ne=Te.length;ze<Ne;ze++){const Pe=Te[ze],$e=Ee[Pe.materialIndex];$e&&$e.visible&&m.push(E,xe,$e,G,Ce.z,Pe)}}else Ee.visible&&m.push(E,xe,Ee,G,Ce.z,null)}}const ce=E.children;for(let xe=0,Ee=ce.length;xe<Ee;xe++)ro(ce[xe],z,G,H)}function vc(E,z,G,H){const O=E.opaque,ce=E.transmissive,xe=E.transparent;p.setupLightsView(G),re===!0&&ae.setGlobalState(x.clippingPlanes,G),H&&K.viewport(P.copy(H)),O.length>0&&Zr(O,z,G),ce.length>0&&Zr(ce,z,G),xe.length>0&&Zr(xe,z,G),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function xc(E,z,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new St(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Pn:Kn,minFilter:An,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const ce=p.state.transmissionRenderTarget[H.id],xe=H.viewport||P;ce.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);const Ee=x.getRenderTarget();x.setRenderTarget(ce),x.getClearColor(V),Y=x.getClearAlpha(),Y<1&&x.setClearColor(16777215,.5),x.clear(),et&&W.render(G);const Te=x.toneMapping;x.toneMapping=oi;const ze=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),re===!0&&ae.setGlobalState(x.clippingPlanes,H),Zr(E,G,H),T.updateMultisampleRenderTarget(ce),T.updateRenderTargetMipmap(ce),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let Pe=0,$e=z.length;Pe<$e;Pe++){const tt=z[Pe],_t=tt.object,pt=tt.geometry,Je=tt.material,Le=tt.group;if(Je.side===qt&&_t.layers.test(H.layers)){const Rt=Je.side;Je.side=Dt,Je.needsUpdate=!0,_c(_t,G,H,pt,Je,Le),Je.side=Rt,Je.needsUpdate=!0,Ne=!0}}Ne===!0&&(T.updateMultisampleRenderTarget(ce),T.updateRenderTargetMipmap(ce))}x.setRenderTarget(Ee),x.setClearColor(V,Y),ze!==void 0&&(H.viewport=ze),x.toneMapping=Te}function Zr(E,z,G){const H=z.isScene===!0?z.overrideMaterial:null;for(let O=0,ce=E.length;O<ce;O++){const xe=E[O],Ee=xe.object,Te=xe.geometry,ze=xe.group;let Ne=xe.material;Ne.allowOverride===!0&&H!==null&&(Ne=H),Ee.layers.test(G.layers)&&_c(Ee,z,G,Te,Ne,ze)}}function _c(E,z,G,H,O,ce){E.onBeforeRender(x,z,G,H,O,ce),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,z,G,H,E,ce),O.transparent===!0&&O.side===qt&&O.forceSinglePass===!1?(O.side=Dt,O.needsUpdate=!0,x.renderBufferDirect(G,z,H,O,E,ce),O.side=ai,O.needsUpdate=!0,x.renderBufferDirect(G,z,H,O,E,ce),O.side=qt):x.renderBufferDirect(G,z,H,O,E,ce),E.onAfterRender(x,z,G,H,O,ce)}function $r(E,z,G){z.isScene!==!0&&(z=je);const H=$.get(E),O=p.state.lights,ce=p.state.shadowsArray,xe=O.state.version,Ee=we.getParameters(E,O.state,ce,z,G),Te=we.getProgramCacheKey(Ee);let ze=H.programs;H.environment=E.isMeshStandardMaterial?z.environment:null,H.fog=z.fog,H.envMap=(E.isMeshStandardMaterial?U:S).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",ke),ze=new Map,H.programs=ze);let Ne=ze.get(Te);if(Ne!==void 0){if(H.currentProgram===Ne&&H.lightsStateVersion===xe)return Mc(E,Ee),Ne}else Ee.uniforms=we.getUniforms(E),E.onBeforeCompile(Ee,x),Ne=we.acquireProgram(Ee,Te),ze.set(Te,Ne),H.uniforms=Ee.uniforms;const Pe=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),Mc(E,Ee),H.needsLights=qu(E),H.lightsStateVersion=xe,H.needsLights&&(Pe.ambientLightColor.value=O.state.ambient,Pe.lightProbe.value=O.state.probe,Pe.directionalLights.value=O.state.directional,Pe.directionalLightShadows.value=O.state.directionalShadow,Pe.spotLights.value=O.state.spot,Pe.spotLightShadows.value=O.state.spotShadow,Pe.rectAreaLights.value=O.state.rectArea,Pe.ltc_1.value=O.state.rectAreaLTC1,Pe.ltc_2.value=O.state.rectAreaLTC2,Pe.pointLights.value=O.state.point,Pe.pointLightShadows.value=O.state.pointShadow,Pe.hemisphereLights.value=O.state.hemi,Pe.directionalShadowMap.value=O.state.directionalShadowMap,Pe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Pe.spotShadowMap.value=O.state.spotShadowMap,Pe.spotLightMatrix.value=O.state.spotLightMatrix,Pe.spotLightMap.value=O.state.spotLightMap,Pe.pointShadowMap.value=O.state.pointShadowMap,Pe.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Ne,H.uniformsList=null,Ne}function yc(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Fs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Mc(E,z){const G=$.get(E);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Hu(E,z,G,H,O){z.isScene!==!0&&(z=je),T.resetTextureUnits();const ce=z.fog,xe=H.isMeshStandardMaterial?z.environment:null,Ee=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:sr,Te=(H.isMeshStandardMaterial?U:S).get(H.envMap||xe),ze=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ne=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,tt=!!G.morphAttributes.color;let _t=oi;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(_t=x.toneMapping);const pt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Je=pt!==void 0?pt.length:0,Le=$.get(H),Rt=p.state.lights;if(re===!0&&(pe===!0||E!==b)){const kt=E===b&&H.id===M;ae.setState(H,E,kt)}let nt=!1;H.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Rt.state.version||Le.outputColorSpace!==Ee||O.isBatchedMesh&&Le.batching===!1||!O.isBatchedMesh&&Le.batching===!0||O.isBatchedMesh&&Le.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Le.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Le.instancing===!1||!O.isInstancedMesh&&Le.instancing===!0||O.isSkinnedMesh&&Le.skinning===!1||!O.isSkinnedMesh&&Le.skinning===!0||O.isInstancedMesh&&Le.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Le.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Le.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Le.instancingMorph===!1&&O.morphTexture!==null||Le.envMap!==Te||H.fog===!0&&Le.fog!==ce||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==ze||Le.vertexTangents!==Ne||Le.morphTargets!==Pe||Le.morphNormals!==$e||Le.morphColors!==tt||Le.toneMapping!==_t||Le.morphTargetsCount!==Je)&&(nt=!0):(nt=!0,Le.__version=H.version);let fn=Le.currentProgram;nt===!0&&(fn=$r(H,z,O));let Ci=!1,$t=!1,vr=!1;const ut=fn.getUniforms(),on=Le.uniforms;if(K.useProgram(fn.program)&&(Ci=!0,$t=!0,vr=!0),H.id!==M&&(M=H.id,$t=!0),Ci||b!==E){K.buffers.depth.getReversed()?(oe.copy(E.projectionMatrix),rf(oe),sf(oe),ut.setValue(L,"projectionMatrix",oe)):ut.setValue(L,"projectionMatrix",E.projectionMatrix),ut.setValue(L,"viewMatrix",E.matrixWorldInverse);const Xt=ut.map.cameraPosition;Xt!==void 0&&Xt.setValue(L,qe.setFromMatrixPosition(E.matrixWorld)),te.logarithmicDepthBuffer&&ut.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ut.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,$t=!0,vr=!0)}if(O.isSkinnedMesh){ut.setOptional(L,O,"bindMatrix"),ut.setOptional(L,O,"bindMatrixInverse");const kt=O.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),ut.setValue(L,"boneTexture",kt.boneTexture,T))}O.isBatchedMesh&&(ut.setOptional(L,O,"batchingTexture"),ut.setValue(L,"batchingTexture",O._matricesTexture,T),ut.setOptional(L,O,"batchingIdTexture"),ut.setValue(L,"batchingIdTexture",O._indirectTexture,T),ut.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ut.setValue(L,"batchingColorTexture",O._colorsTexture,T));const an=G.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&le.update(O,G,fn),($t||Le.receiveShadow!==O.receiveShadow)&&(Le.receiveShadow=O.receiveShadow,ut.setValue(L,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(on.envMap.value=Te,on.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&z.environment!==null&&(on.envMapIntensity.value=z.environmentIntensity),$t&&(ut.setValue(L,"toneMappingExposure",x.toneMappingExposure),Le.needsLights&&Wu(on,vr),ce&&H.fog===!0&&ie.refreshFogUniforms(on,ce),ie.refreshMaterialUniforms(on,H,k,ee,p.state.transmissionRenderTarget[E.id]),Fs.upload(L,yc(Le),on,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fs.upload(L,yc(Le),on,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ut.setValue(L,"center",O.center),ut.setValue(L,"modelViewMatrix",O.modelViewMatrix),ut.setValue(L,"normalMatrix",O.normalMatrix),ut.setValue(L,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const kt=H.uniformsGroups;for(let Xt=0,so=kt.length;Xt<so;Xt++){const ui=kt[Xt];N.update(ui,fn),N.bind(ui,fn)}}return fn}function Wu(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function qu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,z,G){const H=$.get(E);H.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),$.get(E.texture).__webglTexture=z,$.get(E.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:G,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const G=$.get(E);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};const Xu=L.createFramebuffer();this.setRenderTarget=function(E,z=0,G=0){C=E,w=z,A=G;let H=!0,O=null,ce=!1,xe=!1;if(E){const Te=$.get(E);if(Te.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(Te.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Te.__hasExternalTextures)T.rebindTextures(E,$.get(E.texture).__webglTexture,$.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(Te.__boundDepthTexture!==Pe){if(Pe!==null&&$.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(xe=!0);const Ne=$.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[z])?O=Ne[z][G]:O=Ne[z],ce=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?O=$.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[G]:O=Ne,P.copy(E.viewport),I.copy(E.scissor),F=E.scissorTest}else P.copy(ye).multiplyScalar(k).floor(),I.copy(Ie).multiplyScalar(k).floor(),F=We;if(G!==0&&(O=Xu),K.bindFramebuffer(L.FRAMEBUFFER,O)&&H&&K.drawBuffers(E,O),K.viewport(P),K.scissor(I),K.setScissorTest(F),ce){const Te=$.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,G)}else if(xe){const Te=$.get(E.texture),ze=z;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.__webglTexture,G,ze)}else if(E!==null&&G!==0){const Te=$.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Te.__webglTexture,G)}M=-1},this.readRenderTargetPixels=function(E,z,G,H,O,ce,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee){K.bindFramebuffer(L.FRAMEBUFFER,Ee);try{const Te=E.texture,ze=Te.format,Ne=Te.type;if(!te.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-H&&G>=0&&G<=E.height-O&&L.readPixels(z,G,H,O,Fe.convert(ze),Fe.convert(Ne),ce)}finally{const Te=C!==null?$.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(E,z,G,H,O,ce,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=$.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(Ee=Ee[xe]),Ee)if(z>=0&&z<=E.width-H&&G>=0&&G<=E.height-O){K.bindFramebuffer(L.FRAMEBUFFER,Ee);const Te=E.texture,ze=Te.format,Ne=Te.type;if(!te.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Pe),L.bufferData(L.PIXEL_PACK_BUFFER,ce.byteLength,L.STREAM_READ),L.readPixels(z,G,H,O,Fe.convert(ze),Fe.convert(Ne),0);const $e=C!==null?$.get(C).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,$e);const tt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await nf(L,tt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Pe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ce),L.deleteBuffer(Pe),L.deleteSync(tt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,G=0){const H=Math.pow(2,-G),O=Math.floor(E.image.width*H),ce=Math.floor(E.image.height*H),xe=z!==null?z.x:0,Ee=z!==null?z.y:0;T.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,xe,Ee,O,ce),K.unbindTexture()};const Yu=L.createFramebuffer(),Ku=L.createFramebuffer();this.copyTextureToTexture=function(E,z,G=null,H=null,O=0,ce=null){ce===null&&(O!==0?(Is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=O,O=0):ce=0);let xe,Ee,Te,ze,Ne,Pe,$e,tt,_t;const pt=E.isCompressedTexture?E.mipmaps[ce]:E.image;if(G!==null)xe=G.max.x-G.min.x,Ee=G.max.y-G.min.y,Te=G.isBox3?G.max.z-G.min.z:1,ze=G.min.x,Ne=G.min.y,Pe=G.isBox3?G.min.z:0;else{const an=Math.pow(2,-O);xe=Math.floor(pt.width*an),Ee=Math.floor(pt.height*an),E.isDataArrayTexture?Te=pt.depth:E.isData3DTexture?Te=Math.floor(pt.depth*an):Te=1,ze=0,Ne=0,Pe=0}H!==null?($e=H.x,tt=H.y,_t=H.z):($e=0,tt=0,_t=0);const Je=Fe.convert(z.format),Le=Fe.convert(z.type);let Rt;z.isData3DTexture?(T.setTexture3D(z,0),Rt=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(T.setTexture2DArray(z,0),Rt=L.TEXTURE_2D_ARRAY):(T.setTexture2D(z,0),Rt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const nt=L.getParameter(L.UNPACK_ROW_LENGTH),fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ci=L.getParameter(L.UNPACK_SKIP_PIXELS),$t=L.getParameter(L.UNPACK_SKIP_ROWS),vr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ne),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe);const ut=E.isDataArrayTexture||E.isData3DTexture,on=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const an=$.get(E),kt=$.get(z),Xt=$.get(an.__renderTarget),so=$.get(kt.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,Xt.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,so.__webglFramebuffer);for(let ui=0;ui<Te;ui++)ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$.get(E).__webglTexture,O,Pe+ui),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$.get(z).__webglTexture,ce,_t+ui)),L.blitFramebuffer(ze,Ne,xe,Ee,$e,tt,xe,Ee,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||E.isRenderTargetTexture||$.has(E)){const an=$.get(E),kt=$.get(z);K.bindFramebuffer(L.READ_FRAMEBUFFER,Yu),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ku);for(let Xt=0;Xt<Te;Xt++)ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,an.__webglTexture,O,Pe+Xt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,an.__webglTexture,O),on?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.__webglTexture,ce,_t+Xt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,ce),O!==0?L.blitFramebuffer(ze,Ne,xe,Ee,$e,tt,xe,Ee,L.COLOR_BUFFER_BIT,L.NEAREST):on?L.copyTexSubImage3D(Rt,ce,$e,tt,_t+Xt,ze,Ne,xe,Ee):L.copyTexSubImage2D(Rt,ce,$e,tt,ze,Ne,xe,Ee);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else on?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Rt,ce,$e,tt,_t,xe,Ee,Te,Je,Le,pt.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Rt,ce,$e,tt,_t,xe,Ee,Te,Je,pt.data):L.texSubImage3D(Rt,ce,$e,tt,_t,xe,Ee,Te,Je,Le,pt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ce,$e,tt,xe,Ee,Je,Le,pt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ce,$e,tt,pt.width,pt.height,Je,pt.data):L.texSubImage2D(L.TEXTURE_2D,ce,$e,tt,xe,Ee,Je,Le,pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,nt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ci),L.pixelStorei(L.UNPACK_SKIP_ROWS,$t),L.pixelStorei(L.UNPACK_SKIP_IMAGES,vr),ce===0&&z.generateMipmaps&&L.generateMipmap(Rt),K.unbindTexture()},this.copyTextureToTexture3D=function(E,z,G=null,H=null,O=0){return Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,G,H,O)},this.initRenderTarget=function(E){$.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),K.unbindTexture()},this.resetState=function(){w=0,A=0,C=null,K.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const ot={z0:9,z1:9.6,x:1.1,spring:2.28,rise:.86,hinge:9.46},to=(ot.z0+ot.z1)*.5;function Du(i){const e=Math.min(1,Math.max(0,.5+(i-to)/2.8));return e*e*(3-2*e)}function lc(i,e){const t=Math.hypot(Math.max(0,Math.abs(i)-.44),Math.max(0,9.2-e,e-10.56)),n=Math.max(0,Math.min(1,(2.04-t)/1.62));return Math.PI/2*n*n*(3-2*n)}const Se={x0:7,x1:7.7,z:31.2,halfZ:1.15,spring:2.35,rise:.85,hinge:7.56},no=(Se.x0+Se.x1)*.5;function Lu(i){const e=Math.min(1,Math.max(0,.5+(i-no)/2.8));return e*e*(3-2*e)}function uc(i,e){const t=Math.hypot(Math.max(0,7.2-i,i-8.68),Math.max(0,Math.abs(e-Se.z)-.46)),n=Math.max(0,Math.min(1,(2.1-t)/1.65));return Math.PI/2*n*n*(3-2*n)}const io=`
uniform float uOcclusion, uDoor, uDoor2, uLamp;
const vec3 pilotLight=vec3(0.,3.015,8.64);
float archField(vec2 p){
  return max(-p.y,(length(vec2(p.x/${ot.x},max(0.,p.y-${ot.spring})/${ot.rise}))-1.)*${ot.rise});
}
bool throughWall(vec3 a, vec3 b){
  if(max(a.z,b.z)<=9.||min(a.z,b.z)>=9.6)return true;
  vec2 t=abs(a.z-b.z)<1.e-7?vec2(0.,1.):clamp((vec2(9.,9.6)-a.z)/(b.z-a.z),0.,1.);
  return max(archField(mix(a.xy,b.xy,t.x)),archField(mix(a.xy,b.xy,t.y)))<=0.;
}
bool hitLeaf(vec3 a, vec3 b, float side){
  // Exact segment vs oriented box zero surface in each hinge's local coordinates.
  float c=cos(uDoor), s=sin(uDoor);
  mat2 basis=mat2(-side*c,side*s,s,c);
  vec2 h=vec2(1.06*side,${ot.hinge});
  a.xz=basis*(a.xz-h);b.xz=basis*(b.xz-h);
  vec3 d=b-a;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-.012,.018,-.045)-a)/d, v=(vec3(1.055,2.252,.045)-a)/d;
  vec3 l=min(u,v),r=max(u,v);
  return max(max(l.x,l.y),max(l.z,0.))<=min(min(r.x,r.y),min(r.z,1.));
}
float bulkheadArchField(vec2 zy){
  return max(-zy.y,(length(vec2((zy.x-${Se.z})/${Se.halfZ},max(0.,zy.y-${Se.spring})/${Se.rise}))-1.)*${Se.rise});
}
bool throughBulkhead(vec3 a, vec3 b){
  if(max(a.z,b.z)<=9.6||max(a.x,b.x)<=float(${Se.x0})||min(a.x,b.x)>=float(${Se.x1}))return true;
  vec2 t=abs(a.x-b.x)<1.e-7?vec2(0.,1.):clamp((vec2(float(${Se.x0}),float(${Se.x1}))-a.x)/(b.x-a.x),0.,1.);
  vec2 p0=mix(a.zy,b.zy,t.x), p1=mix(a.zy,b.zy,t.y);
  if(p0.x>9.6 && bulkheadArchField(p0)>0.)return false;
  if(p1.x>9.6 && bulkheadArchField(p1)>0.)return false;
  return true;
}
bool hitBulkheadLeaf(vec3 a, vec3 b, float side){
  // Watertight bronze door leaves hinged at (${Se.hinge}, ${Se.z} + 1.11*side), swinging into +X.
  float c=cos(uDoor2), s=sin(uDoor2);
  mat2 basis=mat2(c,s,side*s,-side*c);
  vec2 h=vec2(float(${Se.hinge}),float(${Se.z})+1.11*side);
  vec2 al=basis*(a.xz-h), bl=basis*(b.xz-h);
  vec3 a3=vec3(al.x,a.y,al.y), b3=vec3(bl.x,b.y,bl.y);
  vec3 d=b3-a3;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-.06,.02,-.015)-a3)/d, v=(vec3(.06,2.33,1.105)-a3)/d;
  vec3 l=min(u,v),r=max(u,v);
  return max(max(l.x,l.y),max(l.z,0.))<=min(min(r.x,r.y),min(r.z,1.));
}
bool clearPath(vec3 a,vec3 b){
  if(uOcclusion<.5)return true;
  if(max(a.z,b.z)>9.&&min(a.z,b.z)<10.57){
    if(!throughWall(a,b))return false;
    if(min(a.y,b.y)<2.26 && max(a.z,b.z)>9.41 && min(a.x,b.x)<1.11 && max(a.x,b.x)>-1.11 &&
       (hitLeaf(a,b,1.)||hitLeaf(a,b,-1.)))return false;
  }
  if(max(a.z,b.z)>9.6 && max(a.x,b.x)>float(${Se.x0}) && min(a.x,b.x)<8.74){
    if(!throughBulkhead(a,b))return false;
    if(min(a.y,b.y)<2.34 && max(a.x,b.x)>7.48 && min(a.z,b.z)<32.36 && max(a.z,b.z)>30.04 &&
       (hitBulkheadLeaf(a,b,1.)||hitBulkheadLeaf(a,b,-1.)))return false;
  }
  // The older plant's rectangle is only present between its original end walls.
  for(int i=0;i<2;i++){
    float x=5.5+.4*float(i);
    if((a.x-x)*(b.x-x)<0.){
      vec2 yz=mix(a.yz,b.yz,(x-a.x)/(b.x-a.x));
      if(yz.y<9. && (abs(yz.y)>.7||yz.x<0.||yz.x>2.35))return false;
    }
  }
  return true;
}
vec3 pilot(vec3 p, vec3 n, float t){
  vec3 delta=pilotLight-p;
  float r2=dot(delta,delta);
  if(uLamp<=0. || r2>30. || !clearPath(pilotLight,p+n*.002))return vec3(0.);
  float atten=(1.-smoothstep(12.,30.,r2))/(1.+r2);
  return vec3(1.,.54,.19)*max(0.,dot(normalize(delta),n))*atten*(2.25+.075*sin(t*6.));
}
`;function Bo(i){const[e,t,n]=i.grid,r=e*t*n;if(i.probes.length!==r)throw Error("光照探针尺寸不符");const s=new Uint16Array(r*12*4),o=["sky","bounce"];for(const[l,h]of o.entries())for(const[u,f]of["+x","-x","+y","-y","+z","-z"].entries())for(const[d,g]of i.probes.entries())g[h][f].forEach((v,m)=>s[((6*l+u)*r+d)*4+m]=bf.toHalfFloat(v));const a=new su(s,e,t,12*n);a.type=Pn,a.minFilter=a.magFilter=Kt,a.needsUpdate=!0;const c=new D(...i.bounds_min);return{volume:a,min:c,span:new D(...i.bounds_max).sub(c),dims:new D(...i.grid)}}function hc(i,e){const t=document.createElement("canvas"),{width:n,height:r}=i.image;t.width=n,t.height=r*2;const s=t.getContext("2d");s.drawImage(i.image,0,0),s.drawImage(e.image,0,r),i.image.close(),e.image.close();const o=new hu(t);return o.flipY=!1,o.generateMipmaps=!1,o.minFilter=Kt,o}const Hs={poolFloor:1,poolWall:2,deck:3,west:4,east:5,end:6,ceiling:7,balcony:8,door:9,corridorFloor:10,corridorWall:11,corridorCeiling:12,ramp:13,portal:14,whiteWall:15,lancets:16,rose:17,vault:18,porcelain:19,basin:41,chrome:42,navy:43,lamp:44,abyssPortal:45,basaltWall:46,basaltDeck:47,abyssBasin:48,amberLamp:49,gunmetal:50,iron:20,paint:21,brass:22,plaster:23,tile:24,wood:25,rubber:26,cloth:27,sign:28,brick:29,leaf:30,bark:31,bulb:32,screen:33,shard:34,glass:35,stone:36,wallTile:37,dial:38,mud:39,railing:40},Xr=Object.fromEntries(Object.entries(Hs).map(([i,e])=>["K_"+i,e])),fc=`attribute float surface;
attribute vec2 uv2;
uniform highp sampler3D uGrid;
uniform vec3 uGridMin,uSpan,uDims;
uniform float uTime,uBounceScale;
varying vec3 pos,base,N,probe;
varying vec2 chart,st;
flat out int kind;
vec3 sampleProbe(highp sampler3D volume,vec3 q,vec3 n,float first) {
  vec3 z=(vec3(0.,2.,4.)+q.z+step(n,vec3(0.))+first)/12.;
  vec3 w=n*n;
  return texture(volume,vec3(q.xy,z.x)).rgb*w.x+
         texture(volume,vec3(q.xy,z.y)).rgb*w.y+
         texture(volume,vec3(q.xy,z.z)).rgb*w.z;
}
void main(){
  pos=(modelMatrix*vec4(position,1.)).xyz;
  base=color;
  N=mat3(modelMatrix)*normal;
  kind=int(surface+.5);
  #ifdef USE_INSTANCING
    if(uv.x>.25){
      // Clip the free end differently on each shard while keeping its bearing
      // corner (negative X) and the two sides of its rim aligned.
      vec2 t=fract(instanceMatrix[3].xz*vec2(31.3,51.7));
      pos.z*=1.-.57*t.x*max(0.,pos.x);
      pos.x-=.39*t.y*max(pos.x+.18,0.)*max(0.,-pos.z);
    }
    pos=(instanceMatrix*vec4(pos,1.)).xyz;
    mat3 basis=mat3(instanceMatrix);
    N=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
    base*=instanceColor;
  #endif
  if(kind==K_leaf)
    pos.xz+=.021*vec2(sin(uTime*.87+pos.y*2.+pos.z),cos(uTime*.63+pos.x+pos.y));
  chart=uv2; st=uv;
  probe=vec3(0.);
  if(kind>=20 && kind!=K_basin){
    vec3 q=(clamp((pos-uGridMin)/uSpan,0.,1.)*(uDims-1.)+.5)/uDims;
    probe=sampleProbe(uGrid,q,N,0.)+sampleProbe(uGrid,q,N,6.)*uBounceScale;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,sv=`uniform sampler2D uLight, uMicro, uCeramic, uGlassMirror, uFocus;
uniform highp sampler2DShadow uGalleryDepth, uTorchDepth;
uniform samplerCube uVault;
uniform mat4 uGlassVP,uGalleryVP,uTorchVP;
uniform vec3 uSun,uEye,uRay,uHit,uTint,uHitN;
uniform float uTime,uBounceScale,uReflect,uFlash,uPlanar;
uniform vec4 uBasinRect[5];
varying vec3 pos,base,N,probe;
varying vec2 chart,st;
flat in int kind;
// COMMON
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
  vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
vec3 decodeLight(vec3 x) {
  vec3 t=pow(x,vec3(2.2));
  return t/max(1.-t,vec3(.001));
}
vec3 irradiance(vec2 uv) {
  vec3 sky=decodeLight(texture2D(uLight,uv*vec2(1.,.5)).rgb);
  vec3 rgb=decodeLight(texture2D(uLight,uv*vec2(1.,.5)+vec2(0.,.5)).rgb);
  return sky+uBounceScale*rgb;
}
float visibility(vec3 p,vec3 n){
  vec3 s=(uGalleryVP*vec4(p+n*.008,1.)).xyz;
  return texture(uGalleryDepth,s-vec3(0.,0.,.00023));
}
vec3 sunAt(vec3 p,vec3 n) {
  float r=max(0.,p.x+7.);
  if(p.z<9.6||r<.008||p.y>7.53)return vec3(0.);
  return vec3(9.6,8.3,7.6)*shaft(p,uSun,log2(1.+r*1.42))*visibility(p,n);
}
float strip(float x,float c,float h,float aa) {
  return 1.-smoothstep(max(0.,h-aa),h+aa,abs(x-c));
}
vec3 band(vec3 color, float dist) {
  float a=max(fwidth(dist),.0003);
  color=mix(color,vec3(.009,.043,.116),strip(dist,.441,.054,a)+strip(dist,.54,.018,a));
  color=mix(color,vec3(.65,.39,.105),strip(dist,.459,.009,a));
  return color;
}
// Staggered ginkgo motifs painted under the glaze in the blind eastern bays.
vec3 faience(vec3 color,vec2 uv){
  vec2 q=vec2(abs(uv.x),uv.y);
  if(q.x>1.55||abs(q.y)>1.95)return color;
  float a=max(.002,fwidth(q.x)+fwidth(q.y));
  float t=clamp((q.y+1.75)/2.89,0.,1.);
  float spine=.04+pow(t,3.)*.64;
  float stem=strip(q.x,spine,.022,a)*step(-1.75,q.y)*step(q.y,1.14);
  float feather=0., gilt=0.;
  for(int j=0;j<3;j++) {
    vec2 d=q-vec2(.1+.068*float(j),-1.22+.64*float(j));
    float f=sat(d.y/1.31);
    float width=sin(f*3.14159)*(.207-.021*float(j));
    float x=d.x-.92*f*f-.051*sin(f*3.14159);
    float leaf=(1.-smoothstep(width,width+a,abs(x)))*step(.001,f)*step(f,.999);
    feather=max(feather,leaf);
    gilt=max(gilt,leaf*strip(x,0.,.013,a));
  }
  vec2 d=q-vec2(0.,.58);
  float angle=atan(d.x,d.y);
  float l=length(d),flute=cos(angle*18.);
  float fan=(1.-smoothstep(1.01+.067*flute,1.01+.067*flute+a,l))*step(angle,1.21);
  vec3 b=mix(color,vec3(.025,.19,.257),sat(stem+feather));
  b=mix(b,vec3(.73,.41,.072),max(gilt,fan));
  return mix(b,vec3(.033,.102,.152),fan*(1.-smoothstep(-.96,-.65,flute)));
}
float ggx(vec3 n,vec3 v,vec3 l,float rough) {
  float nv=sat(dot(n,v)), nl=sat(dot(n,l));
  vec3 h=normalize(v+l);
  float nh=sat(dot(n,h)),a2=pow(max(.075,rough),4.);
  float d=1.-nh*nh*(1.-a2),k=pow(rough+1.,2.)*.125;
  return min(40.,nl*.25*a2/(3.141593*d*d*max(.0001,mix(nv,1.,k)*mix(nl,1.,k))));
}
vec3 tile(vec2 q,vec3 c,vec3 u,vec3 v,inout vec3 n,inout float rough) {
  vec2 f=fract(q)-.5,edge=.5-abs(f),pixel=max(fwidth(q),vec2(.002));
  float seed=hash(floor(q));
  vec2 bevel=(1.-smoothstep(vec2(.007),vec2(.042)+pixel*.4,edge))*sign(f);
  vec2 joint=1.-smoothstep(.007-pixel*.55,.012+pixel*.55,edge);
  float vis=1.-smoothstep(.22,.68,max(pixel.x,pixel.y));
  float grout=max(joint.x,joint.y)*vis;
  vec4 micro=texture2D(uMicro,q*.139);
  vec3 albedo=texture2D(uCeramic,q*.092).rgb;
  float glaze=micro.g-.5;
  vec2 tilt=vec2(seed-.5,hash(floor(q)+.162)-.5)*.018;
  vec2 gradient=tilt+bevel*.235*vis+vec2(glaze,micro.r-.5)*.043;
  n=normalize(n+u*gradient.x+v*gradient.y);
  rough=mix(clamp(.19+.055*(seed-.5)+.16*glaze,.11,.34),.74,grout);
  return c*(.96+.065*seed)*mix(vec3(1.),albedo, .16)*mix(1.,.49,grout);
}
vec3 glassEmission(vec2 uv,vec3 n,vec3 v){
  float lod=clamp(log2(max(.001,length(fwidth(uv)*vec2(3072.,2048.)))),0.,6.6);
  vec3 pane=transmission(uv,lod);
  float lead=1.-smoothstep(.0003,.026,max(pane.r,max(pane.g,pane.b)));
  vec2 noise=texture2D(uMicro,uv*18.).rg-.5;
  vec3 r=reflect(-v,normalize(n+vec3(noise.x,noise.y,noise.x)*.16));
  vec3 reflection=textureLod(uVault,r,2.).rgb;
  float fr=.021+.18*pow(1.-sat(dot(n,v)),4.);
  return pane*vec3(3.62,3.19,3.01)*(.98+.35*noise.x)+
    vec3(.009,.007,.006)*lead+reflection*uReflect*fr;
}
// WATER
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(cameraPosition-pos);
  #ifdef WATER
    gl_FragColor=vec4(poolWater(pos,v),1.);
    return;
  #endif
  vec2 uv;
  if((kind==K_lancets && lancet(pos.zy,uv))||(kind==K_rose && roseWindow(pos.xy,uv))){
    gl_FragColor=vec4(glassEmission(uv,n,v),1.);return;
  }
  if(kind==K_lamp){gl_FragColor=vec4(base*(.11+uLamp*5.),1.);return;}
  vec3 c=base;
  vec3 light=(kind<20||kind==K_basin)?irradiance(chart):probe;
  float metal=0.,rough=.31,ao=1.;
  bool wall=kind==K_whiteWall||kind==K_lancets||kind==K_rose;
  if(wall||kind==K_porcelain||kind==K_portal||kind==K_basin){
    bool vertical=abs(n.y)<.5, along=abs(n.x)>.5;
    vec3 ux=along?vec3(0,0,1):vec3(1,0,0), uy=vertical?vec3(0,1,0):vec3(0,0,1);
    vec2 q=vec2(dot(pos,ux),dot(pos,uy));
    float scale=wall?.1875:.256;
    if(kind==K_basin)scale=.096;
    if(wall){
      float d=mod(q.x,4.8)-2.4;
      if(pos.x>6.99 && pos.z<28.8)c=faience(c,vec2(d,pos.y-2.58));
      if(kind==K_rose&&abs(pos.x)>4.6)c=faience(c,vec2(abs(pos.x)-5.79,pos.y-3.5)*1.29);
      if(kind!=K_rose||abs(pos.x)>4.49)c=band(c,min(pos.y,5.35-pos.y));
      ao*=1.-.29*exp(-max(0.,pos.y)*3.9);
      if(along)ao*=1.-.22*exp(-max(0.,2.15-abs(d))*3.);
    }else if(kind==K_porcelain){
      float d=max(abs(pos.x)-4.35,abs(pos.z-21.65)-9.10);
      c=band(c,d);
      float a=fwidth(d)+.0001;
      float grain=abs(pos.x)-4.35>abs(pos.z-21.65)-9.10?pos.z:pos.x;
      float grill=strip(d,.314,.041,a);
      float bars=(1.-smoothstep(.16,.39,abs(fract(grain*23.)-.5)))*(1.-smoothstep(.21,.58,fwidth(grain*23.)));
      c=mix(c,mix(vec3(.14,.119,.079),vec3(.012),bars),grill);
      ao*=1.-.35*exp(-max(0.,min(7.-abs(pos.x),12.-abs(pos.z-21.6)))*3.);
    }
    c=tile(q/scale,c,ux,uy,n,rough);
  }else if(kind==K_vault){
    vec2 q=vec2(asin(clamp(pos.x/7.,-1.,1.))*5.72,pos.z);
    c=tile(q/.203,c,vec3(1,0,0),vec3(0,0,1),n,rough);
    rough+=.19;
  }else if(kind==K_brass || kind==K_iron || kind==K_chrome){
    metal=kind==K_iron?.64:.93;
    rough=(kind==K_chrome?.088:kind==K_brass?.185:.41)+texture2D(uMicro,(pos.xy+pos.zz)*.42).r*.073;
  }else{
    vec4 grain=texture2D(uMicro,(pos.xy+.72*pos.zy)*.67);
    c*=.88+.19*grain.g;
    if(kind==K_stone)rough=.48;
    if(kind==K_paint)c*=.57+.55*smoothstep(.25,.57,grain.x);
  }
  vec3 sun=sunAt(pos,n);
  light+=sun*sat(dot(n,uSun));
  if(uFlash>0.)light+=flashlight(pos,n);
  if(pos.z<14.)light+=pilot(pos,n,uTime);
  vec3 result=c*light*ao*(1.-metal*.85);
  if(uReflect>0.){
    vec3 dir=reflect(-v,n);
    vec3 env=textureLod(uVault,dir,rough*6.3).rgb;
    vec3 f0=mix(vec3(.038),c,metal);
    vec3 fr=f0+(1.-f0)*pow(1.-sat(dot(n,v)),5.);
    result+=fr*ao*(env*mix(.86,1.46,metal)*(1.-rough*rough)+sun*ggx(n,v,uSun,rough));
  }
  gl_FragColor=vec4(result,1.);
}
`,Iu=`// The side light occupies the right third, the rose the left two thirds.
// UV origin = first decoded pixel, matching GlassPlate::transmit.
uniform sampler2D uGlass;
vec3 transmission(vec2 uv, float lod) {
  vec3 ink=textureLod(uGlass,uv,lod).rgb;
  return pow(max(vec3(0.),(ink*255.-37.)/218.),vec3(2.2));
}
bool lancet(vec2 zy,out vec2 uv){
  float k=floor((zy.x-9.6)/4.8);
  float a=(zy.x-12.-k*4.8)/1.76,t=abs(a);
  if(k<0.||k>4.||t>1.||zy.y<.68||zy.y>5.20+2.32*sqrt(max(0.,(1.-t)*(1.+.45*t))))return false;
  float u=.5-.5*a,v=(7.52-zy.y)/6.84;
  if(k!=4.&&v>.795&&v<.915&&u>.08&&u<.33)u=1.-u;
  uv=vec2((2.+u)/3.,v);
  return true;
}
bool roseWindow(vec2 xy,out vec2 uv){
  vec2 q=(xy-vec2(0.,4.55))/3.78;
  uv=(1.-q)/vec2(3.,2.);
  return dot(q,q)<=1.;
}
vec3 shaft(vec3 p,vec3 sunDir,float blur) {
  vec2 uv;
  float ray=(-7.-p.x)/sunDir.x;
  if(ray<0.||!lancet(p.zy+sunDir.zy*ray,uv))return vec3(0.);
  return transmission(uv,blur);
}
`,dc=`// One blockage decision for both wings, direct light and the moving bounce.
vec3 flashlight(vec3 p,vec3 n){
  vec3 L=uEye-p;
  float r=length(L);
  L/=max(r,.001);
  float cone=smoothstep(.909,.985,-dot(L,uRay));
  vec3 c=vec3(0.);
  vec3 contact=p+n*.004;
  if(cone>0. && r<17. && clearPath(uEye,contact)){
    vec4 shadow=uTorchVP*vec4(contact,1.);
    c=vec3(1.,.941,.821)*cone*texture(uTorchDepth,shadow.xyz/shadow.w-vec3(0,0,.00016))*clamp(dot(L,n),0.,1.)*14./(1.+r*r);
  }
  vec3 dp=p-uHit;
  vec3 to=dp/max(.001,length(dp));
  if(clearPath(uHit,contact))
    c+=uBounceScale*uTint*max(0.,dot(to,uHitN))*max(0.,dot(-to,n))/(1.+2.3*dot(dp,dp));
  return c;
}
`,ov=`// Snell ray into the five actual charts, then Beer-Lambert attenuation.
// The mirror is a separate clipped camera, never a baked picture of the glass.
uniform vec4 uRipples[8];
vec2 interactiveRipple(vec2 p, float t, out float crest) {
  vec2 s = vec2(0.);
  crest = 0.;
  for (int i = 0; i < 8; i++) {
    vec4 rp = uRipples[i];
    float age = t - rp.z;
    if (rp.w <= 0. || age < 0. || age > 4.6) continue;
    vec2 d = p - rp.xy;
    float r = length(d);
    float waveR = age * 1.48;
    float env = exp(-pow((r - waveR) * 1.9, 2.)) * exp(-age * 0.65) * rp.w;
    if (env < 0.002) continue;
    float ph = (r - waveR) * 16.5;
    s += (d / max(r, 0.03)) * cos(ph) * env * 0.34;
    crest += abs(sin(ph)) * env;
  }
  return s;
}
vec3 poolWater(vec3 p, vec3 v) {
  vec2 slope=waveSlope(p.xz,uTime);
  vec2 ripple=texture2D(uMicro,p.xz*.34+vec2(.006,.008)*uTime).rg-.5;
  float rCrest=0.;
  slope+=.049*ripple+interactiveRipple(p.xz,uTime,rCrest);
  vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
  vec3 r=refract(-v,n,1./1.333);
  vec2 limits=(sign(r.xz)*vec2(4.35,9.1)+vec2(0.,21.65)-p.xz);
  vec2 side=abs(limits)/max(abs(r.xz),vec2(.00001));
  float bottom=(-1.48-p.y)/min(-.001,r.y);
  float d=min(bottom,min(side.x,side.y));
  vec3 q=p+d*r;
  vec2 local=(q.xz-vec2(-4.35,12.55))/vec2(8.7,18.2), tex=local;
  vec2 coords=q.xz;
  vec3 normal=vec3(0,1,0);
  int index=0;
  if(d<bottom){
    bool xFace=side.x<side.y;
    index=xFace?(q.x<0.?1:2):(q.z<21.65?3:4);
    tex=vec2(xFace?local.y:local.x,1.+q.y/1.48);
    coords=vec2(xFace?q.z:q.x,q.y);
    normal=xFace?vec3(-sign(q.x),0,0):vec3(0,0,-sign(q.z-21.65));
  }
  vec4 rect=uBasinRect[index];
  vec3 indirect=irradiance(rect.xy+sat(tex.x)*vec2(rect.z,0.)+sat(tex.y)*vec2(0.,rect.w));
  vec2 cell=coords/.104;
  vec2 w=clamp(fwidth(cell),.001,1.);
  vec2 grout=1.-smoothstep(.016-.52*w,.016+.52*w,abs(fract(cell)-.5));
  vec3 china=vec3(.38,.78,.85)*(.88+.21*hash(floor(cell+.5)));
  float line=abs(mod(q.x+1.315,2.63)-1.315);
  float trim=max(strip(line,0.,.068,.022),strip(line,.19,.019,.017));
  if(index==0)china=mix(china,vec3(.012,.113,.201),trim);
  china*=1.-.48*max(grout.x,grout.y)*(1.-smoothstep(.26,.66,max(w.x,w.y)));
  vec3 towardSurface=-refract(-uSun,vec3(0,1,0),1./1.333);
  vec3 impact=q+towardSurface*((-.105-q.y)/towardSurface.y);
  float focus=texture2D(uFocus,coords/4.).r;
  vec3 sunlight=sunAt(impact,vec3(0,1,0))*max(0.,dot(normal,towardSurface));
  vec3 pool=china*(indirect+sunlight*(.32+.58*focus));
  if(uFlash>0.)pool+=china*flashlight(q,normal);
  vec3 absorb=exp(-vec3(.59,.124,.064)*d);
  pool=pool*absorb+vec3(.015,.235,.31)*(1.-absorb);
  pool+=vec3(.041,.125,.15)*max(0.,focus-.70)*(.45+min(1.,sunlight.g));
  float f=.0204+.9796*pow(1.-sat(dot(n,v)),5.);
  vec4 h=uGlassVP*vec4(p,1.);
  vec2 uv=h.xy/max(h.w,.0001)*.5+.5;
  uv+=vec2(n.x,-n.z)*(.082+.064*sat(dot(n,v)));
  vec3 reflection=texture2D(uGlassMirror,clamp(uv,.001,.999)).rgb;
  float fringe=smoothstep(.0,.032,min(min(local.x,local.y),min(1.-local.x,1.-local.y)));
  vec3 color=mix(pool,reflection*1.24,uReflect*uPlanar*min(.965,f+.084));
  color+=sunAt(p,n)*ggx(n,v,uSun,.135)*.084;
  color+=vec3(.55,.88,.96)*rCrest*.14;
  return color*mix(.83,1.,fringe);
}
`,Uu=`
vec2 waveSlope(vec2 p,float t) {
  vec2 s=vec2(0.);
  p*=1.57079633;
  s+=vec2(.029,.012)*sin(dot(p,vec2(5.,2.))-8.04*t);
  s+=vec2(-.012,.025)*sin(dot(p,vec2(-4.,9.))-10.76*t+.9);
  s+=vec2(.017,-.013)*sin(dot(p,vec2(12.,-8.))-13.07*t+.5);
  s+=vec2(.009,.018)*sin(dot(p,vec2(8.,16.))-15.11*t+2.);
  s+=vec2(-.009,.004)*sin(dot(p,vec2(-24.,9.))-18.88*t);
  s+=vec2(.001,.006)*sin(dot(p,vec2(6.,33.))-22.36*t+1.74);
  return s;
}`;function av(i,e){const t=new St(512,512,{type:Pn,depthBuffer:!1,wrapS:ci,wrapT:ci,generateMipmaps:!0,minFilter:An}),n=new vt(new bn(4.64,4.64,176,176),new ht({uniforms:{uTime:i,uSun:e},side:qt,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ei,forceSinglePass:!0,vertexShader:Uu+`
      uniform vec3 uSun;
      uniform float uTime;
      varying vec2 start,finish;
      vec2 travel(vec3 n){
        vec3 r=refract(-uSun,n,.75019);
        return r.xz*1.375/max(.01,-r.y);
      }
      void main(){
        start=position.xy;
        vec2 s=waveSlope(start,uTime);
        finish=start+travel(normalize(vec3(-s.x,1.,-s.y)))-travel(vec3(0,1,0));
        gl_Position=vec4(finish*.5,0.,1.);
      }`,fragmentShader:`
      varying vec2 start,finish;
      float area(vec2 q){return abs(determinant(mat2(dFdx(q),dFdy(q))));}
      void main(){
        float flux=area(start)/max(1.e-9,area(finish));
        gl_FragColor=vec4(min(flux,6.),0.,0.,1.);
      }`}));n.frustumCulled=!1;const r=new jr;let s=-1;return{texture:t.texture,update(o){s!==i.value&&(s=i.value,o.setRenderTarget(t),o.render(n,r),o.setRenderTarget(null))}}}function cv(i,e,t){const n=av(t.uniforms.uTime,t.uniforms.uSun),r=["mosaic","wet-w","wet-e","wet-n","wet-s"].map(l=>{const h=i.hall.surfaces.find(u=>u.name===l);return new st(...h.rect).multiplyScalar(1/512)}),s={...t.uniforms,uLight:{value:hc(i.day,i.tint)},uGrid:{value:i.galleryGI.volume},uGridMin:{value:i.galleryGI.min},uSpan:{value:i.galleryGI.span},uDims:{value:i.galleryGI.dims},uGlass:{value:i.glass},uVault:{value:null},uGalleryVP:{value:e.gallery.matrix},uGalleryDepth:{value:e.gallery.depth},uGlassVP:{value:new Ke},uGlassMirror:{value:null},uFocus:{value:n.texture},uBasinRect:{value:r}},o=sv.replace("// COMMON",Iu+io+dc),a=new ht({uniforms:s,defines:Xr,vertexShader:fc,fragmentShader:o,vertexColors:!0,side:qt}),c=new vt(new bn(8.7,18.2).rotateX(-Math.PI/2).translate(0,-.105,21.65),new ht({uniforms:s,defines:{...Xr,WATER:1},vertexShader:`varying vec3 pos,base,N,probe;varying vec2 chart,st;flat out int kind;
        void main(){pos=position;N=normal;base=probe=vec3(0.);chart=st=uv;kind=K_basin;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:o.replace("// WATER",Uu+ov)}));return c.name="Clear water",{hall:a,sheet:c,focus:n}}const lv=`uniform sampler2D uLight, uMicro, uCeramic, uAbyssMirror;
uniform highp sampler2DShadow uTorchDepth;
uniform samplerCube uAbyssEnv;
uniform mat4 uAbyssVP, uTorchVP;
uniform vec3 uEye, uRay, uHit, uTint, uHitN;
uniform float uTime, uBounceScale, uReflect, uFlash, uPlanar;
uniform vec4 uAbyssBasinRect[5];
uniform vec4 uRipples[8];
varying vec3 pos, base, N, probe;
varying vec2 chart, st;
flat in int kind;
// COMMON

const vec3 moonDir = normalize(vec3(0.28, 0.86, -0.42));

float sat(float x) { return clamp(x, 0., 1.); }
float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
vec3 decodeLight(vec3 x) {
  vec3 t = pow(x, vec3(2.2));
  return t / max(1. - t, vec3(.001));
}
vec3 irradiance(vec2 uv) {
  vec3 direct = decodeLight(texture2D(uLight, uv * vec2(1., .5)).rgb);
  vec3 bounce = decodeLight(texture2D(uLight, uv * vec2(1., .5) + vec2(0., .5)).rgb);
  return direct * 0.52 + uBounceScale * bounce * 1.38;
}
float strip(float x, float c, float h, float aa) {
  return 1. - smoothstep(max(0., h - aa), h + aa, abs(x - c));
}
float ggx(vec3 n, vec3 v, vec3 l, float rough) {
  float nv = sat(dot(n, v)), nl = sat(dot(n, l));
  vec3 h = normalize(v + l);
  float nh = sat(dot(n, h)), a2 = pow(max(.07, rough), 4.);
  float d = 1. - nh * nh * (1. - a2), k = pow(rough + 1., 2.) * .125;
  return min(36., nl * .25 * a2 / (3.141593 * d * d * max(.0001, mix(nv, 1., k) * mix(nl, 1., k))));
}

// Animated moonlit underwater caustic web cast through the curved glass dome.
float oceanCaustics(vec2 p, float t) {
  vec2 q1 = p * 0.62 + vec2(t * 0.17, -t * 0.13);
  vec2 q2 = p * 0.88 + vec2(-t * 0.14, t * 0.19);
  float a = sin(q1.x * 3.1 + sin(q1.y * 2.7 + t * 0.65)) * cos(q1.y * 2.9 - cos(q1.x * 2.3 - t * 0.55));
  float b = sin(q2.x * 3.7 - cos(q2.y * 3.3 + t * 0.72)) * cos(q2.y * 3.1 + sin(q2.x * 2.8 + t * 0.61));
  float ridge = 1.0 - abs(a + b) * 0.58;
  return pow(sat(ridge), 4.2);
}

// Subtle steel-rib shadow modulation so moving caustics break cleanly across bays.
float ribMask(vec3 p) {
  float bay = abs(fract((p.x - 7.7) / 4.0 + 0.5) - 0.5);
  return smoothstep(0.03, 0.085, bay);
}

// Real-time diffuse + specular warm amber pools from the 14 low-level dado foot sconces.
void amberFootLights(vec3 p, vec3 n, vec3 v, float rough, out vec3 diffOut, out vec3 specOut) {
  diffOut = vec3(0.);
  specOut = vec3(0.);
  if (p.x < 7.2 || p.y > 4.6) return;
  float bayIdx = clamp(floor((p.x - 7.7) / 4.0), 0., 6.);
  for (int db = -1; db <= 1; db++) {
    float idx = bayIdx + float(db);
    if (idx < 0. || idx > 6.) continue;
    float lx = 9.7 + 4.0 * idx;
    for (int s = -1; s <= 1; s += 2) {
      vec3 lp = vec3(lx, 0.48, 31.2 + float(s) * 6.32);
      vec3 d = lp - p;
      float r2 = dot(d, d);
      if (r2 > 44.) continue;
      vec3 L = d * inversesqrt(r2);
      float ndl = sat(dot(n, L));
      if (ndl <= 0.) continue;
      vec3 outDir = -L;
      float inward = smoothstep(-0.1, 0.35, -float(s) * outDir.z);
      float atten = inward / (0.28 + r2 * 0.92);
      vec3 warm = vec3(2.9, 1.15, 0.22);
      diffOut += warm * ndl * atten * 0.85;
      specOut += warm * ggx(n, v, L, max(rough, 0.14)) * atten * 1.15;
    }
  }
}

vec3 basaltTile(vec2 q, vec3 c, vec3 u, vec3 v, inout vec3 n, inout float rough) {
  float row = floor(q.y);
  vec2 stQ = vec2(q.x + mod(row, 2.) * 0.5, q.y);
  vec2 f = fract(stQ) - .5, edge = .5 - abs(f), pixel = max(fwidth(stQ), vec2(.002));
  float seed = hash(floor(stQ));
  vec2 bevel = (1. - smoothstep(vec2(.006), vec2(.032) + pixel * .4, edge)) * sign(f);
  vec2 joint = 1. - smoothstep(.005 - pixel * .55, .010 + pixel * .55, edge);
  float vis = 1. - smoothstep(.24, .70, max(pixel.x, pixel.y));
  float grout = max(joint.x, joint.y) * vis;
  vec4 micro = texture2D(uMicro, stQ * .21);
  vec3 stoneTex = texture2D(uCeramic, stQ * .11).rgb;
  vec2 tilt = vec2(seed - .5, hash(floor(stQ) + .27) - .5) * .010;
  vec2 grad = tilt + bevel * .12 * vis + (micro.rg - .5) * .045;
  n = normalize(n + u * grad.x + v * grad.y);
  float wetPatch = smoothstep(.25, .78, micro.b);
  rough = mix(clamp(.22 + .18 * wetPatch + .04 * (seed - .5), .14, .42), .76, grout);
  return c * (.82 + .16 * seed) * mix(vec3(1.), stoneTex, .18) * mix(1., .38, grout);
}

#ifdef WATER
vec2 waveSlope(vec2 p, float t) {
  vec2 s = vec2(0.);
  p *= 1.57079633;
  s += vec2(.019, .009) * sin(dot(p, vec2(4., 2.)) - 4.2 * t);
  s += vec2(-.009, .017) * sin(dot(p, vec2(-3., 7.)) - 5.8 * t + .7);
  s += vec2(.011, -.009) * sin(dot(p, vec2(9., -6.)) - 7.4 * t + 1.2);
  s += vec2(.006, .011) * sin(dot(p, vec2(6., 13.)) - 9.1 * t + 2.1);
  return s;
}
vec2 interactiveRipple(vec2 p, float t, out float crest) {
  vec2 s = vec2(0.);
  crest = 0.;
  for (int i = 0; i < 8; i++) {
    vec4 rp = uRipples[i];
    float age = t - rp.z;
    if (rp.w <= 0. || age < 0. || age > 4.6) continue;
    vec2 d = p - rp.xy;
    float r = length(d);
    float waveR = age * 1.48;
    float env = exp(-pow((r - waveR) * 1.9, 2.)) * exp(-age * 0.65) * rp.w;
    if (env < 0.002) continue;
    float ph = (r - waveR) * 16.5;
    s += (d / max(r, 0.03)) * cos(ph) * env * 0.36;
    crest += abs(sin(ph)) * env;
  }
  return s;
}
vec3 abyssWater(vec3 p, vec3 v) {
  vec2 slope = waveSlope(p.xz, uTime);
  vec2 micro = texture2D(uMicro, p.xz * .38 + vec2(.005, -.006) * uTime).rg - .5;
  float rCrest = 0.;
  slope += .036 * micro + interactiveRipple(p.xz, uTime, rCrest);
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 r = refract(-v, n, 1. / 1.333);
  // Basin bounds: x in [11.2, 32.2] (center 21.7, half 10.5), z in [27.9, 34.5] (center 31.2, half 3.3)
  vec2 limits = sign(r.xz) * vec2(10.5, 3.3) + vec2(21.7, 31.2) - p.xz;
  vec2 side = abs(limits) / max(abs(r.xz), vec2(.00001));
  float bottom = (-1.85 - p.y) / min(-.001, r.y);
  float d = min(bottom, min(side.x, side.y));
  vec3 q = p + d * r;
  vec2 local = (q.xz - vec2(11.2, 27.9)) / vec2(21.0, 6.6);
  vec2 tex = local;
  vec2 coords = q.xz;
  vec3 normal = vec3(0, 1, 0);
  int index = 0;
  if (d < bottom) {
    bool xFace = side.x < side.y;
    index = xFace ? (q.x < 21.7 ? 1 : 2) : (q.z < 31.2 ? 3 : 4);
    tex = vec2(xFace ? local.y : local.x, 1. + q.y / 1.85);
    coords = vec2(xFace ? q.z : q.x, q.y);
    normal = xFace ? vec3(q.x < 21.7 ? 1. : -1., 0, 0) : vec3(0, 0, q.z < 31.2 ? 1. : -1.);
  }
  vec4 rect = uAbyssBasinRect[index];
  vec3 gi = irradiance(rect.xy + sat(tex.x) * vec2(rect.z, 0.) + sat(tex.y) * vec2(0., rect.w));
  vec2 cell = coords / .14;
  vec2 w = clamp(fwidth(cell), .001, 1.);
  vec2 grout = 1. - smoothstep(.018 - .5 * w, .018 + .5 * w, abs(fract(cell) - .5));
  vec3 slate = vec3(.09, .30, .39) * (.84 + .26 * hash(floor(cell + .5)));
  slate *= 1. - .52 * max(grout.x, grout.y) * (1. - smoothstep(.26, .66, max(w.x, w.y)));
  float caust = oceanCaustics(coords + normal.xz * 0.2, uTime) * ribMask(q);
  vec3 pool = slate * (gi * 0.95 + vec3(0.28, 0.88, 1.25) * caust * (0.35 + 0.65 * sat(normal.y)));
  // Subtle bioluminescent underwater perimeter cove glow along submerged pool walls
  float edgeGlow = smoothstep(0.65, 0.0, min(min(local.x, 1. - local.x) * 3.1, min(local.y, 1. - local.y)));
  pool += vec3(0.03, 0.24, 0.30) * edgeGlow * exp(q.y * 1.4);
  if (uFlash > 0.) pool += slate * flashlight(q, normal);
  vec3 absorb = exp(-vec3(.62, .16, .09) * d);
  pool = pool * absorb + vec3(.006, .065, .105) * (1. - absorb);
  float f = .024 + .976 * pow(1. - sat(dot(n, v)), 5.);
  vec4 h = uAbyssVP * vec4(p, 1.);
  vec2 uv = h.xy / max(h.w, .0001) * .5 + .5;
  uv += vec2(n.x, -n.z) * (.076 + .062 * sat(dot(n, v)));
  vec3 reflection = texture2D(uAbyssMirror, clamp(uv, .001, .999)).rgb;
  float fringe = smoothstep(.0, .028, min(min(local.x, local.y), min(1. - local.x, 1. - local.y)));
  vec3 color = mix(pool, reflection * 1.18, uReflect * uPlanar * min(.96, f + .14));
  color += vec3(0.45, 0.95, 1.35) * ggx(n, v, moonDir, .10) * 0.22;
  vec3 wDiff, wSpec;
  amberFootLights(p, n, v, 0.14, wDiff, wSpec);
  color += wSpec * 0.52;
  color += vec3(0.32, 0.88, 1.05) * rCrest * 0.28;
  return color * mix(.80, 1., fringe);
}
#endif

void main() {
  vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
  vec3 v = normalize(cameraPosition - pos);
  #ifdef WATER
    gl_FragColor = vec4(abyssWater(pos, v), 1.);
    return;
  #endif
  if (kind == K_amberLamp) {
    gl_FragColor = vec4(vec3(2.25, 1.04, 0.26), 1.);
    return;
  }
  if (kind == K_lamp) {
    gl_FragColor = vec4(base * 2.8, 1.);
    return;
  }
  vec3 c = base;
  bool isBaked = kind == K_abyssPortal || kind == K_basaltWall || kind == K_basaltDeck || kind == K_abyssBasin;
  vec3 light = isBaked ? irradiance(chart) : probe;
  float metal = 0., rough = .30, ao = 1.;

  if (kind == K_basaltDeck || kind == K_basaltWall || kind == K_abyssPortal) {
    bool vertical = abs(n.y) < .5, alongX = abs(n.x) > .5;
    vec3 ux = alongX ? vec3(0, 0, 1) : vec3(1, 0, 0);
    vec3 uy = vertical ? vec3(0, 1, 0) : vec3(0, 0, 1);
    vec2 q = vec2(dot(pos, ux), dot(pos, uy));
    vec2 tileScale = kind == K_basaltDeck ? vec2(.68, .38) : vec2(.56, .28);
    c = basaltTile(q / tileScale, c, ux, uy, n, rough);
    if (kind == K_basaltDeck) {
      // Wet sheen near the central deep-sea reflection pool + brass drain trim
      float distPool = max(abs(pos.x - 21.7) - 10.5, abs(pos.z - 31.2) - 3.3);
      float wetBand = exp(-max(0., distPool) * 1.15);
      rough = mix(rough, 0.11, wetBand * 0.65);
      c *= mix(1.0, 0.78, wetBand * 0.45);
      float a = fwidth(distPool) + 0.0002;
      c = mix(c, vec3(0.62, 0.42, 0.16), strip(distPool, 0.28, 0.018, a));
      ao *= 1. - .34 * exp(-max(0., min(6.5 - abs(pos.z - 31.2), min(pos.x - 7.7, 35.7 - pos.x))) * 2.4);
    } else if (kind == K_basaltWall) {
      ao *= 1. - .32 * exp(-max(0., pos.y) * 3.4);
      // Warm amber bronze architectural belt trim near dado top
      float a = fwidth(pos.y) + 0.0002;
      c = mix(c, vec3(0.58, 0.40, 0.16), strip(pos.y, 0.96, 0.016, a));
    }
    // Animated cool moonlit water caustics dancing gently over the dark basalt floor & dado
    if (pos.x > 7.75) {
      float caust = oceanCaustics(pos.xz + pos.y * 0.25, uTime) * ribMask(pos);
      float upFace = 0.28 + 0.72 * sat(n.y);
      light += vec3(0.14, 0.46, 0.68) * caust * upFace * 0.42;
    }
  } else if (kind == K_gunmetal || kind == K_iron || kind == K_brass || kind == K_chrome) {
    metal = kind == K_brass ? .88 : (kind == K_chrome ? .94 : .82);
    rough = (kind == K_chrome ? .14 : (kind == K_brass ? .27 : .30)) + texture2D(uMicro, (pos.xy + pos.zy) * .55).r * .09;
    // Soft underwater caustic shimmer grazing steel ribs
    if (pos.x > 7.75) {
      float caust = oceanCaustics(pos.xz * 0.9 + vec2(0., pos.y * 0.35), uTime);
      light += vec3(0.12, 0.40, 0.62) * caust * 0.32;
    }
  } else {
    vec4 grain = texture2D(uMicro, (pos.xy + .65 * pos.zy) * .7);
    c *= .88 + .18 * grain.g;
    rough = .42;
  }

  vec3 warmDiff, warmSpec;
  amberFootLights(pos, n, v, rough, warmDiff, warmSpec);
  light += warmDiff;
  if (uFlash > 0.) light += flashlight(pos, n);
  vec3 result = c * light * ao * (1. - metal * .78);

  if (uReflect > 0.) {
    vec3 dir = reflect(-v, n);
    vec3 env = textureLod(uAbyssEnv, dir, rough * 6.0).rgb;
    vec3 f0 = mix(vec3(.042), c, metal);
    vec3 fr = f0 + (1. - f0) * pow(1. - sat(dot(n, v)), 5.);
    vec3 moonSpec = vec3(0.36, 0.84, 1.28) * ggx(n, v, moonDir, rough) * ribMask(pos) * 0.24;
    result += fr * ao * (env * mix(.75, 1.45, metal) * (1. - rough * rough * .78) + moonSpec + warmSpec);
  }
  gl_FragColor = vec4(result, 1.);
}
`,uv=`// Deep-sea moonlit ocean exterior shader for Wing 3's curved glass viewing vault & panoramic apse.
// Renders nocturnal Snell's window, shimmering full moon through ocean swells, diagonal silver-blue
// volumetric moonbeams, drifting bioluminescent plankton, and the giant Little Blue Whale silhouette.
uniform float uTime, uReflect, uBounceScale;
uniform sampler2D uMicro;
uniform samplerCube uAbyssEnv;
varying vec3 pos, N;

const vec3 moonDir = normalize(vec3(0.32, 0.85, -0.42));
const float tunnelZ = 31.2;
const float vaultCenterY = 1.05;

float sat(float x) { return clamp(x, 0., 1.); }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  float a = hash21(i), b = hash21(i + vec2(1, 0));
  float c = hash21(i + vec2(0, 1)), d = hash21(i + vec2(1, 1));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0., a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise2(p);
    p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.03;
    a *= 0.5;
  }
  return v;
}

float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / k;
  return min(a, b) - h * h * k * 0.25;
}

// Graceful anatomical Little Blue Whale silhouette in local (u = snout..tail, w = lateral) coords.
// u in [-6.2 tail flukes .. +5.4 rounded snout].
float whaleShape(vec2 uw, float t, out float bellyMask) {
  float u = uw.x;
  float w = uw.y;
  // Fluid swimming wave strongest at tail peduncle
  float swimZone = smoothstep(1.5, -6.2, u);
  w -= sin(t * 1.15 - u * 0.55) * 0.42 * swimZone;

  // Rounded blue-whale rostrum & hydro-dynamic torso
  float s = clamp((u + 5.1) / 10.5, 0.0, 1.0);
  // Broad rounded forehead near s=0.78..0.95, smoothly tapering to slender tail stock near s=0.05
  float snoutRound = sqrt(max(0.0, 1.0 - pow(max(0.0, (u - 3.0) / 2.4), 2.0)));
  float tailTaper = pow(smoothstep(-5.2, 2.4, u), 0.82);
  float halfW = 1.62 * snoutRound * mix(0.20, 1.0, tailTaper);
  float bodyDist = max(abs(w) - halfW, max(u - 5.4, -5.15 - u));

  // Sweeping graceful pectoral flippers swept back from u = 1.8
  float aw = abs(w);
  float fSpan = (aw - 1.15) / 2.75; // 0..1 along flipper length
  float fCurveU = 1.85 - fSpan * 1.65 - fSpan * fSpan * 0.55;
  float fHalfChord = 0.62 * sin(clamp(fSpan, 0.0, 1.0) * 3.14159) * (1.0 - 0.35 * clamp(fSpan, 0.0, 1.0));
  float flipperDist = (fSpan >= -0.15 && fSpan <= 1.02)
    ? max(abs(u - fCurveU) - max(0.01, fHalfChord), max(-fSpan * 2.75, (fSpan - 1.0) * 2.75))
    : 10.0;

  // Broad iconic crescent tail flukes at u = -5.0..-6.4
  float tSpan = aw / 2.85; // 0..1 along fluke wing
  float tCurveU = -5.12 - tSpan * 0.92 + tSpan * tSpan * 0.22;
  float tHalfChord = 0.58 * sin(clamp(tSpan, 0.0, 1.0) * 3.14159) * (1.0 - 0.18 * clamp(tSpan, 0.0, 1.0));
  // Subtle center fluke notch
  float notch = smoothstep(0.22, 0.0, aw) * 0.24;
  float flukeDist = (tSpan <= 1.02)
    ? max(abs(u - (tCurveU + notch)) - max(0.01, tHalfChord), (tSpan - 1.0) * 2.85)
    : 10.0;

  float d = smin(bodyDist, flipperDist, 0.35);
  d = smin(d, flukeDist, 0.28);
  bellyMask = smoothstep(1.0, 0.0, abs(w) / max(0.35, halfW));
  return d;
}

void main() {
  vec3 r = normalize(pos - cameraPosition);

  // 1. Nocturnal deep-sea depth gradient (midnight abyssal navy -> deep ocean teal -> moonlit zenith)
  float up = r.y;
  vec3 abyssFloor = vec3(0.002, 0.009, 0.022);
  vec3 deepNavy = vec3(0.006, 0.028, 0.062);
  vec3 midOcean = vec3(0.018, 0.088, 0.158);
  vec3 snellCyan = vec3(0.095, 0.34, 0.54);
  vec3 skyCol = mix(abyssFloor, deepNavy, smoothstep(-0.35, 0.02, up));
  skyCol = mix(skyCol, midOcean, smoothstep(0.0, 0.38, up));
  skyCol = mix(skyCol, snellCyan, smoothstep(0.34, 0.92, up));

  // 2. Undulating moonlit ocean surface above (y = 16.5 m)
  if (r.y > 0.08) {
    float tSurf = (16.5 - cameraPosition.y) / r.y;
    vec3 surfP = cameraPosition + r * min(tSurf, 75.0);
    vec2 wp = surfP.xz * 0.16;
    float wave1 = fbm(wp + vec2(uTime * 0.11, -uTime * 0.08));
    float wave2 = fbm(wp * 1.65 - vec2(uTime * 0.14, uTime * 0.10));
    vec3 surfN = normalize(vec3((wave1 - 0.5) * 0.42, 1.0, (wave2 - 0.5) * 0.42));
    vec3 refrSky = normalize(r + surfN * 0.18);

    // Silvery-cyan full moon refracted through ocean waves + soft overhead Snell's shimmer
    float moonDot = sat(dot(refrSky, moonDir));
    float moonDisc = smoothstep(0.986, 0.9975, moonDot);
    float moonGlow = pow(moonDot, 16.0) * 1.25 + pow(moonDot, 3.8) * 0.36;
    float surfRipple = pow(sat(wave1 * 0.55 + wave2 * 0.52), 3.0) * smoothstep(0.32, 0.78, r.y);
    float surfFade = exp(-tSurf * 0.028) * smoothstep(0.10, 0.42, r.y);

    vec3 moonLight = vec3(0.45, 1.05, 1.55) * moonGlow + vec3(1.95, 2.65, 3.20) * moonDisc;
    skyCol += (moonLight + vec3(0.14, 0.48, 0.72) * surfRipple * 0.55) * surfFade;
  }

  // 3. Dramatic soft downward volumetric silver-blue moonlight shafts outside the curved glass dome
  vec3 shafts = vec3(0.);
  for (int i = 0; i < 8; i++) {
    float dist = 3.5 + float(i) * 3.2;
    vec3 p = cameraPosition + r * (dist + 5.5);
    vec2 proj = p.xz - moonDir.xz * (p.y / moonDir.y);
    float n1 = noise2(proj * 0.18 + vec2(uTime * 0.04, -uTime * 0.03));
    float n2 = noise2(proj * 0.36 - vec2(uTime * 0.06, uTime * 0.05));
    float beam = pow(sat(n1 * 0.62 + n2 * 0.42), 2.8);
    float heightMask = smoothstep(-1.0, 11.0, p.y) * smoothstep(-0.05, 0.32, r.y);
    float depthAtten = exp(-dist * 0.068);
    shafts += vec3(0.085, 0.30, 0.48) * beam * heightMask * depthAtten;
  }
  skyCol += shafts * 0.75;

  // 4. Giant Little Blue Whale silhouette gliding gracefully overhead outside the glass dome (R = 11.4 m)
  float Rw = 11.4;
  vec2 oc = vec2(cameraPosition.z - tunnelZ, cameraPosition.y - vaultCenterY);
  vec2 rd = vec2(r.z, r.y);
  float aC = dot(rd, rd);
  if (aC > 1e-5) {
    float bC = dot(oc, rd);
    float cC = dot(oc, oc) - Rw * Rw;
    float disc = bC * bC - aC * cC;
    if (disc > 0.) {
      float tHit = (-bC + sqrt(disc)) / aC;
      if (tHit > 2.5 && tHit < 48.0) {
        vec3 wp = cameraPosition + r * tHit;
        if (wp.y > 2.0 && wp.x > 8.5) {
          float theta = atan(wp.y - vaultCenterY, -(wp.z - tunnelZ));
          float arcS = (theta - 1.5707963) * Rw;
          // At uTime == 0: iconic full-body silhouette framed cleanly inside upper dome & reflected in pool
          float wx = 29.2 + sin(uTime * 0.12) * 8.0;
          float ws = -1.1 + cos(uTime * 0.16) * 2.4;
          float heading = 0.28 + 0.15 * cos(uTime * 0.12);
          vec2 delta = vec2(wp.x - wx, arcS - ws);
          float ch = cos(heading), sh = sin(heading);
          vec2 localUW = vec2(delta.x * ch + delta.y * sh, -delta.x * sh + delta.y * ch);
          float belly = 0.;
          float sd = whaleShape(localUW, uTime, belly);
          float alpha = 1.0 - smoothstep(-0.14, 0.22, sd);
          if (alpha > 0.002) {
            float fog = 1.0 - exp(-tHit * 0.044);
            // Smooth volumetric deep-sea silhouette: deep indigo body with delicate moonlit edge sheen
            float edgeSheen = smoothstep(-0.55, 0.0, sd);
            vec3 whaleCore = vec3(0.004, 0.022, 0.052);
            vec3 whaleShade = whaleCore + vec3(0.045, 0.17, 0.28) * edgeSheen * 0.72;
            vec3 whaleCol = mix(whaleShade, skyCol, fog * 0.42);
            skyCol = mix(skyCol, whaleCol, alpha * 0.92);
          }
          // Smooth circular bioluminescent motes trailing delicately behind the tail flukes
          vec2 wakeRel = localUW - vec2(-6.5, 0.0);
          float wakeR = length(wakeRel);
          if (wakeR < 4.8) {
            vec2 wc = floor(wakeRel * 1.4);
            vec2 wf = fract(wakeRel * 1.4) - 0.5;
            float wSeed = hash21(wc + 17.3);
            if (wSeed > 0.72) {
              vec2 off = vec2(hash21(wc + 3.1), hash21(wc + 9.7)) - 0.5;
              float gDot = exp(-dot(wf - off * 0.55, wf - off * 0.55) * 44.0);
              skyCol += vec3(0.18, 0.92, 1.12) * gDot * smoothstep(4.8, 0.4, wakeR) * 0.65;
            }
          }
        }
      }
    }
  }

  // 5. Delicate drifting bioluminescent deep-sea motes (smooth circular glow)
  vec2 spUv = vec2(atan(r.z, r.x) * 20.0, r.y * 22.0 + uTime * 0.08);
  vec2 spCell = floor(spUv), spF = fract(spUv) - 0.5;
  float spSeed = hash21(spCell);
  if (spSeed > 0.87) {
    vec2 jit = (vec2(hash21(spCell + 4.2), hash21(spCell + 8.9)) - 0.5) * 0.45;
    float dotGlow = exp(-dot(spF - jit, spF - jit) * 58.0);
    float pulse = 0.45 + 0.55 * sin(uTime * 1.5 + spSeed * 40.0);
    skyCol += vec3(0.14, 0.84, 1.05) * dotGlow * pulse * 0.48;
  }

  // Smooth depth mist near horizon & seabed
  float deepMist = smoothstep(0.08, -0.25, r.y);
  skyCol = mix(skyCol, abyssFloor, deepMist * 0.82);

  skyCol *= mix(0.84, 1.0, uBounceScale);
  gl_FragColor = vec4(skyCol, 1.0);
}
`;function hv(i,e,t){const n=["abyss-mosaic","abyss-wet-w","abyss-wet-e","abyss-wet-n","abyss-wet-s"].map(u=>{const f=i.abyss.surfaces.find(d=>d.name===u);return new st(...f.rect).multiplyScalar(.001953125)}),r={...t.uniforms,uLight:{value:hc(i.abyssDirect,i.abyssBounce)},uGrid:{value:i.abyssGI.volume},uGridMin:{value:i.abyssGI.min},uSpan:{value:i.abyssGI.span},uDims:{value:i.abyssGI.dims},uAbyssEnv:{value:null},uAbyssVP:{value:new Ke},uAbyssMirror:{value:null},uAbyssBasinRect:{value:n}},s=lv.replace("// COMMON",io+dc),o=new ht({uniforms:r,defines:Xr,vertexShader:fc,fragmentShader:s,vertexColors:!0,side:qt}),a=new vt(new bn(21,6.6).rotateX(-Math.PI/2).translate(21.7,-.095,31.2),new ht({uniforms:r,defines:{...Xr,WATER:1},vertexShader:`varying vec3 pos,base,N,probe;varying vec2 chart,st;flat out int kind;
        void main(){pos=position;N=normal;base=probe=vec3(0.);chart=st=uv;kind=K_abyssBasin;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:s}));a.name="Abyss reflection pool";const c=new ht({uniforms:{uTime:t.uniforms.uTime,uReflect:t.uniforms.uReflect,uBounceScale:t.uniforms.uBounceScale,uMicro:t.uniforms.uMicro,uAbyssEnv:r.uAbyssEnv},side:Dt,vertexShader:`varying vec3 pos, N;
      void main(){ pos=(modelMatrix*vec4(position,1.)).xyz; N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.); }`,fragmentShader:uv}),l=new ht({uniforms:{uTime:t.uniforms.uTime,uReflect:t.uniforms.uReflect,uMicro:t.uniforms.uMicro,uAbyssEnv:r.uAbyssEnv},transparent:!0,depthWrite:!1,side:Dt,vertexShader:`varying vec3 pos, N;
      void main(){ pos=(modelMatrix*vec4(position,1.)).xyz; N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.); }`,fragmentShader:`
      uniform float uTime, uReflect;
      uniform sampler2D uMicro;
      uniform samplerCube uAbyssEnv;
      varying vec3 pos, N;
      void main() {
        vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
        vec3 v = normalize(cameraPosition - pos);
        vec2 micro = texture2D(uMicro, vec2(pos.x * 0.25, pos.y * 0.25 + pos.z * 0.18)).rg - 0.5;
        vec3 gn = normalize(n + vec3(micro.x, micro.y, micro.x) * 0.035);
        float ndv = clamp(dot(gn, v), 0., 1.);
        float fresnel = 0.035 + 0.34 * pow(1. - ndv, 4.2);
        vec3 refl = textureLod(uAbyssEnv, reflect(-v, gn), 1.6).rgb * uReflect;
        // Subtle green-cyan thick laminated glass edge tint
        vec3 glassTint = vec3(0.04, 0.16, 0.22) * (0.25 + 0.75 * pow(1. - ndv, 2.5));
        // Subtle glass panel seam lines every 4m along X
        float seam = 1. - smoothstep(0.015, 0.045, abs(fract((pos.x - 7.7) / 4.0 + 0.5) - 0.5) * 4.0);
        vec3 col = refl * fresnel * 1.15 + glassTint + vec3(0.08, 0.24, 0.30) * seam * 0.35;
        float alpha = clamp(fresnel * 0.72 + seam * 0.16 + 0.04, 0.04, 0.58);
        gl_FragColor = vec4(col, alpha);
      }`}),h=new ht({uniforms:{uTime:t.uniforms.uTime},transparent:!0,depthWrite:!1,blending:Ei,side:qt,vertexShader:`
      uniform float uTime;
      attribute float aPhase;
      attribute float aTentacle;
      varying vec3 vN, vPos;
      varying float vTent, vPhase, vLocalY;
      void main() {
        vTent = aTentacle;
        vPhase = aPhase;
        vLocalY = position.y;
        vec3 p = position;
        float pulse = sin(uTime * 1.65 + aPhase);
        if (aTentacle < 0.5) {
          float rim = smoothstep(0.35, -0.15, p.y);
          p.xz *= 1.0 + 0.14 * pulse * rim;
          p.y += 0.05 * pulse;
        } else {
          float sway = smoothstep(0.0, -1.6, p.y);
          p.x += sin(uTime * 1.9 + aPhase + p.y * 2.8) * 0.16 * sway;
          p.z += cos(uTime * 1.6 + aPhase * 1.3 + p.y * 2.4) * 0.14 * sway;
        }
        // Slow vertical ocean drift
        p.y += sin(uTime * 0.55 + aPhase) * 0.24;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vPos = wp.xyz;
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vN, vPos;
      varying float vTent, vPhase, vLocalY;
      void main() {
        vec3 v = normalize(cameraPosition - vPos);
        vec3 n = normalize(vN);
        float rim = pow(1.0 - abs(dot(n, v)), 2.0);
        float pulse = 0.72 + 0.28 * sin(uTime * 1.65 + vPhase);
        vec3 cyan = vec3(0.14, 0.92, 1.05);
        vec3 violet = vec3(0.36, 0.44, 1.05);
        if (vTent < 0.5) {
          vec3 col = mix(violet * 0.42, cyan * 1.35, rim) * pulse;
          float crown = smoothstep(-0.18, 0.35, vLocalY);
          gl_FragColor = vec4(col * (0.45 + 0.55 * crown), 0.38 + 0.48 * rim);
        } else {
          float fade = smoothstep(-1.55, -0.05, vLocalY);
          vec3 col = mix(violet, cyan, fade) * 0.85 * pulse;
          gl_FragColor = vec4(col, fade * 0.46);
        }
      }`});return{abyss:o,poolSheet:a,oceanMat:c,glassVaultMat:l,jellyMat:h}}const mt=["stone",15655884],Oa=["tile",16118509],Qi=["stone",12299149],Ct=["brass",14066003],ko=["chrome",15329767],Ll=["navy",1527914],Il=["paint",2180425],zt=["iron",7230262],Si=Math.PI,Wt=[-1,1],Ul=i=>{const e=Math.min(1,Math.abs(i)/7);return 7.72+4*Math.sqrt((1-e)*(1+.8*e))},Ws=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i));function fv(i){for(let e=0;e<=5;e++){const t=9.6+4.8*e;for(const r of Wt){const s=r*6.765;i.box([s,.29,t],[.57,.58,.62],mt,void 0,.032),i.box([s,.615,t],[.61,.077,.67],Qi,void 0,.012);for(let o=-1;o<=1;o++){const a=s-(o?0:.15)*r,c=t+o*.19,l=o?.117:.164;i.rod([a,.63,c],[a,7.22,c],l,mt,14,l*.9);for(const[h,u,f,d]of[[.68,.07,1.1,Ct],[.735,.054,1.05,mt],[1.36,.037,1.02,Ct],[6.78,.069,1.06,Ct],[6.86,.095,1.14,mt],[7.13,.075,1.38,Qi]])i.rod([a,h,c],[a,h+u,c],l*f,d,14)}i.rod([s,6.91,t],[s,7.39,t],.24,mt,12,.412);for(let o=-2;o<=2;o++){const a=o*.59,c=-r*Math.cos(a),l=Math.sin(a),h=(u,f)=>[s+u*c,f,t+u*l];i.pipe([h(.21,6.93),h(.325,7.22),h(.46,7.31),h(.48,7.21)],.041,mt,6),i.ball(h(.475,7.18),[.049,.061,.049],Ct)}i.box([s,7.411,t],[.83,.092,.82],mt,void 0,.021),i.box([s,7.472,t],[.81,.028,.81],Ct),i.box([s,7.535,t],[.9,.09,.9],mt,void 0,.021)}const n=(r,s,o,a)=>{i.pipe(Ws(36,c=>{const l=-6.84*Math.cos(Si*c);return[l,Ul(l)-s,t+r]}),o,a,9)};n(0,.148,.172,mt);for(const r of Wt)n(r*.165,.053,.085,Qi),n(r*.137,.19,.052,Oa),n(r*.08,.293,.019,Ct);i.ball([0,11.362,t],[.26,.14,.24],Ct);for(const r of Wt)i.pipe([[r*6.75,7.23,t],[r*6.69,7.71,t],[r*6.48,8.46,t],[r*5.94,9.36,t]],.18,mt,10);if(e!==5){for(const r of Wt){const s=Ws(42,o=>{const a=-6.68*Math.cos(o*Si);return[a,Ul(a)-.13,t+2.4+r*a*2.4/6.68]});i.pipe(s,.092,mt,7)}i.ball([0,11.54,t+2.4],[.19,.134,.19],Ct)}}for(const e of Wt)for(const[t,n,r,s]of[[7.63,6.87,.082,mt],[7.51,6.88,.031,Ct],[.128,6.94,.046,mt],[.198,6.965,.016,Ct],[5.09,6.962,.027,mt]])(e>0||t>7.3||t<.6)&&i.rod([e*n,t,9.6],[e*n,t,33.6],r,s,8);i.flush("Limestone vault and bundled shafts").layers.enable(3)}function dv(i){for(let t=0;t<5;t++){const n=12+4.8*t;for(const[r,s,o,a]of[[.035,.018,.042,zt],[.048,.093,.072,mt],[.098,.155,.031,Ct],[.052,.231,.086,mt],[.018,.306,.031,Qi]]){const c=-7+r,l=1.76+s;for(const h of Wt)i.rod([c,.58,n+h*l],[c,5.2,n+h*l],o,a,9);i.pipe(Ws(36,h=>{const u=-Math.cos(Si*h),f=Math.abs(u);return[c,5.2+(2.32+s*.68)*Math.sqrt((1-f)*(1+.45*f)),n+u*l]}),o,a,9)}for(const r of[.58,.66])i.box([-6.87,r,n],[.31,.075,4.1],mt,void 0,.018);for(const r of[359,559,759,959]){const s=7.52-r/1024*6.84;i.rod([-6.973,s,n-1.76],[-6.973,s,n+1.76],.016,zt,7)}}const e=(t,n,r,s)=>{const a=new $s(0,4.55,t,t,0,Si*2,!1,0).getSpacedPoints(112).slice(0,-1).map(c=>new D(c.x,c.y,n));i.add(new Qs(new nc(a,!0),128,r,10,!0),s)};e(3.78,33.51,.063,zt),e(3.92,33.515,.115,mt),e(4.02,33.441,.042,Ct),e(4.14,33.55,.09,Qi),e(4.3,33.5,.138,mt),e(.94,33.551,.052,zt);for(let t=0;t<12;t++){const n=t*Si/6,r=(s,o)=>[s*Math.cos(n)-o*Math.sin(n),4.55+s*Math.sin(n)+o*Math.cos(n),33.537];i.pipe([r(0,.92),r(-.32,1.43),r(-.682,2.5),r(-.5,2.99),r(0,3.17),r(.5,2.99),r(.682,2.5),r(.32,1.43),r(0,.92)],.038,zt,8),i.ball(r(0,3.32),[.065,.065,.05],Ct)}for(const t of Wt){const n=t*4.79;i.box([n,.36,33.4],[.6,.72,.42],mt,void 0,.016),i.rod([n,.68,33.46],[n,8.14,33.46],.2,mt,16,.16);for(const r of[.78,1.28,7.68,7.91])i.rod([n,r,33.46],[n,r+.081,33.46],.227,Ct,16)}i.flush("Tracery and rose perimeter").layers.enable(3)}function pv(i){for(const e of Wt){i.box([e*4.445,.018,21.65],[.25,.061,18.36],Oa,void 0,.019),i.box([0,.018,21.65+e*9.197],[8.65,.061,.253],Oa,void 0,.019),i.box([e*4.305,-.061,21.65],[.043,.092,18.18],Ll);const t=e>0?14.9:28.3;for(const n of Wt){const r=t+n*.295,s=(o,a)=>[e*o,a,r];i.pipe([s(4.646,.055),s(4.646,.784),s(4.605,.92),s(4.48,.99),s(4.31,.99),s(4.16,.92),s(4.093,.78),s(4.093,-.7)],.034,ko,14),i.rod(s(4.646,.004),s(4.646,.066),.09,ko,18,.07),i.rod(s(4.646,.057),s(4.646,.085),.056,zt,18)}for(const n of[-.057,-.36,-.66])i.box([e*4.093,n,t],[.112,.045,.605],ko,void 0,.008),i.box([e*4.09,n+.025,t],[.079,.01,.53],Ll)}i.flush("Coping and stainless steel ladders").layers.enable(3)}function mv(i){for(const t of[8.953,9.649])for(const[n,r,s]of[[0,zt,.047],[.083,mt,.069],[.17,Qi,.042]]){for(const o of Wt)i.rod([o*(1.1+n),0,t],[o*(1.1+n),ot.spring,t],s,r,8);i.pipe(Ws(32,o=>[(1.1+n)*Math.cos(Si*o),ot.spring+(.86+n)*Math.sin(Si*o),t]),s,r,8)}for(const t of Wt)for(const n of[.2,1.15,2.07])i.rod([t*1.058,n-.089,ot.hinge],[t*1.058,n+.089,ot.hinge],.047,zt,10);i.box([0,2.295,9.47],[2.2,.054,.12],zt);for(let t=-3;t<=3;t++){const n=t*.34;i.rod([0,2.295,9.462],[1.095*Math.sin(n),2.28+.86*Math.cos(n),9.462],.015,zt,6)}i.rod([0,3.52,9],[0,3.52,8.64],.041,zt),i.rod([0,3.52,8.64],[0,3.17,8.64],.024,zt),i.rod([0,3.12,8.64],[0,3.24,8.64],.223,zt,24,.086),i.ball([0,3.088,8.64],[.084,.103,.084],["lamp",16762232]),i.flush("Arched iron fanlight and old lamp",!1);const e=Wt.map(t=>{const n=-t*.523;i.box([n,1.135,0],[1.066,2.232,.09],Il,void 0,.012);for(const s of Wt){for(const o of[.124,.94,1.24,2.17])i.box([n,o,.052*s],[1.04,.082,.023],zt,void 0,.006);for(const o of[-t*.075,-t*.969]){i.box([o,1.126,.051*s],[.091,2.206,.025],zt);for(let a=0;a<9;a++)i.ball([o,.13+.255*a,.069*s],[.017,.017,.013],Ct)}for(const o of[.53,1.714]){i.box([n,o,.05*s],[.742,.601,.028],Il,void 0,.019);for(const a of Wt)i.box([n,o+a*.311,.065*s],[.783,.023,.016],Ct)}for(const o of[-t*.19,-t*.875])i.rod([o,1.076,.042*s],[o,1.076,.132*s],.032,zt);i.rod([-t*.19,1.076,.132*s],[-t*.875,1.076,.132*s],.029,Ct,12)}const r=i.flush("Patinated gate "+t,!1);return r.position.set(t*1.06,0,ot.hinge),r});return(t,n)=>{const r=lc(t,n);for(const[s,o]of e.entries())o.rotation.y=Wt[s]*r,o.updateMatrixWorld();i.mat.uniforms.uDoor.value=r}}function gv(i){return fv(i),dv(i),pv(i),mv(i)}const Vn=["gunmetal",2502970],Sn=["iron",6047279],bt=["brass",13934672],Fr=["stone",1976368],vv=["amberLamp",16755268],Nu=["lamp",4577520],Pt=Math.PI,Tn=[-1,1],Oe=Se.z,Ki=7.7,gn=35.7,Ft=6.5,Ht=1.05,zs=(i,e)=>Array.from({length:i+1},(t,n)=>e(n/i));function xv(i){for(let t=0;t<=7;t++){const n=Ki+4*t;for(const s of Tn){const o=Oe+s*(Ft-.16);i.box([n,.54,o],[.42,1.08,.4],Fr,void 0,.025),i.box([n,1.08,o],[.48,.09,.46],Vn,void 0,.012),i.box([n,1.15,o],[.42,.03,.4],bt);for(const a of[-.15,.15])for(const c of[-.14,.14])i.rod([n+a,1.12,o+c],[n+a,1.19,o+c],.018,bt,8)}const r=(s,o=0)=>zs(38,a=>{const c=Pt*a;return[n+o,Ht+s*Math.sin(c),Oe-s*Math.cos(c)]});i.pipe(r(Ft-.14,0),.145,Vn,10);for(const s of Tn)i.pipe(r(Ft-.06,s*.115),.055,Sn,8),i.pipe(r(Ft-.255,s*.065),.022,bt,7);for(let s=1;s<12;s++){const o=Pt*s/12,a=Ht+(Ft-.22)*Math.sin(o),c=Oe-(Ft-.22)*Math.cos(o);i.ball([n,a,c],[.16,.055,.055],Sn)}}for(const t of[20,46,72,108,134,160]){const n=t*Pt/180,r=Ht+(Ft-.09)*Math.sin(n),s=Oe-(Ft-.09)*Math.cos(n);i.rod([Ki,r,s],[gn,r,s],.068,Vn,10),i.rod([Ki,r-.055,s],[gn,r-.055,s],.018,bt,7)}for(const t of[-3.6,0,3.6]){const n=Ht+Math.sqrt(Ft*Ft-t*t)-.1;i.rod([gn-.08,Ht,Oe+t],[gn-.08,n,Oe+t],.095,Vn,10),i.rod([gn-.16,Ht,Oe+t],[gn-.16,n,Oe+t],.022,bt,8)}const e=Math.sqrt(Ft*Ft-(3.6-Ht)**2);i.rod([gn-.09,3.6,Oe-e],[gn-.09,3.6,Oe+e],.065,Vn,10);for(const t of Tn){const n=Oe+t*(Ft-.14);i.box([(Ki+gn)*.5,Ht+.02,n],[gn-Ki,.08,.32],Fr,void 0,.015)}i.box([gn-.14,Ht+.02,Oe],[.32,.08,Ft*2],Fr,void 0,.015),i.flush("Underwater ribbed steel vault")}function _v(i){for(let e=0;e<7;e++){const t=Ki+2+4*e;for(const n of Tn){const r=Oe+n*(Ft-.03),s=-n;i.box([t,.48,r+s*.04],[.54,.22,.1],Sn,void 0,.012),i.box([t,.58,r+s*.075],[.5,.028,.07],bt),i.box([t,.38,r+s*.065],[.5,.022,.05],bt),i.box([t,.48,r+s*.055],[.44,.14,.03],vv)}}for(const e of Tn)i.box([21.7,.022,Oe+e*3.43],[21.52,.065,.28],Fr,void 0,.018),i.box([21.7,.056,Oe+e*3.3],[21.08,.012,.025],bt),i.box([21.7,-.22,Oe+e*3.24],[20.4,.04,.03],Nu);for(const e of[11.07,32.33])i.box([e,.022,Oe],[.28,.065,6.62],Fr,void 0,.018),i.box([e+(e<20?.13:-.13),.056,Oe],[.025,.012,6.62],bt);for(const e of[-4.6,-2.3,0,2.3,4.6]){const t=Oe+e;i.rod([34.7,0,t],[34.7,.92,t],.036,Vn,10),i.rod([34.7,.9,t],[34.7,.96,t],.044,bt,10)}i.rod([34.7,.92,Oe-4.6],[34.7,.92,Oe+4.6],.028,bt,10),i.flush("Amber foot lights and deep pool coping")}function yv(i){for(const t of[6.955,7.745]){for(const[n,r,s]of[[0,Sn,.068],[.105,Vn,.088],[.21,bt,.032]]){for(const o of Tn)i.rod([t,0,Oe+o*(Se.halfZ+n)],[t,Se.spring,Oe+o*(Se.halfZ+n)],s,r,10);i.pipe(zs(32,o=>[t,Se.spring+(Se.rise+n)*Math.sin(Pt*o),Oe+(Se.halfZ+n)*Math.cos(Pt*o)]),s,r,10)}for(let n=0;n<=10;n++){const r=Pt*n/10,s=Se.spring+(Se.rise+.11)*Math.sin(r),o=Oe+(Se.halfZ+.11)*Math.cos(r);i.ball([t+(t<7.3?-.07:.07),s,o],[.028,.032,.032],bt)}}i.box([7.55,Se.spring+.02,Oe],[.14,.07,Se.halfZ*2],Sn);for(let t=-3;t<=3;t++){const n=t*.35;i.rod([7.55,Se.spring+.02,Oe],[7.55,Se.spring+Se.rise*Math.cos(n),Oe+Se.halfZ*Math.sin(n)],.018,bt,8)}i.rod([7,3.62,Oe],[6.68,3.62,Oe],.032,Sn),i.rod([6.68,3.62,Oe],[6.68,3.38,Oe],.024,Sn),i.rod([6.68,3.35,Oe],[6.68,3.45,Oe],.19,Sn,20,.07),i.ball([6.68,3.31,Oe],[.075,.095,.075],Nu);for(const t of Tn)for(const n of[.28,1.18,2.12])i.rod([Se.hinge,n-.11,Oe+t*1.11],[Se.hinge,n+.11,Oe+t*1.11],.056,bt,10);i.flush("Watertight bronze bulkhead frame",!1);const e=Tn.map(t=>{const n=-t*.55;i.box([0,1.175,n],[.11,2.31,1.1],Sn,void 0,.018);for(const s of Tn){const o=.062*s;for(const h of[.14,.96,1.38,2.22])i.box([o,h,n],[.028,.09,1.04],Vn,void 0,.008);for(const h of[-t*.08,-t*1.01]){i.box([o,1.17,h],[.028,2.24,.09],Vn);for(let u=0;u<8;u++)i.ball([o+.018*s,.18+.28*u,h],[.016,.02,.02],bt)}const a=zs(24,h=>[o+.018*s,1.68+.24*Math.sin(2*Pt*h),n+.24*Math.cos(2*Pt*h)]);i.pipe(a,.028,bt,8),i.rod([o-.004*s,1.68,n],[o+.014*s,1.68,n],.232,["lamp",1465976],24);const c=-t*.86;i.rod([o,1.12,c],[o+.09*s,1.12,c],.028,Sn,10);const l=zs(20,h=>[o+.095*s,1.12+.16*Math.sin(2*Pt*h),c+.16*Math.cos(2*Pt*h)]);i.pipe(l,.018,bt,8);for(let h=0;h<3;h++){const u=h*Pt/3;i.rod([o+.095*s,1.12-.16*Math.sin(u),c-.16*Math.cos(u)],[o+.095*s,1.12+.16*Math.sin(u),c+.16*Math.cos(u)],.012,bt,6)}}const r=i.flush("Watertight bronze leaf "+t,!1);return r.position.set(Se.hinge,0,Oe+t*1.11),r});return(t,n)=>{const r=uc(t,n);for(const[s,o]of e.entries())o.rotation.y=-Tn[s]*r,o.updateMatrixWorld();i.mat.uniforms.uDoor2.value=r}}function Mv(i,e){const t=new Hn;t.name="Underwater glass dome and ocean medium";function n(o,a,c,l,h=!1){const u=[],f=[],d=[],v=h?-.35*Pt:0,m=h?1.35*Pt:Pt;for(let x=0;x<=20;x++){const R=a+(c-a)*x/20;for(let w=0;w<=l;w++){const A=v+(m-v)*w/l,C=Math.sin(A),M=-Math.cos(A);u.push(R,Ht+o*C,Oe+o*M),f.push(0,C,M)}}const p=l+1;for(let x=0;x<20;x++)for(let R=0;R<l;R++){const w=x*p+R,A=w+1,C=w+p,M=C+1;d.push(w,A,M,w,M,C)}const y=u.length/3;u.push(c,Ht,Oe),f.push(1,0,0);for(let x=0;x<=l;x++){const R=v+(m-v)*x/l;u.push(c,Ht+o*Math.sin(R),Oe-o*Math.cos(R)),f.push(1,0,0)}for(let x=0;x<l;x++)d.push(y,y+1+x,y+1+x+1);if(h){const x=Ft+.02,R=u.length/3;for(let b=0;b<=l;b++){const P=v+(m-v)*b/l,I=Math.sin(P),F=-Math.cos(P);u.push(a,Ht+x*I,Oe+x*F),u.push(a,Ht+o*I,Oe+o*F),f.push(-1,0,0,-1,0,0)}for(let b=0;b<l;b++){const P=R+b*2;d.push(P,P+3,P+1,P,P+2,P+3)}const w=u.length/3,A=Ht+o*Math.sin(v),C=Oe-o*Math.cos(v),M=Oe-o*Math.cos(m);u.push(a,A,C,c,A,C,c,A,M,a,A,M),f.push(0,-1,0,0,-1,0,0,-1,0,0,-1,0),d.push(w,w+1,w+2,w,w+2,w+3)}const _=new ct;return _.setAttribute("position",new De(u,3)),_.setAttribute("normal",new De(f,3)),_.setIndex(d),_}const r=new vt(n(15.5,7.66,45,64,!0),i);r.name="Deep ocean exterior",t.add(r);const s=new vt(n(6.46,7.72,35.68,48,!1),e);return s.name="Curved glass vault",s.renderOrder=3,t.add(s),t}function bv(i){const e=new Hn;e.name="Bioluminescent jellyfish";const t=[{pos:[14.5,4.4,22.8],scale:.72,phase:.3},{pos:[19.8,5.8,39.2],scale:.85,phase:1.7},{pos:[24.2,6.2,23],scale:.92,phase:2.8},{pos:[29.4,4.7,39.4],scale:.78,phase:4.1},{pos:[38.2,4.8,28.4],scale:1.05,phase:.9},{pos:[39.6,3.6,33.8],scale:.88,phase:3.4},{pos:[37.4,6.4,31.4],scale:.76,phase:5.2},{pos:[16.8,7.8,35.6],scale:.68,phase:2.1}],n=new dr(.46,20,12,0,Pt*2,0,Pt*.58),r=n.getAttribute("position"),s=r.count,o=new Float32Array(s).fill(0);n.setAttribute("aTentacle",new Bt(o,1));const a=Array.from(r.array),c=Array.from(n.getAttribute("normal").array),l=Array.from(o),h=Array.from(n.getIndex().array);for(let u=0;u<6;u++){const f=u*Pt*2/6,d=Math.cos(f)*.22,g=Math.sin(f)*.22,v=10,m=1.25+u%3*.22,p=a.length/3;for(let y=0;y<=v;y++){const _=y/v,x=-.02-_*m,R=.026*(1-_*.7),w=d*(1-_*.35),A=g*(1-_*.35);a.push(w-Math.sin(f)*R,x,A+Math.cos(f)*R),a.push(w+Math.sin(f)*R,x,A-Math.cos(f)*R),c.push(Math.cos(f),0,Math.sin(f),Math.cos(f),0,Math.sin(f)),l.push(1,1)}for(let y=0;y<v;y++){const _=p+y*2;h.push(_,_+1,_+3,_,_+3,_+2)}}for(const u of t){const f=new ct;f.setAttribute("position",new De(a,3)),f.setAttribute("normal",new De(c,3)),f.setAttribute("aTentacle",new De(l,1)),f.setAttribute("aPhase",new De(new Float32Array(a.length/3).fill(u.phase),1)),f.setIndex(h);const d=new vt(f,i);d.position.set(...u.pos),d.scale.setScalar(u.scale),d.renderOrder=2,e.add(d)}return e}function Sv(i,e,t,n){xv(i),_v(i);const r=yv(i),s=Mv(e,t),o=bv(n);return i.scene.add(s,o),r}const Zi=[{t:0,x:-3.85,y:1.65,z:-4.2,yaw:-2.72,pitch:-.05},{t:4.5,x:-3.2,y:1.65,z:4.2,yaw:-2.62,pitch:0},{t:8.5,x:-.2,y:1.65,z:7.4,yaw:Math.PI,pitch:.04},{t:11.8,x:0,y:1.65,z:10.6,yaw:Math.PI+.08,pitch:.08},{t:16.5,x:3.1,y:1.65,z:14.4,yaw:Math.PI-.32,pitch:.06,ripple:[.8,17.8]},{t:21.5,x:5.25,y:1.65,z:22.8,yaw:Math.PI-.45,pitch:-.06},{t:25.5,x:5.35,y:1.65,z:30.8,yaw:-Math.PI/2+.12,pitch:.04},{t:28.8,x:7.45,y:1.65,z:31.2,yaw:-Math.PI/2,pitch:.08},{t:32.8,x:10.6,y:1.65,z:31.2,yaw:-Math.PI/2,pitch:.14,ripple:[16.5,31]},{t:38,x:18.8,y:1.65,z:35.6,yaw:-2.05,pitch:.22,ripple:[22.4,32]},{t:43.5,x:29.6,y:1.65,z:35.4,yaw:-1.75,pitch:.16},{t:48,x:33.4,y:1.65,z:31.2,yaw:Math.PI/2,pitch:.1}],Nl=Zi[Zi.length-1].t;function wv(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}function Ev(i){const{api:e,applyTourPose:t,triggerRipple:n,unlockAudio:r,toggleDirectorPanel:s}=i,o=document.createElement("style");o.textContent=`
    #exhibition-tour-bar{
      position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:99990;
      display:flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;
      background:rgba(9,19,24,0.72);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
      border:1px solid rgba(255,255,255,0.14);box-shadow:0 10px 32px rgba(0,0,0,0.38);
      font:500 13px/1.2 system-ui,"PingFang SC","Microsoft YaHei",sans-serif;color:#e8f0f4;
      user-select:none;max-width:calc(100vw - 24px);overflow-x:auto;white-space:nowrap;
    }
    #exhibition-tour-bar button{
      border:1px solid transparent;background:transparent;color:#cfe0e8;
      padding:7px 12px;border-radius:999px;cursor:pointer;font:inherit;
      transition:background .18s,color .18s,border-color .18s;
    }
    #exhibition-tour-bar button:hover{background:rgba(255,255,255,0.10);color:#fff;}
    #exhibition-tour-bar button.active{
      background:rgba(104,210,224,0.22);color:#e9fbff;border-color:rgba(126,228,242,0.45);
    }
    #exhibition-tour-bar button.warm.active{
      background:rgba(235,178,94,0.24);color:#fff2d8;border-color:rgba(244,196,118,0.52);
    }
    #exhibition-tour-bar button.tour.active{
      background:linear-gradient(120deg,rgba(78,200,224,0.36),rgba(234,178,92,0.34));
      color:#fff;border-color:rgba(255,255,255,0.42);
    }
    #exhibition-tour-bar .sep{width:1px;height:18px;background:rgba(255,255,255,0.15);margin:0 2px;flex:none;}
    #exhibition-hint{
      position:fixed;left:18px;bottom:14px;z-index:99989;padding:6px 12px;border-radius:999px;
      background:rgba(9,19,24,0.56);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
      border:1px solid rgba(255,255,255,0.10);color:#c3d6de;
      font:400 12px/1.3 system-ui,"PingFang SC",sans-serif;pointer-events:none;user-select:none;
    }
  `,document.head.appendChild(o);const a=document.createElement("div");a.id="exhibition-tour-bar";const c=(M,b="")=>{const P=document.createElement("button");return P.type="button",P.textContent=M,b&&(P.className=b),P},l=()=>{const M=document.createElement("div");return M.className="sep",M},h=c("1 残破夕阳老池","warm"),u=c("2 彩绘花窗新池","warm"),f=c("3 月夜水下长廊"),d=c("反弹光 G"),g=c("手电筒 F","warm"),v=c("自动电影巡游","tour"),m=c("选景");a.append(h,u,f,l(),d,g,l(),v,m);const p=document.createElement("div");p.id="exhibition-hint",p.textContent="点击水面激起涟漪 · WASD 漫步 · 拖拽环视 · 空格跳跃 · H 隐藏界面",document.body.append(a,p);let y=!1,_=0,x=-1,R=!0;const w=()=>{y&&(y=!1,C())},A=()=>{r(),y=!0,_=0,x=-1,C()};h.onclick=()=>{w(),r(),e.teleport("iron_gate")},u.onclick=()=>{w(),r(),e.teleport("glass_pool")},f.onclick=()=>{w(),r(),e.teleport("underwater_corridor")},d.onclick=()=>{const M=e.getToggles().bouncedLight;e.setToggle("bouncedLight",!M),C()},g.onclick=()=>{const M=e.getToggles().flashlight;e.setToggle("flashlight",!M),C()},v.onclick=()=>{y?w():A()},m.onclick=()=>s(),window.addEventListener("keydown",M=>{M.metaKey||M.ctrlKey||M.altKey||M.repeat||M.target instanceof Element&&M.target.matches("input, select, textarea")||(M.key==="1"?h.click():M.key==="2"?u.click():M.key==="3"?f.click():(M.key==="Escape"&&y||["KeyW","KeyA","KeyS","KeyD","Space"].includes(M.code)&&y)&&w())});const C=()=>{if(!R)return;const{room:M}=e.getTelemetry(),b=e.getToggles();h.classList.toggle("active",M==="pool_hall"||M==="filter_corridor"),u.classList.toggle("active",M==="glass_pool"),f.classList.toggle("active",M==="underwater_gallery"),d.classList.toggle("active",!!b.bouncedLight),d.textContent=b.bouncedLight?"● 反弹光 G":"○ 反弹光 G",g.classList.toggle("active",!!b.flashlight),g.textContent=b.flashlight?"● 手电筒 F":"○ 手电筒 F",v.classList.toggle("active",y),v.textContent=y?"■ 停止电影巡游":"▶ 自动电影巡游"};return window.setInterval(C,350),{isTouring:()=>y,stopTour:w,setVisible(M){R=M,a.style.display=M?"flex":"none",p.style.display=M?"block":"none",M&&C()},isVisible:()=>R,updateTour(M){if(!y)return;_+=M,_>=Nl&&(_=Nl,y=!1,C());let b=0;for(;b<Zi.length-2&&Zi[b+1].t<_;)b++;const P=Zi[b],I=Zi[b+1],F=Bn.clamp((_-P.t)/Math.max(.001,I.t-P.t),0,1),V=F*F*(3-2*F);I.ripple&&b>x&&F>.35&&(x=b,n(I.ripple[0],I.ripple[1],1.15)),t({x:Bn.lerp(P.x,I.x,V),y:Bn.lerp(P.y,I.y,V)+Math.sin(_*2.2)*.012,z:Bn.lerp(P.z,I.z,V),yaw:wv(P.yaw,I.yaw,V),pitch:Bn.lerp(P.pitch,I.pitch,V)})}}}const Tv={bouncedLight:!0,flashlight:!1,sdfOcclusion:!0,landingLight:!0,holdFlashlight:!1,gateOpen:!1,reflections:!0,haze:!0,grain:!0,cameraMotion:!0,aa:!0,nativeResolution:!0};function Vo(i=2){return new Promise(e=>{let t=Math.max(1,i);const n=()=>{t-=1,t<=0?e():requestAnimationFrame(n)};requestAnimationFrame(n)})}function Av(i){const e=new Uint8Array(i);let t="";const n=32768;for(let r=0;r<e.length;r+=n)t+=String.fromCharCode(...e.subarray(r,r+n));return btoa(t)}function Rv(i,e){if(typeof document>"u")return null;const t=document.createElement("div");t.id="dimillian-director-hud",t.style.cssText=["position:fixed","top:12px","right:12px","z-index:99999","width:min(280px,calc(100vw - 60px));max-height:calc(100vh - 60px);overflow:auto","padding:16px","border-radius:10px","background:rgba(14,29,30,0.92)","backdrop-filter:blur(8px)","color:#eef2f7","font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace","box-shadow:0 8px 24px rgba(0,0,0,0.45)","border:1px solid rgba(255,255,255,0.12)","user-select:none"].join(";");const n=document.createElement("div");n.style.cssText="font:600 11px system-ui;color:#e1bd83;letter-spacing:.16em;margin-bottom:10px",n.textContent="余晖   /   选景";const r=document.createElement("div");r.style.cssText="margin-bottom:8px;white-space:pre-line;color:#bad5cf;";const s=document.createElement("select");s.style.cssText="width:100%;margin:4px 0 10px;padding:7px;border-radius:5px;background:#1a3436;color:#fff;border:1px solid #353f52;",s.setAttribute("aria-label","切换机位");const o={opening:"池畔夕照",underfoot:"水洼倒影",reverse_bounce:"背光廊下",doorway_approach:"维护门",filter_corridor:"过滤走廊",crt_monitors:"监控台",entrance:"旧池入口",iron_gate:"铁门前",crossing:"穿门进二号池",glass_pool:"彩绘花窗新池",waterlight:"水边倒影",iris:"花窗蓝鲸",reflected_wall:"彩光映墙",bulkhead_door:"水密青铜门",underwater_crossing:"推门入水下长廊",underwater_corridor:"月夜水下长廊",whale_dome:"深海穹顶蓝鲸",abyss_apse:"水下尽头回望"};for(const _ of e){const x=document.createElement("option");x.value=_.name,x.textContent=o[_.name]??_.name,s.appendChild(x)}s.addEventListener("change",()=>{i.teleport(s.value)});const a=document.createElement("div");a.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;";const c=new Map;for(const[_,x]of[["bouncedLight","墙面映光   G"],["flashlight","手电筒   F"],["reflections","水面倒影"],["haze","薄雾"],["aa","柔化锯齿"],["grain","胶片颗粒"],["cameraMotion","随身镜头"],["nativeResolution","原始清晰度"]]){const R=document.createElement("button");R.type="button",R.style.cssText="padding:7px 9px;border-radius:5px;border:1px solid rgba(255,255,255,0.16);cursor:pointer;font:12px system-ui;text-align:left;",R.addEventListener("click",()=>{const w=i.getToggles()[_];i.setToggle(_,!w),p()}),R.dataset.label=x,c.set(_,R),a.appendChild(R)}const l=document.createElement("div");l.style.cssText="display:flex;align-items:center;gap:6px;margin-bottom:8px;";const h=document.createElement("span");h.textContent="亮度 +0.00";const u=document.createElement("input");u.type="range",u.min="-1.5",u.max="1.5",u.step="0.05",u.value="0",u.style.cssText="accent-color:#e3c189;min-width:0;flex:1",u.setAttribute("aria-label","曝光补偿"),u.addEventListener("input",()=>{const _=Number(u.value);i.setExposureBias(_),h.textContent=`亮度 ${_>=0?"+":""}${_.toFixed(2)}`}),l.append(h,u);const f=document.createElement("button");f.type="button",f.textContent="拍摄 4K 并复制机位    P",f.style.cssText="width:100%;padding:9px;border-radius:5px;border:none;background:#e5c18c;color:#142525;cursor:pointer;font:600 13px system-ui;",f.addEventListener("click",()=>{i.captureCleanPhoto({download:!0,copyPose:!0})});const d=document.createElement("div");d.textContent="WASD 移动 · 空格跳跃 · 拖拽环视 · H 隐藏面板",d.style.cssText="margin-top:6px;font-size:10px;color:#8e9ab0;";const g=document.createElement("div");g.style.cssText="position:fixed;bottom:16px;right:16px;z-index:100000;padding:7px 11px;border-radius:8px;background:rgba(15,20,28,0.9);color:#b7f0c8;font:12px ui-monospace,monospace;display:none;",t.append(n,r,s,a,l,f,d),document.body.append(t,g);let v=!0,m=null;const p=()=>{if(!v)return;const _=i.getTelemetry(),x=i.getToggles(),R=i.getExposureBias();u.value=String(R),h.textContent=`亮度 ${R>=0?"+":""}${R.toFixed(2)}`;const w=_.room==="underwater_gallery"?"月夜水下长廊":_.room==="glass_pool"?"彩绘花窗新池":_.room==="filter_corridor"?"过滤走廊":"残破夕阳老池";r.textContent=`${w}  ·  ${_.renderWidth} × ${_.renderHeight}  ·  ${_.footstepCount} 步`;for(const[A,C]of c){const M=!!x[A];C.textContent=`${M?"●":"○"} ${C.dataset.label}`,C.setAttribute("aria-pressed",String(M)),C.style.background=M?"rgba(93,178,155,0.22)":"rgba(255,255,255,0.06)",C.style.color=M?"#d5ffe3":"#9aa4b5"}},y=window.setInterval(p,400);return t.addEventListener("remove",()=>window.clearInterval(y)),p(),{setVisible(_){v=_,t.style.display=_?"block":"none",_&&p()},select:_=>{s.value=_},isVisible:()=>v,flashToast(_){g.textContent=_,g.style.display="block",m!==null&&window.clearTimeout(m),m=window.setTimeout(()=>{g.style.display="none"},2200)},refresh:p}}function Cv(i){var h;const e=new Map;for(const u of i.views)e.set(u.name,u);const t={...Tv},{hooks:n}=i;let r=0,s=null,o=null;const a=(u,f)=>(t[u]=!!f,n.onToggle(u,t[u]),n.renderNow(),o==null||o.refresh(),t[u]),c={version:"2.0.0",listViews:()=>i.views.map(u=>u.name),getViewSpecs:()=>i.views.map(u=>({...u,pose:{...u.pose}})),async teleport(u){const f=e.get(u);if(!f)throw new Error(`[dimillian-probe] Unknown view: "${u}". Available: ${[...e.keys()].join(", ")}`);n.applyPose(f.pose,f.fov),o==null||o.select(f.name),n.renderNow(),await Vo(2),o==null||o.refresh()},async setPose(u){n.applyPose(u,u.fov??65),n.renderNow(),await Vo(2)},listThresholds:()=>i.thresholds.map(u=>({...u})),setToggle:a,getToggles:()=>({...t}),setFixedExposure(u){n.onFixedExposure(u),n.renderNow()},setExposureBias(u){var f;r=Number(u)||0,(f=n.onExposureBias)==null||f.call(n,r),n.renderNow()},getExposureBias:()=>r,freezeDeterministic(u){var f;u?(s??(s={grain:t.grain,cameraMotion:t.cameraMotion}),t.grain=t.cameraMotion=!1):s&&(Object.assign(t,s),s=null),n.onToggle("grain",t.grain),n.onToggle("cameraMotion",t.cameraMotion),n.onDeterministic(u),u&&(o==null||o.setVisible(!1),(f=n.onHudVisible)==null||f.call(n,!1)),n.renderNow()},setHudVisible(u){var f;o==null||o.setVisible(u),(f=n.onHudVisible)==null||f.call(n,u)},triggerRipple:n.triggerRipple,async captureCleanPhoto({download:u=!1,copyPose:f=!1,prefix:d="dimillian"}={}){var w,A,C,M,b,P;const g=(o==null?void 0:o.isVisible())??!1;o==null||o.setVisible(!1),(w=n.onHudVisible)==null||w.call(n,!1);const v=((A=n.getCanvas)==null?void 0:A.call(n))??(typeof document<"u"?document.querySelector("canvas"):null);if(!v)throw g&&(o==null||o.setVisible(!0)),new Error("[dimillian-probe] captureCleanPhoto: 未找到渲染 canvas");let m,p;try{(C=n.photoSize)==null||C.call(n,!0),n.renderNow(),m=v.toDataURL("image/png"),p=c.getTelemetry()}finally{(M=n.photoSize)==null||M.call(n,!1),n.renderNow(),g&&(o==null||o.setVisible(!0))}const y=((b=n.readCamera)==null?void 0:b.call(n))??p.pose,_=`${d}_${p.room}_${p.renderWidth}x${p.renderHeight}.png`,x={filename:_,width:p.renderWidth,height:p.renderHeight,room:p.room,pose:y,toggles:{...t},exposureBias:r,dataUrl:m};if(u&&typeof document<"u"){const I=document.createElement("a");I.href=m,I.download=_,I.click()}let R=!1;if(f&&typeof navigator<"u"&&((P=navigator.clipboard)!=null&&P.writeText)){const I=JSON.stringify({room:p.room,pose:y,exposureBias:r,toggles:t});try{await navigator.clipboard.writeText(I),R=!0}catch(F){console.warn("Clipboard unavailable",F)}}return u&&(o==null||o.flashToast(`已导出 ${_}${R?" · 机位已复制":""}`)),x},async recordAudio(u=6e3){var p;const f=await((p=n.getAudioStream)==null?void 0:p.call(n));if(!f)throw new Error("[dimillian-probe] hooks.getAudioStream 未提供 Web Audio MediaStream");if(typeof MediaRecorder>"u")throw new Error("[dimillian-probe] 当前浏览器不支持 MediaRecorder");const d=MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?"audio/webm;codecs=opus":"audio/webm",g=[],v=new MediaRecorder(f,{mimeType:d}),m=new Promise((y,_)=>{v.ondataavailable=x=>{x.data&&x.data.size>0&&g.push(x.data)},v.onerror=x=>_(x),v.onstop=async()=>{const R=await new Blob(g,{type:d}).arrayBuffer();y({mimeType:d,durationMs:u,base64:Av(R)})}});return v.start(),await new Promise(y=>setTimeout(y,u)),v.stop(),m},isReady:()=>{var u;return((u=n.isReady)==null?void 0:u.call(n))??!0},async waitReady(u=15e3){const f=performance.now();for(;performance.now()-f<u;){if(!n.isReady||n.isReady())return await Vo(2),!0;await new Promise(d=>setTimeout(d,50))}return!1},getTelemetry(){const{room:u,pose:f}=n.readPose(),d=n.readRendererStats();return{room:u,pose:f,renderWidth:d.renderWidth,renderHeight:d.renderHeight,dpr:d.dpr,drawCalls:d.drawCalls,triangles:d.triangles,geometries:d.geometries,textures:d.textures,workerQueue:d.workerQueue,workerDiscards:d.workerDiscards,footstepCount:d.footstepCount??0,grounded:d.grounded??!0}}},l=globalThis;if(l.__DIMILLIAN__=c,i.enableHud!==!1&&(o=Rv(c,i.views),o==null||o.setVisible(!1)),(h=l.location)!=null&&h.search){const u=new URLSearchParams(l.location.search),f=u.get("start");f&&e.has(f)&&c.teleport(f),u.get("deterministic")==="1"&&c.freezeDeterministic(!0),u.get("hud")==="1"&&u.get("deterministic")!=="1"&&(o==null||o.setVisible(!0))}return i.bindHotkeys!==!1&&l.addEventListener&&l.addEventListener("keydown",u=>{const f=u;if(f.repeat||f.metaKey||f.ctrlKey||f.altKey)return;const d=f.key.toLowerCase();d==="g"?a("bouncedLight",!t.bouncedLight):d==="f"?a("flashlight",!t.flashlight):d==="h"?n.onHudVisible?(n.onHudVisible(!((o==null?void 0:o.isVisible())??!1)),o!=null&&o.isVisible()&&o.setVisible(!1)):o&&o.setVisible(!o.isVisible()):d==="p"&&c.captureCleanPhoto({download:!0,copyPose:!0})}),c}async function Pv(){let i=0;const e=()=>{Trial.step(5+Math.floor(28*++i/16),"取回三座光影展厅的贴图与光场",i+" / 16")};async function t(x){const R=JSON.parse(new TextDecoder().decode(await Trial.bytes("./baked/"+x+".json")));return e(),R}async function n(x,R=!1){const w=R?"./baked/"+x+".png":"./textures/"+x+"_albedo.png",A=await Trial.bytes(w),C=await createImageBitmap(new Blob([A],{type:"image/png"}),{colorSpaceConversion:"none"}),M=new Lt(C);return M.flipY=!1,x==="b112/glass"?M.anisotropy=4:R?(M.generateMipmaps=!1,M.minFilter=Kt):(M.wrapS=M.wrapT=ci,M.anisotropy=4),M.needsUpdate=!0,e(),M}const[r,s,o,a,c,l,h,u,f,d,g,v,m,p,y,_]=await Promise.all([t("atlas"),t("light_probes"),n("sky",!0),n("bounce",!0),n("ceramic"),n("concrete_plaster"),n("rust_stain"),t("b112/atlas"),t("b112/light_probes"),n("b112/sky",!0),n("b112/bounce",!0),n("b112/glass",!0),t("b112_wing3/atlas"),t("b112_wing3/light_probes"),n("b112_wing3/direct",!0),n("b112_wing3/bounce",!0)]);return{atlas:r,gi:Bo(s),sky:o,bounce:a,ceramic:c,concrete:l,rust:h,hall:u,galleryGI:Bo(f),day:d,tint:g,glass:v,abyss:m,abyssGI:Bo(p),abyssDirect:y,abyssBounce:_}}function gr(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}const gt=.22,Fl=2.05,Fu=1.65,Ba=Fu+.06,vi=.2,Dv=3.5,zl=10,Ol=.09,Go=.98,zr=5.7,Bl=.15/2,ii=(i,e,t)=>Math.max(e,Math.min(t,i));function zu(i,e=0){return e>=to?i>=no?"underwater_gallery":"glass_pool":i<zr?"pool_hall":"filter_corridor"}function Lv(i){if(i<=zr-1.35/2)return 0;if(i>=zr+1.35/2)return 1;const t=(i-zr)/1.35,n=1.26,r=1.5*(1-1/n),s=(.5-Math.abs(t))/r;if(s>=1)return .5+n*t;const o=n*r*s*s*(1-s/3);return t<0?o:1-o}function pc(i,e){return Math.abs(i)>3.2||Math.abs(e)>6.5?0:i<=-1.8&&e>=4.1?(-1.45+4.1/13)*(6.5-e)/2.4:-1.45+e/13}function Iv(i,e){return((i+.25)/2.42)**2+((e-3.15)/1.7)**2<1||((i-1.05)/1.8)**2+((e+4.35)/1.42)**2<1||((i-10.5)/3.95)**2+(e/.72)**2<1}function Ho(i,e){return e>=ot.z0&&i>=Se.x0?"basalt":e>=ot.z0?"porcelain":Math.abs(e)<=.74&&(i>=6.05&&i<=6.5||i>=13.3&&i<=13.8)?"grate":Iv(i,e)?"water":pc(i,e)<0?"tile":i<zr?"gravel":"concrete"}const Ou=[[-3.2,3.2,-6.5,-6.5],[-1.8,3.2,6.5,6.5],[-3.2,-3.2,-6.5,6.5],[3.2,3.2,-6.5,6.5]],Mn=[[-7,-1.1,ot.z0,ot.z1],[ot.x,15.4,ot.z0,ot.z1],[-7,-7,ot.z1,33.6],[Se.x0,Se.x1,ot.z1,Se.z-Se.halfZ],[Se.x0,Se.x1,Se.z+Se.halfZ,37.7],[Se.x1,35.7,24.7,24.7],[Se.x1,35.7,37.7,37.7],[35.7,35.7,24.7,37.7],[11.2,32.2,27.9,34.5],[-4.35,4.35,12.55,30.75],[4.35,4.69,14.53,15.27],[-4.69,-4.35,27.93,28.67],[4.49,5.09,33.19,33.61],[-5.09,-4.49,33.19,33.61],[-1.8-Bl,-1.8+Bl,4.1,6.5],[5.5,5.9,-9,-.7],[5.5,5.9,.7,9],[5.9,7.2,.74,.82],[5.9,15.4,-1.7,-1],[5.9,15.4,1,1.7],[4.315,5.5,-7.965,-5.235],[4.315,5.5,5.235,7.965]];for(const i of[-4.7,-4.02])Mn.push([i-.265,i+.265,1.072,1.488]);for(const i of[-8,-5,-1.4,1.4,5,8])Mn.push([3.34,3.66,i-.16,i+.16]);for(const i of[-3.25,3.25])Mn.push([5.3,5.5,i-1.25,i+1.25]);for(const i of[-2.4,-1.2,0,1.2,2.4])Mn.push([i-.24,i+.24,-7.15,-6.57]);for(const[i,e]of[[-3.2,-4.6],[3.2,-4.6],[3.2,4.6]])Mn.push([i-.2,i+.2,e-.28,e+.28]);for(const i of[7.6,9.9,12.2])for(const e of[-1,1]){const t=1.24*e;Mn.push([i,i,t,t,.45]),Mn.push([i+.49,i+.83,e*.75,e*.75])}for(const i of[-1,1]){for(let e=0;e<=5;e++){const t=9.6+4.8*e;Mn.push([6.73*i,6.73*i,t,t,.36])}for(let e=0;e<=7;e++){const t=Se.x1+4*e;Mn.push([t,t,Se.z+i*6.32,Se.z+i*6.32,.25])}}const Uv=[...Ou,...Mn];function Wo({x:i,y:e,z:t}){return e>=Ba&&Ou.some(([n,r,s,o])=>Math.hypot(i-ii(i,n,r),t-ii(t,s,o))<gt)?Ba:Fu+pc(i,t)}function Nv(i,e){if(e>ot.z0-gt){if(e<=ot.z1+gt){const t=Math.min(1,(Math.abs(i)+gt)/ot.x);return ot.spring+ot.rise*Math.sqrt(1-t*t)-vi}if(i>=Se.x0-gt&&i<=Se.x1+gt){const t=Math.min(1,(Math.abs(e-Se.z)+gt)/Se.halfZ);return Se.spring+Se.rise*Math.sqrt(1-t*t)-vi}if(i>Se.x1+gt){const t=Math.min(6.5,Math.abs(e-Se.z)+gt);return 1.05+Math.sqrt(Math.max(0,6.5*6.5-t*t))-vi}return 7.72-vi}return i>=5.9?2.33-vi:i>=5.46-gt&&Math.abs(e)<=.81+gt?2.35-vi:(i>=3.235-gt?2.65:6.2-1.6*(i/5.5)**2)-vi}function Fv(i,e,t){const n=i.y>=Ba?Mn:Uv,r=i.z>=to,s=r&&i.x>=no;let o=ii(i.x+e,(r?-7:-5.5)+gt,(r?35.7:14.25)-gt),a=ii(i.z+t,-9+gt,(s?37.7:33.6)-gt);for(let l=0;l<3;l++){let h=!1;for(const[u,f,d,g,v=0]of n){const m=o-ii(o,u,f),p=a-ii(a,d,g),y=m*m+p*p,_=gt+v;if(y>=_*_||y===0)continue;const x=_/Math.sqrt(y)-1;o+=m*x,a+=p*x,h=!0}if(a>9.1&&a<10.9&&Math.abs(o)<1.65){const u=lc(o,a);for(const f of[-1,1]){const d=-f*Math.cos(u),g=Math.sin(u),v=o-1.06*f,m=a-ot.hinge,p=ii(v*d+m*g,0,1.055),y=v-d*p,_=m-g*p,x=Math.hypot(y,_);if(x>0&&x<gt+.046){const R=(gt+.046)/x-1;o+=y*R,a+=_*R,h=!0}}}if(o>7.2&&o<9&&Math.abs(a-Se.z)<1.7){const u=uc(o,a);for(const f of[-1,1]){const d=Math.sin(u),g=-f*Math.cos(u),v=o-Se.hinge,m=a-(Se.z+1.11*f),p=ii(v*d+m*g,0,1.105),y=v-d*p,_=m-g*p,x=Math.hypot(y,_);if(x>0&&x<gt+.06){const R=(gt+.06)/x-1;o+=y*R,a+=_*R,h=!0}}}if(!h)break}const c=Math.hypot(o-i.x,a-i.z);return c<1e-5?0:(i.x=o,i.z=a,c)}class zv{constructor(e){Ae(this,"pose");Ae(this,"footstepCount",0);Ae(this,"grounded",!0);Ae(this,"vy",0);Ae(this,"jumpBuffer",0);Ae(this,"coyote",0);Ae(this,"landingSpeed",0);Ae(this,"landingAge",0);Ae(this,"stride",0);Ae(this,"gait",0);Ae(this,"impact",0);this.pose={...e}}setPose(e){this.pose={...e},this.grounded=!0,this.vy=this.jumpBuffer=this.coyote=0,this.landingSpeed=this.landingAge=0,this.stride=this.gait=this.impact=0}freeze(){this.grounded||(this.pose.y=Wo(this.pose)),this.setPose(this.pose)}requestJump(){this.jumpBuffer=Ol}update(e,t,n){if(e<=0)return;const r=Number(t.has("KeyW"))-Number(t.has("KeyS")),s=Number(t.has("KeyD"))-Number(t.has("KeyA")),o=Math.hypot(r,s),{yaw:a}=this.pose,c=Math.sin(a),l=Math.cos(a),h=Math.ceil(e*120),u=e/h,f=o?Fl*u/o:0,d=(s*l-r*c)*f,g=(-r*l-s*c)*f;for(let v=0;v<h;v++){this.landingAge+=u,this.jumpBuffer>0&&(this.grounded||this.coyote>0)&&(this.vy=Dv,this.grounded=!1,this.jumpBuffer=this.coyote=this.landingSpeed=0),this.jumpBuffer=Math.max(0,this.jumpBuffer-u);const m=o?Fv(this.pose,d,g):0;if(this.grounded&&m){const p=Wo(this.pose);this.pose.y-p>.07?(this.grounded=!1,this.coyote=Ol):this.pose.y=p}this.grounded?this.walk(u,m,n):(this.stride=this.gait=this.impact=0,this.airborne(u,n))}}airborne(e,t){const n=this.pose,r=Wo(n),s=Nv(n.x,n.z);this.coyote=Math.max(0,this.coyote-e),n.y+=(this.vy-zl*e*.5)*e,this.vy-=zl*e,n.y>=s&&(n.y=s,this.vy=Math.min(this.vy,0)),n.y<=r&&(n.y=r,this.grounded=!0,this.landingSpeed=Math.max(0,-this.vy),this.landingAge=this.vy=this.coyote=0,this.footstepCount++,t.landing(Ho(n.x,n.z),this.landingSpeed))}walk(e,t,n){this.impact*=Math.exp(-21*e),this.stride+=t,this.stride>=Go&&(this.stride-=Go,this.footstepCount++,this.impact=1,n.footstep(Ho(this.pose.x,this.pose.z),this.footstepCount%2?-1:1));const r=Math.min(1,t/(Fl*e)),s=this.gait;this.gait+=(r-this.gait)*(1-Math.exp(-14*e)),s>=.18&&this.gait<.18&&n.scuff(Ho(this.pose.x,this.pose.z),this.footstepCount%2?1:-1)}cameraPose(e,t){const n=this.pose;if(!t||!this.grounded)return{...n};const r=this.landingSpeed*.019*Math.sin(24*this.landingAge)*Math.exp(-12*this.landingAge),s=Math.PI*(this.footstepCount%2+this.stride/Go),o=this.gait*Math.cos(s),a=-this.gait*Math.cos(s*2),c=Math.sin(e*1.55)*(1-this.gait);return{x:n.x+.016*Math.cos(n.yaw)*o,z:n.z-.016*Math.sin(n.yaw)*o,y:n.y+.016*a-.006*this.impact+.003*c-r,yaw:n.yaw+.0018*o,pitch:n.pitch+.0024*a-.0018*this.impact+6e-4*c-.24*r}}}function Es(i,e,t){const n=i.sampleRate,r=i.createBuffer(2,Math.ceil(e*n),n);for(let s=0;s<2;s++){const o=r.getChannelData(s),a=Math.floor(t[1]*n/1e3);let c=0,l=0;for(let u=a;u<o.length;u++){const f=u/o.length,d=Math.random()*2-1;c+=(d-c)*(.35-.28*f);const g=Math.min(1,(u-a)/a)*Math.exp(-6.908*f);o[u]=(c+d*.17*(1-f))*g,l+=o[u]*o[u]}const h=.85/Math.sqrt(l);for(let u=a;u<o.length;u++)o[u]*=h;t.forEach((u,f)=>{const d=(f+s)%2,g=Math.round((u+d*.52)*n/1e3);o[g]+=(d?.29:.4)*Math.exp(-.28*f)})}return r}function Ts(i,e){const t=i.context,n=t.createConvolver();n.normalize=!1,n.buffer=e;const r=t.createGain();return r.gain.value=0,n.connect(r).connect(i),{input:n,gain:r.gain}}function Ov(i){const e=i.createBuffer(1,Math.round(i.sampleRate*4.73),i.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function qs(i,e,t,n){const r=e.createOscillator(),s=e.createGain();r.frequency.value=t,s.gain.value=n,r.connect(s).connect(i),r.start()}function en(i,e,t,n,r,s){const o=i.context,a=o.createBufferSource();a.buffer=e,a.loop=!0;const c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=t,c.Q.value=n;const l=o.createGain();l.gain.value=r,qs(c.frequency,o,s,t*.12),qs(l.gain,o,s*1.69,r*.17),a.connect(c).connect(l).connect(i),a.start(0,Math.random()*e.duration)}function ni(i,e,t,n,r){const s=i.context,o=s.createBiquadFilter();o.frequency.value=r;const a=s.createStereoPanner();a.pan.value=t;const c=s.createGain();c.gain.value=n,o.connect(a).connect(c).connect(i);const l=s.currentTime+.004;return(h,u,f,d,g,v)=>{const m=l+h,p=s.createGain();p.connect(o),p.gain.setValueAtTime(0,m),p.gain.linearRampToValueAtTime(d,m+(v?.003:.0015)),p.gain.exponentialRampToValueAtTime(d*.001,m+g);let y;if(v){const _=s.createBufferSource();_.buffer=e;const x=s.createBiquadFilter();x.type="bandpass",x.Q.value=v,_.connect(x).connect(p),_.start(m,Math.random()*(e.duration-g)),_.stop(m+g),y=x.frequency}else{const _=s.createOscillator();_.connect(p),_.start(m),_.stop(m+g),y=_.frequency}y.setValueAtTime(u,m),y.exponentialRampToValueAtTime(f,m+g*.48)}}function vn(i,e,t){return(e*Math.cos(i.yaw)-t*Math.sin(i.yaw))/Math.hypot(1,e,t)}function qi(i){const e=i.context,t=e.createBiquadFilter(),n=e.createGain(),r=e.createStereoPanner();return n.gain.value=0,t.connect(n).connect(r).connect(i),{input:t,position(s,o,a){const c=e.currentTime;r.pan.setTargetAtTime(s,c,.025),n.gain.setTargetAtTime(o,c,.04),t.frequency.setTargetAtTime(a,c,.04)}}}class Bv{constructor(){Ae(this,"ctx",new AudioContext);Ae(this,"capture",this.ctx.createMediaStreamDestination());Ae(this,"noise",Ov(this.ctx));Ae(this,"bus",this.ctx.createGain());Ae(this,"steps",this.ctx.createGain());Ae(this,"drops",this.ctx.createGain());Ae(this,"dry",this.ctx.createBiquadFilter());Ae(this,"master",this.ctx.createGain());Ae(this,"chamber",this.ctx.createBiquadFilter());Ae(this,"hall",Ts(this.master,Es(this.ctx,2.55,[17,29,42,58,81,113])));Ae(this,"corridor",Ts(this.chamber,Es(this.ctx,.65,[4,7,11,16,22,31])));Ae(this,"motor",qi(this.bus));Ae(this,"pipes",qi(this.bus));Ae(this,"wind",qi(this.bus));Ae(this,"vault");Ae(this,"bank");Ae(this,"abyssVerb");Ae(this,"deepHull");Ae(this,"glassHull");Ae(this,"nextWave",0);Ae(this,"nextWhale",1.8);Ae(this,"door",0);Ae(this,"door2",0);Ae(this,"nextDrop",.92);Ae(this,"nextSnap",4.1);Ae(this,"lastStep",-1/0);const{ctx:e,master:t,bus:n,motor:r,noise:s}=this;this.steps.gain.value=.58,this.steps.connect(n),this.dry.type="highshelf",this.dry.frequency.value=3500,n.connect(this.dry).connect(t),n.connect(this.hall.input),this.chamber.type="peaking",this.chamber.frequency.value=245,this.chamber.Q.value=3,this.chamber.gain.value=4,n.connect(this.corridor.input),this.chamber.connect(t);const o=e.createGain();o.gain.value=1.8,this.drops.connect(this.dry),this.drops.connect(o).connect(this.hall.input),t.connect(e.destination),t.connect(this.capture);const a=e.createGain();qs(a.gain,e,.72,.062),a.connect(r.input);const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=240,c.connect(a);const l=e.createGain();l.gain.value=4.5;const h=e.createOscillator();h.frequency.value=.26,h.connect(l),h.start();for(const[u,f]of[[39,.046],[52,.084],[104,.044],[156,.028],[208,.012]]){const d=e.createOscillator(),g=u===104||u===156;d.type=g?"triangle":"sine",d.frequency.value=u,l.connect(d.detune);const v=e.createGain();v.gain.value=f,d.connect(v).connect(g?c:a),d.start()}en(r.input,s,263,5.1,.56,.34),en(this.pipes.input,s,210,4.2,.42,.11),en(this.pipes.input,s,480,.92,.29,.23),en(this.pipes.input,s,1840,.88,.038,.61),en(this.wind.input,s,315,.65,.11,.093),en(this.wind.input,s,1240,.83,.028,.17)}update(e){const{x:t,z:n,yaw:r}=e,s=this.ctx.currentTime,o=Du(n),a=Lu(t),c=o*a,l=o*(1-a),h=Lv(t)*(1-o),u=Math.max(0,1-h-o);if(!this.vault&&n>5.4&&(this.vault=Ts(this.master,Es(this.ctx,4.24,[23,39,53,74,105,139,177])),this.bus.connect(this.vault.input),this.bank=qi(this.bus),en(this.bank.input,this.noise,590,1.24,.088,.31),en(this.bank.input,this.noise,1420,1.82,.057,.54),en(this.bank.input,this.noise,2680,2.15,.023,.29)),!this.abyssVerb&&n>22&&t>2.5){this.abyssVerb=Ts(this.master,Es(this.ctx,5.2,[31,47,67,93,127,169,211])),this.bus.connect(this.abyssVerb.input),this.deepHull=qi(this.bus),this.glassHull=qi(this.bus);for(const[v,m]of[[34,.048],[68,.028],[102,.012]]){const p=this.ctx.createOscillator();p.type="sine",p.frequency.value=v;const y=this.ctx.createGain();y.gain.value=m,qs(y.gain,this.ctx,m,m*.22),p.connect(y).connect(this.deepHull.input),p.start()}en(this.deepHull.input,this.noise,118,1.9,.14,.08),en(this.deepHull.input,this.noise,225,2.4,.068,.13),en(this.glassHull.input,this.noise,430,5.5,.026,.07),en(this.glassHull.input,this.noise,680,7.2,.014,.05)}if(this.vault&&this.bank){const v=lc(t,n)/Math.PI*2,m=Math.hypot(t,n-9.3),p=l+(1-o)*(.025+.3*v)/(1+.27*m*m);if(this.vault.gain.setTargetAtTime(.59*Math.sqrt(l),s,.065),this.bank.position(.27*vn(e,-t,21.65-n),p,560+6200*p),s>=this.nextWave&&p>.04){this.nextWave=s+.54+Math.random()*1.31;const y=Math.random()<.5?4.3:-4.3,_=vn(e,y-t,Math.max(12.6,Math.min(n,30.7))-n),x=ni(this.bus,this.noise,_*.68,p*(.57+.37*Math.random()),7200);x(0,360,630,.087,.43,.92),x(.12,1200,560,.061,.62,1.15);for(let R=0;R<7;R++){const w=590+Math.random()*1100;x(.025+Math.random()*.31,w,w*1.42,.012+Math.random()*.015,.096)}}if(this.door<=.18&&v>.18){const y=ni(this.bus,this.noise,vn(e,-t,9.3-n)*.43,.65,4100);y(0,195,65,.16,.24),y(.03,810,370,.13,.44,2.7),y(.09,465,351,.019,.39)}this.door=v}if(this.abyssVerb&&this.deepHull&&this.glassHull){const v=uc(t,n)/Math.PI*2,m=Math.hypot(t-7.35,n-Se.z),p=c+l*(.04+.34*v)/(1+.28*m*m);this.abyssVerb.gain.setTargetAtTime(.64*Math.sqrt(c),s,.075);const y=.22*vn(e,21.7-t,Se.z-n);if(this.deepHull.position(y,.85*p,180+360*p),this.glassHull.position(-y,.72*c,1100+1800*c),this.door2<=.18&&v>.18){const _=ni(this.bus,this.noise,vn(e,7.35-t,Se.z-n)*.45,.72,2600);_(0,145,58,.22,.32),_(.04,1650,720,.095,.48,1.8),_(.11,290,210,.085,.42)}this.door2=v,c>.15&&s>=this.nextWhale&&(this.nextWhale=s+6.5+Math.random()*5.5,this.whaleSong(c,vn(e,23-t,Se.z+(Math.random()-.5)*6-n)))}this.hall.gain.setTargetAtTime(.49*Math.sqrt(u),s,.035),this.corridor.gain.setTargetAtTime(.28*Math.sqrt(h),s,.035),this.dry.gain.setTargetAtTime(-2.2*h-1.4*c,s,.035);const f=u/(1+.44*Math.hypot(t-5.7,n))+h,d=vn(e,5.7+h*4.2-t,-1.24*h-n),g=vn(e,5.7+h*6.5-t,1.24*h-n);if(this.motor.position(.52*d,.84*f,135+1410*f**2),this.pipes.position(.7*g,.9*f**1.3,310+2090*f**2),this.wind.position(.47*vn(e,-5.5-t,-n),.88*u,3200),s>=this.nextDrop&&(this.nextDrop=s+1.6+Math.random()*3.8,u>0)){const[v,m]=Math.random()<.58?[-.25,3.15]:[1.05,-4.35],p=v-t,y=m-n,_=u/(1+.11*Math.hypot(p,y)),x=ni(this.drops,this.noise,vn(e,p,y),_,8600),R=790+390*Math.random();x(0,3700,1800,.04,.031,3.5),x(.003,R*.46,R*.71,.07,.064),x(.007,R,R*2.15,.22,.113),x(.075,R*1.55,R*2.1,.032,.057)}if(u>0&&s>=this.nextSnap&&s-this.lastStep>.25){this.nextSnap=s+7+Math.random()*9;const v=r+(Math.random()>.5?1:-1)*Math.PI/6,m=vn(e,2*Math.sin(v),2*Math.cos(v)),p=ni(this.bus,this.noise,m,u,3350),y=1350+750*Math.random();p(0,3560,1940,.23,.027,1.1),p(0,y,y*.996,.042,.15),p(0,y*1.57,y*1.56,.036,.116),p(.049,y*1.25,y*1.21,.022,.09)}}contact(e,t,n=0){this.lastStep=this.ctx.currentTime;const r=1+.05*t+(Math.random()-.5)*.14,s=Math.min(1,n/7),o=n?.6+.5*s:.85+Math.random()*.15,a=ni(this.steps,this.noise,t*.18,o,7800);if(n?(a(0,115*r,42,.11+.14*s,.17),a(.005,310*r,92,.38,.14,.85),a(.024,580*r,190,.23,.09,1.1)):(a(0,132*r,54,.075,.055),a(.004,255*r,135,.25,.065,.9),a(.058,410*r,180,.14,.075,.84)),e==="basalt")a(.002,1180,520,.24,.072,1.5),a(.012,620*r,580*r,.045,.15),a(.058,2240,1480,.052,.068,1.4);else if(e==="porcelain")a(.004,1620,850,.18,.074,1.8),a(.014,888*r,848*r,.033,.14),a(.071,3080,1920,.062,.082,1.16);else if(e==="water"){a(.003,2200,3800,.55+.12*s,.028+.05*s,2.4);for(let c=0;c<12;c++){const l=(c+Math.random())/12,h=750+Math.random()*1100;a(.03+l*.29,h,h*(1.24+Math.random()*.27),.066-l*.04,.048)}}else if(e==="tile"||e==="gravel"){e==="tile"?(a(0,1900,860,.39,.079,1.17),a(.006,820*r,760*r,.048,.126),a(.093,1350,2540,.17,.086,2.51)):a(.013,1760,640,.34,.11,.83);const c=12+Math.floor(Math.random()*5);for(let l=0;l<c;l++){const h=.008+.087*(l+Math.random())/c,u=1600+3600*Math.random();a(h,u,Math.max(1600,u*.92),.14+.14*Math.random(),.008+.009*Math.random(),4)}}else if(e==="grate"){a(0,2480,1160,.36,.068,1.3);for(const c of[363,625,1430])a(.004,c,c*.998,.051,.38)}else{a(.013,1070,640,.34,.19,.83);for(let c=0;c<3;c++){const l=1050+1700*Math.random();a(.02+Math.random()*.107,l,l*.65,.19,.032,1.72)}}}scuff(e,t){ni(this.steps,this.noise,t*.18,.199526231496888,4800)(0,e==="water"?2450:1650,780,.34,.09,1.1)}whaleSong(e,t){const n=this.ctx.currentTime+.05,r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.value=680;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,n),s.gain.exponentialRampToValueAtTime(.052*e,n+.95),s.gain.exponentialRampToValueAtTime(.034*e,n+2.3),s.gain.exponentialRampToValueAtTime(1e-4,n+3.8);const o=this.ctx.createStereoPanner();o.pan.value=Math.max(-.7,Math.min(.7,t*.55)),r.connect(s).connect(o).connect(this.abyssVerb?this.abyssVerb.input:this.bus);for(const[a,c]of[[1,1],[1.5,.38],[2,.18]]){const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(148*a,n),l.frequency.exponentialRampToValueAtTime(228*a,n+1.35),l.frequency.exponentialRampToValueAtTime(112*a,n+3.6);const h=this.ctx.createGain();h.gain.value=c,l.connect(h).connect(r),l.start(n),l.stop(n+3.9)}}ripple(e){const t=ni(this.bus,this.noise,Math.max(-.8,Math.min(.8,e)),.72,6400);t(0,680,1480,.14,.085),t(.018,1280,2160,.085,.12),t(.05,920,620,.062,.24,1.4)}}class kv{constructor(){Ae(this,"mix");Ae(this,"listener")}get stream(){var e;return((e=this.mix)==null?void 0:e.capture.stream)??null}async start(){const e=this.mix??(this.mix=new Bv);return this.listener&&e.update(this.listener),await e.ctx.resume(),e.capture.stream}update(e){var t;this.listener=e,(t=this.mix)==null||t.update(e)}footstep(e,t){var n;(n=this.mix)==null||n.contact(e,t)}landing(e,t){var n;(n=this.mix)==null||n.contact(e,0,t)}scuff(e,t){var n;(n=this.mix)==null||n.scuff(e,t)}ripple(e=0){var t;(t=this.mix)==null||t.ripple(e)}}async function Vv(i,e){const t=new Worker(new URL(""+new URL("scatter.worker-Bthfi9rk.js",import.meta.url).href,import.meta.url),{type:"module"}),n=await new Promise((v,m)=>{t.onmessage=({data:p})=>{Trial.step(46+p.done*16e-5,"收集碎瓷、砂砾与漆片",p.done.toLocaleString()+" / 100,000"),p.data&&v(p.data)},t.onerror=p=>m(Error(p.message)),Trial.signal.addEventListener("abort",()=>m(Trial.signal.reason),{once:!0})}).finally(()=>t.terminate()),r=new ct,s=[-1,0,-.38,.48,0,-.91,.85,0,.66,-.37,0,.72,.19,1,-.03];r.setAttribute("position",new De(s,3)),r.setIndex([0,4,1,1,4,2,2,4,3,3,4,0,0,1,2,0,2,3]),r.computeVertexNormals(),r.setAttribute("surface",new De(Array(5).fill(Hs.shard),1)),r.setAttribute("color",new De(Array(15).fill(1),3));for(const v of["uv","uv2"])r.setAttribute(v,new De(Array(10).fill(0),2));const o=new ct,a=[[-1,-.24],[.3,-.93],[.82,-.24],[.49,.77],[-.29,.62]],c=a.flatMap(([v,m])=>[v,1,m]).concat(a.flatMap(([v,m])=>[v*.95,0,m*.9])),l=[0,2,1,0,3,2,0,4,3];for(let v=0;v<5;v++){const m=(v+1)%5;l.push(v,m,v+5,v+5,m,m+5)}o.setAttribute("position",new De(c,3)),o.setIndex(l);const h=o.toNonIndexed();h.computeVertexNormals(),h.setAttribute("surface",new De(Array(l.length).fill(Hs.shard),1)),h.setAttribute("color",new De(Array(l.length*3).fill(1),3)),h.setAttribute("uv",new De(l.flatMap((v,m)=>[h.getAttribute("normal").getY(m)>.9?1:.5,v>=5?.26:1]),2)),h.setAttribute("uv2",new De(Array(l.length*2).fill(0),2));const u=[3156001,6379587,2368285,5851189,9734001,6850684,7427142,12103316,8746855,13814709].map(v=>new Ye(v)),f=new Mt,d=[];let g=performance.now()+3;for(const v of n){const m=new Uf(v[5]<4?r:h,e,v.length/8);m.name="Shards",m.layers.set(2);for(let p=0;p<v.length;p+=8){const y=v[p],_=v[p+2],x=v[p+3],R=v[p+1]<0?y<-1.8&&_>4.1?-Math.atan((1.45-4.1/13)/2.4):-Math.atan(1/13):0,w=v[p+7],A=v[p+5]<4?2e-4:.95*x*Math.sin(w)/Math.cos(R);f.position.set(y,v[p+1]+A,_),f.rotation.set(R,v[p+6],w),f.scale.set(x,v[p+4],x*(.52+.44*Math.sin(p*3.44)**2)),f.updateMatrix(),m.setMatrixAt(p/8,f.matrix),m.setColorAt(p/8,u[v[p+5]])}m.computeBoundingSphere(),i.add(m),d.push(m),performance.now()>g&&(Trial.step(62+12*d.length/n.length,"铺开池边细石",d.length+" / "+n.length),await Trial.paint(),g=performance.now()+3)}return v=>{for(const m of d)m.visible=v.distanceToSquared(m.boundingSphere.center)<9.5**2}}function Gv(i,e){const t=gr(8207),n=[];for(let a=0;a<5200;a++)n.push(t()*20-5.3,t()*4.5-.1,t()*16-8);const r=new ct;r.setAttribute("position",new De(n,3));const s=new ht({uniforms:e,transparent:!0,blending:Ei,depthWrite:!1,vertexShader:`uniform float uTime,uFlash;uniform vec3 uRay,uEye;uniform mat4 uSunVP;
      uniform highp sampler2DShadow uSunDepth;varying float alpha;
      void main(){
        vec3 p=position+.095*sin(position.zxy*4.+uTime*vec3(.53,.45,.71));
        vec3 d=p-uEye;
        alpha=texture(uSunDepth,(uSunVP*vec4(p,1.)).xyz)*.25;
        alpha+=uFlash*smoothstep(.93,.99,dot(normalize(d),uRay))*.43*exp(-.24*length(d));
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        gl_PointSize=clamp(8./gl_Position.w,1.,4.);
      }`,fragmentShader:`varying float alpha;void main(){
      gl_FragColor=vec4(1.,.78,.42,alpha*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));
    }`}),o=new Of(r,s);return i.add(o),o}const Yr=new D(-.86,.31,-.39).normalize();function qo(i,e,t=1){const n=new Zs(i,i,jn);n.compareFunction=ja,n.magFilter=n.minFilter=Kt;const r=new St(i,i,{depthTexture:n,format:js});e.shadow.mapSize.setScalar(i);const s=new ec({side:qt,colorWrite:!1});return{depth:n,matrix:e.shadow.matrix,draw(o,a){e.updateMatrixWorld(),e.target.updateMatrixWorld(),e.shadow.updateMatrices(e),e.shadow.camera.layers.set(t),a.overrideMaterial=s,o.setRenderTarget(r),o.render(a,e.shadow.camera),o.setRenderTarget(null),a.overrideMaterial=null}}}function Hv(){const i=new rl(16766106,6.6);i.position.copy(Yr).multiplyScalar(29),Object.assign(i.shadow.camera,{left:-12,right:12,top:9,bottom:-9,near:.2,far:52}),i.shadow.camera.updateProjectionMatrix();const e=new rl;e.target.position.set(0,4.5,21.6),e.position.copy(e.target.position).addScaledVector(Yr,35),Object.assign(e.shadow.camera,{left:-15,right:15,top:10,bottom:-10,near:1,far:61}),e.shadow.camera.updateProjectionMatrix();const t=qo(3072,e,3),n=new _d(16774884,32,18,.44,.72);n.shadow.camera.near=.05;const r=qo(4096,i),s=qo(1024,n),o=new Eu,a=new D,c=new Ye,l=new D,h=new D;return{solar:r,gallery:t,torch:s,hit:a,tint:c,normal:l,forward:h,origin:n.position,aim(u,f,d,g){d.getWorldDirection(h),n.position.copy(d.position),n.target.position.copy(n.position).add(h),s.draw(u,f),o.set(n.position,h),o.far=n.distance;const v=o.intersectObjects(g,!1)[0];if(c.setScalar(0),v!=null&&v.face){l.copy(v.face.normal).transformDirection(v.object.matrixWorld),l.dot(h)>0&&l.negate(),a.copy(v.point).addScaledVector(l,.025);const m=v.object.geometry.getAttribute("color");c.fromBufferAttribute(m,v.face.a).multiplyScalar(Math.max(0,-l.dot(h))*3/(1+v.distance**2*.36))}}}}function Wv(i){const e=new St(2048,2048,{wrapS:ci,wrapT:ci,generateMipmaps:!0,minFilter:An,depthBuffer:!1}),t=new ht({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0,1);}",fragmentShader:`varying vec2 v;
      float noiseHash(vec2 a,float period){
        vec3 p=fract(mod(a.xyx,period)*vec3(.1031,.103,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float value(float f){
        vec2 i=floor(v*f),q=fract(v*f);
        q=q*q*(3.-2.*q);
        return mix(mix(noiseHash(i,f),noiseHash(i+vec2(1,0),f),q.x),
          mix(noiseHash(i+vec2(0,1),f),noiseHash(i+1.,f),q.x),q.y);
      }
      float vein(vec2 uv){
        vec2 cell=floor(uv),f=fract(uv);
        vec2 best=vec2(9.);
        for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
          vec2 a=vec2(i,j);
          vec2 d=a+.92*vec2(noiseHash(cell+a,36.),noiseHash(cell+a+4.7,36.))-f;
          float r=dot(d,d);
          best=vec2(min(best.x,r),min(best.y,max(r,best.x)));
        }
        return 1.-smoothstep(.002,.039,best.y-best.x);
      }
      void main(){
        float a=value(8.)*.51+value(21.)*.28+value(62.)*.14+value(204.)*.07;
        float b=value(31.)*.51+value(81.)*.28+value(239.)*.14+value(791.)*.07;
        float c=vein(v*36.+vec2(value(117.),value(135.))*.14+value(520.)*.032);
        gl_FragColor=vec4(a,b,c,value(113.));
      }`}),n=new vt(new bn(2,2),t);return n.frustumCulled=!1,i.setRenderTarget(e),i.render(n,new jr),i.setRenderTarget(null),n.geometry.dispose(),t.dispose(),e.texture}const kl=[[-2.67,-2.57,.39,.78],[-1.65,1.82,.57,.4],[-.66,4.71,.66,.35],[1.22,4.46,.58,.41],[1.93,2.48,.32,.64],[.66,1.47,.6,.27],[2.52,-3.18,.38,.55],[-.39,-4.41,.52,.36],[.83,-5.64,.67,.46]],qv=`uniform sampler2D uCement,uCeramic,uRust,uArt,uLight,uMicro,uVideo;
uniform highp sampler2DShadow uSunDepth,uTorchDepth;
uniform samplerCube uCourt,uShade,uPlant;
uniform sampler2D uPoolMirror,uDeepMirror,uPlantMirror;
uniform mat4 uPoolVP,uDeepVP,uPlantVP,uSunVP,uTorchVP;
uniform vec3 uSun,uEye,uRay,uHit,uTint,uHitN;
uniform float uTime,uBounceScale,uReflect,uFlash,uPlanar;
varying vec3 pos,base,N,probe;
varying vec2 chart,st;
flat in int kind;
// FINISH

vec3 decodeLight(vec3 x){
  vec3 t=pow(x,vec3(2.2));
  return t/max(1.-t,vec3(.001));
}
float sunVisibility(vec3 p,vec3 n){
  vec3 s=(uSunVP*vec4(p+n*.006,1.)).xyz;
  s.z-=.000094;
  if(any(greaterThan(abs(s-.5),vec3(.5))))return 1.;
  vec2 o=vec2(.72,-.72)/4096.;
  return .25*(texture(uSunDepth,s+vec3(o.xx,0))+texture(uSunDepth,s+vec3(o.xy,0))+
    texture(uSunDepth,s+vec3(o.yx,0))+texture(uSunDepth,s+vec3(o.yy,0)));
}
// DYNAMIC
vec3 environment(vec3 dir,float rough){
  float depth=rough*6.3;
  float hall=smoothstep(.05,4.35,pos.x);
  float door=smoothstep(3.9,7.5,pos.x);
  return mix(mix(textureLod(uCourt,dir,depth).rgb,textureLod(uShade,dir,depth).rgb,hall),
             textureLod(uPlant,dir,depth).rgb,door);
}
vec3 specular(Finish m,vec3 v,float sunlit){
  vec3 n=m.normal;
  vec3 dir=reflect(-v,n);
  float cosV=sat(dot(n,v));
  vec3 F0=mix(vec3(.04),m.albedo,m.metal);
  vec3 F=F0+(1.-F0)*pow(1.-cosV,5.);
  vec3 radiance=environment(dir,m.rough);
  if(uPlanar>0.&&m.water>0.&&(kind==K_poolFloor||kind==K_corridorFloor)){
    bool hall=kind==K_poolFloor;
    bool deep=m.deep>.5;
    // Project the incoming ray mirrored about each horizontal water surface.
    float y=hall?(deep?-1.785:-1.208):.006;
    vec4 h=(hall?(deep?uDeepVP:uPoolVP):uPlantVP)*vec4(pos.x,2.*y-pos.y,pos.z,1.);
    vec2 uv=h.xy/h.w*.5+.5+n.xz*mix(.006,.022,m.water);
    vec3 reflected=hall?(deep?textureLod(uDeepMirror,uv,m.rough*5.).rgb:textureLod(uPoolMirror,uv,m.rough*5.).rgb):textureLod(uPlantMirror,uv,m.rough*5.).rgb;
    radiance=mix(radiance,reflected,m.water);
  }
  float a2=pow(max(.065,m.rough),4.);
  vec3 h=normalize(v+uSun);
  float hn=sat(dot(n,h)), ln=sat(dot(n,uSun)), k=pow(m.rough+1.,2.)*.125;
  float d=1.-hn*hn*(1.-a2);
  float distribution=a2/(3.14159*d*d+.00000001);
  float g=.25/max(.001,mix(cosV,1.,k)*mix(ln,1.,k));
  vec3 sunGlint=vec3(6.6,4.,1.95)*sunlit*min(26.,ln*distribution*g);
  return m.spec*F*(sunGlint+radiance*mix(1.,3.15,m.water))*(1.-.81*m.rough*m.rough);
}
// The bulb filaments are too small for a cube mip. Evaluate their
// specular lobes here, keeping diffuse transport in the path-traced atlas.
vec3 filament(Finish m,vec3 view){
  vec3 sum=vec3(0);
  for(int i=0;i<3;i++){
    vec3 delta=vec3(7.3+3.1*float(i),2.944,0.)-pos;
    vec3 lamp=i==1?vec3(1.0,.51,.23):vec3(.43,.82,1.);
    vec3 L=normalize(delta);
    vec3 dirToLight=-L;
    float shade=smoothstep(-.12,.38,-dirToLight.y)*smoothstep(.0,.04,-dirToLight.y);
    lamp*=shade*(i==0?.78:1.);
    vec3 H=normalize(L+view);
    float a=pow(max(.17,m.rough),4.);
    float nh=sat(dot(H,m.normal));
    float d=1.-nh*nh*(1.-a);
    float spec=a/(3.14159*d*d);
    float f=.04+.96*pow(1.-sat(dot(H,view)),5.);
    sum+=lamp*sat(dot(L,m.normal))*spec*f/(1.+dot(delta,delta));
  }
  return sum*m.spec;
}
// Blur in local CRT coordinates. Clamp each tap to the centres of the
// outermost texels of this screen so the six feeds can never bleed together.
vec3 feedTap(vec2 cell,vec2 uv,vec2 offset){
  vec2 dims=vec2(480.,300.);
  vec2 pixel=clamp(uv*dims+offset,vec2(.5),dims-.5);
  return texture2D(uVideo,(cell*dims+pixel)/vec2(1440.,600.)).rgb;
}
vec3 monitor(vec3 view){
  vec2 q=st*2.-1.;
  float r=dot(q,q);
  vec2 uv=.5+.464*q*(1.+.074*r);
  vec2 cell=vec2(clamp(floor(pos.z/.69+1.5),0.,2.),step(1.57,pos.y));
  float snow=0.;
  if(cell.x==2.&&cell.y==1.){
    float frame=floor(uTime*24.);
    float burst=smoothstep(.90,.995,sin(.78*uTime-1.4));
    float line=hash(vec2(floor(uv.y*260.),frame));
    uv.x+=.0038*burst*(line-.5);
    snow=burst*(hash(floor(uv*vec2(420.,278.))+frame)-.5)*.081;
  }
  float span=clamp(fwidth(uv.x)*200.,1.,3.);
  vec2 a=vec2(.65,.28)*span,b=vec2(-a.y,a.x);
  vec3 raw=.25*(feedTap(cell,uv,a)+feedTap(cell,uv,-a)+feedTap(cell,uv,b)+feedTap(cell,uv,-b));
  vec3 halo=.25*(feedTap(cell,uv,3.6*a)+feedTap(cell,uv,-3.6*a)+feedTap(cell,uv,3.6*b)+feedTap(cell,uv,-3.6*b));
  float luminance=dot(raw,vec3(.27,.64,.09));
  float scan=.77+.205*cos(uv.y*6.283185*137.+.2*sin(uTime*5.))*(1.-smoothstep(.36,.99,fwidth(uv.y)*137.));
  vec3 phosphor=mix(vec3(luminance)*base,raw*base,.28);
  vec3 crt=phosphor/(.48+luminance)*1.58*scan+base*min(.15,.069*max(0.,dot(halo,vec3(.25,.65,.1))-.38));
  float falloff=(1.-smoothstep(.86,1.06,max(abs(q.x),abs(q.y))))*(1.-.31*r);
  vec3 glassN=normalize(normalize(N)+vec3(.0,q.y*.175,q.x*.207));
  float clearcoat=.065+.81*pow(1.-sat(dot(glassN,view)),5.);
  vec3 reflection=reflect(-view,glassN);
  vec3 glass=environment(reflection,.14)*clearcoat;
  vec3 lamp=normalize(vec3(13.5,2.944,0.)-pos);
  glass+=vec3(.21,.33,.37)*pow(sat(dot(lamp,reflection)),116.);
  return uReflect*glass+vec3(.005,.011,.009)+(crt+snow)*falloff;
}
vec3 indicatorSpill(vec3 p){
  // Six panel LEDs on each recorder, centres match plant.ts.
  float row=clamp(round(p.z/.69),-1.,1.);
  float z=p.z-row*.69;
  vec3 c=vec3(0.);
  for(int i=0;i<6;i++){
    vec3 r=vec3(p.x-14.316,p.y-.857,z-.106-.026*float(i));
    c+=(mod(row+1.+float(i),4.)==0.?vec3(.049,.018,.003):vec3(.006,.044,.017))*exp(-1350.*dot(r,r));
  }
  return c;
}
void main(){
  vec3 raw=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=cameraPosition-pos;
  float dist=length(v); v/=max(.0001,dist);
  if(kind==K_bulb){
    float trim=(pos.x<8.&&pos.y>2.7)?.78:1.;
    gl_FragColor=vec4(base*5.*trim,1.);return;
  }
  if(kind==K_screen){gl_FragColor=vec4(monitor(v),1.);return;}
  if(pos.z>9.59 && pos.x> -7.01 && pos.x<7. && pos.y>=-.2)discard;
  bool exterior=pos.x< -5.65||pos.z< -9.14;
  float lit=sunVisibility(pos,raw);
  if(kind==K_leaf){
    float transmission=abs(dot(raw,uSun));
    gl_FragColor=vec4(base*(vec3(.58,.69,.69)+vec3(4.7,3.1,1.51)*lit*(.32+transmission)),1.);
    return;
  }
  vec3 indirect=probe;
  if(kind<20){
    indirect=decodeLight(texture2D(uLight,chart*vec2(1.,.5)).rgb)+uBounceScale*decodeLight(texture2D(uLight,chart*vec2(1.,.5)+vec2(0.,.5)).rgb);
  }
  // Photometric trim of the three caged lights. Scale their baked sky
  // and indirect contributions together, never add a constant fill.
  float plantBlend=smoothstep(5.45,7.2,pos.x);
  indirect*=mix(vec3(.974,.921,1.005),vec3(2.65,2.85,3.04),plantBlend);
  if(kind==K_sign)indirect*=1.56;
  if(exterior)indirect=vec3(.59,.67,.74);
  Finish m=weather(pos,raw,dist);
  vec3 illumination=indirect+lit*vec3(6.6,4.,1.95)*sat(dot(m.normal,uSun));
  if(uFlash>0.)illumination+=flashlight(pos,m.normal);
  if(pos.z>3. && !exterior)illumination+=pilot(pos,m.normal,uTime);
  vec3 result=m.albedo*illumination*(1.-m.metal*.55)*m.ao;
  if(uReflect>0.&&m.spec>.01)result+=specular(m,v,lit)*m.ao;
  float alpha=kind==K_glass?.079+smoothstep(.48,.81,stain(pos.xy+pos.zy))*.18:1.;
  if(uReflect>0.&&pos.x>5.5) result+=plantBlend*filament(m,v)*2.2;
  if(abs(pos.x-14.34)<.11&&abs(pos.y-.857)<.14)result+=indicatorSpill(pos);
  if(exterior)result=mix(result,vec3(.81,.78,.71),.085*smoothstep(7.,38.,dist));
  gl_FragColor=vec4(result,alpha);
}
`,Xv=`float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 a){
  vec3 p=fract(a.xyx*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float noise2(vec2 q){
  vec2 i=floor(q),f=fract(q);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
float stain(vec2 q){
  return .51*noise2(q)+.28*noise2(q*2.62+1.23)+.14*noise2(q*7.7)+.07*noise2(q*25.5);
}
float rustTear(vec2 q){
  return smoothstep(.43,.76,noise2(q*vec2(24,1.2))*.52+noise2(q*vec2(72,4))*.48);
}
// Approximate signed distance to a warped elliptical catchment, in metres.
// Use independent supports so the dry saddle has no mirror plane at all.
float basinLevel(vec2 q,vec2 radii) {
  vec2 a=q/radii;
  float r=length(a);
  return (1.-r)*r/max(length(a/radii),.001)+.23*(1.-smoothstep(.0,.1,r));
}
struct Wetness { float standingWater; float dampFringe; float deep; float meniscus; };
Wetness moisture(vec2 p, bool corridor, float h_micro) {
  vec2 warp=texture2D(uMicro,p*.165).rg-.5;
  vec2 fine=texture2D(uMicro,p*.91+warp*.084).rg-.5;
  vec2 warped=p+warp*vec2(.92,.65)+fine*.213;
  float shallow=basinLevel(warped-vec2(-.25,3.15),vec2(2.42,1.70));
  float deep=basinLevel(warped-vec2(1.05,-4.35),vec2(1.8,1.42));
  float level=corridor?basinLevel(warped-vec2(10.5,0.),vec2(3.95,.72)):max(shallow,deep);
  level+=.056*(texture2D(uMicro,p*2.71).a-.5);
  // Sheet water in the centre, isolated proud tiles and silt on the shoals.
  level=min(level,.063+.092*warp.y+.052*fine.x);
  float standingWater=smoothstep(0.0,0.007,level-h_micro);
  float dampFringe=smoothstep(-.11,0.0,level-h_micro)*(1.-standingWater);
  float lip=1.-smoothstep(.0,.005,abs(level-h_micro-.0035));
  return Wetness(standingWater,dampFringe,float(!corridor&&deep>shallow),lip);
}
uniform vec4 uImpacts[IMPACT_COUNT];
float cavity(vec2 p) {
  float d=4.;
  for(int i=0;i<IMPACT_COUNT;i++) {
    vec4 site=uImpacts[i];
    vec2 s=(p-site.xy)/site.zw;
    d=min(d,dot(s,s));
  }
  return 1.-smoothstep(.29,1.13,d);
}
float radiatorRust(vec2 q,float wear){
  float below=clamp((.49-q.y)/.49,0.,1.);
  // Water follows a vertical joint, widens on the porous bottom course, then fades.
  float joint=round(q.x/.12);
  float seep=hash(vec2(joint,7.2));
  float x=q.x-joint*.12+.009*below*(wear-.5);
  float width=.007+below*(.010+.022*seep);
  float plume=exp(-abs(x)/width)*smoothstep(.1,.71,seep);
  plume+=.34*exp(-abs(x+.028*wear)/(.014+.03*below))*seep;
  float decay=1.-smoothstep(.22+seep*.23,.59+seep*.69,below);
  return plume*decay*(.78+.38*wear)*(1.-smoothstep(.31,.61,q.y));
}
struct Finish{vec3 albedo;vec3 normal;float rough;float metal;float water;float ao;float spec;float deep;};
Finish fracture(vec3 p,vec3 n){
  bool ceramic=st.x>.75, biscuit=st.x>.25&&!ceramic;
  float cement=texture2D(uCement,p.xz*2.7).r-.75;
  vec3 albedo=biscuit?vec3(.63,.54,.39)*(1.+cement*2.8):base;
  float rough=ceramic?.15:(biscuit?.88:.79);
  if(ceramic){
    float crazing=texture2D(uMicro,p.xz*1.04).b;
    albedo*=.65+.42*texture2D(uCeramic,p.xz*2.).r-.44*crazing;
    n=normalize(n+vec3(cement*.12,0.,.044*crazing));
  }
  bool corridor=p.x>5.9;
  float damp=0.;
  if(p.y<0.||corridor){
    Wetness w=moisture(p.xz,corridor,0.);
    damp=w.dampFringe+w.standingWater;
  }
  albedo*=mix(1.,ceramic?.73:.44,damp);
  if(!ceramic)rough=mix(rough,.36,damp);
  vec3 variance=fwidth(n);
  rough=sqrt(clamp(rough*rough+.35*dot(variance,variance),0.,1.));
  return Finish(albedo,n,rough,0.,0.,st.x>.25?st.y:.68,ceramic?1.:.24,0.);
}
Finish weather(vec3 p,vec3 n,float range){
  if(kind==K_shard)return fracture(p,n);
  vec3 ax=abs(n);
  bool side=ax.x>ax.z&&ax.x>ax.y;
  vec2 q=side?p.zy:(ax.z>ax.y?p.xy:p.xz);
  vec3 U=side?vec3(0,0,1):vec3(1,0,0);
  vec3 V=ax.y>max(ax.x,ax.z)?vec3(0,0,1):vec3(0,1,0);
  float grit=texture2D(uCement,q*.76).r-.755;
  bool column=kind==K_plaster&&abs(p.x-3.5)<.33;
  float bay=abs(p.z)<3.?1.4:(abs(p.z)<6.5?5.:8.);
  vec2 seed=vec2(sign(p.z)*bay,p.x>0.?2.:9.);
  vec2 shift=column?vec2(hash(seed),hash(seed.yx)):vec2(0.);
  vec2 mask=texture2D(uMicro,q*.244+shift).rg;
  float seepage=smoothstep(2.28,2.93,p.y)*(.32+.68*mask.g);
  float foot=exp(-abs(p.y)*3.7);
  if(column||kind==K_east||kind==K_balcony)
    mask.r+=.19*seepage+.24*foot+.12*(noise2(p.zy*.57)-.5);
  float dirt=mask.r+grit*.61;
  float wear=mask.g+grit;
  vec3 patina=pow(texture2D(uRust,q*.63).rgb,vec3(2.2));
  vec3 albedo=base;
  float ao=1.,rough=.82,metal=0.,water=0.,spec=.22;
  vec2 dn=vec2(grit,wear-.5)*.27;
  bool walls=kind==K_west||kind==K_east||kind==K_end;
  bool tile=kind==K_poolFloor||kind==K_poolWall||kind==K_deck||kind==K_ramp||
    kind==K_tile||kind==K_wallTile||(walls&&p.y<1.32);
  float line=kind==K_poolWall?1.-smoothstep(.012,.155,abs(p.y+.25+grit*.2)):0.;
  float edge=max(abs(p.x)-3.2,abs(p.z)-6.5);
  float tear=0.;
  float h_micro=0.,porous=0.,deep=0.;
  if(tile||kind==K_brick){
    vec2 sz=kind==K_brick?vec2(.248,.082):vec2(kind==K_deck?.168:.12);
    vec2 t=q/sz;
    if(kind==K_brick)t.x+=mod(floor(t.y),2.)*.5;
    vec2 id=floor(t), f=fract(t), d=min(f,1.-f);
    float rng=hash(id);
    vec2 fw=min(fwidth(t),vec2(.5));
    float bevel=kind==K_brick?.041:.013;
    vec2 joint=smoothstep(vec2(bevel)-.48*fw,vec2(bevel)+.48*fw+.008,d+grit*.048);
    float face=joint.x*joint.y;
    vec2 slope=(1.-smoothstep(vec2(.012),vec2(.041)+fw,d))*sign(f-.5);
    vec3 porcelain=texture2D(uCeramic,q*.92+id*.007).rgb;
    float tint=.9+.16*rng;
    vec3 aqua=vec3(.314,.49,.453), ivory=vec3(.713,.645,.497), navy=vec3(.048,.079,.088);
    if(kind==K_poolFloor||kind==K_ramp){
      albedo=mix(ivory,aqua,abs(id.x+.5)>20.||abs(id.y-28.)<4.? .77:.126);
      if(mod(id.x,10.)<2.&&abs(id.x+.5)<22.&&abs(p.z)<5.95)albedo=navy;
      if(id.y>24.&&id.y<32.&&mod(id.x,10.)>=2.)albedo=mix(aqua,ivory,.18);
      if(id.y==32.||id.y==33.)albedo=ivory;
      if(abs(id.y+.5)>45.&&abs(id.y+.5)<48.&&mod(id.x+2.,10.)<6.)albedo=navy;
    }else if(kind==K_poolWall){
      albedo=id.y== -2.?navy:(id.y== -1.?ivory:aqua);
      if(p.z< -6.49){
        float lane=abs(mod(id.x+5.,10.)-5.) ;
        if((lane<1.5&&id.y< -1.&&id.y>= -14.)||(lane<3.5&&id.y>= -8.&&id.y<= -7.))
          albedo=vec3(.018,.029,.031);
      }
    }else if(walls)albedo=id.y==9.||id.y==0.?aqua*.63:(kind==K_east?mix(vec3(.165,.413,.356),aqua,.31*rng):mix(ivory,aqua,.22));
    else if(kind==K_deck)albedo=vec3(.453,.354,.287);
    albedo*=tint*(.82+.25*porcelain.r+grit*1.4);
    float missing=smoothstep(.823,.844,.61*noise2(id*.27)+.22*rng+.18*line+.126*noise2(q*1.31));
    float distressed=smoothstep(.48,.75,noise2(id*.163)+.18*line);
    float corner=(1.-smoothstep(.0,.14,d.x+d.y))*distressed;
    float chip=smoothstep(.821,.864,wear*.373+rng*.378+.15*line+.49*corner+.09*texture2D(uMicro,q*1.21).a);
    float broken=max(missing,chip*distressed);
    if(kind==K_east)broken=max(broken,smoothstep(.68,.77,dirt*.64+rng*.29+.116*foot));
    if(kind==K_poolFloor){
      // Connected zones of impact near the eroded rim of the two puddles.
      float damage=cavity((id+.5)*sz);
      float loss=smoothstep(.38,.68,damage*.73+.24*rng+.16*wear);
      broken=max(broken,loss);
    }
    float crack=0.;
    if(range<4.8&&kind!=K_brick)crack=texture2D(uMicro,q*.945).b*smoothstep(.27,.75,rng)*(1.-smoothstep(2.,4.8,range));
    albedo*=1.-.66*crack;
    vec3 under=vec3(.117,.085,.056)*max(.24,.37+wear+grit*3.8);
    h_micro=mix(-.035*(1.-face),-.045,broken);
    porous=max(1.-face,broken);
    vec3 mortar=kind==K_brick?vec3(.3,.265,.21):vec3(.102,.091,.072);
    albedo=mix(mix(mortar*(.73+wear*.47),albedo,face),under,broken);
    albedo=mix(albedo,vec3(.41,.244,.103)*(.48+wear),line*(.25+wear*.56));
    vec2 tilt=(vec2(rng,hash(id.yx-3.))-.5)*.052;
    dn=mix(tilt+vec2(grit,.3*crack)*.13+.25*slope,vec2(wear-.5,grit*2.)*.45,broken);
    ao*=mix(.49,1.,face)*mix(1.,.67,broken);
    spec=face*(1.-broken);
    rough=mix(.94,clamp(.078+.09*rng+.24*dirt+grit,.08,.64),spec);
    if(kind==K_poolFloor){rough*=mix(1.,.72,spec);}
    if(kind==K_deck||kind==K_brick){rough+=.31;spec*=.3;}
  }else if(kind==K_dial){
    float r=length((st-.5)*2.);
    albedo*=mix(1.,.32,smoothstep(.63,1.,r))*max(.51,1.+grit*1.3-.28*wear);
    dn=(st-.5)*.19;rough=.148;spec=1.;
  }else if(kind==K_mud){
    float grain=texture2D(uMicro,p.xz*2.06).a;
    albedo*=.27+.53*wear+.36*grain;
    spec=.29;rough=.49+.21*wear;ao=.55;
    dn+=vec2(grain-.5,grit*2.)*.51;
  }else if(kind==K_iron||kind==K_brass||kind==K_paint||kind==K_door||kind==K_railing){
    float oxide=smoothstep(.41,.78,wear*.57+dirt*.43+grit*.84+(kind==K_iron?.075:0.));
    if(kind==K_railing)oxide=smoothstep(.471,.572,wear*.46+dirt*.39+grit+.15*noise2(q*31.));
    albedo=mix(base*(.54+wear*.61),patina*.66,oxide);
    metal=(kind==K_paint?.18:.78)*(1.-oxide);
    spec=1.-.76*oxide; rough=.24+oxide*.45+dirt*.17;
    dn*=1.25+oxide;
  }else if(kind==K_sign){
    albedo=texture2D(uArt,st).rgb*(.81+grit+.27*dirt);rough=.41;spec=.61;
  }else if(kind==K_glass){
    albedo=vec3(.58,.52,.39);spec=.45;rough=.25;
  }else{
    float peeled=smoothstep(.616,.654,dirt*.68+wear*.32+grit*.4);
    albedo*=max(.14,1.+grit*2.7+(dirt-.5)*.84);
    if(kind==K_ceiling||kind==K_balcony||kind==K_plaster||walls||kind==K_corridorWall){
      albedo=mix(albedo,vec3(.152,.126,.092)*(.53+wear),peeled);
      float rim=4.*peeled*(1.-peeled);
      dn+=.08*vec2(peeled,grit*3.)+vec2(.32,-.26)*rim;
      ao*=1.-.29*rim;
      if(column)albedo*=1.-.31*foot-.13*seepage;
    }else if(kind==K_wood||kind==K_bark)albedo*=.55+.57*noise2(q*vec2(87.,5.));
    if(kind==K_corridorFloor){rough=.56+.28*grit;spec=.55;}
  }
  if(kind==K_east){
    float radiator=1.-smoothstep(1.16,1.34,abs(abs(p.z)-3.25));
    tear=radiator*(radiatorRust(q,wear)+.17*rustTear(q)*(1.-smoothstep(0.,.43,p.y)));
    tear+=exp(-23.*abs(abs(p.z)-.768))*rustTear(q)*step(p.y,2.3);
    ao*=1.-.54*radiator*(1.-smoothstep(.22,.40,abs(p.y-.755)));
    vec2 a=vec2(clamp((p.z+7.3)/14.6,.002,.998),clamp((p.y-.64)/1.65,0.,1.)*.32);
    vec4 ink=texture2D(uArt,a);
    float paint=smoothstep(.25,.54,wear)*ink.a*smoothstep(.68,1.,p.y)*(1.-smoothstep(1.97,2.29,p.y));
    albedo=mix(albedo,ink.rgb,paint*.89);
    rough=mix(rough,.82,paint);
  }else if(kind==K_west||kind==K_end){
    float trail=rustTear(q)*smoothstep(.0,1.15,p.y)*step(p.y,1.15);
    albedo=mix(albedo,vec3(.076,.092,.039),trail*.82);
  }else if(kind==K_poolWall&&side){
    tear=exp(-19.*abs(abs(abs(p.z)-4.6)-.28))*smoothstep(-1.4,-.14,p.y);
  }else if(kind==K_corridorWall){
    tear=(1.-smoothstep(.03,.3,abs(mod(p.x-6.76+1.15,2.3)-1.15)))*rustTear(q);
    if(p.y<1.11)albedo*=vec3(.27,.42,.45);
  }
  vec3 oxideStain=mix(vec3(.145,.062,.014),vec3(.49,.235,.042),wear)*(.48+patina.r);
  albedo=mix(albedo,oxideStain,sat(tear));
  if(kind==K_poolFloor||kind==K_deck||kind==K_corridorFloor){
    float wall=kind==K_poolFloor?-edge:min(5.5-abs(p.x),9.-abs(p.z));
    if(kind==K_corridorFloor)wall=1.7-abs(p.z);
    float baseD=length(vec2(p.x-3.5,min(min(abs(abs(p.z)-5.),abs(abs(p.z)-1.4)),abs(abs(p.z)-8.))));
    if(kind==K_deck)wall=min(wall,max(0.,baseD-.19));
    if(kind==K_poolFloor&&p.z>4.1)wall=min(wall,abs(p.x+1.8));
    float mud=smoothstep(.51,.78,dirt*.72+wear*.28+.18*exp(-3.*abs(wall)));
    albedo=mix(albedo,vec3(.054,.042,.022)*(.32+wear),mud*.89);
    ao*=1.-.69*exp(-8.*abs(wall));
    if(kind==K_poolFloor||kind==K_corridorFloor){
      h_micro+=.025*mud;
      Wetness wet=moisture(p.xz,kind==K_corridorFloor,h_micro);
      water=wet.standingWater; deep=wet.deep;
      porous=max(porous,mud);
      if(kind==K_corridorFloor)porous=1.;
      albedo*=mix(1.,mix(.76,.44,porous),wet.dampFringe);
      albedo*=mix(vec3(1.),vec3(.35,.285,.202),water);
      rough=mix(rough,.28,wet.dampFringe);
      spec=mix(spec,.61,wet.dampFringe);
      dn+=vec2(.054,-.036)*wet.meniscus;
    }
  }
  if(walls||kind==K_plaster||kind==K_corridorWall)ao*=1.-.62*exp(-6.*abs(p.y));
  if(kind==K_poolWall)ao*=1.-.7*exp(-10.*abs(p.y+1.45-p.z/13.));
  vec3 mapped=normalize(n+dn.x*U+dn.y*V);
  mapped=normalize(mix(mapped,vec3(0,1,0),water));
  vec3 variance=fwidth(mapped);
  rough=sqrt(clamp(rough*rough+.35*dot(variance,variance),0.,1.));
  return Finish(albedo,mapped,mix(rough,.015,water),metal,water,ao,mix(spec,1.,water),deep);
}
`;function Yv(i,e,t,n){const r={uImpacts:kl.map(o=>new st(...o)),uSun:Yr,uSunDepth:t.solar.depth,uSunVP:t.solar.matrix,uTorchDepth:t.torch.depth,uTorchVP:t.torch.matrix,uEye:t.origin,uHit:t.hit,uTint:t.tint,uHitN:t.normal,uRay:t.forward,uLight:hc(e.sky,e.bounce),uMicro:Wv(i),uGridMin:e.gi.min,uSpan:e.gi.span,uDims:e.gi.dims,uGrid:e.gi.volume,uCeramic:e.ceramic,uCement:e.concrete,uRust:e.rust,uArt:n,uBounceScale:1,uReflect:0,uFlash:0,uLamp:1,uOcclusion:1,uDoor:0,uDoor2:0,uRipples:Array.from({length:8},()=>new st(0,0,-100,0)),uTime:0,uPlanar:0,uCourt:null,uShade:null,uPlant:null,uDeepMirror:null,uDeepVP:new Ke,uPoolMirror:null,uPlantMirror:null,uVideo:null,uPoolVP:new Ke,uPlantVP:new Ke},s=Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}]));return new ht({uniforms:s,defines:{...Xr,IMPACT_COUNT:kl.length},vertexColors:!0,side:qt,vertexShader:fc,fragmentShader:qv.replace("// FINISH",Xv).replace("// DYNAMIC",io+dc)})}function Kv(){const i=new vt(new dr(58,32,16),new ht({side:Dt,depthWrite:!1,uniforms:{sun:{value:Yr}},vertexShader:`varying vec3 ray;
      void main(){ ray=position-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 ray;
      uniform vec3 sun;
      void main(){
        vec3 r=normalize(ray);
        float h=max(0.,dot(r,sun));
        vec3 c=mix(vec3(4.1,3.5,2.75),vec3(1.3,2.,3.02),smoothstep(.04,.74,r.y));
        c+=vec3(1.,.64,.31)*(pow(h,16.)*3.6+pow(h,480.)*9.+pow(h,14500.)*72.);
        gl_FragColor=vec4(c,1.);
      }`}));return i.renderOrder=5,i}const Os={type:Pn,minFilter:An,generateMipmaps:!0},wr=new fr;function Er(i,e,t,n,r,s,o){const a=new St(t,Math.floor(t*9/16),{...Os,samples:4}),c=new Ot,l=new Ke,h=new D,u=new wn,f=new st,d=new st,g=new D(1/0,1/0,1/0),v=new Yn;function m(p,y,_,x,R,w){if(!x.intersectsBox(e)||_.position.y<=i||!R&&w%9!==r&&g.distanceToSquared(_.position)<.003**2&&v.angleTo(_.quaternion)<8e-4)return;g.copy(_.position),v.copy(_.quaternion),c.position.copy(_.position),c.position.y=2*i-_.position.y,_.getWorldDirection(h),h.y=-h.y,c.up.set(0,-1,0),c.lookAt(h.add(c.position)),c.updateMatrixWorld(),c.projectionMatrix.copy(_.projectionMatrix),u.normal.set(0,1,0),u.constant=-i,u.applyMatrix4(c.matrixWorldInverse),f.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const A=c.projectionMatrix.elements;A[0]*=.94,A[5]*=.94,d.set(Math.sign(f.x)/A[0],Math.sign(f.y)/A[5],-1,(1+A[10])/A[14]),f.multiplyScalar(2/f.dot(d)),A[2]=f.x,A[6]=f.y,A[10]=f.z+1,A[14]=f.w,l.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),p.setRenderTarget(a),n.visible=!1;const C=s?{old:s.old.visible,wing:s.wing.visible,abyss:s.abyss.visible}:null;s&&o&&(wr.setFromProjectionMatrix(l),o==="old"?(s.wing.visible&&!wr.intersectsBox(s.aperture)&&(s.wing.visible=!1),s.abyss.visible=!1):o==="wing"?(s.old.visible&&!wr.intersectsBox(s.aperture)&&(s.old.visible=!1),s.abyss.visible&&!wr.intersectsBox(s.aperture2)&&(s.abyss.visible=!1)):o==="abyss"&&(s.old.visible=!1,s.wing.visible&&!wr.intersectsBox(s.aperture2)&&(s.wing.visible=!1))),p.render(y,c),s&&C&&(s.old.visible=C.old,s.wing.visible=C.wing,s.abyss.visible=C.abyss),n.visible=!0,p.setRenderTarget(null)}return{target:a,vp:l,draw:m}}function jv(i,e,t,n,r,s,o,a,c){const l=t.uniforms,h=r.uniforms,u=o.uniforms,f=Er(-.105,new Yt(new D(-4.35,-.12,12.55),new D(4.35,-.09,30.75)),1280,s,5,c,"wing");h.uGlassVP.value=f.vp;const d=new Ns(256,Os),g=new Us(.05,75,d);g.position.set(0,2.1,21.65);const v=Er(-.095,new Yt(new D(11.2,-.12,27.9),new D(32.2,-.08,34.5)),1280,a,7,c,"abyss");u.uAbyssVP.value=v.vp;const m=new Ns(256,Os),p=new Us(.05,75,m);p.position.set(21.7,2.35,31.2);const y=e.getObjectByName("poolFloor"),_=Er(-1.208,new Yt(new D(-3.21,-1.46,0),new D(3.21,-.94,6.51)),1280,y,1,c,"old"),x=Er(-1.785,new Yt(new D(-3.21,-2,-6.51),new D(3.21,-1.44,0)),640,y,3,c,"old");l.uDeepVP.value=x.vp;const R=Er(.006,new Yt(new D(5.89,-.02,-1.71),new D(15.41,.02,1.71)),1280,e.getObjectByName("corridorFloor"),2,c,"old");l.uPoolVP.value=_.vp,l.uPlantVP.value=R.vp;const A=[["uCourt",[-.8,1.23,1.1]],["uShade",[4.15,1.53,-1.65]],["uPlant",[10,1.55,0]]].map(([B,ee])=>{const k=new Ns(192,Os),se=new Us(.05,100,k);return se.position.set(...ee),{key:B,target:k,camera:se}}),C=new Ot(68,1.6,.04,105),M=[[[-4.85,3.71,-8.4],[1.05,.18,4.5]],[[.3,4.24,1.4],[-3.5,0,-.5]],[[2.87,2.78,-.46],[-.96,.22,1.06]],[[2.61,2.99,-7.71],[-2.37,.13,1.9]],[[2.45,3.34,7.78],[-.95,.53,-1.96]],[[-4.45,3.15,7.2],[.4,.76,-3.73]]],b=new St(1440,600,{type:Pn});b.scissorTest=!0;let P=0;const I=new fr,F=new Ke;function V(){l.uReflect.value=0,n.visible=!1,h.uVault.value=h.uGlassMirror.value=null,u.uAbyssEnv.value=u.uAbyssMirror.value=null,s.visible=!1,a.visible=!1,g.update(i,e),h.uVault.value=d.texture,c&&(c.sky.visible=!1,c.old.visible=!1),p.update(i,e),u.uAbyssEnv.value=m.texture,c&&(c.sky.visible=!0,c.old.visible=!0),s.visible=!0,a.visible=!0;for(const B of A)l[B.key].value=null;for(const B of A)B.camera.update(i,e);for(const B of A)l[B.key].value=B.target.texture;n.visible=!0}function Y(B,ee,k,se){var ye,Ie,We,Z;if(I.setFromProjectionMatrix(F.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse)),l.uReflect.value=Number(ee),l.uPlanar.value=0,l.uPoolMirror.value=l.uPlantMirror.value=l.uDeepMirror.value=null,h.uGlassMirror.value=null,u.uAbyssMirror.value=null,(ye=n.parent)!=null&&ye.visible&&(k||se%4===0&&I.intersectsObject(n))){n.visible=!1,l.uVideo.value=null;for(let re=0;re<(k?6:1);re++){const pe=k?re:P++%6,[oe,Re]=M[pe];C.position.set(...oe),C.lookAt(...Re),b.viewport.set(pe%3*480,Math.floor(pe/3)*300,480,300),b.scissor.copy(b.viewport),i.setRenderTarget(b),i.render(e,C)}i.setRenderTarget(null),l.uVideo.value=b.texture,n.visible=!0}if(!ee)return;const he=k||l.uFlash.value>0;(Ie=n.parent)!=null&&Ie.visible&&(_.draw(i,e,B,I,he,se),x.draw(i,e,B,I,he,se),R.draw(i,e,B,I,he,se)),(We=s.parent)!=null&&We.visible&&(f.draw(i,e,B,I,he,se),h.uGlassMirror.value=f.target.texture),(Z=a.parent)!=null&&Z.visible&&(v.draw(i,e,B,I,he,se),u.uAbyssMirror.value=v.target.texture),l.uDeepMirror.value=x.target.texture,l.uPoolMirror.value=_.target.texture,l.uPlantMirror.value=R.target.texture,l.uPlanar.value=1}return{capture:V,draw:Y}}const Zv=`varying vec2 v;
uniform sampler2D hdr,depth,air,glow;
uniform vec2 texel;
uniform float ev,haze,weight,uAbyssMix;

float contact(float z){
  float occlusion=0.;
  for(int i=0;i<4;i++){
    vec2 r=vec2(cos(float(i)*2.4),sin(float(i)*2.4))*texel*(2.+float(i)*2.8);
    float a=1.-texture2D(depth,v+r).r;
    float b=1.-texture2D(depth,v-r).r;
    float rel=(a+b-2.*z)/max(z,.0001);
    occlusion+=smoothstep(.0003,.025,rel)*(1.-smoothstep(.04,.24,rel));
  }
  return 1.-occlusion*.115;
}
vec3 inscattering(float z){
  vec2 size=vec2(textureSize(air,0)),at=v*size-.5;
  vec2 base=floor(at);
  vec3 sum=vec3(0.);
  float total=0.;
  // Air alpha is the unfiltered inverse-depth proxy of this low-res ray.
  for(int j=0;j<=1;j++)for(int i=0;i<=1;i++){
    vec2 q=base+vec2(i,j),d=q-at;
    vec4 tap=texture2D(air,(q+.5)/size);
    float dz=abs(z-tap.a)/max(.0005,max(z,tap.a));
    float w=(1.-abs(d.x))*(1.-abs(d.y))*exp2(-14.*dz);
    sum+=w*tap.rgb;total+=w;
  }
  return sum/max(total,.0001);
}
vec3 aces(vec3 c){
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
void main(){
  float z=1.-texture2D(depth,v).r;
  vec3 c=texture2D(hdr,v).rgb*contact(z);
  if(haze>0.)c+=inscattering(z);
  c+=texture2D(glow,v).rgb*mix(vec3(.112,.068,.036),vec3(.076,.116,.138),uAbyssMix);
  c*=exp2(ev)*.92*(1.-.74*dot(v-.5,v-.5));
  c=aces(c);
  c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,.80);
  c+=vec3(.003,.005,.008)*exp(-c*15.);
  gl_FragColor=vec4(weight*pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}
`,$v=`varying vec2 v;
uniform sampler2D source;
uniform float threshold;
vec3 readTap(vec2 uv){
  vec3 c=texture2D(source,uv).rgb;
  if(threshold==0.)return c;
  float y=dot(c,vec3(.24,.68,.08));
  return c*(max(0.,min(y,10.)-threshold)/max(.0001,y));
}
void main(){
  vec2 d=.83/vec2(textureSize(source,0));
  vec3 c=4.*readTap(v)+readTap(v+d)+readTap(v-d)+readTap(v+vec2(d.x,-d.y))+readTap(v+vec2(-d.x,d.y));
  gl_FragColor=vec4(c*.125,1.);
}
`,Jv=`varying vec2 v;
uniform sampler2D source,localGlow;
void main(){
  vec2 d=.8/vec2(textureSize(source,0));
  vec2 x=vec2(d.x,0.),y=vec2(0.,d.y);
  vec3 c=texture2D(source,v+2.*x).rgb+texture2D(source,v-2.*x).rgb+
         texture2D(source,v+2.*y).rgb+texture2D(source,v-2.*y).rgb;
  c+=2.*(texture2D(source,v+x+y).rgb+texture2D(source,v-x+y).rgb+
         texture2D(source,v+x-y).rgb+texture2D(source,v-x-y).rgb);
  gl_FragColor=vec4(mix(texture2D(localGlow,v).rgb,c/12.,.77),1.);
}
`,Qv=`varying vec2 v;
uniform sampler2D graded;
uniform vec2 texel;
uniform float aa,grain,time;

// RGB and luma here are display-referred, after bloom, exposure, ACES and grade.
float luma(vec2 p){return dot(texture2D(graded,p).rgb,vec3(.299,.587,.114));}
vec3 fxaa(vec3 rgb) {
  vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
  float m=dot(rgb,vec3(.299,.587,.114));
  vec3 north=texture2D(graded,v+dy).rgb,south=texture2D(graded,v-dy).rgb;
  vec3 east=texture2D(graded,v+dx).rgb,west=texture2D(graded,v-dx).rgb;
  const vec3 weights=vec3(.299,.587,.114);
  float n=dot(north,weights),s=dot(south,weights),e=dot(east,weights),w=dot(west,weights);
  float ne=luma(v+dx+dy),nw=luma(v-dx+dy),se=luma(v+dx-dy),sw=luma(v-dx-dy);
  float hi=max(m,max(max(max(n,s),max(w,e)),max(max(ne,nw),max(se,sw))));
  float lo=min(m,min(min(min(n,s),min(w,e)),min(min(ne,nw),min(se,sw))));
  float contrast=hi-lo;
  if(contrast<max(.034,.102*hi))return rgb;

  // Estimate direction from second differences in all three rows/columns.
  float h=abs(nw+sw-2.*w)+2.*abs(n+s-2.*m)+abs(ne+se-2.*e);
  float k=abs(nw+ne-2.*n)+2.*abs(e+w-2.*m)+abs(sw+se-2.*s);
  bool horizontal=h>=k;
  vec2 tangent=horizontal?dx:dy;
  vec2 normalStep=horizontal?dy:dx;
  float plus=horizontal?n:e,minus=horizontal?s:w;
  bool negative=abs(minus-m)>abs(plus-m);
  if(negative)normalStep=-normalStep;
  float opposite=negative?minus:plus;
  float edgeLuma=.5*(opposite+m),stopAt=max(.008,.25*abs(opposite-m));
  vec2 start=v+normalStep*.5;
  float a=0.,b=0.,left=0.,right=0.;
  bool stopA=false,stopB=false;
  for(int i=0;i<8;i++){
    float stride=i<3?1.:(i<6?2.:4.);
    if(!stopA){left+=stride;a=luma(start-tangent*left)-edgeLuma;stopA=abs(a)>=stopAt;}
    if(!stopB){right+=stride;b=luma(start+tangent*right)-edgeLuma;stopB=abs(b)>=stopAt;}
    if(stopA&&stopB)break;
  }
  float polarity=(left<right?a:b)*(edgeLuma-m);
  float confidence=smoothstep(.0,.28,abs(h-k)/max(.001,h+k));
  float edge=smoothstep(.0,.037*contrast*contrast,polarity)*(.5-min(left,right)/(left+right))*confidence;
  float avg=(2.*(n+s+e+w)+ne+nw+se+sw)/12.;
  float thin=smoothstep(.0,1.,abs(m-avg)/contrast);
  float sided=smoothstep(.0,.25,abs(abs(plus-m)-abs(minus-m))/contrast);
  vec3 along=texture2D(graded,v+normalStep*max(edge,thin*thin*.55)*sided).rgb;
  // Preserve narrow rails, but suppress isolated one-pixel highlights.
  vec3 crossMean=.25*(north+south+east+west);
  vec3 filtered=mix(along,crossMean,.58*thin*thin);
  return mix(rgb,filtered,smoothstep(.102,.22,contrast/max(hi,.33)));
}
void main(){
  vec3 c=texture2D(graded,v).rgb;
  if(aa>.5)c=fxaa(c);
  float f=fract(52.982*fract(dot(gl_FragCoord.xy+fract(time)*91.,vec2(.06711,.00583))));
  gl_FragColor=vec4(c+grain*(f-.5)*.021,1.);
}
`,e1=`varying vec2 v;
uniform highp sampler2DShadow sunDepth,torchDepth,galleryDepth;
uniform mat4 gallery;
uniform vec3 uEye;
uniform sampler2D depth;
uniform mat4 invProjection,world,solar,torch;
uniform float flash,time;
uniform vec3 beam,sun;
const float g=.76;
float phaseHG(float mu) {
  float t=1.+g*g-2.*g*clamp(mu,-1.,1.);
  return (1.-g*g)/(12.5663706*t*sqrt(t));
}
void main(){
  float z=texture2D(depth,v).r;
  vec4 p=invProjection*vec4(v*2.-1.,z*2.-1.,1.);
  vec3 offset=mat3(world)*p.xyz/p.w;
  float stride=min(20.,length(offset))/40.;
  vec3 ray=normalize(offset),eye=world[3].xyz;
  float shine=0.,cone=0.;
  vec3 industrial=vec3(0.), stained=vec3(0.), abyssMoon=vec3(0.), abyssAmber=vec3(0.);
  // Stratify along each ray. Use a different offset per stratum to avoid sheets.
  float j=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  for(int i=0;i<40;i++){
    float d=(float(i)+fract(j+float(i)*.618034))*stride;
    vec3 q=eye+ray*d;
    if(abs(q.x)<5.5&&abs(q.z)<9.)
      shine+=texture(sunDepth,(solar*vec4(q,1.)).xyz);
    if(q.x>5.9&&q.x<15.4&&abs(q.z)<1.7&&q.y<2.944){
      float lamp=clamp(floor((q.x-7.3)/3.1+.5),0.,2.);
      vec3 r=q-vec3(7.3+lamp*3.1,2.944,0.);
      float intensity=smoothstep(.66,.96,-r.y/max(length(r),.001))/(1.+dot(r,r));
      vec3 hue=lamp==1.?vec3(1.,.59,.26):vec3(.45,.81,1.);
      industrial+=hue*intensity*(lamp==0.?.78:1.);
    }
    if(q.z>9.6 && q.z<33.6 && abs(q.x)<7. && q.y<7.52 && q.y>0.){
      stained+=shaft(q,sun,4.35)*texture(galleryDepth,(gallery*vec4(q,1.)).xyz);
    }
    if(q.x>7.7 && q.x<35.7 && abs(q.z-31.2)<6.5 && q.y>0. && q.y<7.55){
      vec2 proj=q.xz-vec2(.28,-.42)*(q.y/.86);
      float wave=sin(proj.x*1.12+time*.42)*cos(proj.y*1.28-time*.35);
      float rib=smoothstep(.035,.13,abs(fract((q.x-7.7)/4.+.5)-.5));
      float beamW=pow(clamp(.56+.44*wave,0.,1.),2.2)*rib;
      abyssMoon+=vec3(.085,.34,.54)*beamW*smoothstep(0.,5.4,q.y);
      float bayX=clamp(floor((q.x-7.7)/4.),0.,6.)*4.+9.7;
      float sideZ=q.z<31.2?24.86:37.54;
      vec3 ad=q-vec3(bayX,.48,sideZ);
      abyssAmber+=vec3(1.,.45,.11)/(.62+dot(ad,ad)*1.4);
    }
    if(flash>0.&&d<15.&&clearPath(uEye,q)){
      vec4 sp=torch*vec4(q,1.);
      if(sp.w>0. && all(lessThan(abs(sp.xy/sp.w-.5),vec2(.5))))
        cone+=texture(torchDepth,sp.xyz/sp.w)/(1.+dot(q-uEye,q-uEye));
    }
  }
  float forward=phaseHG(dot(sun,ray));
  vec3 light=vec3(1.,.682,.326)*shine*(.009+.126*forward/(1.+.55*forward));
  light+=stained*vec3(1.12,1.,.94)*(.011+.126*forward/(1.+.33*forward));
  light+=abyssMoon*.014+abyssAmber*.0075;
  light+=vec3(1.,.94,.81)*cone*.023*smoothstep(.909,.99,dot(beam,ray));
  gl_FragColor=vec4(stride*(light+industrial*.028),1.-z);
}
`,t1="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0,1);}",Tr={type:Pn},n1=[[0,0]],i1=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]].map(([i,e])=>[i/16,e/16]);class r1{constructor(e,t,n,r,s){Ae(this,"hdr",new St(1,1,{...Tr,depthTexture:new Zs(1,1,jn)}));Ae(this,"graded",new St(1,1,{depthBuffer:!1}));Ae(this,"accumulated",new St(1,1,{...Tr,depthBuffer:!1}));Ae(this,"pyramid",Array.from({length:7},()=>({down:new St(1,1,{...Tr,depthBuffer:!1}),up:new St(1,1,{...Tr,depthBuffer:!1})})));Ae(this,"levels",0);Ae(this,"reduce");Ae(this,"expand");Ae(this,"mapColour");Ae(this,"air",new St(1,1,{...Tr,depthBuffer:!1}));Ae(this,"meter",new St(8,4,{depthBuffer:!1}));Ae(this,"quad",new vt(new bn(2,2),new ht));Ae(this,"camera",new jr);Ae(this,"scatter");Ae(this,"display");Ae(this,"down");Ae(this,"target",0);Ae(this,"exposure",0);Ae(this,"pending",!1);Ae(this,"tick",0);Ae(this,"fixed",null);Ae(this,"bias",0);this.renderer=e;const o={hdr:{value:this.hdr.texture},depth:{value:this.hdr.depthTexture},air:{value:this.air.texture},graded:{value:this.graded.texture},source:{value:null},localGlow:{value:null},glow:{value:null},threshold:{value:0},texel:{value:new ue},invProjection:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},solar:{value:n.solar.matrix},sunDepth:{value:n.solar.depth},sun:{value:Yr},uGlass:{value:r},uDoor:s.uniforms.uDoor,uDoor2:s.uniforms.uDoor2,uOcclusion:s.uniforms.uOcclusion,uEye:s.uniforms.uEye,uAbyssMix:{value:0},gallery:{value:n.gallery.matrix},galleryDepth:{value:n.gallery.depth},torchDepth:{value:n.torch.depth},torch:{value:n.torch.matrix},beam:{value:n.forward},flash:{value:0},haze:{value:1},weight:{value:1},ev:{value:0},aa:{value:1},grain:{value:1},time:{value:0}};this.quad.frustumCulled=!1;const a=c=>new ht({vertexShader:t1,fragmentShader:c,uniforms:o,depthTest:!1,depthWrite:!1});this.scatter=a(Iu+io+e1),this.reduce=a($v),this.expand=a(Jv),this.mapColour=a(Zv),this.mapColour.transparent=!0,this.mapColour.blending=Ei,this.display=a(Qv),this.down=a(`uniform sampler2D hdr;varying vec2 v;void main(){
      vec3 c=texture2D(hdr,v).rgb;
      gl_FragColor=vec4(vec3(clamp((log2(.006+dot(c,vec3(.22,.69,.09)))+8.)/12.,0.,1.)),1.);
    }`)}resize(e,t){this.hdr.setSize(e,t),this.graded.setSize(e,t),this.accumulated.setSize(e,t),this.levels=Bn.clamp(Math.round(Math.log2(e/42)),2,this.pyramid.length);for(let n=0;n<this.levels;n++){const r=2**(n+1);for(const s of Object.values(this.pyramid[n]))s.setSize(Math.ceil(e/r),Math.ceil(t/r))}this.air.setSize(Math.ceil(e/4),Math.ceil(t/4)),this.display.uniforms.texel.value.set(1/e,1/t)}draw(e,t){this.renderer.setRenderTarget(t),this.quad.material=e,this.renderer.render(this.quad,this.camera)}async measure(){this.pending=!0;try{this.draw(this.down,this.meter);const e=new Uint8Array(128);await this.renderer.readRenderTargetPixelsAsync(this.meter,0,0,8,4,e);let t=0;for(let r=0;r<e.length;r+=4)t+=e[r];const n=t/8160*12-8;this.target=Bn.clamp((-3.48-n)*.32,-.51,1.05)}finally{this.pending=!1}}render(e,t,n,r,s,o,a,c=0){const l=(a||s)&&o.aa?i1:n1,h=this.display.uniforms;h.uAbyssMix.value=c,this.mapColour.blending=l.length>1?Ei:qn,h.weight.value=1/l.length,h.graded.value=(l.length===1?this.graded:this.accumulated).texture;const u=t.projectionMatrix.elements,f=u[8],d=u[9];try{for(const[g,v]of l.entries())u[8]=f+v[0]*2/this.hdr.width,u[9]=d+v[1]*2/this.hdr.height,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.sample(e,t,n,r,s,o,g)}finally{this.renderer.autoClear=!0,u[8]=f,u[9]=d,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}this.draw(this.display,null)}sample(e,t,n,r,s,o,a){this.renderer.setRenderTarget(this.hdr),this.renderer.render(e,t);const c=this.display.uniforms;this.fixed===null&&!s&&!a&&(!this.pending&&this.tick++%12===0&&this.measure(),this.exposure=Bn.damp(this.exposure,this.target,this.exposure>this.target?6:1.1,n)),c.ev.value=(this.fixed??(s?0:this.exposure))+this.bias,c.flash.value=+o.flashlight,c.haze.value=+o.haze,c.aa.value=+o.aa,c.time.value=r,c.grain.value=Number(o.grain&&!s),o.haze&&this.draw(this.scatter,this.air),c.source.value=this.hdr.texture;for(let l=0;l<this.levels;l++)c.threshold.value=l===0?1.15:0,this.draw(this.reduce,this.pyramid[l].down),c.source.value=this.pyramid[l].down.texture;for(let l=this.levels-2;l>=0;l--)c.localGlow.value=this.pyramid[l].down.texture,this.draw(this.expand,this.pyramid[l].up),c.source.value=this.pyramid[l].up.texture;c.glow.value=c.source.value,this.renderer.autoClear=a===0,this.draw(this.mapColour,c.weight.value===1?this.graded:this.accumulated),this.renderer.autoClear=!0}}const Ar=new D;function ln(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Ar.copy(e),Ar[n]=0,Ar.normalize();const l=.5*o/(o+a),h=1-Ar.angleTo(i)/c;return Math.sign(Ar[t])===1?h*l:a/(o+a)+l+l*(1-h)}class ka extends Ri{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new D,c=new D,l=new D(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,d=h.length/6,g=new D,v=.5/r;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*s,h[m+1]=l.y*Math.sign(a.y)+c.y*s,h[m+2]=l.z*Math.sign(a.z)+c.z*s,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/d)){case 0:g.set(1,0,0),f[p+0]=ln(g,c,"z","y",s,n),f[p+1]=1-ln(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),f[p+0]=1-ln(g,c,"z","y",s,n),f[p+1]=1-ln(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),f[p+0]=1-ln(g,c,"x","z",s,e),f[p+1]=ln(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[p+0]=1-ln(g,c,"x","z",s,e),f[p+1]=1-ln(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[p+0]=1-ln(g,c,"x","y",s,e),f[p+1]=1-ln(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),f[p+0]=ln(g,c,"x","y",s,e),f[p+1]=1-ln(g,c,"y","x",s,t);break}}}function s1(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ct;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in s){const u=Vl(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);const g=Vl(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Vl(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const o=new e(s),a=new Bt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}const at=["iron",7825491],rn=["rubber",2696742],yn=["brass",11429956],xt=["iron",5787201],Xs=["paint",14734775],jt=["iron",9015947],nn=["plaster",12169371],As=["tile",9092786],Gl={poolFloor:10604737,poolWall:10407360,deck:13286819,west:13024681,east:12175536,end:13287595,ceiling:12036241,balcony:12170918,door:6649718,corridorFloor:8489092,corridorWall:10462368,corridorCeiling:8947848,ramp:12179913,portal:11248534,whiteWall:15789280,lancets:15722454,rose:16050903,vault:15919836,porcelain:16051940,basin:8184814,abyssPortal:7034428,basaltWall:2503226,basaltDeck:2240054,abyssBasin:1460824,amberLamp:16754242,gunmetal:2765627},o1=new D(0,1,0),Rr=i=>new D(...i);class Xo{constructor(e,t){Ae(this,"pieces",[]);Ae(this,"colliders",[]);this.scene=e,this.mat=t}add(e,t,n,r){e.getAttribute("normal")||e.computeVertexNormals(),r&&e.applyQuaternion(r instanceof Yn?r:new Yn().setFromEuler(new Cn(...r))),n&&e.translate(...n);const s=e.getAttribute("position").count,o=new Ye(t[1]),a=new Float32Array(s*3);for(let c=0;c<s;c++)o.toArray(a,c*3);e.setAttribute("color",new Bt(a,3)),e.setAttribute("surface",new Bt(new Float32Array(s).fill(Hs[t[0]]),1));for(const c of["uv","uv2"])e.getAttribute(c)||e.setAttribute(c,new Bt(new Float32Array(s*2),2));e.index||e.setIndex(Array.from({length:s},(c,l)=>l)),this.pieces.push(e)}box(e,t,n,r,s=0){const o=s?new ka(...t,1,s):new Ri(...t);this.add(o,n,e,r)}rod(e,t,n,r,s=9,o=n){const a=Rr(t).sub(Rr(e)),c=Rr(e).lerp(Rr(t),.5).toArray();this.add(new sc(o,n,a.length(),s),r,c,new Yn().setFromUnitVectors(o1,a.normalize()))}pipe(e,t,n,r=9){const s=new nc(e.map(Rr));this.add(new Qs(s,Math.max(8,e.length*4),t,r),n)}ball(e,t,n){this.add(new dr(1,14,10).scale(...t),n,e)}face(e,t){const n=new ct;n.setAttribute("position",new De(e.flat(),3)),n.setIndex(e.length===4?[0,1,2,0,2,3]:[0,1,2]),this.add(n,t)}flush(e,t=!0,n=!0,r=this.mat){if(!this.pieces.length)throw Error("Empty batch "+e);const s=new vt(s1(this.pieces),r);return s.name=e,t&&s.layers.enable(1),n&&this.colliders.push(s),s.geometry.computeBoundingSphere(),this.scene.add(s),this.pieces=[],s}architecture(e,t=!1){const n=s=>+(s.kind==="poolFloor"||s.kind==="corridorFloor");for(const s of[...e.surfaces].sort((o,a)=>n(a)-n(o))){if(!(s.kind in Gl))throw Error("未绑定光照表面 "+s.kind);const o=new ct;if(o.setAttribute("position",new De(s.positions,3)),o.setAttribute("uv2",new De(s.uv,2)),o.setIndex(s.indices),s.name==="south"&&this.pieces.length&&this.flush("Baked shell"),this.add(o,[s.kind,Gl[s.kind]]),s.name==="south"||t){const a=s.name==="south"||s.name==="return"||s.kind==="portal"||s.name==="porcelain"||s.name==="abyss-west"||s.kind==="abyssPortal",c=this.flush(s.name,!a);t&&s.kind!=="lancets"&&c.layers.enable(3)}(s.kind==="poolFloor"||s.kind==="corridorFloor")&&this.flush(s.kind)}if(t)return;this.pieces.length&&this.flush("Baked shell");const r=gr(1984);for(const s of e.props){const o=s.kind==="wood",[a,c,l]=s.size,h=s.center[1]<0?-.07677:0;if(o){const m=new ka(a,c,l,1,.007),p=m.getAttribute("position");for(let y=0;y<p.count;y++){const _=p.getX(y),x=p.getY(y),R=p.getZ(y);p.setXYZ(y,_+Math.sign(_)*(.28*R+.47*x),x+.009*Math.sin(_*12),R)}m.computeVertexNormals(),this.add(m,["wood",5456176],s.center,[h,s.yaw,.032]);continue}const u=[[-.48,-.32],[-.16,-.49],[.41,-.4],[.49,.04],[.21,.49],[-.31,.39],[-.5,.18]],f=new vu(u.map(([m,p])=>new ue(a*m*(.58+r()*.47),l*p*(.53+r()*.52)))),d=new oc(f,{depth:c*.66,bevelThickness:.008,bevelSize:.008,bevelSegments:1});d.rotateX(-Math.PI/2).translate(0,-c*.47,0);const g=new Ye(r()>.5?8213569:8616296).multiplyScalar(.58+r()*.48);this.add(d,["stone",g],s.center,[h,s.yaw,(r()-.5)*.28]);for(let m=0;m<4;m++){const p=s.yaw+r()*5,y=c*(.1+r()*.43),_=Math.cos(p)*a*.47,x=Math.sin(p)*l*.68,R=[s.center[0]+_,s.center[1]-c*.5+y*.18-h*x,s.center[2]+x];this.add(new ac(1).scale(y*1.55,y*.74,y),["stone",m%2?8877410:7688508],R,[r(),p,r()])}const v=new Gr(1,1).scale(a*.91,.016,l*.92);this.add(v,["mud",3681571],[s.center[0],s.center[1]-c*.5-.009,s.center[2]],[h,s.yaw,0])}this.flush("Rubble")}}const Yo=["stone",12037521],Ys=["brick",10442557],Xi=["bark",6837569],a1=Math.PI*2;function Hl(i,e,t){const n=(d,g,v)=>e?[-v,g,d]:[d,g,-v],r=(d,g,v,m,p,y,_)=>i.box(n(d,g,v),e?[y,p,m]:[m,p,y],_),s=e?12.9:15.6,o=e?-15.6:-12.9,a=e?31:25,c=o+a*.5;r(c,.62,s,a,1.84,.31,Ys),r(c,.01,s,a,.5,.36,["stone",7957333]),r(c,1.58,s,a,.12,.43,Yo);for(let d=o;d<o+a;d+=3.35)r(d,.77,s,.41,2.04,.46,["brick",8668722]),r(d,1.83,s,.54,.1,.57,Yo),r(d,1.94,s,.4,.13,.43,Yo);const l=["stone",3686474],h=["stone",12760734],u=["iron",4606022],f=[9521462,10902595,8470583,11954761,9586228,7158064];for(let d=0;d<6;d++){const g=-25+9*d,v=(e?26:24)+t(),m=e&&d>0&&d<4?2:t()<.5?3:4,p=2.85*m+.4,y=p+1.85+.8*t(),_=["brick",f[e?d:5-d]];r(g,p/2-.25,v+3,9,p+.5,6,_),r(g,p-.08,v+2.89,9,.18,6.26,h),r(g,p,v-.26,9,.12,.18,u),r(g-4.26,p/2,v-.1,.094,p,.11,u);for(const w of[-1,1]){const A=g+w*4.5;i.face([n(A,p,v),n(A,y,v+3),n(A,p,v+6)],_);const C=v+3+w*3.29;i.face([n(g-4.5,p,C),n(g+4.5,p,C),n(g+4.5,y,v+3),n(g-4.5,y,v+3)],l)}r(g,y,v+3,9,.085,.145,u);const x=g+(d%2?-3.8:3.8);r(x,(y+p)/2,v+2.45,.72,y-p+.96,.81,_),r(x,y+.51,v+2.45,.81,.12,.91,h);for(const w of[-.18,.18])r(x+w,y+.79,v+2.45,.2,.46,.21,Ys);const R=["wood",d%2?4809304:5068385];for(let w=0;w<m;w++){const A=w*2.85+1.71;w===1&&r(g,A-1.36,v-.054,9,.13,.18,h);for(let C=-1;C<=1;C++){const M=g+C*2.68,b=["paint",t()<.2?11114617:t()<.48?3425099:2107181];r(M,A,v-.028,1.18,1.88,.07,b),r(M,A,v-.105,.066,1.88,.069,h),r(M,A+.41,v-.106,1.18,.063,.067,h),r(M,A-1,v-.125,1.5,.15,.31,h),r(M,A+1,v-.09,1.43,.16,.22,h);const P=t()<.33;for(const I of[-1,1])r(M+I*.61,A,v-.073,.091,1.91,.17,h),P&&r(M+I*.935,A,v-.074,.52,1.89,.12,R)}}for(const w of d%2?[-2.68,0,2.68]:[-1.73,1.73]){const A=g+w;r(A,p+.7,v+1.14,1.08,1.19,1.81,l),r(A,p+.78,v+.2,.81,.94,.12,h),r(A,p+.78,v+.12,.66,.81,.053,["paint",2963002]),r(A,p+1.31,v+1.03,1.22,.105,2.01,u)}}}function c1(i){for(const n of[-9,6]){for(const r of[-.18,.18])i.rod([n+r,-.25,-13.9],[n+r,6.05,-13.9],.061,xt,6);for(let r=0;r<9;r++){const s=r%2?.18:-.18;i.rod([n+s,r*.67,-13.9],[n-s,(r+1)*.67,-13.9],.024,at,5)}}for(const[n,r]of[[6.05,-13.9-.2],[6.05,-13.9+.2],[6.05+.46,-13.9]])i.rod([-9.35,n,r],[6.35,n,r],.046,jt,7);for(let n=0;n<25;n++){const r=-9+n*.6;for(const s of[-.2,.2]){const o=[r,6.05+(n%2?.46:0),-13.9+(n%2?0:s)],a=[r+.6,6.05+(n%2?0:.46),-13.9+(n%2?s:0)];i.rod(o,a,.02,jt,5)}}for(const n of[-7.3,-4,1.2,4.3])i.rod([n,6.05,-13.9+.18],[n,6.05-.52,-13.9+.18],.035,at),i.rod([n,6.05-.39,-13.9-.1],[n,6.05-.65,-13.9+.42],.13,xt,10,.26),i.rod([n,6.05-.65,-13.9+.42],[n,6.05-.66,-13.9+.44],.21,["paint",12498584],10),i.box([n,6.05-.35,-13.9+.33],[.54,.028,.47],xt);i.pipe([[-9,6.05,-13.9],[-4,5.02,-13.9],[1.2,4.8,-13.9],[6,6.05,-13.9]],.023,rn,5)}function l1(i,e){const t=[],n=[],r=[],s=[],o=(v,m,p)=>{const y=new D().subVectors(m,v).cross(new D(.67,.1,.73)).setLength(p);s.push(...v.clone().add(y).toArray(),...v.clone().sub(y).toArray(),...m.toArray())},a=[3753514,6778411,7832635,8550456,4347176,5334073,9544524].map(v=>new Ye(v)),c=[11431976,12097593,9916711].map(v=>new Ye(v)),l=[3493424,5794346,2374947].map(v=>new Ye(v)),h=(v,m,p,y,_,x=!1)=>{const R=Math.cos(p),w=Math.sin(p),A=m/Math.hypot(1,y),C=m*((x?.36:.19)+e()*.12),M=e()*1.3-.65,b=.09+e()*.29,P=.63+e()*.57,I=t.length/3,F=(Y,B)=>{const ee=C*B;t.push(v.x+R*A*Y-w*ee,v.y+y*A*Y+M*ee-m*(b*Y*Y+.05*Math.abs(B)),v.z+w*A*Y+R*ee);const k=P*(.58+.56*Y+.18*B);n.push(_.r*k,_.g*k,_.b*k)},V=x?.12:.21+e()*.11;F(0,0),F(V,.9),F(.54+e()*.17,.82),F(1,0),F(.67+e()*.09,-.67),F(V+.09,-1),r.push(I,I+1,I+5,I+1,I+2,I+5,I+5,I+2,I+4,I+2,I+3,I+4)},u=[[-8.4,-10.6,4.9,1.76],[-10.5,-5.8,5.6,2.34],[-8.7,1.46,4.65,1.8],[-11.4,7.58,5.27,2.4],[-7.43,9.48,4.2,1.54],[-4.82,-12.5,4.32,1.86],[.84,-12.26,5.12,2.13],[5.3,-11.9,4.01,1.65],[-6.98,-6.37,3.06,.82],[-7.12,3.59,2.34,.99],[-6.83,7.48,2.73,.75],[-2.54,-10.48,2.62,.87]];for(const[v,m,p,y]of u){const _=p<3.5,x=_?.29:1,R=new D(v,-.31,m),w=new D(v+e()*.4-.2,p*.33,m+e()*.56-.28),A=new D(w.x+e()*.45-.225,p*.5,w.z-.2);i.rod(R.toArray(),w.toArray(),.19*x,Xi,8,.119*x),i.rod(w.toArray(),A.toArray(),.122*x,Xi,8,.093*x);for(let C=0;C<8;C+=_?2:1){const M=C*2.39996+e()*.4,b=new D(Math.sin(M),0,Math.cos(M)),P=w.clone().lerp(A,.41+C*.08),I=P.clone().addScaledVector(b,y*(.22+e()*.28));I.y+=p*(.1+C*.025),i.rod(P.toArray(),I.toArray(),.068*x,Xi,6,.039*x);for(let F=0;F<3;F+=_?2:1){const V=b.clone().applyAxisAngle(new D(0,1,0),(F-1)*.72),Y=I.clone().addScaledVector(V,y*(.26+e()*.32));Y.y+=p*(.09+e()*.16),i.rod(I.toArray(),Y.toArray(),.039*x,Xi,5,.009*x);const B=e()<.15?c:a,ee=_?4:5+Math.floor(3*e());for(let k=0;k<ee;k++){const se=Y.clone().add(new D(e()-.5,e()-.5,e()-.5).multiplyScalar(y*.48)),he=Math.atan2(V.z,V.x)+(e()-.5)*2.4,ye=se.clone().addScaledVector(new D(Math.cos(he),e()-.59,Math.sin(he)),.21+.21*e());o(Y,se,.009),o(se,ye,.005);const Ie=B[Math.floor(e()*B.length)],We=6+Math.floor(3*e());for(let Z=0;Z<We;Z++){const re=Z/(We-1),pe=se.clone().lerp(ye,re),oe=(Z%2?1:-1)*(1.5-1.09*re+.4*e());h(pe,(.13+e()*.12)*(1-.27*re),he+oe,e()*1.56-.47,Ie)}}}}}const f=(v,m,p,y,_)=>{const x=e()*a1,R=M=>v?new D(-M,p,m):new D(m,p,-M),w=v?5.5:9;let A=R(w);const C=l[Math.floor(e()*l.length)];for(let M=0;M<y;M++){p+=_*(.064+e()*.048),m+=.046*Math.sin(x+M*.43)+.077*(e()-.5);const b=R(w+.14+.084*Math.sin(x+.28*M));i.rod(A.toArray(),b.toArray(),.009,Xi,4,.007);const P=(v?0:Math.PI*.5)+(M%2?1:-1)*(1.24+.63*e()),I=b.clone().addScaledVector(new D(Math.cos(P),-.25,Math.sin(P)),.06+e()*.18);o(b,I,.004);for(let F=0;F<3;F++){const V=b.clone().lerp(I,F/2);h(V,.064+e()*.095,P+(F%2?.84:-.85),e()-.65,C,!0)}A=b}};for(const v of[-8.52,-4.94,1.42,5.06,8.44])f(!0,v,.23,17+Math.floor(22*e()),1);for(const v of[-7.82,-2.6,4.42,6.38])f(!0,v,4.48,7+Math.floor(10*e()),-1);f(!1,-4.49,.23,36,1),f(!1,.87,4.37,15,-1);const d=new ct;d.setAttribute("position",new De(s,3)),i.add(d,Xi);const g=new ct;g.setAttribute("position",new De(t,3)),g.setIndex(r),i.add(g,["leaf",16777215]),g.setAttribute("color",new De(n,3))}function u1(i){const e=gr(197904),t=["stone",9537141];i.box([-17,-.4,1],[23,.26,30],t),i.box([3,-.4,-17],[17,.26,16],t),i.box([-17,-.4,-19.5],[23,.26,11],t),i.box([-9.3,.62,15.4],[7.5,1.84,.31],Ys),i.box([11.9,.62,-12.3],[.31,1.84,6.6],Ys),Hl(i,!0,e),Hl(i,!1,e),c1(i),i.flush("Courtyard",!0,!1),l1(i,e),i.flush("Plane trees and ivy",!0,!1)}function h1(){const i=gr(1979),e=document.createElement("canvas");e.width=2048,e.height=2048;const t=e.getContext("2d");["BAIGNADE INTERDITE","PROFONDEUR 1m80","2m20","PISCINE MUNICIPALE — ARRÊTÉ 1984","FILTRE À SABLE  N°1","FILTRE À SABLE  N°2","LOCAL TECHNIQUE","BASSIN   1","1","2","3","4","5","RETOUR  •  4 BAR","V I D É O     /     1984","PRESSION"].forEach((s,o)=>{t.save(),t.translate(o%2*1024,Math.floor(o/2)*168),t.fillStyle=o===6?"#252f31":"#e0d3ad",t.fillRect(0,0,1024,168),t.strokeStyle=t.fillStyle=o===6?"#e4ce97":"#1d2733",t.lineWidth=6,t.beginPath(),t.roundRect(10,9,1004,150,15),t.stroke(),t.font=o===6?'bold 116px "Baskerville",Georgia,serif':'900 119px "Arial Narrow",Arial,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(s,512,90,924);for(let a=0;a<800;a++){const c=i(),l=i();t.fillStyle=a%2?"#5b2c1488":"#82421f55",t.fillRect(c*1024,(a%3?Math.pow(l,4):l)*168,i()*6,i()*3)}for(const a of[24,1e3])for(const c of[23,145]){for(let l=0;l<44;l++)t.fillStyle=l%2?"#6b3417a6":"#bc773589",t.fillRect(a+(i()-.5)*28,c+(i()-.41)*27,i()*5,i()*5);t.beginPath(),t.arc(a,c,8,0,Math.PI*2),t.fillStyle="#483325",t.fill()}t.restore()}),t.save(),t.beginPath(),t.rect(0,1348,2048,700),t.clip(),t.translate(0,1344),t.lineCap="round",t.lineJoin="round";for(let s=0;s<6;s++){t.save(),t.translate(s*118+i()*86,222+i()*318),t.rotate((i()-.5)*.66),t.scale(.6+i(),.5+i()),t.strokeStyle=["#381d18","#a03a21","#1e2828","#814026","#304457"][s%5],t.shadowColor=t.strokeStyle,t.shadowBlur=10,t.globalAlpha=.32+i()*.44;for(let o=0;o<5;o++)t.lineWidth=4+i()*13,t.beginPath(),t.moveTo(o*50,50),t.bezierCurveTo(o*50-80,-130,o*50+147,-159,o*50+65,-27),t.lineTo(o*50-10,i()*129),t.lineTo(o*50+100,i()*120),t.stroke();t.beginPath(),t.moveTo(-24,152),t.quadraticCurveTo(170,95,348,120),t.stroke(),t.restore()}t.translate(1225,388),t.transform(1,-.15,-.21,1,0,0);for(let s=0;s<5;s++){const o=97+i()*38,a=130+i()*144;t.beginPath(),t.moveTo(-5,49),t.quadraticCurveTo(-74,-a,11,-a*.8),t.bezierCurveTo(o,-a*1.19,o+64,-44,o*.66,-35),t.bezierCurveTo(o+83,58,31,153,-5,49),t.closePath(),t.fillStyle="#8a98947d",t.fill(),t.strokeStyle="#262e32bd",t.lineWidth=16,t.stroke(),t.strokeStyle="#bcc3ad99",t.lineWidth=4,t.stroke(),t.translate(o*.87,i()*57-33)}t.restore();const r=new hu(e);return r.colorSpace=tn,r.anisotropy=4,r}function Wn(i,e,t,n,r,s=-Math.PI/2){i.box(t,[n+.014,r+.014,.018],xt,[0,s,0],.008);const o=new bn(n,r),a=o.getAttribute("uv");for(let c=0;c<4;c++)a.setXY(c,(e%2*1024+3+1018*a.getX(c))/2048,1-(Math.floor(e/2)*168+2+164*(1-a.getY(c)))/2048);i.add(o,["sign",16777215],[t[0]+Math.sin(s)*.011,t[1],t[2]+Math.cos(s)*.011],[0,s,0])}const lr=Math.PI,er=["iron",7820345],Ko=["iron",4472630],f1=["railing",12290610],d1=i=>6.2-1.6*(i/5.5)**2;function p1(i,e,t,n,r){const s=t?1.48:1.32,o=t?2.99:3.04,a=1.15,c=(f,d,g=0)=>t?[-5.5+g,d,e+f]:[e+f,d,-9+g],l=(f,d,g,v,m,p,y,_=.024)=>i.box(c((f+g)/2,(v+d)/2,_),t?[p,v-d+m,g-f+m]:[g-f+m,v-d+m,p],y),h=f=>o+Math.sqrt(Math.max(0,s*s-f*f)),u=s/3;if(n){const f=["glass",14738904];for(let d=-3;d<3;d++)for(let g=0;g<5;g++){const v=d*u,m=a+(o-a)*g/3,p=Math.min(m+(o-a)/3,h(v)),y=Math.min(m+(o-a)/3,h(v+u));if(Math.min(p,y)<m||r()<.13)continue;const _=c(v,m),x=c(v,p),R=c(v+u,y),w=c(v+u,m);r()<.09?i.face([_,x,c(v+u*.7,p-.14)],f):i.face([_,x,R,w],f)}return}for(let f=-3;f<=3;f++){const d=f*u;l(d,a,d,h(d),f%3===0?.056:.027,.061,Ko)}for(let f=0;f<6;f++){const d=a+(o-a)*f/3,g=Math.sqrt(Math.max(0,s*s-Math.max(d-o,0)**2));l(-g,d,g,d,f%3===0?.058:.026,.069,Ko)}for(const f of[-1,1]){const d=f*(s+.087);l(d,1.15,d,o,.17,.23,nn),l(d,o,d,o,.235,.31,nn),l(d,0,d,1.1,.137,.24,["wallTile",13156521])}l(-s-.21,a-.052,s+.21,a-.052,.098,.42,nn,.09),l(-s,.98,s,.98,.045,.052,at,.028);for(const[f,d,g]of[[s,.035,Ko],[s+.098,.08,nn],[s+.18,.024,nn]]){const v=Array.from({length:21},(m,p)=>c(f*Math.cos(lr*p/20),o+f*Math.sin(lr*p/20),.065));i.pipe(v,d,g,7)}}function m1(i){const e=gr(7913),t=f=>{for(const d of[!0,!1])for(const g of d?[-7.2,-3.6,0,3.6,7.2]:[-3.4,0,3.4])p1(i,g,d,f,e)};t(!1),i.box([-6.4,4.59,-.5],[1.8,.14,19],nn);for(const f of[-3.4,0,3.4])i.box([f-1.43,2.7,-9.73],[.2,5.4,1.46],nn);i.flush("Masonry, arched transoms");const n=(f,d,g)=>[f,d1(f)-g,d];for(let f=0;f<=20;f++){const d=-5.5+.55*f,g=Math.abs(d)<1.11;if(Math.abs(Math.abs(d)-1.1)<1e-5){i.box([d,6.08,0],[.057,.16,18.02],xt);continue}i.box(n(d,0,.056),[g?.057:.09,g?.075:.13,18.02],g?xt:["wood",6572598])}for(let f=0;f<=5;f++){const d=f*3.6-9;for(let g=0;g<24;g++){const v=-5.5+11*g/24,m=v+11/24,p=y=>.38+.52*(y/5.5)**6;i.rod(n(v,d,.1),n(m,d,.1),.048,at,6),i.rod(n(v,d,p(v)),n(m,d,p(m)),.038,at,8),i.rod(n(v,d,p(v)),n(v,d,.1),.016,at,6),i.rod(n(v,d,g%2?p(v):.1),n(m,d,g%2?.1:p(m)),.018,er,6),g%4===0&&i.box(n(v,d,p(v)),[.092,.12,.072],at)}for(const g of[-5.32,5.32])i.box([g,3.93,d],[.17,1.55,.17],nn),i.box([g,3.69,d],[.34,.15,.32],nn),i.rod([g,3.58,d],[g*.77,4.84,d],.05,er)}for(let f=0;f<26;f++)i.box([0,6.105,f*.704-8.9],[2.2,.053,.032],xt);i.flush("Riveted bow trusses and purlins");const r=[10043185,10389078,3428951,9148289,12166520];for(const f of[-5.65,4.92]){const d=g=>[g,3.73+.86*(g/5.5)**2,f+.18*Math.cos(.6*g)];i.pipe(Array.from({length:20},(g,v)=>d(-5.5+v*11/19)),.009,rn,5);for(let g=0;g<25;g++){if(e()<.22)continue;const v=-5.28+g*.43,m=d(v+.16);m[1]-=.23+e()*.21,m[2]+=.23*(e()-.5),i.face([d(v),d(v+.32),m],["cloth",r[Math.floor(e()*5)]])}}i.flush("Faded pennants",!0,!1),t(!0);for(let f=0;f<25;f++)for(const d of[-.825,-.275,.275,.825])e()>.19&&i.box([d,6.16,f*.704-8.548],[.54,.007,.7],["glass",15920864]);const{defines:s,vertexShader:o,fragmentShader:a,uniforms:c,side:l,vertexColors:h}=i.mat,u=new ht({defines:s,vertexShader:o,fragmentShader:a,uniforms:c,side:l,vertexColors:h});u.transparent=!0,u.depthWrite=!1,u.forceSinglePass=!0,i.flush("Cloudy glazing",!1,!1,u)}function g1(i){for(const e of[-8,-5,-1.4,1.4,5,8])i.box([3.5,1.475,e],[.32,2.95,.32],nn,void 0,.015),i.box([3.5,.09,e],[.35,.18,.35],["wallTile",6920333]),i.box([3.5,2.8,e],[.53,.295,.5],nn),i.box([4.41,2.84,e],[2.17,.205,.29],nn),i.rod([3.4,3.2,e],[3.4,4.01,e],.032,at);i.box([3.4,4.01,0],[.075,.07,18],["wood",5390645]);for(let e=-65;e<=65;e++)i.rod([3.4,3.2,e*.137],[3.4,3.99,e*.137],.012,xt,6);for(const e of[-3.25,3.25]){for(const r of[.49,1.01])i.rod([5.391,r,e-1.19],[5.391,r,e+1.26],.044,er);for(let r=-16;r<=16;r++){const s=e+r*.071;i.box([5.389,.755,s],[.17,.62,.054],Xs,void 0,.023),i.rod([5.302,.492,s],[5.302,1.01,s],.019,Xs,8);for(const o of[.49,1.01])i.rod([5.32,o,s-.029],[5.32,o,s+.029],.035,at,8)}i.pipe([[5.392,.49,e+1.22],[5.39,.49,e+1.36],[5.39,.57,e+1.39],[5.39,1.16,e+1.39]],.023,yn);const t=["brass",11569742],n=e+1.39;i.rod([5.39,1.01,e+1.235],[5.39,1.01,n],.024,yn),i.rod([5.39,1.026,n],[5.39,1.13,n],.043,t,8),i.rod([5.39,1.128,n],[5.39,1.155,n],.03,t,6),i.rod([5.39,1.078,n],[5.265,1.078,n],.014,t,10),i.add(new pr(.074,.008,7,24),t,[5.277,1.078,n],[0,lr/2,0]);for(let r=0;r<5;r++){const s=lr*2*r/5;i.rod([5.27,1.078,n],[5.277,1.078+.071*Math.cos(s),n+.071*Math.sin(s)],.005,t,6)}i.rod([5.258,1.078,n],[5.287,1.078,n],.019,at,6);for(const r of[-.86,.86])i.box([5.47,.84,e+r],[.06,.43,.06],xt);Wn(i,0,[5.475,1.94,e-.57],.94,.238),Wn(i,1,[5.475,1.94,e+.61],.965,.238)}for(const e of[-.757,.757]){i.box([5.69,1.185,e],[.455,2.37,.108],["paint",4216402],void 0,.009);for(const t of[.22,1.17,2.11])i.rod([5.47,t,e],[5.47,t+.112,e],.024,yn),i.rod([5.44,t+.065,e],[5.51,t+.065,e],.012,at)}i.box([5.69,2.4,0],[.46,.1,1.62],xt),i.box([6.57,1.169,.785],[1.34,2.3,.058],["paint",3760989],void 0,.016);for(const e of[.1,1.14,2.24])i.box([6.58,e,.743],[1.29,.078,.029],at);i.rod([7,1.02,.626],[7,1.02,.77],.031,at),i.rod([6.82,1.02,.62],[7.01,1.02,.62],.023,jt),Wn(i,6,[5.46,2.575,0],1.14,.204),Wn(i,3,[5.469,1.92,6.66],1.93,.26);for(let e=0;e<3;e++)for(const t of[-6.6,6.6])i.box([5.3-e*.39,(3-e)*.167,t],[.38,(3-e)*.334,2.73],["wallTile",9548452]),i.box([5.29-e*.39,(3-e)*.334,t],[.405,.031,2.72],["wood",7690308]);i.flush("East arcade, radiators and open door")}function v1(i){for(const t of[-1,1]){i.box([t*3.26,.025,0],[.154,.071,13.01],As,void 0,.014);for(const n of[-4.6,4.6])if(!(t<0&&n>0)){for(const r of[n-.28,n+.28])i.pipe([[t*3.56,.015,r],[t*3.56,.436,r],[t*3.514,.58,r],[t*3.299,.666,r],[t*3.08,.562,r],[t*3.046,.158,r],[t*3.046,-.66,r],[t*3.061,-1.002,r],[t*3.19,-1.007,r]],.0205,f1,12),i.rod([t*3.56,.009,r],[t*3.56,.056,r],.069,er);for(let r=0;r<5;r++)i.box([t*3.04,.14-r*.252,n],[.101,.04,.556],at,void 0,.013)}for(let n=-2;n<=2;n++){const r=n*2.43,s=-.732+r*.027;i.rod([t*3.151,s,r],[t*3.2,s,r],.126,yn,28),i.rod([t*3.143,s,r],[t*3.156,s,r],.092,rn,28);for(let o=-3;o<=3;o++){const a=o*.023,c=Math.sqrt(.09**2-a**2);i.rod([t*3.14,s-c,r+a],[t*3.14,s+c,r+a],.005,at,5)}}Wn(i,2,[t*3.18,-.16,-5.6],.35,.155,-t*lr/2)}i.box([0,.021,-6.56],[6.52,.071,.154],As),i.box([.71,.021,6.56],[5.05,.071,.154],As);for(let t=-2;t<=2;t++){const n=1.2*t;i.box([n,.044,-6.86],[.48,.083,.54],nn),i.box([n,.277,-6.86],[.22,.405,.32],["paint",4685176],void 0,.027),i.box([n,.539,-6.811],[.495,.12,.589],Xs,[.06,0,0],.013),Wn(i,10+t,[n,.271,-6.683],.162,.16,0),i.rod([n-.18,.417,-6.602],[n+.18,.417,-6.602],.014,xt)}for(const[t,n,r,s]of[[.12,.12,.06,.003],[.15,.058,.149,.012]]){const o=new ka(t,n,2.4,2,s),a=(1.45-4.1/13)/2.4;o.applyMatrix4(new Ke().set(1,0,0,0,0,1,a,0,0,0,1,0,0,0,0,1)),i.add(o,t>.12?As:["wallTile",8695715],[-1.8,r-1.2*a,5.3])}const e=gr(923);for(let t=0;t<34;t++){const n=-1.7+t*.1,r=-5.87+.17*Math.sin(4*n),s=-1.45+r/13,o=.017+.027*e(),a=new dr(1,10,6).scale(.064,o,.05);i.add(a,["paint",t%6<3?8996149:13220240],[n,s+o*.65,r],[-.077,.3*Math.cos(4*n),e()*.17]),t%5===0&&i.rod([n,s+.01,r],[n+.17,s+.017,r+.06*Math.cos(4*n)],.009,rn,5)}for(const[t,n]of[-4.7,-4.02].entries()){i.pipe([[n-.23,.016,1.21],[n-.09,.048,1.14],[n+.13,.203-t*.09,1.18],[n+.2,.16,1.26],[n+.08,.048,1.35],[n+.17,.018,1.46]],.016,er);for(let r=0;r<12;r++){const s=.039+e()*.092,o=new Gr(1).scale(.052+e()*.11,s,.082);i.add(o,["stone",r%3?9799282:7751476],[n+(e()-.5)*.45,s*.39,1.28+(e()-.5)*.32],[e(),e()*3,e()])}}for(const[t,n]of[[-.83,2.18],[2.18,-3.06],[-2.84,-2.4],[2.15,4.9]]){const r=-1.45+n/13;i.pipe([[t-.32,r-.01,n-.17],[t-.16,r+.039,n-.08],[t+.17,r+.044,n+.02],[t+.21,r+.082,n+.055],[t+.172,r+.095,n+.13],[t+.11,r+.015,n+.25]],.012,er,7);for(let s=0;s<19;s++){const o=t+(e()-.5)*.48,a=n+(e()-.5)*.32,c=new Gr(1,1),l=c.getAttribute("position");for(let h=0;h<l.count;h++){const u=l.getX(h),f=l.getZ(h);l.setY(h,l.getY(h)*(.79+.16*Math.sin(u*10+f*9)+.19*Math.sin(f*8)))}c.scale(.029+e()*.102,.009+e()*.027,.04+e()*.059),c.computeVertexNormals(),i.add(c,["mud",3615778],[o,-1.45+a/13-.004,a],[-.07677,e()*lr,0])}}i.flush("Enamel, ladders and starting blocks")}const un=Math.PI,Zt=["iron",3949120],tr=["paint",10367780],wi=["brass",11962961],si=["rubber",1513753],Bu=["paint",5856851],ku=["bulb",4692313],Vu=["bulb",11760427],x1=["bulb",10299416];function _1(i,e,t,n){const r=t>0?-un*.75:-un*.25,s=Math.cos(r),o=Math.sin(r),a=(u,f,d=0)=>[e+o*u+s*d,f,t*1.24+s*u-o*d];i.box(a(.424,1.13),[.418,.093,.063],Zt,[0,r,0]),Wn(i,t===1?5:4,a(.459,1.13),.432,.08,r);const c=1.49+.043*t+.047*Math.sin(n*2.4),l=.108*.58;i.pipe([a(.413,c-.157),a(.486,c-.157),a(.502,c-.122),a(.502,c-.044)],.008,yn),i.rod(a(.502,c-.082),a(.502,c-.05),.016,wi,6),i.rod(a(.473,c),a(.527,c),l,Zt,24),i.rod(a(.524,c),a(.539,c),l,wi,32),i.add(new pr(.056,.0065,8,32),wi,a(.54,c),[0,r,0]),i.add(new rc(.054,40),["dial",14076842],a(.54,c),[0,r,0]);for(let u=0;u<=24;u++){const f=un*(u/18-.6666666666666666),d=u%4===0?.036:.043,g=(v,m)=>a(.5406,c+v*Math.cos(f)-m*Math.sin(f),v*Math.sin(f)+m*Math.cos(f));i.face([g(.048,-.0011),g(.048,.0011),g(d,75e-5),g(d,-75e-5)],u>19?tr:rn)}const h=-.46+.44*n+t*.27;i.rod(a(.542,c),a(.542,c+.041*Math.cos(h),.041*Math.sin(h)),.00145,tr,5),i.rod(a(.541,c),a(.545,c),.005,xt,9),i.rod(a(.428,c-.156),a(.466,c-.156),.018,jt,6)}function y1(i,e,t,n){const r=1.24*t,s=["iron",[5860195,6648951,8088148][(n+(t>0?1:0))%3]],o=[[0,.12],[.23,.12],[.36,.19],[.424,.28],[.45,.42],[.45,1.77],[.43,1.87],[.38,1.97],[.29,2.06],[.15,2.115],[0,2.115]].map(([h,u])=>new ue(h,u));i.add(new ic(o,24),s,[e,0,r]);for(const h of[-.25,.25])i.box([e+h,.127,r],[.11,.254,.53],Zt),i.box([e+h,.03,r],[.18,.06,.61],at);for(const h of[.42,1.76]){i.rod([e,h-.023,r],[e,h+.023,r],.463,xt,24),i.rod([e,h-.005,r],[e,h+.005,r],.47,Zt,24);for(let u=-4;u<=4;u++){const f=e+.457*Math.sin(u*un/9),d=r-t*.457*Math.cos(u*un/9);i.rod([f,h-.032,d],[f,h+.034,d],.011,jt,6)}}i.rod([e,2.087,r],[e,2.15,r],.175,xt,16),i.rod([e,2.15,r],[e,2.55,r],.07,yn,12),i.rod([e,2.27,r],[e,2.323,r],.112,at,14),_1(i,e,t,n);const a=e+.66;i.rod([a,.24,r],[a,2.54,r],.065,yn,12),i.rod([e+.39,.64,r],[a,.64,r],.075,s,10),i.rod([a,.88,r],[a,1.21,r],.114,s,12);for(const h of[.89,1.2,2.18]){i.rod([a,h-.036,r],[a,h+.036,r],.129,xt,14),i.rod([a,h-.006,r],[a,h+.006,r],.132,rn,14);for(const u of[-.077,0,.077]){const f=t*Math.sqrt(.011024999999999998-u**2);i.rod([a+u,h+.036,r-f],[a+u,h+.05,r-f],.013,wi,6)}}const c=.788*t,l=1.04;i.rod([a,l,r],[a,l,.992*t],.096,s,12,.055),i.rod([a,l,t],[a,l,c],.022,wi,9),i.add(new pr(.155,.016,6,20),tr,[a,l,c]);for(let h=0;h<3;h++){const u=h*un/3+n*.19;i.box([a,l,c],[.306,.019,.016],tr,[0,0,u])}i.rod([a,l,.815*t],[a,l,.763*t],.039,tr,12),i.rod([a,l,.763*t],[a,l,.75*t],.023,wi,6)}function M1(i,e){for(const[t,n,r,s]of[[.24,1.24,.098,Zt],[2.54,1.24,.103,yn],[2.75,1.46,.073,at],[2.86,1.14,.042,jt],[2.84,.99,.033,yn]]){i.rod([5.91,t,n*e],[15.4,t,n*e],r,s,12);for(const o of[6.72,9.1,11.41,13.68])i.rod([o-.033,t,n*e],[o+.033,t,n*e],r*1.33,xt,12)}for(const t of[6.72,9.1,11.41,13.68])i.box([t,2.368,e*1.24],[.06,.074,.92],Zt),i.rod([t,2.36,e*.81],[t,3.2,e*.81],.013,jt,6),i.box([t,2.37,e*1.675],[.14,.31,.044],at),i.box([t,2.989,e*.575],[.051,.04,.345],xt),i.rod([t,3,e*.56],[t,3.2,e*.56],.015,at,6);for(const t of[.44,.695])i.box([10.56,3.026,t*e],[9.32,.09,.024],at);if(e<0){i.pipe([[8.25,2.55,-1.24],[8.56,2.37,-1.06],[8.59,1.13,-.97],[8.8,.88,-.93],[9.1,.91,-1.13],[9.18,1.7,-1.24],[9.36,1.92,-1.26]],.032,yn);for(const t of[1.55,2.04])i.rod([8.59,t,-.96],[8.59,t+.04,-.96],.049,wi,8)}for(let t=0;t<(e<0?3:4);t++){const n=[];for(let r=0;r<=16;r++){const s=5.95+.575*r,o=Math.sin(r*un*.25+e*.14*t)**2*(e>0?.075+t*.033:.136+t*.074);n.push([s,3.033-o,(.479+t*.061)*e])}i.pipe(n,.019,t===1?yn:rn,5)}i.pipe([[10.6,3,.57*e],[10.84,2.75,.59*e],[11.28,2.53,.72*e],[11.7,2.8,e],[11.86,3.17,1.24*e]],.016,rn,6),i.rod([13.63,.05,1.49*e],[13.63,2.78,1.49*e],.088,at,12),i.box([13.63,1.78,1.39*e],[.5,.073,.076],Zt),Wn(i,13,[13.63,1.78,1.346*e],.55,.097,e===1?un:0)}function b1(i){for(const[e,t]of[[6.275,.45],[13.55,.5]]){i.box([e,.002,0],[t,.004,1.48],si);for(const n of[-.72,-.36,0,.36,.72])i.box([e,.008,n],[t,.012,.022],xt);for(let n=0;n<14;n++)i.box([e+(n-6.5)*t/14,.012,0],[.016,.016,1.48],at)}for(const e of[7.3,10.4,13.5]){i.rod([e,3.088,0],[e,3.2,0],.033,at,10),i.rod([e,3.035,0],[e,3.136,0],.156,Zt,16,.065),i.rod([e,3.013,0],[e,3.035,0],.175,jt,16),i.ball([e,2.944,0],[.087,.111,.087],["bulb",e===10.4?16760181:13233396]),i.rod([e,2.821,0],[e,2.845,0],.086,xt,12);for(let t=0;t<8;t++){const n=Math.cos(t*un/4),r=Math.sin(t*un/4);i.rod([e+n*.08,2.83,r*.08],[e+n*.127,3.015,r*.127],.006,Zt,5)}i.add(new pr(.108,.005,5,16),Zt,[e,2.933,0],[un/2,0,0])}}const Gu=[1.286,1.891],Va=[-.69,0,.69];function S1(i,e,t,n){const r=n===2||n===3?Bu:["paint",n===4?4606279:3356469];i.box([14.755,e-.02,t],[.608,.572,.664],r,void 0,.022),i.box([14.44,e,t],[.067,.458,.614],Zt,void 0,.026),i.box([14.408,e,t],[.024,.426,.579],si,void 0,.019),i.box([14.402,e+.237,t],[.113,.018,.62],r);for(const o of[-1,1])i.box([14.419,e,t+o*.315],[.079,.451,.014],r),i.rod([14.431,e-.266,t+o*.306],[14.451,e-.266,t+o*.306],.006,jt,6);const s=e-.261;for(let o=0;o<10;o++)i.box([14.448,s,t-.235+o*.012],[.011,.038,.005],si);i.box([14.436,s,t-.058],[.029,.038,.066],si),i.box([14.412,s,t-.058],[.02,.018,.047],jt),i.rod([14.429,s,t+.004],[14.45,s,t+.004],.008,n%3===0?Vu:ku,9);for(let o=0;o<3;o++){const a=t+.111+o*.064;i.rod([14.401,s,a],[14.454,s,a],.022,rn,12),i.rod([14.399,s,a],[14.404,s,a],.017,at,12),i.box([14.397,s,a],[.003,.025,.002],Xs,[.47*(n-o),0,0])}}function w1(i){i.box([15.119,1.138,0],[.344,2.198,2.16],Zt);for(const e of[-1.085,1.085])i.box([14.854,1.138,e],[.847,2.198,.023],Zt);i.box([14.737,.07,0],[.97,.14,2.19],rn);for(const e of[-1.061,-.345,.345,1.061]){i.box([14.418,1.144,e],[.095,2.218,.026],xt);for(const t of[.205,.639,.978,1.574,2.164])i.rod([14.36,t,e],[14.375,t,e],.009,jt,6)}for(const e of[.146,.957,1.57,2.19])i.box([14.656,e,0],[.674,.026,2.181],at);i.box([14.66,2.227,0],[.79,.038,2.204],jt);for(const[e,t]of Gu.entries())for(const[n,r]of Va.entries())S1(i,t,r,e*3+n);for(const[e,t]of Va.entries()){const n=e===1?["paint",9932929]:Bu;i.box([14.422,.436,t],[.121,.535,.638],n),i.box([14.422,.824,t],[.142,.224,.638],Zt),i.box([14.349,.849,t-.113],[.02,.091,.326],si),i.box([14.337,.854,t-.113],[.012,.06,.298],rn),i.box([14.329,.848,t-.113],[.006,.01,.289],xt);for(let r=0;r<6;r++)i.box([14.334,.767,t-.247+.044*r],[.042,.023,.036],r===4?tr:jt),i.box([14.338,.857,t+.106+.026*r],[.033,.018,.011],(e+r)%4===0?Vu:ku);i.box([14.342,.79,t+.17],[.023,.038,.186],si);for(let r=0;r<9;r++)i.box([14.356,.31+r*.032,t],[.017,.013,.454],rn);for(const r of[-1,1]){const s=t+r*.276;i.rod([14.268,.319,s],[14.268,.559,s],.018,at,8);for(const o of[.319,.559])i.rod([14.268,o,s],[14.37,o,s],.017,jt,8)}if(e===1)Wn(i,14,[14.344,.633,t],.385,.065);else for(let r=0;r<4;r++)i.rod([14.34,.632,t+.169-r*.055],[14.37,.632,t+.169-r*.055],.012,r===0?x1:si,9)}for(const e of[-1,1]){for(let t=0;t<3;t++){const n=e*(.47+.063*t);i.pipe([[14.51,3.035,n],[14.914,3,n],[15.116,2.79,n],[14.94,2.24,n+.115*e]],.023,rn,6)}i.pipe([[14.78,1.92,1.074*e],[14.61,1.67,1.22*e],[14.39,.66,1.27*e],[14.57,.411,1.17*e],[14.73,.61,1.076*e]],.022,si,6)}}function E1(i){const e=[13170401,12251850,16762227,15251053,13500383,11657164];for(const[t,n]of Gu.entries())for(const[r,s]of Va.entries()){const o=new bn(1,1,16,12),a=o.getAttribute("position");for(let c=0;c<a.count;c++){const l=a.getX(c)*2,h=a.getY(c)*2;a.setXYZ(c,.273*l*(1-.056*h**6),.198*h*(1-.077*l**6),.031*(1-.56*l*l-.44*h*h))}o.computeVertexNormals(),i.add(o,["screen",e[t*3+r]],[14.39,n,s],[0,-un/2,0])}}function T1(i){for(const t of[-1,1]){for(const[n,r]of[7.6,9.9,12.2].entries())y1(i,r,t,n);M1(i,t),i.flush("Sand filters and pressure mains "+t)}return b1(i),i.flush("Grates and cage lamps"),w1(i),i.flush("Video switchboard and tube housings"),E1(i),i.flush("CRT screens",!1,!1)}const A1=[{name:"pool_to_filter_door",pos:[5.7,1.65,0],normal:[1,0,0],pitch:-.03,maxMae:2.5,maxDiffExclusive:45}],bi=-Math.PI/2;function At(i,e,t,n,r,s=!1,o=!1,a=65){return{name:i,fov:a,room:zu(e,t),pose:{x:e,y:pc(e,t)+1.65,z:t,yaw:n,pitch:r},fixedExposure:0,compareBounce:s,compareToggles:o?["reflections"]:[]}}const R1=[At("opening",1.79,8.56,.364,-.127,!0,!0),At("underfoot",2.14,4.38,1.355,-.934,!1,!0,49),At("reverse_bounce",3.45,-2.16,bi+.029,-.083,!0,!1,75),At("doorway_approach",3.9,0,bi,-.02,!1,!1,70),At("filter_corridor",8.23,.052,bi+.038,-.096,!0),At("crt_monitors",12.77,.22,bi+.124,-.128)],C1={name:"hall_to_glass_pool",pos:[0,1.65,9.3],normal:[0,0,1],pitch:.065,maxMae:2.5,maxDiffExclusive:45},Wl=[At("entrance",-4.09,-7.58,-2.88,-.073,!1,!1,68),At("iron_gate",-3.91,3.4,-2.55,.003,!1,!1,68),At("crossing",0,9.3,Math.PI,.085,!1,!1,66),At("glass_pool",2.97,11.24,2.94,.108,!0,!0,62),At("waterlight",4.97,19.12,2.13,-.29,!1,!0,58),At("iris",-5.44,32.1,1.38,.223,!1,!1,49),At("reflected_wall",5.18,29.38,-.445,.24,!0,!1,66)],P1={name:"glass_to_underwater",pos:[7.35,1.65,31.2],normal:[1,0,0],pitch:.06,maxMae:2.5,maxDiffExclusive:45},D1=[At("bulkhead_door",4.5,31.2,bi,.04,!1,!1,66),At("underwater_crossing",7.35,31.2,bi,.08,!1,!1,68),At("underwater_corridor",10.2,31.2,bi,.14,!0,!0,70),At("whale_dome",16.5,35.2,-1.78,.22,!1,!0,68),At("abyss_apse",33.4,31.2,Math.PI/2,.08,!0,!0,68)];async function L1(){const i=async(W,le)=>{Trial.signal.throwIfAborted(),Trial.step(W,le),await Trial.paint()},e=document.querySelector("canvas");await i(2,"检查画面能否正常显示");const t=e.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!t||!t.getExtension("EXT_color_buffer_float"))throw Error("画面无法显示，请打开硬件加速或升级浏览器。");const n=new rv({canvas:e,context:t});n.info.autoReset=!1;const r=new Df,s=new Ot(65,1,.035,110);s.rotation.order="YXZ",s.layers.enable(2);const o=new zv(Wl[0].pose),a=new kv,c=Hv();await i(5,"读取三座光影展厅的贴图与光场");const l=await Pv(),h=Yv(n,l,c,h1()),u=h.uniforms,f=new r1(n,s,c,l.glass,h),d=new Xo(r,h),g=Kv();r.add(g);const v=new Hn,m=new Hn,p=new Hn;await i(34,"铺好残破夕阳老泳池"),d.architecture(l.atlas),m1(d),await i(37,"装配挑廊、暖气管与池岸"),g1(d),v1(d),await i(39,"种植外院树木"),u1(d),await i(41,"连接沙缸、管线与监控台");const y=T1(d);v.add(...r.children.slice(1)),r.add(v),await i(43,"嵌入玫瑰窗和五扇彩色花窗");const{hall:_,sheet:x,focus:R}=cv(l,c,h),w=new Xo(r,_);w.architecture(l.hall,!0),await i(44,"砌好拱顶，注满彩绘花窗新池");const A=gv(w);r.add(x),m.add(...r.children.slice(2)),r.add(m),await i(45,"构筑水密青铜门与月夜水下玻璃长廊");const{abyss:C,poolSheet:M,oceanMat:b,glassVaultMat:P,jellyMat:I}=hv(l,c,h),F=new Xo(r,C);F.architecture(l.abyss,!0);const V=Sv(F,b,P,I);r.add(M),p.add(...r.children.slice(3)),r.add(p);const Y=[...d.colliders,...w.colliders,...F.colliders],B=new Yt(new D(-1.3,-.3,8.6),new D(1.3,3.6,10.65)),ee=new Yt(new D(6.6,-.3,Se.z-1.5),new D(8.85,3.7,Se.z+1.5)),k=new fr,se=new Ke,he=new Ot;await i(47,"拾起旧池畔的碎瓷和砂砾");const ye=await Vv(r,h),Ie=Gv(r,u),We=jv(n,r,h,y,_,x,C,M,{old:v,wing:m,abyss:p,sky:g,aperture:B,aperture2:ee}),Z=u.uRipples.value;let re=0;function pe(W,le,de=1.25,Be=0){const Fe=oe?0:je;if(Z[re].set(W,le,Fe-Be,de),re=(re+1)%Z.length,!oe){const Ze=W-o.pose.x,N=le-o.pose.z,me=Ze*Math.cos(o.pose.yaw)-N*Math.sin(o.pose.yaw);a.ripple(me/Math.hypot(1,Ze,N))}}let oe=!1,Re=!1,qe=!1,Ce=!0,je=0,et=0;const Ue={nativeResolution:!0,reflections:!0,bouncedLight:!0,cameraMotion:!0,haze:!0,aa:!0,grain:!0,flashlight:!1,sdfOcclusion:!0,landingLight:!0,holdFlashlight:!1,gateOpen:!1};function L(){const W=Ue.nativeResolution?devicePixelRatio:Math.min(devicePixelRatio,1)*.72,le=qe?3840:Math.round(innerWidth*W),de=qe?2160:Math.round(innerHeight*W);n.setSize(le,de,!1),s.aspect=le/de,s.updateProjectionMatrix(),f.resize(le,de)}L(),addEventListener("resize",()=>{L(),Re&&oe&&K()});function lt(){const W=o.cameraPose(je,!oe&&Ue.cameraMotion);s.position.set(W.x,W.y,W.z),s.rotation.set(W.pitch,W.yaw,0,"YXZ"),s.updateMatrixWorld()}lt(),await i(75,"擦亮瓷砖釉面、深海穹顶与水面倒影");let Q="";n.debug.onShaderError=(W,le,de,Be)=>{Q=[W.getProgramInfoLog(le),W.getShaderInfoLog(de),W.getShaderInfoLog(Be)].join(" "),console.error(Q)},await n.compileAsync(r,s),await i(83,"计算拱窗、枝叶与廊柱投影"),c.solar.draw(n,r),c.gallery.draw(n,r),c.aim(n,r,s,Y),await i(88,"让光落在三座展厅的拱顶与池水上");function te(){u.uFlash.value=0,Ie.visible=!1,g.visible=v.visible=m.visible=p.visible=!0,We.capture(),Ce=!1}te();function K(W=0,le=!0){n.info.reset(),lt(),ye(s.position),u.uTime.value=oe?0:je,Ue.gateOpen?(A(0,to),V(no,Se.z)):(A(o.pose.x,o.pose.z),V(o.pose.x,o.pose.z)),Ce&&te(),k.setFromProjectionMatrix(se.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse));const de=k.intersectsBox(B),Be=k.intersectsBox(ee),Fe=s.position.z<=10.65,Ze=s.position.z>=8.6&&s.position.x<=8.85,N=s.position.z>=24&&s.position.x>=6.6;v.visible=Fe||Ze&&de,g.visible=v.visible,m.visible=Ze||Fe&&de||N&&Be,p.visible=N||Ze&&Be,m.visible&&k.intersectsObject(x)&&R.update(n),Ie.visible=Ue.haze&&(v.visible||p.visible),u.uFlash.value=+Ue.flashlight,Ue.flashlight&&c.aim(n,r,Ue.holdFlashlight?he:s,Y),We.draw(s,Ue.reflections,le,et);const me=Du(s.position.z)*Lu(s.position.x);if(f.render(r,s,W,u.uTime.value,oe,Ue,qe,me),Q)throw Error(Q)}const fe=new Set,$=()=>{a.start()};a.update(o.pose);const T=new Eu,S=new ue,U=new D,q=new wn(new D(0,1,0),.105),J=new wn(new D(0,1,0),.095);let X=0,we=0,ie=null,ve=!1;e.addEventListener("pointerdown",W=>{X=W.clientX,we=W.clientY,e.setPointerCapture(W.pointerId),$()}),e.addEventListener("pointermove",W=>{e.hasPointerCapture(W.pointerId)&&(Math.hypot(W.movementX,W.movementY)>1&&(ie==null||ie.stopTour()),o.pose.yaw-=W.movementX*.003,o.pose.pitch=Bn.clamp(o.pose.pitch-W.movementY*.003,-1.51,1.51),oe&&K())}),e.addEventListener("pointerup",W=>{if(Math.hypot(W.clientX-X,W.clientY-we)>6)return;const le=e.getBoundingClientRect();S.set((W.clientX-le.left)/le.width*2-1,-((W.clientY-le.top)/le.height)*2+1),T.setFromCamera(S,s),(p.visible&&T.ray.intersectPlane(J,U)&&U.x>=11.2&&U.x<=32.2&&U.z>=27.9&&U.z<=34.5||m.visible&&T.ray.intersectPlane(q,U)&&U.x>=-4.35&&U.x<=4.35&&U.z>=12.55&&U.z<=30.75)&&(pe(U.x,U.z,1.35),oe&&K())}),window.addEventListener("keydown",W=>{if(!(W.metaKey||W.ctrlKey||W.altKey)&&!(W.target instanceof Element&&W.target.matches("input, select, textarea"))){if(W.code==="Space"){if(W.preventDefault(),W.repeat||oe||!Re)return;a.stream||$(),o.requestJump();return}!W.repeat&&!a.stream&&$(),fe.add(W.code)}}),window.addEventListener("keyup",W=>fe.delete(W.code)),window.addEventListener("blur",()=>fe.clear()),await i(96,"推开三房展馆大门");const Xe=Cv({views:[...R1,...Wl,...D1],thresholds:[...A1,C1,P1],hooks:{applyPose(W,le=65){ie==null||ie.stopTour(),o.setPose(W),a.update(W),s.fov=le,s.updateProjectionMatrix()},readPose:()=>({room:zu(o.pose.x,o.pose.z),pose:{...o.pose}}),renderNow:()=>K(),onToggle(W,le){W==="bouncedLight"&&Ue[W]!==le&&(u.uBounceScale.value=+le,Ce=!0),W==="sdfOcclusion"&&(u.uOcclusion.value=+le),W==="landingLight"&&(u.uLamp.value=+le),W==="holdFlashlight"&&le&&he.copy(s),Ue[W]=le,W==="nativeResolution"&&L()},onFixedExposure(W){f.fixed=W},onExposureBias(W){f.bias=W},onDeterministic(W){oe=W,W&&(ie==null||ie.stopTour(),o.freeze()),Ce=!0},onHudVisible(W){ie==null||ie.setVisible(W),W||(ve=!1)},triggerRipple(W,le,de=1.35,Be=0){pe(W,le,de,Be),K()},getAudioStream:()=>a.start(),getCanvas:()=>e,readCamera:()=>({x:s.position.x,y:s.position.y,z:s.position.z,yaw:s.rotation.y,pitch:s.rotation.x,fov:s.fov}),photoSize(W){qe=W,L()},isReady:()=>Re,readRendererStats:()=>({renderWidth:e.width,renderHeight:e.height,dpr:e.width/innerWidth,geometries:n.info.memory.geometries,textures:n.info.memory.textures,triangles:n.info.render.triangles,drawCalls:n.info.render.calls,workerQueue:0,workerDiscards:0,grounded:o.grounded,footstepCount:o.footstepCount})}});ie=Ev({api:Xe,applyTourPose(W){o.setPose(W),a.update(W)},triggerRipple:(W,le,de)=>pe(W,le,de),unlockAudio:$,toggleDirectorPanel(){ve=!ve;const W=document.getElementById("dimillian-director-hud");W&&(W.style.display=ve?"block":"none")}}),(oe||new URLSearchParams(location.search).get("hud")==="0")&&ie.setVisible(!1),K(),Trial.signal.throwIfAborted(),await Trial.ready(),Re=document.getElementById("trial").hidden;let ae=performance.now();function be(W){const le=Math.min(.12,(W-ae)*.001);ae=W,oe||(je+=le,ie!=null&&ie.isTouring()?ie.updateTour(le):(o.update(le,fe,a),a.update(o.pose)),K(le,!1),et++),requestAnimationFrame(be)}requestAnimationFrame(be)}L1().catch(i=>{Trial.fail(i),console.error(i)});
