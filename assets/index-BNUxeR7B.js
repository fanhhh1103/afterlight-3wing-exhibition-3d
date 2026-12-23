var id=Object.defineProperty;var od=(n,e,t)=>e in n?id(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var se=(n,e,t)=>od(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tu="175",rd=0,ju=1,sd=2,Lf=1,ad=2,Li=3,ji=0,en=1,Rt=2,qi=0,Fr=1,Ko=2,Yu=3,$u=4,uc=5,Uo=100,cd=101,ld=102,ud=103,hd=104,hc=200,Wi=201,fd=202,dd=203,Za=204,wl=205,pd=206,md=207,vd=208,gd=209,xd=210,yd=211,_d=212,bd=213,wd=214,Ml=0,Sl=1,Tl=2,Gr=3,El=4,Al=5,Rl=6,Cl=7,If=0,Md=1,Sd=2,yo=0,Td=1,Ed=2,Ad=3,Rd=4,Cd=5,Pd=6,Dd=7,Ff=300,Hr=301,qr=302,Pl=303,Dl=304,fc=306,wo=1e3,Bo=1001,zl=1002,Kn=1003,zd=1004,ua=1005,Fn=1006,Sc=1007,Si=1008,Yi=1009,Nf=1010,Uf=1011,qs=1012,Eu=1013,$i=1014,Ti=1015,Ei=1016,Au=1017,Ru=1018,Ws=1020,kf=35902,Of=1021,Bf=1022,pi=1023,Vf=1024,Gf=1025,Xs=1026,Ks=1027,dc=1028,Cu=1029,Hf=1030,Pu=1031,Du=1033,Ha=33776,qa=33777,Wa=33778,Xa=33779,Ll=35840,Il=35841,Fl=35842,Nl=35843,Ul=36196,kl=37492,Ol=37496,Bl=37808,Vl=37809,Gl=37810,Hl=37811,ql=37812,Wl=37813,Xl=37814,Kl=37815,jl=37816,Yl=37817,$l=37818,Zl=37819,Jl=37820,Ql=37821,Ka=36492,eu=36494,tu=36495,qf=36283,nu=36284,iu=36285,ou=36286,Ld=3200,Id=3201,Fd=0,Nd=1,po="",Hn="srgb",Wr="srgb-linear",Ja="linear",gt="srgb",tr=7680,Zu=519,Ud=512,kd=513,Od=514,zu=515,Bd=516,Vd=517,Gd=518,Hd=519,Ju=35044,Qu="300 es",Oi=2e3,Qa=2001;class Jr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const o=i[e];if(o!==void 0){const r=o.indexOf(t);r!==-1&&o.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let r=0,s=o.length;r<s;r++)o[r].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eh=1234567;const Fs=Math.PI/180,Xr=180/Math.PI;function Jo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function Lu(n,e){return(n%e+e)%e}function qd(n,e,t,i,o){return i+(n-e)*(o-i)/(t-e)}function Wd(n,e,t){return n!==e?(t-n)/(e-n):0}function Ns(n,e,t){return(1-t)*n+t*e}function Xd(n,e,t,i){return Ns(n,e,1-Math.exp(-t*i))}function Kd(n,e=1){return e-Math.abs(Lu(n,e*2)-e)}function jd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function $d(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zd(n,e){return n+Math.random()*(e-n)}function Jd(n){return n*(.5-Math.random())}function Qd(n){n!==void 0&&(eh=n);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ep(n){return n*Fs}function tp(n){return n*Xr}function np(n){return(n&n-1)===0&&n!==0}function ip(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function op(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rp(n,e,t,i,o){const r=Math.cos,s=Math.sin,a=r(t/2),c=s(t/2),l=r((e+i)/2),u=s((e+i)/2),f=r((e-i)/2),d=s((e-i)/2),h=r((i-e)/2),v=s((i-e)/2);switch(o){case"XYX":n.set(a*u,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*v,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*v,a*l);break;case"ZYZ":n.set(c*v,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function wr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Us={DEG2RAD:Fs,RAD2DEG:Xr,generateUUID:Jo,clamp:$e,euclideanModulo:Lu,mapLinear:qd,inverseLerp:Wd,lerp:Ns,damp:Xd,pingpong:Kd,smoothstep:jd,smootherstep:Yd,randInt:$d,randFloat:Zd,randFloatSpread:Jd,seededRandom:Qd,degToRad:ep,radToDeg:tp,isPowerOfTwo:np,ceilPowerOfTwo:ip,floorPowerOfTwo:op,setQuaternionFromProperEuler:rp,normalize:Sn,denormalize:wr};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*o+e.x,this.y=r*o+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,i,o,r,s,a,c,l){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,c,l)}set(e,t,i,o,r,s,a,c,l){const u=this.elements;return u[0]=e,u[1]=o,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=s,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],v=i[8],g=o[0],m=o[3],p=o[6],y=o[1],_=o[4],x=o[7],T=o[2],b=o[5],S=o[8];return r[0]=s*g+a*y+c*T,r[3]=s*m+a*_+c*b,r[6]=s*p+a*x+c*S,r[1]=l*g+u*y+f*T,r[4]=l*m+u*_+f*b,r[7]=l*p+u*x+f*S,r[2]=d*g+h*y+v*T,r[5]=d*m+h*_+v*b,r[8]=d*p+h*x+v*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*s*u-t*a*l-i*r*u+i*a*c+o*r*l-o*s*c}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*s-a*l,d=a*c-u*r,h=l*r-s*c,v=t*f+i*d+o*h;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return e[0]=f*g,e[1]=(o*l-u*i)*g,e[2]=(a*i-o*s)*g,e[3]=d*g,e[4]=(u*t-o*c)*g,e[5]=(o*r-a*t)*g,e[6]=h*g,e[7]=(i*c-l*t)*g,e[8]=(s*t-i*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,r,s,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*s+l*a)+s+e,-o*l,o*c,-o*(-l*s+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tc.makeScale(e,t)),this}rotate(e){return this.premultiply(Tc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Tc=new qe;function Wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ec(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sp(){const n=ec("canvas");return n.style.display="block",n}const th={};function ja(n){n in th||(th[n]=!0,console.warn(n))}function ap(n,e,t){return new Promise(function(i,o){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:o();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function cp(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const nh=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){const n={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(o,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===gt&&(o.r=Xi(o.r),o.g=Xi(o.g),o.b=Xi(o.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(o.applyMatrix3(this.spaces[r].toXYZ),o.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===gt&&(o.r=Nr(o.r),o.g=Nr(o.g),o.b=Nr(o.b))),o},fromWorkingColorSpace:function(o,r){return this.convert(o,this.workingColorSpace,r)},toWorkingColorSpace:function(o,r){return this.convert(o,r,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===po?Ja:this.spaces[o].transfer},getLuminanceCoefficients:function(o,r=this.workingColorSpace){return o.fromArray(this.spaces[r].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,r,s){return o.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Wr]:{primaries:e,whitePoint:i,transfer:Ja,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),n}const ut=up();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let nr;class hp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=ec("canvas")),nr.width=e.width,nr.height=e.height;const o=nr.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ec("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),r=o.data;for(let s=0;s<r.length;s++)r[s]=Xi(r[s]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fp=0;class Iu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Jo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let r;if(Array.isArray(o)){r=[];for(let s=0,a=o.length;s<a;s++)o[s].isDataTexture?r.push(Ec(o[s].image)):r.push(Ec(o[s]))}else r=Ec(o);i.url=r}return t||(e.images[this.uuid]=i),i}}function Ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dp=0;class ln extends Jr{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,i=Bo,o=Bo,r=Fn,s=Si,a=pi,c=Yi,l=ln.DEFAULT_ANISOTROPY,u=po){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Jo(),this.name="",this.source=new Iu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wo:e.x=e.x-Math.floor(e.x);break;case Bo:e.x=e.x<0?0:1;break;case zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wo:e.y=e.y-Math.floor(e.y);break;case Bo:e.y=e.y<0?0:1;break;case zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ff;ln.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,o=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*o+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*o+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*o+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,r;const c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],v=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(l+1)/2,x=(h+1)/2,T=(p+1)/2,b=(u+d)/4,S=(f+g)/4,A=(v+m)/4;return _>x&&_>T?_<.01?(i=0,o=.707106781,r=.707106781):(i=Math.sqrt(_),o=b/i,r=S/i):x>T?x<.01?(i=.707106781,o=0,r=.707106781):(o=Math.sqrt(x),i=b/o,r=A/o):T<.01?(i=.707106781,o=.707106781,r=0):(r=Math.sqrt(T),i=S/r,o=A/r),this.set(i,o,r,t),this}let y=Math.sqrt((m-v)*(m-v)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(f-g)/y,this.z=(d-u)/y,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pp extends Jr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const o={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new ln(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,r=this.textures.length;o<r;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Iu(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class It extends pp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xf extends ln{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Bo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kf extends ln{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Bo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class kn{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,r,s,a){let c=i[o+0],l=i[o+1],u=i[o+2],f=i[o+3];const d=r[s+0],h=r[s+1],v=r[s+2],g=r[s+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=v,e[t+3]=g;return}if(f!==g||c!==d||l!==h||u!==v){let m=1-a;const p=c*d+l*h+u*v+f*g,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const T=Math.sqrt(_),b=Math.atan2(T,p*y);m=Math.sin(m*b)/T,a=Math.sin(a*b)/T}const x=a*y;if(c=c*m+d*x,l=l*m+h*x,u=u*m+v*x,f=f*m+g*x,m===1-a){const T=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=T,l*=T,u*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,o,r,s){const a=i[o],c=i[o+1],l=i[o+2],u=i[o+3],f=r[s],d=r[s+1],h=r[s+2],v=r[s+3];return e[t]=a*v+u*f+c*h-l*d,e[t+1]=c*v+u*d+l*f-a*h,e[t+2]=l*v+u*h+a*d-c*f,e[t+3]=u*v-a*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,r=e._z,s=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(o/2),f=a(r/2),d=c(i/2),h=c(o/2),v=c(r/2);switch(s){case"XYZ":this._x=d*u*f+l*h*v,this._y=l*h*f-d*u*v,this._z=l*u*v+d*h*f,this._w=l*u*f-d*h*v;break;case"YXZ":this._x=d*u*f+l*h*v,this._y=l*h*f-d*u*v,this._z=l*u*v-d*h*f,this._w=l*u*f+d*h*v;break;case"ZXY":this._x=d*u*f-l*h*v,this._y=l*h*f+d*u*v,this._z=l*u*v+d*h*f,this._w=l*u*f-d*h*v;break;case"ZYX":this._x=d*u*f-l*h*v,this._y=l*h*f+d*u*v,this._z=l*u*v-d*h*f,this._w=l*u*f+d*h*v;break;case"YZX":this._x=d*u*f+l*h*v,this._y=l*h*f+d*u*v,this._z=l*u*v-d*h*f,this._w=l*u*f-d*h*v;break;case"XZY":this._x=d*u*f-l*h*v,this._y=l*h*f-d*u*v,this._z=l*u*v+d*h*f,this._w=l*u*f+d*h*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],r=t[8],s=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(s-o)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(o+s)/h,this._z=(r+l)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(r-l)/h,this._x=(o+s)/h,this._y=.25*h,this._z=(c+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(s-o)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,r=e._z,s=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+s*a+o*l-r*c,this._y=o*u+s*c+r*a-i*l,this._z=r*u+s*l+i*c-o*a,this._w=s*u-i*a-o*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,r=this._z,s=this._w;let a=s*e._w+i*e._x+o*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=o,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-t;return this._w=h*s+t*this._w,this._x=h*i+t*this._x,this._y=h*o+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=s*f+this._w*d,this._x=i*f+this._x*d,this._y=o*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*o,this.y=r[1]*t+r[4]*i+r[7]*o,this.z=r[2]*t+r[5]*i+r[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*o+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*o+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*o+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*o+r[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,r=e.x,s=e.y,a=e.z,c=e.w,l=2*(s*o-a*i),u=2*(a*t-r*o),f=2*(r*i-s*t);return this.x=t+c*l+s*f-a*u,this.y=i+c*u+a*l-r*f,this.z=o+c*f+r*u-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*o,this.y=r[1]*t+r[5]*i+r[9]*o,this.z=r[2]*t+r[6]*i+r[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,r=e.z,s=t.x,a=t.y,c=t.z;return this.x=o*c-r*a,this.y=r*s-i*c,this.z=i*a-o*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ac.copy(this).projectOnVector(e),this.sub(Ac)}reflect(e){return this.sub(Ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ac=new D,oh=new kn;class Jt{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=r.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,ai):ai.fromBufferAttribute(r,s),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}const o=e.children;for(let r=0,s=o.length;r<s;r++)this.expandByObject(o[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),fa.subVectors(this.max,xs),ir.subVectors(e.a,xs),or.subVectors(e.b,xs),rr.subVectors(e.c,xs),to.subVectors(or,ir),no.subVectors(rr,or),Ao.subVectors(ir,rr);let t=[0,-to.z,to.y,0,-no.z,no.y,0,-Ao.z,Ao.y,to.z,0,-to.x,no.z,0,-no.x,Ao.z,0,-Ao.x,-to.y,to.x,0,-no.y,no.x,0,-Ao.y,Ao.x,0];return!Rc(t,ir,or,rr,fa)||(t=[1,0,0,0,1,0,0,0,1],!Rc(t,ir,or,rr,fa))?!1:(da.crossVectors(to,no),t=[da.x,da.y,da.z],Rc(t,ir,or,rr,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ri=[new D,new D,new D,new D,new D,new D,new D,new D],ai=new D,ha=new Jt,ir=new D,or=new D,rr=new D,to=new D,no=new D,Ao=new D,xs=new D,fa=new D,da=new D,Ro=new D;function Rc(n,e,t,i,o){for(let r=0,s=n.length-3;r<=s;r+=3){Ro.fromArray(n,r);const a=o.x*Math.abs(Ro.x)+o.y*Math.abs(Ro.y)+o.z*Math.abs(Ro.z),c=e.dot(Ro),l=t.dot(Ro),u=i.dot(Ro);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const mp=new Jt,ys=new D,Cc=new D;class Qr{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):mp.setFromPoints(e).getCenter(i);let o=0;for(let r=0,s=e.length;r<s;r++)o=Math.max(o,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(ys,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Cc)),this.expandByPoint(ys.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ci=new D,Pc=new D,pa=new D,io=new D,Dc=new D,ma=new D,zc=new D;class Fu{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){Pc.copy(e).add(t).multiplyScalar(.5),pa.copy(t).sub(e).normalize(),io.copy(this.origin).sub(Pc);const r=e.distanceTo(t)*.5,s=-this.direction.dot(pa),a=io.dot(this.direction),c=-io.dot(pa),l=io.lengthSq(),u=Math.abs(1-s*s);let f,d,h,v;if(u>0)if(f=s*c-a,d=s*a-c,v=r*u,f>=0)if(d>=-v)if(d<=v){const g=1/u;f*=g,d*=g,h=f*(f+s*d+2*a)+d*(s*f+d+2*c)+l}else d=r,f=Math.max(0,-(s*d+a)),h=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(s*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-v?(f=Math.max(0,-(-s*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l):d<=v?(f=0,d=Math.min(Math.max(-r,-c),r),h=d*(d+2*c)+l):(f=Math.max(0,-(s*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),h=-f*f+d*(d+2*c)+l);else d=s>0?-r:r,f=Math.max(0,-(s*d+a)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),o&&o.copy(Pc).addScaledVector(pa,d),h}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);const i=Ci.dot(this.direction),o=Ci.dot(Ci)-i*i,r=e.radius*e.radius;if(o>r)return null;const s=Math.sqrt(r-o),a=i-s,c=i+s;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,r,s,a,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,o=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,o=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||r>o||((r>i||isNaN(i))&&(i=r),(s<o||isNaN(o))&&(o=s),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>o)||((a>i||i!==i)&&(i=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,o,r){Dc.subVectors(t,e),ma.subVectors(i,e),zc.crossVectors(Dc,ma);let s=this.direction.dot(zc),a;if(s>0){if(o)return null;a=1}else if(s<0)a=-1,s=-s;else return null;io.subVectors(this.origin,e);const c=a*this.direction.dot(ma.crossVectors(io,ma));if(c<0)return null;const l=a*this.direction.dot(Dc.cross(io));if(l<0||c+l>s)return null;const u=-a*io.dot(zc);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(e,t,i,o,r,s,a,c,l,u,f,d,h,v,g,m){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,r,s,a,c,l,u,f,d,h,v,g,m)}set(e,t,i,o,r,s,a,c,l,u,f,d,h,v,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=o,p[1]=r,p[5]=s,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=v,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/sr.setFromMatrixColumn(e,0).length(),r=1/sr.setFromMatrixColumn(e,1).length(),s=1/sr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,r=e.z,s=Math.cos(i),a=Math.sin(i),c=Math.cos(o),l=Math.sin(o),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=s*u,h=s*f,v=a*u,g=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+v*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=v+h*l,t[10]=s*c}else if(e.order==="YXZ"){const d=c*u,h=c*f,v=l*u,g=l*f;t[0]=d+g*a,t[4]=v*a-h,t[8]=s*l,t[1]=s*f,t[5]=s*u,t[9]=-a,t[2]=h*a-v,t[6]=g+d*a,t[10]=s*c}else if(e.order==="ZXY"){const d=c*u,h=c*f,v=l*u,g=l*f;t[0]=d-g*a,t[4]=-s*f,t[8]=v+h*a,t[1]=h+v*a,t[5]=s*u,t[9]=g-d*a,t[2]=-s*l,t[6]=a,t[10]=s*c}else if(e.order==="ZYX"){const d=s*u,h=s*f,v=a*u,g=a*f;t[0]=c*u,t[4]=v*l-h,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=h*l-v,t[2]=-l,t[6]=a*c,t[10]=s*c}else if(e.order==="YZX"){const d=s*c,h=s*l,v=a*c,g=a*l;t[0]=c*u,t[4]=g-d*f,t[8]=v*f+h,t[1]=f,t[5]=s*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*f+v,t[10]=d-g*f}else if(e.order==="XZY"){const d=s*c,h=s*l,v=a*c,g=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+g,t[5]=s*u,t[9]=h*f-v,t[2]=v*f-h,t[6]=a*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,gp)}lookAt(e,t,i){const o=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),oo.crossVectors(i,Vn),oo.lengthSq()===0&&(Math.abs(i.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),oo.crossVectors(i,Vn)),oo.normalize(),va.crossVectors(Vn,oo),o[0]=oo.x,o[4]=va.x,o[8]=Vn.x,o[1]=oo.y,o[5]=va.y,o[9]=Vn.y,o[2]=oo.z,o[6]=va.z,o[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,r=this.elements,s=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],v=i[2],g=i[6],m=i[10],p=i[14],y=i[3],_=i[7],x=i[11],T=i[15],b=o[0],S=o[4],A=o[8],w=o[12],M=o[1],C=o[5],L=o[9],z=o[13],I=o[2],V=o[6],k=o[10],Y=o[14],G=o[3],oe=o[7],le=o[11],xe=o[15];return r[0]=s*b+a*M+c*I+l*G,r[4]=s*S+a*C+c*V+l*oe,r[8]=s*A+a*L+c*k+l*le,r[12]=s*w+a*z+c*Y+l*xe,r[1]=u*b+f*M+d*I+h*G,r[5]=u*S+f*C+d*V+h*oe,r[9]=u*A+f*L+d*k+h*le,r[13]=u*w+f*z+d*Y+h*xe,r[2]=v*b+g*M+m*I+p*G,r[6]=v*S+g*C+m*V+p*oe,r[10]=v*A+g*L+m*k+p*le,r[14]=v*w+g*z+m*Y+p*xe,r[3]=y*b+_*M+x*I+T*G,r[7]=y*S+_*C+x*V+T*oe,r[11]=y*A+_*L+x*k+T*le,r[15]=y*w+_*z+x*Y+T*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],r=e[12],s=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],v=e[3],g=e[7],m=e[11],p=e[15];return v*(+r*c*f-o*l*f-r*a*d+i*l*d+o*a*h-i*c*h)+g*(+t*c*h-t*l*d+r*s*d-o*s*h+o*l*u-r*c*u)+m*(+t*l*f-t*a*h-r*s*f+i*s*h+r*a*u-i*l*u)+p*(-o*a*u-t*c*f+t*a*d+o*s*f-i*s*d+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],r=e[3],s=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],v=e[12],g=e[13],m=e[14],p=e[15],y=f*m*l-g*d*l+g*c*h-a*m*h-f*c*p+a*d*p,_=v*d*l-u*m*l-v*c*h+s*m*h+u*c*p-s*d*p,x=u*g*l-v*f*l+v*a*h-s*g*h-u*a*p+s*f*p,T=v*f*c-u*g*c-v*a*d+s*g*d+u*a*m-s*f*m,b=t*y+i*_+o*x+r*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/b;return e[0]=y*S,e[1]=(g*d*r-f*m*r-g*o*h+i*m*h+f*o*p-i*d*p)*S,e[2]=(a*m*r-g*c*r+g*o*l-i*m*l-a*o*p+i*c*p)*S,e[3]=(f*c*r-a*d*r-f*o*l+i*d*l+a*o*h-i*c*h)*S,e[4]=_*S,e[5]=(u*m*r-v*d*r+v*o*h-t*m*h-u*o*p+t*d*p)*S,e[6]=(v*c*r-s*m*r-v*o*l+t*m*l+s*o*p-t*c*p)*S,e[7]=(s*d*r-u*c*r+u*o*l-t*d*l-s*o*h+t*c*h)*S,e[8]=x*S,e[9]=(v*f*r-u*g*r-v*i*h+t*g*h+u*i*p-t*f*p)*S,e[10]=(s*g*r-v*a*r+v*i*l-t*g*l-s*i*p+t*a*p)*S,e[11]=(u*a*r-s*f*r-u*i*l+t*f*l+s*i*h-t*a*h)*S,e[12]=T*S,e[13]=(u*g*o-v*f*o+v*i*d-t*g*d-u*i*m+t*f*m)*S,e[14]=(v*a*o-s*g*o-v*i*c+t*g*c+s*i*m-t*a*m)*S,e[15]=(s*f*o-u*a*o+u*i*c-t*f*c-s*i*d+t*a*d)*S,this}scale(e){const t=this.elements,i=e.x,o=e.y,r=e.z;return t[0]*=i,t[4]*=o,t[8]*=r,t[1]*=i,t[5]*=o,t[9]*=r,t[2]*=i,t[6]*=o,t[10]*=r,t[3]*=i,t[7]*=o,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),r=1-i,s=e.x,a=e.y,c=e.z,l=r*s,u=r*a;return this.set(l*s+i,l*a-o*c,l*c+o*a,0,l*a+o*c,u*a+i,u*c-o*s,0,l*c-o*a,u*c+o*s,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,r,s){return this.set(1,i,r,0,e,1,s,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,r=t._x,s=t._y,a=t._z,c=t._w,l=r+r,u=s+s,f=a+a,d=r*l,h=r*u,v=r*f,g=s*u,m=s*f,p=a*f,y=c*l,_=c*u,x=c*f,T=i.x,b=i.y,S=i.z;return o[0]=(1-(g+p))*T,o[1]=(h+x)*T,o[2]=(v-_)*T,o[3]=0,o[4]=(h-x)*b,o[5]=(1-(d+p))*b,o[6]=(m+y)*b,o[7]=0,o[8]=(v+_)*S,o[9]=(m-y)*S,o[10]=(1-(d+g))*S,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let r=sr.set(o[0],o[1],o[2]).length();const s=sr.set(o[4],o[5],o[6]).length(),a=sr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(r=-r),e.x=o[12],e.y=o[13],e.z=o[14],ci.copy(this);const l=1/r,u=1/s,f=1/a;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,t.setFromRotationMatrix(ci),i.x=r,i.y=s,i.z=a,this}makePerspective(e,t,i,o,r,s,a=Oi){const c=this.elements,l=2*r/(t-e),u=2*r/(i-o),f=(t+e)/(t-e),d=(i+o)/(i-o);let h,v;if(a===Oi)h=-(s+r)/(s-r),v=-2*s*r/(s-r);else if(a===Qa)h=-s/(s-r),v=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,o,r,s,a=Oi){const c=this.elements,l=1/(t-e),u=1/(i-o),f=1/(s-r),d=(t+e)*l,h=(i+o)*u;let v,g;if(a===Oi)v=(s+r)*f,g=-2*f;else if(a===Qa)v=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=g,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const sr=new D,ci=new We,vp=new D(0,0,0),gp=new D(1,1,1),oo=new D,va=new D,Vn=new D,rh=new We,sh=new kn;class zn{constructor(e=0,t=0,i=0,o=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,r=o[0],s=o[4],a=o[8],c=o[1],l=o[5],u=o[9],f=o[2],d=o[6],h=o[10];switch(t){case"XYZ":this._y=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin($e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-$e(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xp=0;const ah=new D,ar=new kn,Pi=new We,ga=new D,_s=new D,yp=new D,_p=new kn,ch=new D(1,0,0),lh=new D(0,1,0),uh=new D(0,0,1),hh={type:"added"},bp={type:"removed"},cr={type:"childadded",child:null},Lc={type:"childremoved",child:null};class qt extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new D,t=new zn,i=new kn,o=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new We},normalMatrix:{value:new qe}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(ch,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ch,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ga.copy(e):ga.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(_s,ga,this.up):Pi.lookAt(ga,_s,this.up),this.quaternion.setFromRotationMatrix(Pi),o&&(Pi.extractRotation(o.matrixWorld),ar.setFromRotationMatrix(Pi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),Lc.child=e,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,_p,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let r=0,s=o.length;r<s;r++)o[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));o.material=a}else o.material=r(e.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(r(e.animations,c))}}if(t){const a=s(e.geometries),c=s(e.materials),l=s(e.textures),u=s(e.images),f=s(e.shapes),d=s(e.skeletons),h=s(e.animations),v=s(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),v.length>0&&(i.nodes=v)}return i.object=o,i;function s(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}qt.DEFAULT_UP=new D(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new D,Di=new D,Ic=new D,zi=new D,lr=new D,ur=new D,fh=new D,Fc=new D,Nc=new D,Uc=new D,kc=new ft,Oc=new ft,Bc=new ft;class di{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),li.subVectors(e,t),o.cross(li);const r=o.lengthSq();return r>0?o.multiplyScalar(1/Math.sqrt(r)):o.set(0,0,0)}static getBarycoord(e,t,i,o,r){li.subVectors(o,t),Di.subVectors(i,t),Ic.subVectors(e,t);const s=li.dot(li),a=li.dot(Di),c=li.dot(Ic),l=Di.dot(Di),u=Di.dot(Ic),f=s*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,h=(l*c-a*u)*d,v=(s*u-a*c)*d;return r.set(1-h-v,v,h)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,i,o,r,s,a,c){return this.getBarycoord(e,t,i,o,zi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zi.x),c.addScaledVector(s,zi.y),c.addScaledVector(a,zi.z),c)}static getInterpolatedAttribute(e,t,i,o,r,s){return kc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),kc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,i),Bc.fromBufferAttribute(e,o),s.setScalar(0),s.addScaledVector(kc,r.x),s.addScaledVector(Oc,r.y),s.addScaledVector(Bc,r.z),s}static isFrontFacing(e,t,i,o){return li.subVectors(i,t),Di.subVectors(e,t),li.cross(Di).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),li.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,r){return di.getInterpolation(e,this.a,this.b,this.c,t,i,o,r)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,r=this.c;let s,a;lr.subVectors(o,i),ur.subVectors(r,i),Fc.subVectors(e,i);const c=lr.dot(Fc),l=ur.dot(Fc);if(c<=0&&l<=0)return t.copy(i);Nc.subVectors(e,o);const u=lr.dot(Nc),f=ur.dot(Nc);if(u>=0&&f<=u)return t.copy(o);const d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return s=c/(c-u),t.copy(i).addScaledVector(lr,s);Uc.subVectors(e,r);const h=lr.dot(Uc),v=ur.dot(Uc);if(v>=0&&h<=v)return t.copy(r);const g=h*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(i).addScaledVector(ur,a);const m=u*v-h*f;if(m<=0&&f-u>=0&&h-v>=0)return fh.subVectors(r,o),a=(f-u)/(f-u+(h-v)),t.copy(o).addScaledVector(fh,a);const p=1/(m+g+d);return s=g*p,a=d*p,t.copy(i).addScaledVector(lr,s).addScaledVector(ur,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ro={h:0,s:0,l:0},xa={h:0,s:0,l:0};function Vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,o=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,o),this}setHSL(e,t,i,o=ut.workingColorSpace){if(e=Lu(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Vc(s,r,e+1/3),this.g=Vc(s,r,e),this.b=Vc(s,r,e-1/3)}return ut.toWorkingColorSpace(this,o),this}setStyle(e,t=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const s=o[1],a=o[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=o[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Hn){const i=jf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=Nr(e.r),this.g=Nr(e.g),this.b=Nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return ut.fromWorkingColorSpace(fn.copy(this),e),Math.round($e(fn.r*255,0,255))*65536+Math.round($e(fn.g*255,0,255))*256+Math.round($e(fn.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(fn.copy(this),t);const i=fn.r,o=fn.g,r=fn.b,s=Math.max(i,o,r),a=Math.min(i,o,r);let c,l;const u=(a+s)/2;if(a===s)c=0,l=0;else{const f=s-a;switch(l=u<=.5?f/(s+a):f/(2-s-a),s){case i:c=(o-r)/f+(o<r?6:0);break;case o:c=(r-i)/f+2;break;case r:c=(i-o)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Hn){ut.fromWorkingColorSpace(fn.copy(this),e);const t=fn.r,i=fn.g,o=fn.b;return e!==Hn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(ro),this.setHSL(ro.h+e,ro.s+t,ro.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ro),e.getHSL(xa);const i=Ns(ro.h,xa.h,t),o=Ns(ro.s,xa.s,t),r=Ns(ro.l,xa.l,t);return this.setHSL(i,o,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*o,this.g=r[1]*t+r[4]*i+r[7]*o,this.b=r[2]*t+r[5]*i+r[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Ge;Ge.NAMES=jf;let wp=0;class ra extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Jo(),this.name="",this.type="Material",this.blending=Fr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=wl,this.blendEquation=Uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Za&&(i.blendSrc=this.blendSrc),this.blendDst!==wl&&(i.blendDst=this.blendDst),this.blendEquation!==Uo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(r){const s=[];for(const a in r){const c=r[a];delete c.metadata,s.push(c)}return s}if(t){const r=o(e.textures),s=o(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let r=0;r!==o;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pc extends ra{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ui=Mp();function Mp(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(i[c]=0,i[c|256]=32768,o[c]=24,o[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,o[c]=-l-1,o[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,o[c]=13,o[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,o[c]=24,o[c|256]=24):(i[c]=31744,i[c|256]=64512,o[c]=13,o[c|256]=13)}const r=new Uint32Array(2048),s=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)s[c]=c<<23;s[31]=1199570944,s[32]=2147483648;for(let c=33;c<63;++c)s[c]=2147483648+(c-32<<23);s[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:o,mantissaTable:r,exponentTable:s,offsetTable:a}}function Sp(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=$e(n,-65504,65504),Ui.floatView[0]=n;const e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function Tp(n){const e=n>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(n&1023)]+Ui.exponentTable[e],Ui.floatView[0]}class Ep{static toHalfFloat(e){return Sp(e)}static fromHalfFloat(e){return Tp(e)}}const Vt=new D,ya=new ie;let Ap=0;class yn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ju,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,r=this.itemSize;o<r;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),o=Sn(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),o=Sn(o,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ju&&(e.usage=this.usage),e}}class Yf extends yn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class $f extends yn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ge extends yn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Rp=0;const $n=new We,Gc=new qt,hr=new D,Gn=new Jt,bs=new Jt,Zt=new D;class rt extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wf(e)?$f:Yf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let o=0,r=e.length;o<r;o++){const s=e[o];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ge(i,3))}else{const i=Math.min(e.length,t.count);for(let o=0;o<i;o++){const r=e[o];t.setXYZ(o,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const r=t[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){const a=t[r];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(Gn.min,bs.min),Gn.expandByPoint(Zt),Zt.addVectors(Gn.max,bs.max),Gn.expandByPoint(Zt)):(Gn.expandByPoint(bs.min),Gn.expandByPoint(bs.max))}Gn.getCenter(i);let o=0;for(let r=0,s=e.count;r<s;r++)Zt.fromBufferAttribute(e,r),o=Math.max(o,i.distanceToSquared(Zt));if(t)for(let r=0,s=t.length;r<s;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Zt.fromBufferAttribute(a,l),c&&(hr.fromBufferAttribute(e,l),Zt.add(hr)),o=Math.max(o,i.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yn(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new D,c[A]=new D;const l=new D,u=new D,f=new D,d=new ie,h=new ie,v=new ie,g=new D,m=new D;function p(A,w,M){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),d.fromBufferAttribute(r,A),h.fromBufferAttribute(r,w),v.fromBufferAttribute(r,M),u.sub(l),f.sub(l),h.sub(d),v.sub(d);const C=1/(h.x*v.y-v.x*h.y);isFinite(C)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-h.y).multiplyScalar(C),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-v.x).multiplyScalar(C),a[A].add(g),a[w].add(g),a[M].add(g),c[A].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let A=0,w=y.length;A<w;++A){const M=y[A],C=M.start,L=M.count;for(let z=C,I=C+L;z<I;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const _=new D,x=new D,T=new D,b=new D;function S(A){T.fromBufferAttribute(o,A),b.copy(T);const w=a[A];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),x.crossVectors(b,w);const C=x.dot(c[A])<0?-1:1;s.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,w=y.length;A<w;++A){const M=y[A],C=M.start,L=M.count;for(let z=C,I=C+L;z<I;z+=3)S(e.getX(z+0)),S(e.getX(z+1)),S(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const o=new D,r=new D,s=new D,a=new D,c=new D,l=new D,u=new D,f=new D;if(e)for(let d=0,h=e.count;d<h;d+=3){const v=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);o.fromBufferAttribute(t,v),r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,m),u.subVectors(s,r),f.subVectors(o,r),u.cross(f),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)o.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,r),f.subVectors(o,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u);let h=0,v=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?h=c[g]*a.data.stride+a.offset:h=c[g]*u;for(let p=0;p<u;p++)d[v++]=l[h++]}return new yn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rt,i=this.index.array,o=this.attributes;for(const a in o){const c=o[a],l=e(c,i);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,f=l.length;u<f;u++){const d=l[u],h=e(d,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,c=s.length;a<c;a++){const l=s[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const o={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){const h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(o[c]=u,r=!0)}r&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const o=e.attributes;for(const l in o){const u=o[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],f=r[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,u=s.length;l<u;l++){const f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dh=new We,Co=new Fu,_a=new Qr,ph=new D,ba=new D,wa=new D,Ma=new D,Hc=new D,Sa=new D,mh=new D,Ta=new D;class vt extends qt{constructor(e=new rt,t=new pc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],f=r[c];u!==0&&(Hc.fromBufferAttribute(f,e),s?Sa.addScaledVector(Hc,u):Sa.addScaledVector(Hc.sub(t),u))}t.add(Sa)}return t}raycast(e,t){const i=this.geometry,o=this.material,r=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(r),Co.copy(e.ray).recast(e.near),!(_a.containsPoint(Co.origin)===!1&&(Co.intersectSphere(_a,ph)===null||Co.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(dh.copy(r).invert(),Co.copy(e.ray).applyMatrix4(dh),!(i.boundingBox!==null&&Co.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Co)))}_computeIntersections(e,t,i){let o;const r=this.geometry,s=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(s))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=s[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,T=_;x<T;x+=3){const b=a.getX(x),S=a.getX(x+1),A=a.getX(x+2);o=Ea(this,p,e,i,l,u,f,b,S,A),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const v=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let m=v,p=g;m<p;m+=3){const y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);o=Ea(this,s,e,i,l,u,f,y,_,x),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(c!==void 0)if(Array.isArray(s))for(let v=0,g=d.length;v<g;v++){const m=d[v],p=s[m.materialIndex],y=Math.max(m.start,h.start),_=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=y,T=_;x<T;x+=3){const b=x,S=x+1,A=x+2;o=Ea(this,p,e,i,l,u,f,b,S,A),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const v=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let m=v,p=g;m<p;m+=3){const y=m,_=m+1,x=m+2;o=Ea(this,s,e,i,l,u,f,y,_,x),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function Cp(n,e,t,i,o,r,s,a){let c;if(e.side===en?c=i.intersectTriangle(s,r,o,!0,a):c=i.intersectTriangle(o,r,s,e.side===ji,a),c===null)return null;Ta.copy(a),Ta.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Ta);return l<t.near||l>t.far?null:{distance:l,point:Ta.clone(),object:n}}function Ea(n,e,t,i,o,r,s,a,c,l){n.getVertexPosition(a,ba),n.getVertexPosition(c,wa),n.getVertexPosition(l,Ma);const u=Cp(n,e,t,i,ba,wa,Ma,mh);if(u){const f=new D;di.getBarycoord(mh,ba,wa,Ma,f),o&&(u.uv=di.getInterpolatedAttribute(o,a,c,l,f,new ie)),r&&(u.uv1=di.getInterpolatedAttribute(r,a,c,l,f,new ie)),s&&(u.normal=di.getInterpolatedAttribute(s,a,c,l,f,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new D,materialIndex:0};di.getNormal(ba,wa,Ma,d.normal),u.face=d,u.barycoord=f}return u}class So extends rt{constructor(e=1,t=1,i=1,o=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:r,depthSegments:s};const a=this;o=Math.floor(o),r=Math.floor(r),s=Math.floor(s);const c=[],l=[],u=[],f=[];let d=0,h=0;v("z","y","x",-1,-1,i,t,e,s,r,0),v("z","y","x",1,-1,i,t,-e,s,r,1),v("x","z","y",1,1,e,i,t,o,s,2),v("x","z","y",1,-1,e,i,-t,o,s,3),v("x","y","z",1,-1,e,t,i,o,r,4),v("x","y","z",-1,-1,e,t,-i,o,r,5),this.setIndex(c),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(f,2));function v(g,m,p,y,_,x,T,b,S,A,w){const M=x/S,C=T/A,L=x/2,z=T/2,I=b/2,V=S+1,k=A+1;let Y=0,G=0;const oe=new D;for(let le=0;le<k;le++){const xe=le*C-z;for(let Fe=0;Fe<V;Fe++){const Ce=Fe*M-L;oe[g]=Ce*y,oe[m]=xe*_,oe[p]=I,l.push(oe.x,oe.y,oe.z),oe[g]=0,oe[m]=0,oe[p]=b>0?1:-1,u.push(oe.x,oe.y,oe.z),f.push(Fe/S),f.push(1-le/A),Y+=1}}for(let le=0;le<A;le++)for(let xe=0;xe<S;xe++){const Fe=d+xe+V*le,Ce=d+xe+V*(le+1),W=d+(xe+1)+V*(le+1),ae=d+(xe+1)+V*le;c.push(Fe,Ce,ae),c.push(Ce,W,ae),G+=6}a.addGroup(h,G,w),h+=G,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Kr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function En(n){const e={};for(let t=0;t<n.length;t++){const i=Kr(n[t]);for(const o in i)e[o]=i[o]}return e}function Pp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const Dp={clone:Kr,merge:En};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ht extends ra{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=Pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const s=this.uniforms[o].value;s&&s.isTexture?t.uniforms[o]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[o]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[o]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[o]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[o]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[o]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[o]={type:"m4",value:s.toArray()}:t.uniforms[o]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class sa extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Oi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const so=new D,vh=new ie,gh=new ie;class gn extends sa{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){so.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(so.x,so.y).multiplyScalar(-e/so.z),so.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(so.x,so.y).multiplyScalar(-e/so.z)}getViewSize(e,t){return this.getViewBounds(e,vh,gh),t.subVectors(gh,vh)}setViewOffset(e,t,i,o,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fs*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,r=-.5*o;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;r+=s.offsetX*o/c,t-=s.offsetY*i/l,o*=s.width/c,i*=s.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+o,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const fr=-90,dr=1;class ru extends qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new gn(fr,dr,e,t);o.layers=this.layers,this.add(o);const r=new gn(fr,dr,e,t);r.layers=this.layers,this.add(r);const s=new gn(fr,dr,e,t);s.layers=this.layers,this.add(s);const a=new gn(fr,dr,e,t);a.layers=this.layers,this.add(a);const c=new gn(fr,dr,e,t);c.layers=this.layers,this.add(c);const l=new gn(fr,dr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,r,s,a,c]=t;for(const l of t)this.remove(l);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,s,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,r),e.setRenderTarget(i,1,o),e.render(t,s),e.setRenderTarget(i,2,o),e.render(t,a),e.setRenderTarget(i,3,o),e.render(t,c),e.setRenderTarget(i,4,o),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,o),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Jf extends ln{constructor(e=[],t=Hr,i,o,r,s,a,c,l,u){super(e,t,i,o,r,s,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class su extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new Jf(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new So(5,5,5),r=new ht({name:"CubemapFromEquirect",uniforms:Kr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:qi});r.uniforms.tEquirect.value=t;const s=new vt(o,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=Fn),new ru(1,10,this).update(e,s),t.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,o=!0){const r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,o);e.setRenderTarget(r)}}class Qn extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ip={type:"move"};class qc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,r=null,s=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,i),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,v=.005;l.inputState.pinching&&d>h+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&r!==null&&(o=r),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Qn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Qf extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Fp extends ln{constructor(e=null,t=1,i=1,o,r,s,a,c,l=Kn,u=Kn,f,d){super(null,s,a,c,l,u,o,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jr extends yn{constructor(e,t,i,o=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const pr=new We,xh=new We,Aa=[],yh=new Jt,Np=new We,ws=new vt,Ms=new Qr;class e0 extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<i;o++)this.setMatrixAt(o,Np)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),yh.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(yh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pr),Ms.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,o=this.morphTexture.source.data.data,r=i.length+1,s=e*r+1;for(let a=0;a<i.length;a++)i[a]=o[s+a]}raycast(e,t){const i=this.matrixWorld,o=this.count;if(ws.geometry=this.geometry,ws.material=this.material,ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(i),e.ray.intersectsSphere(Ms)!==!1))for(let r=0;r<o;r++){this.getMatrixAt(r,pr),xh.multiplyMatrices(i,pr),ws.matrixWorld=xh,ws.raycast(e,Aa);for(let s=0,a=Aa.length;s<a;s++){const c=Aa[s];c.instanceId=r,c.object=this,t.push(c)}Aa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,o=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fp(new Float32Array(o*this.count),o,this.count,dc,Ti));const r=this.morphTexture.source.data.data;let s=0;for(let l=0;l<i.length;l++)s+=i[l];const a=this.geometry.morphTargetsRelative?1:1-s,c=o*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Wc=new D,Up=new D,kp=new qe;class Fi{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Wc.subVectors(i,t).cross(Up.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Wc),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/o;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||kp.getNormalMatrix(e),o=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Po=new Qr,Ra=new D;class es{constructor(e=new Fi,t=new Fi,i=new Fi,o=new Fi,r=new Fi,s=new Fi){this.planes=[e,t,i,o,r,s]}set(e,t,i,o,r,s){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(o),a[4].copy(r),a[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi){const i=this.planes,o=e.elements,r=o[0],s=o[1],a=o[2],c=o[3],l=o[4],u=o[5],f=o[6],d=o[7],h=o[8],v=o[9],g=o[10],m=o[11],p=o[12],y=o[13],_=o[14],x=o[15];if(i[0].setComponents(c-r,d-l,m-h,x-p).normalize(),i[1].setComponents(c+r,d+l,m+h,x+p).normalize(),i[2].setComponents(c+s,d+u,m+v,x+y).normalize(),i[3].setComponents(c-s,d-u,m-v,x-y).normalize(),i[4].setComponents(c-a,d-f,m-g,x-_).normalize(),t===Oi)i[5].setComponents(c+a,d+f,m+g,x+_).normalize();else if(t===Qa)i[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Po.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Po.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Po)}intersectsSprite(e){return Po.center.set(0,0,0),Po.radius=.7071067811865476,Po.applyMatrix4(e.matrixWorld),this.intersectsSphere(Po)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(Ra.x=o.normal.x>0?e.max.x:e.min.x,Ra.y=o.normal.y>0?e.max.y:e.min.y,Ra.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Op extends ra{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _h=new We,au=new Fu,Ca=new Qr,Pa=new D;class Bp extends qt{constructor(e=new rt,t=new Op){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,r=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(o),Ca.radius+=r,e.ray.intersectsSphere(Ca)===!1)return;_h.copy(o).invert(),au.copy(e.ray).applyMatrix4(_h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){const d=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let v=d,g=h;v<g;v++){const m=l.getX(v);Pa.fromBufferAttribute(f,m),bh(Pa,m,c,o,e,t,this)}}else{const d=Math.max(0,s.start),h=Math.min(f.count,s.start+s.count);for(let v=d,g=h;v<g;v++)Pa.fromBufferAttribute(f,v),bh(Pa,v,c,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=o.length;r<s;r++){const a=o[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bh(n,e,t,i,o,r,s){const a=au.distanceSqToPoint(n);if(a<t){const c=new D;au.closestPointToPoint(n,c),c.applyMatrix4(i);const l=o.ray.origin.distanceTo(c);if(l<o.near||l>o.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}class t0 extends ln{constructor(e,t,i,o,r,s,a,c,l){super(e,t,i,o,r,s,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mc extends ln{constructor(e,t,i=$i,o,r,s,a=Kn,c=Kn,l,u=Xs){if(u!==Xs&&u!==Ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,o,r,s,a,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Iu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,o=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),r+=i.distanceTo(o),t.push(r),o=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let o=0;const r=i.length;let s;t?s=t:s=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),l=i[o]-s,l<0)a=o+1;else if(l>0)c=o-1;else{c=o;break}if(o=c,i[o]===s)return o/(r-1);const u=i[o],d=i[o+1]-u,h=(s-u)/d;return(o+h)/(r-1)}getTangent(e,t){let o=e-1e-4,r=e+1e-4;o<0&&(o=0),r>1&&(r=1);const s=this.getPoint(o),a=this.getPoint(r),c=t||(s.isVector2?new ie:new D);return c.copy(a).sub(s).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new D,o=[],r=[],s=[],a=new D,c=new We;for(let h=0;h<=e;h++){const v=h/e;o[h]=this.getTangentAt(v,new D)}r[0]=new D,s[0]=new D;let l=Number.MAX_VALUE;const u=Math.abs(o[0].x),f=Math.abs(o[0].y),d=Math.abs(o[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(o[0],i).normalize(),r[0].crossVectors(o[0],a),s[0].crossVectors(o[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),s[h]=s[h-1].clone(),a.crossVectors(o[h-1],o[h]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos($e(o[h-1].dot(o[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,v))}s[h].crossVectors(o[h],r[h])}if(t===!0){let h=Math.acos($e(r[0].dot(r[e]),-1,1));h/=e,o[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(o[v],h*v)),s[v].crossVectors(o[v],r[v])}return{tangents:o,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vc extends Ai{constructor(e=0,t=0,i=1,o=1,r=0,s=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=o,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ie){const i=t,o=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=o;for(;r>o;)r-=o;r<Number.EPSILON&&(s?r=0:r=o),this.aClockwise===!0&&!s&&(r===o?r=-o:r=r-o);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Vp extends vc{constructor(e,t,i,o,r,s){super(e,t,i,i,o,r,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Uu(){let n=0,e=0,t=0,i=0;function o(r,s,a,c){n=r,e=a,t=-3*r+3*s-2*a-c,i=2*r-2*s+a+c}return{initCatmullRom:function(r,s,a,c,l){o(s,a,l*(a-r),l*(c-s))},initNonuniformCatmullRom:function(r,s,a,c,l,u,f){let d=(s-r)/l-(a-r)/(l+u)+(a-s)/u,h=(a-s)/u-(c-s)/(u+f)+(c-a)/f;d*=u,h*=u,o(s,a,d,h)},calc:function(r){const s=r*r,a=s*r;return n+e*r+t*s+i*a}}}const Da=new D,Xc=new Uu,Kc=new Uu,jc=new Uu;class ku extends Ai{constructor(e=[],t=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=o}getPoint(e,t=new D){const i=t,o=this.points,r=o.length,s=(r-(this.closed?0:1))*e;let a=Math.floor(s),c=s-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=o[(a-1)%r]:(Da.subVectors(o[0],o[1]).add(o[0]),l=Da);const f=o[a%r],d=o[(a+1)%r];if(this.closed||a+2<r?u=o[(a+2)%r]:(Da.subVectors(o[r-1],o[r-2]).add(o[r-1]),u=Da),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),Xc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,v,g,m),Kc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,v,g,m),jc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,v,g,m)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Kc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),jc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(Xc.calc(c),Kc.calc(c),jc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(new D().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wh(n,e,t,i,o){const r=(i-e)*.5,s=(o-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+s)*c+(-3*t+3*i-2*r-s)*a+r*n+t}function Gp(n,e){const t=1-n;return t*t*e}function Hp(n,e){return 2*(1-n)*n*e}function qp(n,e){return n*n*e}function ks(n,e,t,i){return Gp(n,e)+Hp(n,t)+qp(n,i)}function Wp(n,e){const t=1-n;return t*t*t*e}function Xp(n,e){const t=1-n;return 3*t*t*n*e}function Kp(n,e){return 3*(1-n)*n*n*e}function jp(n,e){return n*n*n*e}function Os(n,e,t,i,o){return Wp(n,e)+Xp(n,t)+Kp(n,i)+jp(n,o)}class n0 extends Ai{constructor(e=new ie,t=new ie,i=new ie,o=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=o}getPoint(e,t=new ie){const i=t,o=this.v0,r=this.v1,s=this.v2,a=this.v3;return i.set(Os(e,o.x,r.x,s.x,a.x),Os(e,o.y,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yp extends Ai{constructor(e=new D,t=new D,i=new D,o=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=o}getPoint(e,t=new D){const i=t,o=this.v0,r=this.v1,s=this.v2,a=this.v3;return i.set(Os(e,o.x,r.x,s.x,a.x),Os(e,o.y,r.y,s.y,a.y),Os(e,o.z,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class i0 extends Ai{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $p extends Ai{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class o0 extends Ai{constructor(e=new ie,t=new ie,i=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ie){const i=t,o=this.v0,r=this.v1,s=this.v2;return i.set(ks(e,o.x,r.x,s.x),ks(e,o.y,r.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class r0 extends Ai{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,o=this.v0,r=this.v1,s=this.v2;return i.set(ks(e,o.x,r.x,s.x),ks(e,o.y,r.y,s.y),ks(e,o.z,r.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class s0 extends Ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const i=t,o=this.points,r=(o.length-1)*e,s=Math.floor(r),a=r-s,c=o[s===0?s:s-1],l=o[s],u=o[s>o.length-2?o.length-1:s+1],f=o[s>o.length-3?o.length-1:s+2];return i.set(wh(a,c.x,l.x,u.x,f.x),wh(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(new ie().fromArray(o))}return this}}var tc=Object.freeze({__proto__:null,ArcCurve:Vp,CatmullRomCurve3:ku,CubicBezierCurve:n0,CubicBezierCurve3:Yp,EllipseCurve:vc,LineCurve:i0,LineCurve3:$p,QuadraticBezierCurve:o0,QuadraticBezierCurve3:r0,SplineCurve:s0});class Zp extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),o=this.getCurveLengths();let r=0;for(;r<o.length;){if(o[r]>=i){const s=o[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-s/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,o=this.curves.length;i<o;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let o=0,r=this.curves;o<r.length;o++){const s=r[o],a=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,c=s.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const o=e.curves[t];this.curves.push(new tc[o.type]().fromJSON(o))}return this}}class Mh extends Zp{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new i0(this.currentPoint.clone(),new ie(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,o){const r=new o0(this.currentPoint.clone(),new ie(e,t),new ie(i,o));return this.curves.push(r),this.currentPoint.set(i,o),this}bezierCurveTo(e,t,i,o,r,s){const a=new n0(this.currentPoint.clone(),new ie(e,t),new ie(i,o),new ie(r,s));return this.curves.push(a),this.currentPoint.set(r,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new s0(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,o,r,s){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,o,r,s),this}absarc(e,t,i,o,r,s){return this.absellipse(e,t,i,i,o,r,s),this}ellipse(e,t,i,o,r,s,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,o,r,s,a,c),this}absellipse(e,t,i,o,r,s,a,c){const l=new vc(e,t,i,o,r,s,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vo extends rt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,i=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:o},t=Math.floor(t),o=$e(o,0,Math.PI*2);const r=[],s=[],a=[],c=[],l=[],u=1/t,f=new D,d=new ie,h=new D,v=new D,g=new D;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.x+=g.x,h.y+=g.y,h.z+=g.z,h.normalize(),c.push(h.x,h.y,h.z),g.copy(v)}for(let y=0;y<=t;y++){const _=i+y*u*o,x=Math.sin(_),T=Math.cos(_);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*x,f.y=e[b].y,f.z=e[b].x*T,s.push(f.x,f.y,f.z),d.x=y/t,d.y=b/(e.length-1),a.push(d.x,d.y);const S=c[3*b+0]*x,A=c[3*b+1],w=c[3*b+0]*T;l.push(S,A,w)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){const x=_+y*e.length,T=x,b=x+e.length,S=x+e.length+1,A=x+1;r.push(T,b,A),r.push(S,A,b)}this.setIndex(r),this.setAttribute("position",new ge(s,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vo(e.points,e.segments,e.phiStart,e.phiLength)}}class ts extends rt{constructor(e=1,t=32,i=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:o},t=Math.max(3,t);const r=[],s=[],a=[],c=[],l=new D,u=new ie;s.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const h=i+f/t*o;l.x=e*Math.cos(h),l.y=e*Math.sin(h),s.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(s[d]/e+1)/2,u.y=(s[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ge(s,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bi extends rt{constructor(e=1,t=1,i=1,o=32,r=1,s=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:c};const l=this;o=Math.floor(o),r=Math.floor(r);const u=[],f=[],d=[],h=[];let v=0;const g=[],m=i/2;let p=0;y(),s===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(h,2));function y(){const x=new D,T=new D;let b=0;const S=(t-e)/i;for(let A=0;A<=r;A++){const w=[],M=A/r,C=M*(t-e)+e;for(let L=0;L<=o;L++){const z=L/o,I=z*c+a,V=Math.sin(I),k=Math.cos(I);T.x=C*V,T.y=-M*i+m,T.z=C*k,f.push(T.x,T.y,T.z),x.set(V,S,k).normalize(),d.push(x.x,x.y,x.z),h.push(z,1-M),w.push(v++)}g.push(w)}for(let A=0;A<o;A++)for(let w=0;w<r;w++){const M=g[w][A],C=g[w+1][A],L=g[w+1][A+1],z=g[w][A+1];(e>0||w!==0)&&(u.push(M,C,z),b+=3),(t>0||w!==r-1)&&(u.push(C,L,z),b+=3)}l.addGroup(p,b,0),p+=b}function _(x){const T=v,b=new ie,S=new D;let A=0;const w=x===!0?e:t,M=x===!0?1:-1;for(let L=1;L<=o;L++)f.push(0,m*M,0),d.push(0,M,0),h.push(.5,.5),v++;const C=v;for(let L=0;L<=o;L++){const I=L/o*c+a,V=Math.cos(I),k=Math.sin(I);S.x=w*k,S.y=m*M,S.z=w*V,f.push(S.x,S.y,S.z),d.push(0,M,0),b.x=V*.5+.5,b.y=k*.5*M+.5,h.push(b.x,b.y),v++}for(let L=0;L<o;L++){const z=T+L,I=C+L;x===!0?u.push(I,I+1,z):u.push(I+1,I,z),A+=3}l.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ou extends Bi{constructor(e=1,t=1,i=32,o=1,r=!1,s=0,a=Math.PI*2){super(0,e,t,i,o,r,s,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:s,thetaLength:a}}static fromJSON(e){return new Ou(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gc extends rt{constructor(e=[],t=[],i=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:o};const r=[],s=[];a(o),l(i),u(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(s,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new D,x=new D,T=new D;for(let b=0;b<t.length;b+=3)h(t[b+0],_),h(t[b+1],x),h(t[b+2],T),c(_,x,T,y)}function c(y,_,x,T){const b=T+1,S=[];for(let A=0;A<=b;A++){S[A]=[];const w=y.clone().lerp(x,A/b),M=_.clone().lerp(x,A/b),C=b-A;for(let L=0;L<=C;L++)L===0&&A===b?S[A][L]=w:S[A][L]=w.clone().lerp(M,L/C)}for(let A=0;A<b;A++)for(let w=0;w<2*(b-A)-1;w++){const M=Math.floor(w/2);w%2===0?(d(S[A][M+1]),d(S[A+1][M]),d(S[A][M])):(d(S[A][M+1]),d(S[A+1][M+1]),d(S[A+1][M]))}}function l(y){const _=new D;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){const y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];const x=m(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;s.push(x,1-T)}v(),f()}function f(){for(let y=0;y<s.length;y+=6){const _=s[y+0],x=s[y+2],T=s[y+4],b=Math.max(_,x,T),S=Math.min(_,x,T);b>.9&&S<.1&&(_<.2&&(s[y+0]+=1),x<.2&&(s[y+2]+=1),T<.2&&(s[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function h(y,_){const x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function v(){const y=new D,_=new D,x=new D,T=new D,b=new ie,S=new ie,A=new ie;for(let w=0,M=0;w<r.length;w+=9,M+=6){y.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),b.set(s[M+0],s[M+1]),S.set(s[M+2],s[M+3]),A.set(s[M+4],s[M+5]),T.copy(y).add(_).add(x).divideScalar(3);const C=m(T);g(b,M+0,y,C),g(S,M+2,_,C),g(A,M+4,x,C)}}function g(y,_,x,T){T<0&&y.x===1&&(s[_]=y.x-1),x.x===0&&x.z===0&&(s[_]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.vertices,e.indices,e.radius,e.details)}}class js extends gc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,o=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-i,0,-o,i,0,o,-i,0,o,i,-o,-i,0,-o,i,0,o,-i,0,o,i,0,-i,0,-o,i,0,-o,-i,0,o,i,0,o],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,s,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new js(e.radius,e.detail)}}class Ji extends Mh{constructor(e){super(e),this.uuid=Jo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,o=this.holes.length;i<o;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const o=e.holes[t];this.holes.push(new Mh().fromJSON(o))}return this}}function Jp(n,e,t=2){const i=e&&e.length,o=i?e[0]*t:n.length;let r=a0(n,0,o,t,!0);const s=[];if(!r||r.next===r.prev)return s;let a,c,l;if(i&&(r=im(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<o;d+=t){const h=n[d],v=n[d+1];h<a&&(a=h),v<c&&(c=v),h>u&&(u=h),v>f&&(f=v)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ys(r,s,t,a,c,l,0),s}function a0(n,e,t,i,o){let r;if(o===pm(n,e,t,i)>0)for(let s=e;s<t;s+=i)r=Sh(s/i|0,n[s],n[s+1],r);else for(let s=t-i;s>=e;s-=i)r=Sh(s/i|0,n[s],n[s+1],r);return r&&Yr(r,r.next)&&(Zs(r),r=r.next),r}function jo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Yr(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Zs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ys(n,e,t,i,o,r,s){if(!n)return;!s&&r&&cm(n,i,o,r);let a=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?em(n,i,o,r):Qp(n)){e.push(c.i,n.i,l.i),Zs(n),n=l.next,a=l.next;continue}if(n=l,n===a){s?s===1?(n=tm(jo(n),e),Ys(n,e,t,i,o,r,2)):s===2&&nm(n,e,t,i,o,r):Ys(jo(n),e,t,i,o,r,1);break}}}function Qp(n){const e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;const o=e.x,r=t.x,s=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(o,r,s),f=Math.min(a,c,l),d=Math.max(o,r,s),h=Math.max(a,c,l);let v=i.next;for(;v!==e;){if(v.x>=u&&v.x<=d&&v.y>=f&&v.y<=h&&zs(o,a,r,c,s,l,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function em(n,e,t,i){const o=n.prev,r=n,s=n.next;if(Ct(o,r,s)>=0)return!1;const a=o.x,c=r.x,l=s.x,u=o.y,f=r.y,d=s.y,h=Math.min(a,c,l),v=Math.min(u,f,d),g=Math.max(a,c,l),m=Math.max(u,f,d),p=cu(h,v,e,t,i),y=cu(g,m,e,t,i);let _=n.prevZ,x=n.nextZ;for(;_&&_.z>=p&&x&&x.z<=y;){if(_.x>=h&&_.x<=g&&_.y>=v&&_.y<=m&&_!==o&&_!==s&&zs(a,u,c,f,l,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=h&&x.x<=g&&x.y>=v&&x.y<=m&&x!==o&&x!==s&&zs(a,u,c,f,l,d,x.x,x.y)&&Ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=h&&_.x<=g&&_.y>=v&&_.y<=m&&_!==o&&_!==s&&zs(a,u,c,f,l,d,_.x,_.y)&&Ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=h&&x.x<=g&&x.y>=v&&x.y<=m&&x!==o&&x!==s&&zs(a,u,c,f,l,d,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function tm(n,e){let t=n;do{const i=t.prev,o=t.next.next;!Yr(i,o)&&l0(i,t,t.next,o)&&$s(i,o)&&$s(o,i)&&(e.push(i.i,t.i,o.i),Zs(t),Zs(t.next),t=n=o),t=t.next}while(t!==n);return jo(t)}function nm(n,e,t,i,o,r){let s=n;do{let a=s.next.next;for(;a!==s.prev;){if(s.i!==a.i&&hm(s,a)){let c=u0(s,a);s=jo(s,s.next),c=jo(c,c.next),Ys(s,e,t,i,o,r,0),Ys(c,e,t,i,o,r,0);return}a=a.next}s=s.next}while(s!==n)}function im(n,e,t,i){const o=[];for(let r=0,s=e.length;r<s;r++){const a=e[r]*i,c=r<s-1?e[r+1]*i:n.length,l=a0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),o.push(um(l))}o.sort(om);for(let r=0;r<o.length;r++)t=rm(o[r],t);return t}function om(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),o=(e.next.y-e.y)/(e.next.x-e.x);t=i-o}return t}function rm(n,e){const t=sm(n,e);if(!t)return e;const i=u0(t,n);return jo(i,i.next),jo(t,t.next)}function sm(n,e){let t=e;const i=n.x,o=n.y;let r=-1/0,s;if(Yr(n,t))return t;do{if(Yr(n,t.next))return t.next;if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,s=t.x<t.next.x?t:t.next,f===i))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,c=s.x,l=s.y;let u=1/0;t=s;do{if(i>=t.x&&t.x>=c&&i!==t.x&&c0(o<l?i:r,o,c,l,o<l?r:i,o,t.x,t.y)){const f=Math.abs(o-t.y)/(i-t.x);$s(t,n)&&(f<u||f===u&&(t.x>s.x||t.x===s.x&&am(s,t)))&&(s=t,u=f)}t=t.next}while(t!==a);return s}function am(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function cm(n,e,t,i){let o=n;do o.z===0&&(o.z=cu(o.x,o.y,e,t,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,lm(o)}function lm(n){let e,t=1;do{let i=n,o;n=null;let r=null;for(e=0;i;){e++;let s=i,a=0;for(let l=0;l<t&&(a++,s=s.nextZ,!!s);l++);let c=t;for(;a>0||c>0&&s;)a!==0&&(c===0||!s||i.z<=s.z)?(o=i,i=i.nextZ,a--):(o=s,s=s.nextZ,c--),r?r.nextZ=o:n=o,o.prevZ=r,r=o;i=s}r.nextZ=null,t*=2}while(e>1);return n}function cu(n,e,t,i,o){return n=(n-t)*o|0,e=(e-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function um(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function c0(n,e,t,i,o,r,s,a){return(o-s)*(e-a)>=(n-s)*(r-a)&&(n-s)*(i-a)>=(t-s)*(e-a)&&(t-s)*(r-a)>=(o-s)*(i-a)}function zs(n,e,t,i,o,r,s,a){return!(n===s&&e===a)&&c0(n,e,t,i,o,r,s,a)}function hm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!fm(n,e)&&($s(n,e)&&$s(e,n)&&dm(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||Yr(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Yr(n,e){return n.x===e.x&&n.y===e.y}function l0(n,e,t,i){const o=La(Ct(n,e,t)),r=La(Ct(n,e,i)),s=La(Ct(t,i,n)),a=La(Ct(t,i,e));return!!(o!==r&&s!==a||o===0&&za(n,t,e)||r===0&&za(n,i,e)||s===0&&za(t,n,i)||a===0&&za(t,e,i))}function za(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function La(n){return n>0?1:n<0?-1:0}function fm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&l0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $s(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function dm(n,e){let t=n,i=!1;const o=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&o<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function u0(n,e){const t=lu(n.i,n.x,n.y),i=lu(e.i,e.x,e.y),o=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=o,o.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Sh(n,e,t,i){const o=lu(n,e,t);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function Zs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pm(n,e,t,i){let o=0;for(let r=e,s=t-i;r<t;r+=i)o+=(n[s]-n[r])*(n[r+1]+n[s+1]),s=r;return o}class mm{static triangulate(e,t,i=2){return Jp(e,t,i)}}class _o{static area(e){const t=e.length;let i=0;for(let o=t-1,r=0;r<t;o=r++)i+=e[o].x*e[r].y-e[r].x*e[o].y;return i*.5}static isClockWise(e){return _o.area(e)<0}static triangulateShape(e,t){const i=[],o=[],r=[];Th(e),Eh(i,e);let s=e.length;t.forEach(Th);for(let c=0;c<t.length;c++)o.push(s),s+=t[c].length,Eh(i,t[c]);const a=mm.triangulate(i,o);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Th(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Eh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ns extends rt{constructor(e=new Ji([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,o=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];s(l)}this.setAttribute("position",new ge(o,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function s(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:vm;let _,x=!1,T,b,S,A;p&&(_=p.getSpacedPoints(u),x=!0,d=!1,T=p.computeFrenetFrames(u,!1),b=new D,S=new D,A=new D),d||(m=0,h=0,v=0,g=0);const w=a.extractPoints(l);let M=w.shape;const C=w.holes;if(!_o.isClockWise(M)){M=M.reverse();for(let Q=0,ee=C.length;Q<ee;Q++){const $=C[Q];_o.isClockWise($)&&(C[Q]=$.reverse())}}function z(Q){const $=10000000000000001e-36;let de=Q[0];for(let Z=1;Z<=Q.length;Z++){const P=Z%Q.length,E=Q[P],O=E.x-de.x,X=E.y-de.y,J=O*O+X*X,j=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(de.x),Math.abs(de.y)),Se=$*j*j;if(J<=Se){Q.splice(P,1),Z--;continue}de=E}}z(M),C.forEach(z);const I=C.length,V=M;for(let Q=0;Q<I;Q++){const ee=C[Q];M=M.concat(ee)}function k(Q,ee,$){return ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ee,$)}const Y=M.length;function G(Q,ee,$){let de,Z,P;const E=Q.x-ee.x,O=Q.y-ee.y,X=$.x-Q.x,J=$.y-Q.y,j=E*E+O*O,Se=E*J-O*X;if(Math.abs(Se)>Number.EPSILON){const ue=Math.sqrt(j),be=Math.sqrt(X*X+J*J),Ke=ee.x-O/ue,re=ee.y+E/ue,pe=$.x-J/be,Re=$.y+X/be,De=((pe-Ke)*J-(Re-re)*X)/(E*J-O*X);de=Ke+E*De-Q.x,Z=re+O*De-Q.y;const we=de*de+Z*Z;if(we<=2)return new ie(de,Z);P=Math.sqrt(we/2)}else{let ue=!1;E>Number.EPSILON?X>Number.EPSILON&&(ue=!0):E<-Number.EPSILON?X<-Number.EPSILON&&(ue=!0):Math.sign(O)===Math.sign(J)&&(ue=!0),ue?(de=-O,Z=E,P=Math.sqrt(j)):(de=E,Z=O,P=Math.sqrt(j/2))}return new ie(de/P,Z/P)}const oe=[];for(let Q=0,ee=V.length,$=ee-1,de=Q+1;Q<ee;Q++,$++,de++)$===ee&&($=0),de===ee&&(de=0),oe[Q]=G(V[Q],V[$],V[de]);const le=[];let xe,Fe=oe.concat();for(let Q=0,ee=I;Q<ee;Q++){const $=C[Q];xe=[];for(let de=0,Z=$.length,P=Z-1,E=de+1;de<Z;de++,P++,E++)P===Z&&(P=0),E===Z&&(E=0),xe[de]=G($[de],$[P],$[E]);le.push(xe),Fe=Fe.concat(xe)}const Ce=[],W=[];for(let Q=0;Q<m;Q++){const ee=Q/m,$=h*Math.cos(ee*Math.PI/2),de=v*Math.sin(ee*Math.PI/2)+g;for(let Z=0,P=V.length;Z<P;Z++){const E=k(V[Z],oe[Z],de);tt(E.x,E.y,-$),ee==0&&Ce.push(E)}for(let Z=0,P=I;Z<P;Z++){const E=C[Z];xe=le[Z];const O=[];for(let X=0,J=E.length;X<J;X++){const j=k(E[X],xe[X],de);tt(j.x,j.y,-$),ee==0&&O.push(j)}ee==0&&W.push(O)}}const ae=_o.triangulateShape(Ce,W),Me=ae.length,he=v+g;for(let Q=0;Q<Y;Q++){const ee=d?k(M[Q],Fe[Q],he):M[Q];x?(S.copy(T.normals[0]).multiplyScalar(ee.x),b.copy(T.binormals[0]).multiplyScalar(ee.y),A.copy(_[0]).add(S).add(b),tt(A.x,A.y,A.z)):tt(ee.x,ee.y,0)}for(let Q=1;Q<=u;Q++)for(let ee=0;ee<Y;ee++){const $=d?k(M[ee],Fe[ee],he):M[ee];x?(S.copy(T.normals[Q]).multiplyScalar($.x),b.copy(T.binormals[Q]).multiplyScalar($.y),A.copy(_[Q]).add(S).add(b),tt(A.x,A.y,A.z)):tt($.x,$.y,f/u*Q)}for(let Q=m-1;Q>=0;Q--){const ee=Q/m,$=h*Math.cos(ee*Math.PI/2),de=v*Math.sin(ee*Math.PI/2)+g;for(let Z=0,P=V.length;Z<P;Z++){const E=k(V[Z],oe[Z],de);tt(E.x,E.y,f+$)}for(let Z=0,P=C.length;Z<P;Z++){const E=C[Z];xe=le[Z];for(let O=0,X=E.length;O<X;O++){const J=k(E[O],xe[O],de);x?tt(J.x,J.y+_[u-1].y,_[u-1].x+$):tt(J.x,J.y,f+$)}}}Pe(),Xe();function Pe(){const Q=o.length/3;if(d){let ee=0,$=Y*ee;for(let de=0;de<Me;de++){const Z=ae[de];nt(Z[2]+$,Z[1]+$,Z[0]+$)}ee=u+m*2,$=Y*ee;for(let de=0;de<Me;de++){const Z=ae[de];nt(Z[0]+$,Z[1]+$,Z[2]+$)}}else{for(let ee=0;ee<Me;ee++){const $=ae[ee];nt($[2],$[1],$[0])}for(let ee=0;ee<Me;ee++){const $=ae[ee];nt($[0]+Y*u,$[1]+Y*u,$[2]+Y*u)}}i.addGroup(Q,o.length/3-Q,0)}function Xe(){const Q=o.length/3;let ee=0;Le(V,ee),ee+=V.length;for(let $=0,de=C.length;$<de;$++){const Z=C[$];Le(Z,ee),ee+=Z.length}i.addGroup(Q,o.length/3-Q,1)}function Le(Q,ee){let $=Q.length;for(;--$>=0;){const de=$;let Z=$-1;Z<0&&(Z=Q.length-1);for(let P=0,E=u+m*2;P<E;P++){const O=Y*P,X=Y*(P+1),J=ee+de+O,j=ee+Z+O,Se=ee+Z+X,ue=ee+de+X;Ze(J,j,Se,ue)}}}function tt(Q,ee,$){c.push(Q),c.push(ee),c.push($)}function nt(Q,ee,$){F(Q),F(ee),F($);const de=o.length/3,Z=y.generateTopUV(i,o,de-3,de-2,de-1);St(Z[0]),St(Z[1]),St(Z[2])}function Ze(Q,ee,$,de){F(Q),F(ee),F(de),F(ee),F($),F(de);const Z=o.length/3,P=y.generateSideWallUV(i,o,Z-6,Z-3,Z-2,Z-1);St(P[0]),St(P[1]),St(P[3]),St(P[1]),St(P[2]),St(P[3])}function F(Q){o.push(c[Q*3+0]),o.push(c[Q*3+1]),o.push(c[Q*3+2])}function St(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return gm(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const a=t[e.shapes[r]];i.push(a)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new tc[o.type]().fromJSON(o)),new ns(i,e.options)}}const vm={generateTopUV:function(n,e,t,i,o){const r=e[t*3],s=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[o*3],u=e[o*3+1];return[new ie(r,s),new ie(a,c),new ie(l,u)]},generateSideWallUV:function(n,e,t,i,o,r){const s=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[o*3],h=e[o*3+1],v=e[o*3+2],g=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(s-l)?[new ie(s,1-c),new ie(l,1-f),new ie(d,1-v),new ie(g,1-p)]:[new ie(a,1-c),new ie(u,1-f),new ie(h,1-v),new ie(m,1-p)]}};function gm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class aa extends gc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,o=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(o,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new aa(e.radius,e.detail)}}class tn extends rt{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const r=e/2,s=t/2,a=Math.floor(i),c=Math.floor(o),l=a+1,u=c+1,f=e/a,d=t/c,h=[],v=[],g=[],m=[];for(let p=0;p<u;p++){const y=p*d-s;for(let _=0;_<l;_++){const x=_*f-r;v.push(x,-y,0),g.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const _=y+l*p,x=y+l*(p+1),T=y+1+l*(p+1),b=y+1+l*p;h.push(_,x,b),h.push(x,T,b)}this.setIndex(h),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ca extends rt{constructor(e=new Ji([new ie(0,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],o=[],r=[],s=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(r,3)),this.setAttribute("uv",new ge(s,2));function l(u){const f=o.length/3,d=u.extractPoints(t);let h=d.shape;const v=d.holes;_o.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=v.length;m<p;m++){const y=v[m];_o.isClockWise(y)===!0&&(v[m]=y.reverse())}const g=_o.triangulateShape(h,v);for(let m=0,p=v.length;m<p;m++){const y=v[m];h=h.concat(y)}for(let m=0,p=h.length;m<p;m++){const y=h[m];o.push(y.x,y.y,0),r.push(0,0,1),s.push(y.x,y.y)}for(let m=0,p=g.length;m<p;m++){const y=g[m],_=y[0]+f,x=y[1]+f,T=y[2]+f;i.push(_,x,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return xm(t,e)}static fromJSON(e,t){const i=[];for(let o=0,r=e.shapes.length;o<r;o++){const s=t[e.shapes[o]];i.push(s)}return new ca(i,e.curveSegments)}}function xm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const o=n[t];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e}class ii extends rt{constructor(e=1,t=32,i=16,o=0,r=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:r,thetaStart:s,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(s+a,Math.PI);let l=0;const u=[],f=new D,d=new D,h=[],v=[],g=[],m=[];for(let p=0;p<=i;p++){const y=[],_=p/i;let x=0;p===0&&s===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){const b=T/t;f.x=-e*Math.cos(o+b*r)*Math.sin(s+_*a),f.y=e*Math.cos(s+_*a),f.z=e*Math.sin(o+b*r)*Math.sin(s+_*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(b+x,1-_),y.push(l++)}u.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const _=u[p][y+1],x=u[p][y],T=u[p+1][y],b=u[p+1][y+1];(p!==0||s>0)&&h.push(_,x,b),(p!==i-1||c<Math.PI)&&h.push(x,T,b)}this.setIndex(h),this.setAttribute("position",new ge(v,3)),this.setAttribute("normal",new ge(g,3)),this.setAttribute("uv",new ge(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nn extends rt{constructor(e=1,t=.4,i=12,o=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:o,arc:r},i=Math.floor(i),o=Math.floor(o);const s=[],a=[],c=[],l=[],u=new D,f=new D,d=new D;for(let h=0;h<=i;h++)for(let v=0;v<=o;v++){const g=v/o*r,m=h/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(v/o),l.push(h/i)}for(let h=1;h<=i;h++)for(let v=1;v<=o;v++){const g=(o+1)*h+v-1,m=(o+1)*(h-1)+v-1,p=(o+1)*(h-1)+v,y=(o+1)*h+v;s.push(g,m,y),s.push(m,p,y)}this.setIndex(s),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class xc extends rt{constructor(e=new r0(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,i=1,o=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:o,closed:r};const s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;const a=new D,c=new D,l=new ie;let u=new D;const f=[],d=[],h=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(d,3)),this.setAttribute("uv",new ge(h,2));function g(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),y(),p()}function m(_){u=e.getPointAt(_/t,u);const x=s.normals[_],T=s.binormals[_];for(let b=0;b<=o;b++){const S=b/o*Math.PI*2,A=Math.sin(S),w=-Math.cos(S);c.x=w*x.x+A*T.x,c.y=w*x.y+A*T.y,c.z=w*x.z+A*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=o;x++){const T=(o+1)*(_-1)+(x-1),b=(o+1)*_+(x-1),S=(o+1)*_+x,A=(o+1)*(_-1)+x;v.push(T,b,A),v.push(b,S,A)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=o;x++)l.x=_/t,l.y=x/o,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xc(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ym extends ra{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _m extends ra{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class h0 extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Yc=new We,Ah=new D,Rh=new D;class f0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),Yc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bm extends f0{constructor(){super(new gn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Xr*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||o!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=o,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class wm extends h0{constructor(e,t,i=0,o=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=i,this.angle=o,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new bm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class d0 extends sa{constructor(e=-1,t=1,i=1,o=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let r=i-e,s=i+e,a=o+t,c=o-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Mm extends f0{constructor(){super(new d0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uu extends h0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new Mm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class p0 extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Sm extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Ch=new We;class m0{constructor(e,t,i=0,o=1/0){this.ray=new Fu(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Nu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(e,t=!0,i=[]){return hu(e,this,i,t),i.sort(Ph),i}intersectObjects(e,t=!0,i=[]){for(let o=0,r=e.length;o<r;o++)hu(e[o],this,i,t);return i.sort(Ph),i}}function Ph(n,e){return n.distance-e.distance}function hu(n,e,t,i){let o=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(o=!1),o===!0&&i===!0){const r=n.children;for(let s=0,a=r.length;s<a;s++)hu(r[s],e,t,!0)}}function Dh(n,e,t,i){const o=Tm(i);switch(t){case Of:return n*e;case Vf:return n*e;case Gf:return n*e*2;case dc:return n*e/o.components*o.byteLength;case Cu:return n*e/o.components*o.byteLength;case Hf:return n*e*2/o.components*o.byteLength;case Pu:return n*e*2/o.components*o.byteLength;case Bf:return n*e*3/o.components*o.byteLength;case pi:return n*e*4/o.components*o.byteLength;case Du:return n*e*4/o.components*o.byteLength;case Ha:case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case Nl:return Math.max(n,16)*Math.max(e,8)/4;case Ll:case Fl:return Math.max(n,8)*Math.max(e,8)/2;case Ul:case kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ka:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case qf:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case iu:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tm(n){switch(n){case Yi:case Nf:return{byteLength:1,components:1};case qs:case Uf:case Ei:return{byteLength:2,components:1};case Au:case Ru:return{byteLength:2,components:4};case $i:case Eu:case Ti:return{byteLength:4,components:1};case kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tu);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function v0(){let n=null,e=!1,t=null,i=null;function o(r,s){t(r,s),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Em(n){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){const u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,v)=>h.start-v.start);let d=0;for(let h=1;h<f.length;h++){const v=f[d],g=f[h];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let h=0,v=f.length;h<v;h++){const g=f[h];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function s(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:o,remove:r,update:s}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,c1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p1=`#ifdef USE_GRADIENTMAP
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
}`,m1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x1=`uniform bool receiveShadow;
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
#endif`,y1=`#ifdef USE_ENVMAP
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,T1=`struct PhysicalMaterial {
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
}`,E1=`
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
#endif`,A1=`#if defined( RE_IndirectDiffuse )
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
#endif`,R1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N1=`#if defined( USE_POINTS_UV )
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
#endif`,U1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,B1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`#ifdef USE_MORPHTARGETS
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
#endif`,H1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Y1=`#ifdef USE_NORMALMAP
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
#endif`,$1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ov=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,vv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ev=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Av=`uniform sampler2D t2D;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zv=`#include <common>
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
}`,Lv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Fv=`#define DISTANCE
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Yv=`#define PHONG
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
}`,$v=`#define STANDARD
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
}`,Zv=`#define STANDARD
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
}`,Jv=`#define TOON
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
}`,Qv=`#define TOON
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,og=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Pm,alphatest_fragment:Dm,alphatest_pars_fragment:zm,aomap_fragment:Lm,aomap_pars_fragment:Im,batching_pars_vertex:Fm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:km,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Wm,color_fragment:Xm,color_pars_fragment:Km,color_pars_vertex:jm,color_vertex:Ym,common:$m,cube_uv_reflection_fragment:Zm,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:e1,emissivemap_fragment:t1,emissivemap_pars_fragment:n1,colorspace_fragment:i1,colorspace_pars_fragment:o1,envmap_fragment:r1,envmap_common_pars_fragment:s1,envmap_pars_fragment:a1,envmap_pars_vertex:c1,envmap_physical_pars_fragment:y1,envmap_vertex:l1,fog_vertex:u1,fog_pars_vertex:h1,fog_fragment:f1,fog_pars_fragment:d1,gradientmap_pars_fragment:p1,lightmap_pars_fragment:m1,lights_lambert_fragment:v1,lights_lambert_pars_fragment:g1,lights_pars_begin:x1,lights_toon_fragment:_1,lights_toon_pars_fragment:b1,lights_phong_fragment:w1,lights_phong_pars_fragment:M1,lights_physical_fragment:S1,lights_physical_pars_fragment:T1,lights_fragment_begin:E1,lights_fragment_maps:A1,lights_fragment_end:R1,logdepthbuf_fragment:C1,logdepthbuf_pars_fragment:P1,logdepthbuf_pars_vertex:D1,logdepthbuf_vertex:z1,map_fragment:L1,map_pars_fragment:I1,map_particle_fragment:F1,map_particle_pars_fragment:N1,metalnessmap_fragment:U1,metalnessmap_pars_fragment:k1,morphinstance_vertex:O1,morphcolor_vertex:B1,morphnormal_vertex:V1,morphtarget_pars_vertex:G1,morphtarget_vertex:H1,normal_fragment_begin:q1,normal_fragment_maps:W1,normal_pars_fragment:X1,normal_pars_vertex:K1,normal_vertex:j1,normalmap_pars_fragment:Y1,clearcoat_normal_fragment_begin:$1,clearcoat_normal_fragment_maps:Z1,clearcoat_pars_fragment:J1,iridescence_pars_fragment:Q1,opaque_fragment:ev,packing:tv,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:ov,dithering_pars_fragment:rv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:lv,shadowmap_vertex:uv,shadowmask_pars_fragment:hv,skinbase_vertex:fv,skinning_pars_vertex:dv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:vv,specularmap_pars_fragment:gv,tonemapping_fragment:xv,tonemapping_pars_fragment:yv,transmission_fragment:_v,transmission_pars_fragment:bv,uv_pars_fragment:wv,uv_pars_vertex:Mv,uv_vertex:Sv,worldpos_vertex:Tv,background_vert:Ev,background_frag:Av,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:Pv,cube_frag:Dv,depth_vert:zv,depth_frag:Lv,distanceRGBA_vert:Iv,distanceRGBA_frag:Fv,equirect_vert:Nv,equirect_frag:Uv,linedashed_vert:kv,linedashed_frag:Ov,meshbasic_vert:Bv,meshbasic_frag:Vv,meshlambert_vert:Gv,meshlambert_frag:Hv,meshmatcap_vert:qv,meshmatcap_frag:Wv,meshnormal_vert:Xv,meshnormal_frag:Kv,meshphong_vert:jv,meshphong_frag:Yv,meshphysical_vert:$v,meshphysical_frag:Zv,meshtoon_vert:Jv,meshtoon_frag:Qv,points_vert:eg,points_frag:tg,shadow_vert:ng,shadow_frag:ig,sprite_vert:og,sprite_frag:rg},me={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},wi={basic:{uniforms:En([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:En([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:En([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:En([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:En([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ge(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:En([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:En([me.points,me.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:En([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:En([me.common,me.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:En([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:En([me.sprite,me.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:En([me.common,me.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:En([me.lights,me.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};wi.physical={uniforms:En([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};const Ia={r:0,b:0,g:0},Do=new zn,sg=new We;function ag(n,e,t,i,o,r,s){const a=new Ge(0);let c=r===!0?0:1,l,u,f=null,d=0,h=null;function v(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function g(_){let x=!1;const T=v(_);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,x){const T=v(x);T&&(T.isCubeTexture||T.mapping===fc)?(u===void 0&&(u=new vt(new So(1,1,1),new ht({name:"BackgroundCubeMaterial",uniforms:Kr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(u)),Do.copy(x.backgroundRotation),Do.x*=-1,Do.y*=-1,Do.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Do.y*=-1,Do.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Do)),u.material.toneMapped=ut.getTransfer(T.colorSpace)!==gt,(f!==T||d!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=T,d=T.version,h=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new vt(new tn(2,2),new ht({name:"BackgroundMaterial",uniforms:Kr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ut.getTransfer(T.colorSpace)!==gt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,d=T.version,h=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(Ia,Zf(n)),i.buffers.color.setClear(Ia.r,Ia.g,Ia.b,x,s)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:g,addToRenderList:m,dispose:y}}function cg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},o=d(null);let r=o,s=!1;function a(M,C,L,z,I){let V=!1;const k=f(z,L,C);r!==k&&(r=k,l(r.object)),V=h(M,z,L,I),V&&v(M,z,L,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(V||s)&&(s=!1,x(M,C,L,z),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,C,L){const z=L.wireframe===!0;let I=i[M.id];I===void 0&&(I={},i[M.id]=I);let V=I[C.id];V===void 0&&(V={},I[C.id]=V);let k=V[z];return k===void 0&&(k=d(c()),V[z]=k),k}function d(M){const C=[],L=[],z=[];for(let I=0;I<t;I++)C[I]=0,L[I]=0,z[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:z,object:M,attributes:{},index:null}}function h(M,C,L,z){const I=r.attributes,V=C.attributes;let k=0;const Y=L.getAttributes();for(const G in Y)if(Y[G].location>=0){const le=I[G];let xe=V[G];if(xe===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(xe=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(xe=M.instanceColor)),le===void 0||le.attribute!==xe||xe&&le.data!==xe.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function v(M,C,L,z){const I={},V=C.attributes;let k=0;const Y=L.getAttributes();for(const G in Y)if(Y[G].location>=0){let le=V[G];le===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(le=M.instanceColor));const xe={};xe.attribute=le,le&&le.data&&(xe.data=le.data),I[G]=xe,k++}r.attributes=I,r.attributesNum=k,r.index=z}function g(){const M=r.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){const L=r.newAttributes,z=r.enabledAttributes,I=r.attributeDivisors;L[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),I[M]!==C&&(n.vertexAttribDivisor(M,C),I[M]=C)}function y(){const M=r.newAttributes,C=r.enabledAttributes;for(let L=0,z=C.length;L<z;L++)C[L]!==M[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function _(M,C,L,z,I,V,k){k===!0?n.vertexAttribIPointer(M,C,L,I,V):n.vertexAttribPointer(M,C,L,z,I,V)}function x(M,C,L,z){g();const I=z.attributes,V=L.getAttributes(),k=C.defaultAttributeValues;for(const Y in V){const G=V[Y];if(G.location>=0){let oe=I[Y];if(oe===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(oe=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(oe=M.instanceColor)),oe!==void 0){const le=oe.normalized,xe=oe.itemSize,Fe=e.get(oe);if(Fe===void 0)continue;const Ce=Fe.buffer,W=Fe.type,ae=Fe.bytesPerElement,Me=W===n.INT||W===n.UNSIGNED_INT||oe.gpuType===Eu;if(oe.isInterleavedBufferAttribute){const he=oe.data,Pe=he.stride,Xe=oe.offset;if(he.isInstancedInterleavedBuffer){for(let Le=0;Le<G.locationSize;Le++)p(G.location+Le,he.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<G.locationSize;Le++)m(G.location+Le);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let Le=0;Le<G.locationSize;Le++)_(G.location+Le,xe/G.locationSize,W,le,Pe*ae,(Xe+xe/G.locationSize*Le)*ae,Me)}else{if(oe.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)p(G.location+he,oe.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ce);for(let he=0;he<G.locationSize;he++)_(G.location+he,xe/G.locationSize,W,le,xe*ae,xe/G.locationSize*he*ae,Me)}}else if(k!==void 0){const le=k[Y];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(G.location,le);break;case 3:n.vertexAttrib3fv(G.location,le);break;case 4:n.vertexAttrib4fv(G.location,le);break;default:n.vertexAttrib1fv(G.location,le)}}}}y()}function T(){A();for(const M in i){const C=i[M];for(const L in C){const z=C[L];for(const I in z)u(z[I].object),delete z[I];delete C[L]}delete i[M]}}function b(M){if(i[M.id]===void 0)return;const C=i[M.id];for(const L in C){const z=C[L];for(const I in z)u(z[I].object),delete z[I];delete C[L]}delete i[M.id]}function S(M){for(const C in i){const L=i[C];if(L[M.id]===void 0)continue;const z=L[M.id];for(const I in z)u(z[I].object),delete z[I];delete L[M.id]}}function A(){w(),s=!0,r!==o&&(r=o,l(r.object))}function w(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function lg(n,e,t){let i;function o(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function s(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let v=0;v<f;v++)h+=u[v];t.update(h,i,1)}function c(l,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let v=0;v<l.length;v++)s(l[v],u[v],d[v]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let v=0;for(let g=0;g<f;g++)v+=u[g]*d[g];t.update(v,i,1)}}this.setMode=o,this.render=r,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ug(n,e,t,i){let o;function r(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");o=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function s(S){return!(S!==pi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const A=S===Ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Yi&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Ti&&!A)}function c(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:h,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function hg(n){const e=this;let t=null,i=0,o=!1,r=!1;const s=new Fi,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||o;return o=d,i=f.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const v=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!o||v===null||v.length===0||r&&!m)r?u(null):l();else{const y=r?0:i,_=y*4;let x=p.clippingState||null;c.value=x,x=u(v,d,_,h);for(let T=0;T!==_;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,v){const g=f!==null?f.length:0;let m=null;if(g!==0){if(m=c.value,v!==!0||m===null){const p=h+g*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,x=h;_!==g;++_,x+=4)s.copy(f[_]).applyMatrix4(y,a),s.normal.toArray(m,x),m[x+3]=s.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function fg(n){let e=new WeakMap;function t(s,a){return a===Pl?s.mapping=Hr:a===Dl&&(s.mapping=qr),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===Pl||a===Dl)if(e.has(s)){const c=e.get(s).texture;return t(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const l=new su(c.height);return l.fromEquirectangularTexture(n,s),e.set(s,l),s.addEventListener("dispose",o),t(l.texture,s.mapping)}else return null}}return s}function o(s){const a=s.target;a.removeEventListener("dispose",o);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const Er=4,zh=[.125,.215,.35,.446,.526,.582],ko=20,$c=new d0,Lh=new Ge;let Zc=null,Jc=0,Qc=0,el=!1;const No=(1+Math.sqrt(5))/2,mr=1/No,Ih=[new D(-No,mr,0),new D(No,mr,0),new D(-mr,0,No),new D(mr,0,No),new D(0,No,-mr),new D(0,No,mr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],dg=new D;class Fh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100,r={}){const{size:s=256,position:a=dg}=r;Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,o,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zc,Jc,Qc),this._renderer.xr.enabled=el,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zc=this._renderer.getRenderTarget(),Jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Ei,format:pi,colorSpace:Wr,depthBuffer:!1},o=Nh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nh(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pg(r)),this._blurMaterial=mg(r,e,t)}return o}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,$c)}_sceneToCubeUV(e,t,i,o,r){const c=new gn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Lh),f.toneMapping=yo,f.autoClear=!1;const v=new pc({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new vt(new So,v);let m=!1;const p=e.background;p?p.isColor&&(v.color.copy(p),e.background=null,m=!0):(v.color.copy(Lh),m=!0);for(let y=0;y<6;y++){const _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));const x=this._cubeSize;Fa(o,_*x,y>2?x:0,x,x),f.setRenderTarget(o),m&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===Hr||e.mapping===qr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());const r=o?this._cubemapMaterial:this._equirectMaterial,s=new vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Fa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,$c)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let r=1;r<o;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ih[(o-r-1)%Ih.length];this._blur(e,r-1,r,s,a)}t.autoClear=i}_blur(e,t,i,o,r){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,o,"latitudinal",r),this._halfBlur(s,e,i,i,o,"longitudinal",r)}_halfBlur(e,t,i,o,r,s,a){const c=this._renderer,l=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new vt(this._lodPlanes[o],l),d=l.uniforms,h=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*ko-1),g=r/v,m=isFinite(r)?1+Math.floor(u*g):ko;m>ko&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ko}`);const p=[];let y=0;for(let S=0;S<ko;++S){const A=S/g,w=Math.exp(-A*A/2);p.push(w),S===0?y+=w:S<m&&(y+=2*w)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=s==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=v,d.mipInt.value=_-i;const x=this._sizeLods[o],T=3*x*(o>_-Er?o-_+Er:0),b=4*(this._cubeSize-x);Fa(t,T,b,3*x,2*x),c.setRenderTarget(t),c.render(f,$c)}}function pg(n){const e=[],t=[],i=[];let o=n;const r=n-Er+1+zh.length;for(let s=0;s<r;s++){const a=Math.pow(2,o);t.push(a);let c=1/a;s>n-Er?c=zh[s-n+Er-1]:s===0&&(c=0),i.push(c);const l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,v=6,g=3,m=2,p=1,y=new Float32Array(g*v*h),_=new Float32Array(m*v*h),x=new Float32Array(p*v*h);for(let b=0;b<h;b++){const S=b%3*2/3-1,A=b>2?0:-1,w=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];y.set(w,g*v*b),_.set(d,m*v*b);const M=[b,b,b,b,b,b];x.set(M,p*v*b)}const T=new rt;T.setAttribute("position",new yn(y,g)),T.setAttribute("uv",new yn(_,m)),T.setAttribute("faceIndex",new yn(x,p)),e.push(T),o>Er&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nh(n,e,t){const i=new It(n,e,t);return i.texture.mapping=fc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function mg(n,e,t){const i=new Float32Array(ko),o=new D(0,1,0);return new ht({name:"SphericalGaussianBlur",defines:{n:ko,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Uh(){return new ht({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function kh(){return new ht({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function vg(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Pl||c===Dl,u=c===Hr||c===qr;if(l||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Fh(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return l&&h&&h.height>0||u&&h&&o(h)?(t===null&&(t=new Fh(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function o(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function gg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const o=t(i);return o===null&&ja("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function xg(n,e,t,i){const o={},r=new WeakMap;function s(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",s),delete o[d.id];const h=r.get(d);h&&(e.remove(h),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return o[d.id]===!0||(d.addEventListener("dispose",s),o[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const h in d)e.update(d[h],n.ARRAY_BUFFER)}function l(f){const d=[],h=f.index,v=f.attributes.position;let g=0;if(h!==null){const y=h.array;g=h.version;for(let _=0,x=y.length;_<x;_+=3){const T=y[_+0],b=y[_+1],S=y[_+2];d.push(T,b,b,S,S,T)}}else if(v!==void 0){const y=v.array;g=v.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const T=_+0,b=_+1,S=_+2;d.push(T,b,b,S,S,T)}}else return;const m=new(Wf(d)?$f:Yf)(d,1);m.version=g;const p=r.get(f);p&&e.remove(p),r.set(f,m)}function u(f){const d=r.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function yg(n,e,t){let i;function o(d){i=d}let r,s;function a(d){r=d.type,s=d.bytesPerElement}function c(d,h){n.drawElements(i,h,r,d*s),t.update(h,i,1)}function l(d,h,v){v!==0&&(n.drawElementsInstanced(i,h,r,d*s,v),t.update(h,i,v))}function u(d,h,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,v);let m=0;for(let p=0;p<v;p++)m+=h[p];t.update(m,i,1)}function f(d,h,v,g){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/s,h[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,r,d,0,g,0,v);let p=0;for(let y=0;y<v;y++)p+=h[y]*g[y];t.update(p,i,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function _g(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,a){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function bg(n,e,t){const i=new WeakMap,o=new ft;function r(s,a,c){const l=s.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let w=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;h===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let x=a.attributes.position.count*_,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const b=new Float32Array(x*T*4*f),S=new Xf(b,x,T,f);S.type=Ti,S.needsUpdate=!0;const A=_*4;for(let M=0;M<f;M++){const C=m[M],L=p[M],z=y[M],I=x*T*4*M;for(let V=0;V<C.count;V++){const k=V*A;h===!0&&(o.fromBufferAttribute(C,V),b[I+k+0]=o.x,b[I+k+1]=o.y,b[I+k+2]=o.z,b[I+k+3]=0),v===!0&&(o.fromBufferAttribute(L,V),b[I+k+4]=o.x,b[I+k+5]=o.y,b[I+k+6]=o.z,b[I+k+7]=0),g===!0&&(o.fromBufferAttribute(z,V),b[I+k+8]=o.x,b[I+k+9]=o.y,b[I+k+10]=o.z,b[I+k+11]=z.itemSize===4?o.w:1)}}d={count:f,texture:S,size:new ie(x,T)},i.set(a,d),a.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let g=0;g<l.length;g++)h+=l[g];const v=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function wg(n,e,t,i){let o=new WeakMap;function r(c){const l=i.render.frame,u=c.geometry,f=e.get(c,u);if(o.get(f)!==l&&(e.update(f),o.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;o.get(d)!==l&&(d.update(),o.set(d,l))}return f}function s(){o=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:s}}const g0=new ln,Oh=new mc(1,1),x0=new Xf,y0=new Kf,_0=new Jf,Bh=[],Vh=[],Gh=new Float32Array(16),Hh=new Float32Array(9),qh=new Float32Array(4);function is(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let r=Bh[o];if(r===void 0&&(r=new Float32Array(o),Bh[o]=r),e!==0){i.toArray(r,0);for(let s=1,a=0;s!==e;++s)a+=t,n[s].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function yc(n,e){let t=Vh[e];t===void 0&&(t=new Int32Array(e),Vh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function Tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function Eg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function Ag(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;qh.set(i),n.uniformMatrix2fv(this.addr,!1,qh),$t(t,i)}}function Rg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Hh.set(i),n.uniformMatrix3fv(this.addr,!1,Hh),$t(t,i)}}function Cg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Yt(t,i))return;Gh.set(i),n.uniformMatrix4fv(this.addr,!1,Gh),$t(t,i)}}function Pg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function zg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function Lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function Ig(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function Ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function Ug(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function kg(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);let r;this.type===n.SAMPLER_2D_SHADOW?(Oh.compareFunction=zu,r=Oh):r=g0,t.setTexture2D(e||r,o)}function Og(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||y0,o)}function Bg(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||_0,o)}function Vg(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||x0,o)}function Gg(n){switch(n){case 5126:return Mg;case 35664:return Sg;case 35665:return Tg;case 35666:return Eg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Dg;case 35668:case 35672:return zg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Fg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Hg(n,e){n.uniform1fv(this.addr,e)}function qg(n,e){const t=is(e,this.size,2);n.uniform2fv(this.addr,t)}function Wg(n,e){const t=is(e,this.size,3);n.uniform3fv(this.addr,t)}function Xg(n,e){const t=is(e,this.size,4);n.uniform4fv(this.addr,t)}function Kg(n,e){const t=is(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jg(n,e){const t=is(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yg(n,e){const t=is(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $g(n,e){n.uniform1iv(this.addr,e)}function Zg(n,e){n.uniform2iv(this.addr,e)}function Jg(n,e){n.uniform3iv(this.addr,e)}function Qg(n,e){n.uniform4iv(this.addr,e)}function e2(n,e){n.uniform1uiv(this.addr,e)}function t2(n,e){n.uniform2uiv(this.addr,e)}function n2(n,e){n.uniform3uiv(this.addr,e)}function i2(n,e){n.uniform4uiv(this.addr,e)}function o2(n,e,t){const i=this.cache,o=e.length,r=yc(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture2D(e[s]||g0,r[s])}function r2(n,e,t){const i=this.cache,o=e.length,r=yc(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture3D(e[s]||y0,r[s])}function s2(n,e,t){const i=this.cache,o=e.length,r=yc(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTextureCube(e[s]||_0,r[s])}function a2(n,e,t){const i=this.cache,o=e.length,r=yc(t,o);Yt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let s=0;s!==o;++s)t.setTexture2DArray(e[s]||x0,r[s])}function c2(n){switch(n){case 5126:return Hg;case 35664:return qg;case 35665:return Wg;case 35666:return Xg;case 35674:return Kg;case 35675:return jg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Jg;case 35669:case 35673:return Qg;case 5125:return e2;case 36294:return t2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return a2}}class l2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}}class u2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c2(t.type)}}class h2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let r=0,s=o.length;r!==s;++r){const a=o[r];a.setValue(e,t[a.id],i)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function Wh(n,e){n.seq.push(e),n.map[e.id]=e}function f2(n,e,t){const i=n.name,o=i.length;for(tl.lastIndex=0;;){const r=tl.exec(i),s=tl.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&s+2===o){Wh(t,l===void 0?new l2(a,n,e):new u2(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new h2(a),Wh(t,f)),t=f}}}class Ya{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const r=e.getActiveUniform(t,o),s=e.getUniformLocation(t,r.name);f2(r,s,this)}}setValue(e,t,i,o){const r=this.map[t];r!==void 0&&r.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let r=0,s=t.length;r!==s;++r){const a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,r=e.length;o!==r;++o){const s=e[o];s.id in t&&i.push(s)}return i}}function Xh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const d2=37297;let p2=0;function m2(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=o;s<r;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${t[s]}`)}return i.join(`
`)}const Kh=new qe;function v2(n){ut._getMatrix(Kh,ut.workingColorSpace,n);const e=`mat3( ${Kh.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(n)){case Ja:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(i&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const s=parseInt(r[1]);return t.toUpperCase()+`

`+o+`

`+m2(n.getShaderSource(e),s)}else return o}function g2(n,e){const t=v2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x2(n,e){let t;switch(e){case Td:t="Linear";break;case Ed:t="Reinhard";break;case Ad:t="Cineon";break;case Rd:t="ACESFilmic";break;case Pd:t="AgX";break;case Dd:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Na=new D;function y2(){ut.getLuminanceCoefficients(Na);const n=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function b2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function w2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const r=n.getActiveAttrib(e,o),s=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:a}}return t}function Ls(n){return n!==""}function Yh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $h(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M2=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(n){return n.replace(M2,T2)}const S2=new Map;function T2(n,e){let t=Ye[e];if(t===void 0){const i=S2.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fu(t)}const E2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(n){return n.replace(E2,A2)}function A2(n,e,t,i){let o="";for(let r=parseInt(e);r<parseInt(t);r++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return o}function Jh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function R2(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Lf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ad?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function C2(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hr:case qr:e="ENVMAP_TYPE_CUBE";break;case fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P2(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qr:e="ENVMAP_MODE_REFRACTION";break}return e}function D2(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case If:e="ENVMAP_BLENDING_MULTIPLY";break;case Md:e="ENVMAP_BLENDING_MIX";break;case Sd:e="ENVMAP_BLENDING_ADD";break}return e}function z2(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function L2(n,e,t,i){const o=n.getContext(),r=t.defines;let s=t.vertexShader,a=t.fragmentShader;const c=R2(t),l=C2(t),u=P2(t),f=D2(t),d=z2(t),h=_2(t),v=b2(r),g=o.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ls).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ls).join(`
`),p.length>0&&(p+=`
`)):(m=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),p=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yo?"#define TONE_MAPPING":"",t.toneMapping!==yo?Ye.tonemapping_pars_fragment:"",t.toneMapping!==yo?x2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,g2("linearToOutputTexel",t.outputColorSpace),y2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),s=fu(s),s=Yh(s,t),s=$h(s,t),a=fu(a),a=Yh(a,t),a=$h(a,t),s=Zh(s),a=Zh(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=y+m+s,x=y+p+a,T=Xh(o,o.VERTEX_SHADER,_),b=Xh(o,o.FRAGMENT_SHADER,x);o.attachShader(g,T),o.attachShader(g,b),t.index0AttributeName!==void 0?o.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(g,0,"position"),o.linkProgram(g);function S(C){if(n.debug.checkShaderErrors){const L=o.getProgramInfoLog(g).trim(),z=o.getShaderInfoLog(T).trim(),I=o.getShaderInfoLog(b).trim();let V=!0,k=!0;if(o.getProgramParameter(g,o.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,g,T,b);else{const Y=jh(o,T,"vertex"),G=jh(o,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(g,o.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+Y+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(z===""||I==="")&&(k=!1);k&&(C.diagnostics={runnable:V,programLog:L,vertexShader:{log:z,prefix:m},fragmentShader:{log:I,prefix:p}})}o.deleteShader(T),o.deleteShader(b),A=new Ya(o,g),w=w2(o,g)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=o.getProgramParameter(g,d2)),M},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=p2++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=b,this}let I2=0;class F2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(o)===!1&&(s.add(o),o.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new N2(e),t.set(e,i)),i}}class N2{constructor(e){this.id=I2++,this.code=e,this.usedTimes=0}}function U2(n,e,t,i,o,r,s){const a=new Nu,c=new F2,l=new Set,u=[],f=o.logarithmicDepthBuffer,d=o.vertexTextures;let h=o.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,C,L,z){const I=L.fog,V=z.geometry,k=w.isMeshStandardMaterial?L.environment:null,Y=(w.isMeshStandardMaterial?t:e).get(w.envMap||k),G=Y&&Y.mapping===fc?Y.image.height:null,oe=v[w.type];w.precision!==null&&(h=o.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));const le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=le!==void 0?le.length:0;let Fe=0;V.morphAttributes.position!==void 0&&(Fe=1),V.morphAttributes.normal!==void 0&&(Fe=2),V.morphAttributes.color!==void 0&&(Fe=3);let Ce,W,ae,Me;if(oe){const st=wi[oe];Ce=st.vertexShader,W=st.fragmentShader}else Ce=w.vertexShader,W=w.fragmentShader,c.update(w),ae=c.getVertexShaderID(w),Me=c.getFragmentShaderID(w);const he=n.getRenderTarget(),Pe=n.state.buffers.depth.getReversed(),Xe=z.isInstancedMesh===!0,Le=z.isBatchedMesh===!0,tt=!!w.map,nt=!!w.matcap,Ze=!!Y,F=!!w.aoMap,St=!!w.lightMap,Q=!!w.bumpMap,ee=!!w.normalMap,$=!!w.displacementMap,de=!!w.emissiveMap,Z=!!w.metalnessMap,P=!!w.roughnessMap,E=w.anisotropy>0,O=w.clearcoat>0,X=w.dispersion>0,J=w.iridescence>0,j=w.sheen>0,Se=w.transmission>0,ue=E&&!!w.anisotropyMap,be=O&&!!w.clearcoatMap,Ke=O&&!!w.clearcoatNormalMap,re=O&&!!w.clearcoatRoughnessMap,pe=J&&!!w.iridescenceMap,Re=J&&!!w.iridescenceThicknessMap,De=j&&!!w.sheenColorMap,we=j&&!!w.sheenRoughnessMap,je=!!w.specularMap,He=!!w.specularColorMap,Je=!!w.specularIntensityMap,N=Se&&!!w.transmissionMap,ve=Se&&!!w.thicknessMap,K=!!w.gradientMap,te=!!w.alphaMap,ye=w.alphaTest>0,fe=!!w.alphaHash,Oe=!!w.extensions;let xt=yo;w.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(xt=n.toneMapping);const Wt={shaderID:oe,shaderType:w.type,shaderName:w.name,vertexShader:Ce,fragmentShader:W,defines:w.defines,customVertexShaderID:ae,customFragmentShaderID:Me,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:Le,batchingColor:Le&&z._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&z.instanceColor!==null,instancingMorph:Xe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Wr,alphaToCoverage:!!w.alphaToCoverage,map:tt,matcap:nt,envMap:Ze,envMapMode:Ze&&Y.mapping,envMapCubeUVHeight:G,aoMap:F,lightMap:St,bumpMap:Q,normalMap:ee,displacementMap:d&&$,emissiveMap:de,normalMapObjectSpace:ee&&w.normalMapType===Nd,normalMapTangentSpace:ee&&w.normalMapType===Fd,metalnessMap:Z,roughnessMap:P,anisotropy:E,anisotropyMap:ue,clearcoat:O,clearcoatMap:be,clearcoatNormalMap:Ke,clearcoatRoughnessMap:re,dispersion:X,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:j,sheenColorMap:De,sheenRoughnessMap:we,specularMap:je,specularColorMap:He,specularIntensityMap:Je,transmission:Se,transmissionMap:N,thicknessMap:ve,gradientMap:K,opaque:w.transparent===!1&&w.blending===Fr&&w.alphaToCoverage===!1,alphaMap:te,alphaTest:ye,alphaHash:fe,combine:w.combine,mapUv:tt&&g(w.map.channel),aoMapUv:F&&g(w.aoMap.channel),lightMapUv:St&&g(w.lightMap.channel),bumpMapUv:Q&&g(w.bumpMap.channel),normalMapUv:ee&&g(w.normalMap.channel),displacementMapUv:$&&g(w.displacementMap.channel),emissiveMapUv:de&&g(w.emissiveMap.channel),metalnessMapUv:Z&&g(w.metalnessMap.channel),roughnessMapUv:P&&g(w.roughnessMap.channel),anisotropyMapUv:ue&&g(w.anisotropyMap.channel),clearcoatMapUv:be&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:De&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(w.sheenRoughnessMap.channel),specularMapUv:je&&g(w.specularMap.channel),specularColorMapUv:He&&g(w.specularColorMap.channel),specularIntensityMapUv:Je&&g(w.specularIntensityMap.channel),transmissionMapUv:N&&g(w.transmissionMap.channel),thicknessMapUv:ve&&g(w.thicknessMap.channel),alphaMapUv:te&&g(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ee||E),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(tt||te),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Pe,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:tt&&w.map.isVideoTexture===!0&&ut.getTransfer(w.map.colorSpace)===gt,decodeVideoTextureEmissive:de&&w.emissiveMap.isVideoTexture===!0&&ut.getTransfer(w.emissiveMap.colorSpace)===gt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rt,flipSided:w.side===en,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Oe&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&w.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){const M=v[w.type];let C;if(M){const L=wi[M];C=Dp.clone(L.uniforms)}else C=w.uniforms;return C}function T(w,M){let C;for(let L=0,z=u.length;L<z;L++){const I=u[L];if(I.cacheKey===M){C=I,++C.usedTimes;break}}return C===void 0&&(C=new L2(n,M,w,r),u.push(C)),C}function b(w){if(--w.usedTimes===0){const M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function S(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:S,programs:u,dispose:A}}function k2(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function i(s){n.delete(s)}function o(s,a,c){n.get(s)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:o,dispose:r}}function O2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ef(){const n=[];let e=0;const t=[],i=[],o=[];function r(){e=0,t.length=0,i.length=0,o.length=0}function s(f,d,h,v,g,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function a(f,d,h,v,g,m){const p=s(f,d,h,v,g,m);h.transmission>0?i.push(p):h.transparent===!0?o.push(p):t.push(p)}function c(f,d,h,v,g,m){const p=s(f,d,h,v,g,m);h.transmission>0?i.unshift(p):h.transparent===!0?o.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||O2),i.length>1&&i.sort(d||Qh),o.length>1&&o.sort(d||Qh)}function u(){for(let f=e,d=n.length;f<d;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:o,init:r,push:a,unshift:c,finish:u,sort:l}}function B2(){let n=new WeakMap;function e(i,o){const r=n.get(i);let s;return r===void 0?(s=new ef,n.set(i,[s])):o>=r.length?(s=new ef,r.push(s)):s=r[o],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function V2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ge};break;case"SpotLight":t={position:new D,direction:new D,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function G2(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let H2=0;function q2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function W2(n){const e=new V2,t=G2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);const o=new D,r=new We,s=new We;function a(l){let u=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let h=0,v=0,g=0,m=0,p=0,y=0,_=0,x=0,T=0,b=0,S=0;l.sort(q2);for(let w=0,M=l.length;w<M;w++){const C=l[w],L=C.color,z=C.intensity,I=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=L.r*z,f+=L.g*z,d+=L.b*z;else if(C.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(C.sh.coefficients[k],z);S++}else if(C.isDirectionalLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.directionalShadow[h]=G,i.directionalShadowMap[h]=V,i.directionalShadowMatrix[h]=C.shadow.matrix,y++}i.directional[h]=k,h++}else if(C.isSpotLight){const k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(L).multiplyScalar(z),k.distance=I,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[g]=k;const Y=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,Y.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[g]=Y.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=V,x++}g++}else if(C.isRectAreaLight){const k=e.get(C);k.color.copy(L).multiplyScalar(z),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=k,m++}else if(C.isPointLight){const k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){const Y=C.shadow,G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,i.pointShadow[v]=G,i.pointShadowMap[v]=V,i.pointShadowMatrix[v]=C.shadow.matrix,_++}i.point[v]=k,v++}else if(C.isHemisphereLight){const k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(z),k.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[p]=k,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const A=i.hash;(A.directionalLength!==h||A.pointLength!==v||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==_||A.numSpotShadows!==x||A.numSpotMaps!==T||A.numLightProbes!==S)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+T-b,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,A.directionalLength=h,A.pointLength=v,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=_,A.numSpotShadows=x,A.numSpotMaps=T,A.numLightProbes=S,i.version=H2++)}function c(l,u){let f=0,d=0,h=0,v=0,g=0;const m=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const _=l[p];if(_.isDirectionalLight){const x=i.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(m),f++}else if(_.isSpotLight){const x=i.spot[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),o.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(m),h++}else if(_.isRectAreaLight){const x=i.rectArea[v];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),s.identity(),r.copy(_.matrixWorld),r.premultiply(m),s.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(s),x.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){const x=i.hemi[g];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function tf(n){const e=new W2(n),t=[],i=[];function o(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function s(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:s}}function X2(n){let e=new WeakMap;function t(o,r=0){const s=e.get(o);let a;return s===void 0?(a=new tf(n),e.set(o,[a])):r>=s.length?(a=new tf(n),s.push(a)):a=s[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const K2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j2=`uniform sampler2D shadow_pass;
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
}`;function Y2(n,e,t){let i=new es;const o=new ie,r=new ie,s=new ft,a=new ym({depthPacking:Id}),c=new _m,l={},u=t.maxTextureSize,f={[ji]:en,[en]:ji,[Rt]:Rt},d=new ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:K2,fragmentShader:j2}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const v=new rt;v.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new vt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lf;let p=this.type;this.render=function(b,S,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const w=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(qi),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const z=p!==Li&&this.type===Li,I=p===Li&&this.type!==Li;for(let V=0,k=b.length;V<k;V++){const Y=b[V],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const oe=G.getFrameExtents();if(o.multiply(oe),r.copy(G.mapSize),(o.x>u||o.y>u)&&(o.x>u&&(r.x=Math.floor(u/oe.x),o.x=r.x*oe.x,G.mapSize.x=r.x),o.y>u&&(r.y=Math.floor(u/oe.y),o.y=r.y*oe.y,G.mapSize.y=r.y)),G.map===null||z===!0||I===!0){const xe=this.type!==Li?{minFilter:Kn,magFilter:Kn}:{};G.map!==null&&G.map.dispose(),G.map=new It(o.x,o.y,xe),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const le=G.getViewportCount();for(let xe=0;xe<le;xe++){const Fe=G.getViewport(xe);s.set(r.x*Fe.x,r.y*Fe.y,r.x*Fe.z,r.y*Fe.w),L.viewport(s),G.updateMatrices(Y,xe),i=G.getFrustum(),x(S,A,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Li&&y(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,C)};function y(b,S){const A=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,h.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new It(o.x,o.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(S,null,A,d,g,null),h.uniforms.shadow_pass.value=b.mapPass.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(S,null,A,h,g,null)}function _(b,S,A,w){let M=null;const C=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const L=M.uuid,z=S.uuid;let I=l[L];I===void 0&&(I={},l[L]=I);let V=I[z];V===void 0&&(V=M.clone(),I[z]=V,S.addEventListener("dispose",T)),M=V}if(M.visible=S.visible,M.wireframe=S.wireframe,w===Li?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:f[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=n.properties.get(M);L.light=A}return M}function x(b,S,A,w,M){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Li)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const z=e.update(b),I=b.material;if(Array.isArray(I)){const V=z.groups;for(let k=0,Y=V.length;k<Y;k++){const G=V[k],oe=I[G.materialIndex];if(oe&&oe.visible){const le=_(b,oe,w,M);b.onBeforeShadow(n,b,S,A,z,le,G),n.renderBufferDirect(A,null,z,le,b,G),b.onAfterShadow(n,b,S,A,z,le,G)}}}else if(I.visible){const V=_(b,I,w,M);b.onBeforeShadow(n,b,S,A,z,V,null),n.renderBufferDirect(A,null,z,V,b,null),b.onAfterShadow(n,b,S,A,z,V,null)}}const L=b.children;for(let z=0,I=L.length;z<I;z++)x(L[z],S,A,w,M)}function T(b){b.target.removeEventListener("dispose",T);for(const A in l){const w=l[A],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const $2={[Ml]:Sl,[Tl]:Rl,[El]:Cl,[Gr]:Al,[Sl]:Ml,[Rl]:Tl,[Cl]:El,[Al]:Gr};function Z2(n,e){function t(){let N=!1;const ve=new ft;let K=null;const te=new ft(0,0,0,0);return{setMask:function(ye){K!==ye&&!N&&(n.colorMask(ye,ye,ye,ye),K=ye)},setLocked:function(ye){N=ye},setClear:function(ye,fe,Oe,xt,Wt){Wt===!0&&(ye*=xt,fe*=xt,Oe*=xt),ve.set(ye,fe,Oe,xt),te.equals(ve)===!1&&(n.clearColor(ye,fe,Oe,xt),te.copy(ve))},reset:function(){N=!1,K=null,te.set(-1,0,0,0)}}}function i(){let N=!1,ve=!1,K=null,te=null,ye=null;return{setReversed:function(fe){if(ve!==fe){const Oe=e.get("EXT_clip_control");fe?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),ve=fe;const xt=ye;ye=null,this.setClear(xt)}},getReversed:function(){return ve},setTest:function(fe){fe?he(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(fe){K!==fe&&!N&&(n.depthMask(fe),K=fe)},setFunc:function(fe){if(ve&&(fe=$2[fe]),te!==fe){switch(fe){case Ml:n.depthFunc(n.NEVER);break;case Sl:n.depthFunc(n.ALWAYS);break;case Tl:n.depthFunc(n.LESS);break;case Gr:n.depthFunc(n.LEQUAL);break;case El:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case Rl:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=fe}},setLocked:function(fe){N=fe},setClear:function(fe){ye!==fe&&(ve&&(fe=1-fe),n.clearDepth(fe),ye=fe)},reset:function(){N=!1,K=null,te=null,ye=null,ve=!1}}}function o(){let N=!1,ve=null,K=null,te=null,ye=null,fe=null,Oe=null,xt=null,Wt=null;return{setTest:function(st){N||(st?he(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(st){ve!==st&&!N&&(n.stencilMask(st),ve=st)},setFunc:function(st,Ut,_n){(K!==st||te!==Ut||ye!==_n)&&(n.stencilFunc(st,Ut,_n),K=st,te=Ut,ye=_n)},setOp:function(st,Ut,_n){(fe!==st||Oe!==Ut||xt!==_n)&&(n.stencilOp(st,Ut,_n),fe=st,Oe=Ut,xt=_n)},setLocked:function(st){N=st},setClear:function(st){Wt!==st&&(n.clearStencil(st),Wt=st)},reset:function(){N=!1,ve=null,K=null,te=null,ye=null,fe=null,Oe=null,xt=null,Wt=null}}}const r=new t,s=new i,a=new o,c=new WeakMap,l=new WeakMap;let u={},f={},d=new WeakMap,h=[],v=null,g=!1,m=null,p=null,y=null,_=null,x=null,T=null,b=null,S=new Ge(0,0,0),A=0,w=!1,M=null,C=null,L=null,z=null,I=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Y=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=Y>=2);let oe=null,le={};const xe=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Ce=new ft().fromArray(xe),W=new ft().fromArray(Fe);function ae(N,ve,K,te){const ye=new Uint8Array(4),fe=n.createTexture();n.bindTexture(N,fe),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<K;Oe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(ve,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ve+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return fe}const Me={};Me[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),he(n.DEPTH_TEST),s.setFunc(Gr),Q(!1),ee(ju),he(n.CULL_FACE),F(qi);function he(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function Pe(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function Xe(N,ve){return f[N]!==ve?(n.bindFramebuffer(N,ve),f[N]=ve,N===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ve),N===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ve),!0):!1}function Le(N,ve){let K=h,te=!1;if(N){K=d.get(ve),K===void 0&&(K=[],d.set(ve,K));const ye=N.textures;if(K.length!==ye.length||K[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Oe=ye.length;fe<Oe;fe++)K[fe]=n.COLOR_ATTACHMENT0+fe;K.length=ye.length,te=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,te=!0);te&&n.drawBuffers(K)}function tt(N){return v!==N?(n.useProgram(N),v=N,!0):!1}const nt={[Uo]:n.FUNC_ADD,[cd]:n.FUNC_SUBTRACT,[ld]:n.FUNC_REVERSE_SUBTRACT};nt[ud]=n.MIN,nt[hd]=n.MAX;const Ze={[hc]:n.ZERO,[Wi]:n.ONE,[fd]:n.SRC_COLOR,[Za]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[vd]:n.DST_COLOR,[pd]:n.DST_ALPHA,[dd]:n.ONE_MINUS_SRC_COLOR,[wl]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[md]:n.ONE_MINUS_DST_ALPHA,[yd]:n.CONSTANT_COLOR,[_d]:n.ONE_MINUS_CONSTANT_COLOR,[bd]:n.CONSTANT_ALPHA,[wd]:n.ONE_MINUS_CONSTANT_ALPHA};function F(N,ve,K,te,ye,fe,Oe,xt,Wt,st){if(N===qi){g===!0&&(Pe(n.BLEND),g=!1);return}if(g===!1&&(he(n.BLEND),g=!0),N!==uc){if(N!==m||st!==w){if((p!==Uo||x!==Uo)&&(n.blendEquation(n.FUNC_ADD),p=Uo,x=Uo),st)switch(N){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ko:n.blendFunc(n.ONE,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $u:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ko:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Yu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $u:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,T=null,b=null,S.set(0,0,0),A=0,m=N,w=st}return}ye=ye||ve,fe=fe||K,Oe=Oe||te,(ve!==p||ye!==x)&&(n.blendEquationSeparate(nt[ve],nt[ye]),p=ve,x=ye),(K!==y||te!==_||fe!==T||Oe!==b)&&(n.blendFuncSeparate(Ze[K],Ze[te],Ze[fe],Ze[Oe]),y=K,_=te,T=fe,b=Oe),(xt.equals(S)===!1||Wt!==A)&&(n.blendColor(xt.r,xt.g,xt.b,Wt),S.copy(xt),A=Wt),m=N,w=!1}function St(N,ve){N.side===Rt?Pe(n.CULL_FACE):he(n.CULL_FACE);let K=N.side===en;ve&&(K=!K),Q(K),N.blending===Fr&&N.transparent===!1?F(qi):F(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);const te=N.stencilWrite;a.setTest(te),te&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),de(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(N){M!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),M=N)}function ee(N){N!==rd?(he(n.CULL_FACE),N!==C&&(N===ju?n.cullFace(n.BACK):N===sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),C=N}function $(N){N!==L&&(k&&n.lineWidth(N),L=N)}function de(N,ve,K){N?(he(n.POLYGON_OFFSET_FILL),(z!==ve||I!==K)&&(n.polygonOffset(ve,K),z=ve,I=K)):Pe(n.POLYGON_OFFSET_FILL)}function Z(N){N?he(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function P(N){N===void 0&&(N=n.TEXTURE0+V-1),oe!==N&&(n.activeTexture(N),oe=N)}function E(N,ve,K){K===void 0&&(oe===null?K=n.TEXTURE0+V-1:K=oe);let te=le[K];te===void 0&&(te={type:void 0,texture:void 0},le[K]=te),(te.type!==N||te.texture!==ve)&&(oe!==K&&(n.activeTexture(K),oe=K),n.bindTexture(N,ve||Me[N]),te.type=N,te.texture=ve)}function O(){const N=le[oe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function X(){try{n.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{n.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{n.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{n.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{n.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{n.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ke(){try{n.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{n.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{n.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{n.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function De(N){Ce.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Ce.copy(N))}function we(N){W.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),W.copy(N))}function je(N,ve){let K=l.get(ve);K===void 0&&(K=new WeakMap,l.set(ve,K));let te=K.get(N);te===void 0&&(te=n.getUniformBlockIndex(ve,N.name),K.set(N,te))}function He(N,ve){const te=l.get(ve).get(N);c.get(ve)!==te&&(n.uniformBlockBinding(ve,te,N.__bindingPointIndex),c.set(ve,te))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,le={},f={},d=new WeakMap,h=[],v=null,g=!1,m=null,p=null,y=null,_=null,x=null,T=null,b=null,S=new Ge(0,0,0),A=0,w=!1,M=null,C=null,L=null,z=null,I=null,Ce.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:he,disable:Pe,bindFramebuffer:Xe,drawBuffers:Le,useProgram:tt,setBlending:F,setMaterial:St,setFlipSided:Q,setCullFace:ee,setLineWidth:$,setPolygonOffset:de,setScissorTest:Z,activeTexture:P,bindTexture:E,unbindTexture:O,compressedTexImage2D:X,compressedTexImage3D:J,texImage2D:pe,texImage3D:Re,updateUBOMapping:je,uniformBlockBinding:He,texStorage2D:Ke,texStorage3D:re,texSubImage2D:j,texSubImage3D:Se,compressedTexSubImage2D:ue,compressedTexSubImage3D:be,scissor:De,viewport:we,reset:Je}}function J2(n,e,t,i,o,r,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,E){return h?new OffscreenCanvas(P,E):ec("canvas")}function g(P,E,O){let X=1;const J=Z(P);if((J.width>O||J.height>O)&&(X=O/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(X*J.width),Se=Math.floor(X*J.height);f===void 0&&(f=v(j,Se));const ue=E?v(j,Se):f;return ue.width=j,ue.height=Se,ue.getContext("2d").drawImage(P,0,0,j,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+j+"x"+Se+")."),ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(P,E,O,X,J=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=E;if(E===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8)),E===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),E===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8)),E===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),E===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),E===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),E===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),E===n.RGBA){const Se=J?Ja:ut.getTransfer(X);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=Se===gt?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(P,E){let O;return P?E===null||E===$i||E===Ws?O=n.DEPTH24_STENCIL8:E===Ti?O=n.DEPTH32F_STENCIL8:E===qs&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===Ws?O=n.DEPTH_COMPONENT24:E===Ti?O=n.DEPTH_COMPONENT32F:E===qs&&(O=n.DEPTH_COMPONENT16),O}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Kn&&P.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function b(P){const E=P.target;E.removeEventListener("dispose",b),A(E),E.isVideoTexture&&u.delete(E)}function S(P){const E=P.target;E.removeEventListener("dispose",S),M(E)}function A(P){const E=i.get(P);if(E.__webglInit===void 0)return;const O=P.source,X=d.get(O);if(X){const J=X[E.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(P),Object.keys(X).length===0&&d.delete(O)}i.remove(P)}function w(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const O=P.source,X=d.get(O);delete X[E.__cacheKey],s.memory.textures--}function M(P){const E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(E.__webglFramebuffer[X]))for(let J=0;J<E.__webglFramebuffer[X].length;J++)n.deleteFramebuffer(E.__webglFramebuffer[X][J]);else n.deleteFramebuffer(E.__webglFramebuffer[X]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[X])}else{if(Array.isArray(E.__webglFramebuffer))for(let X=0;X<E.__webglFramebuffer.length;X++)n.deleteFramebuffer(E.__webglFramebuffer[X]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let X=0;X<E.__webglColorRenderbuffer.length;X++)E.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[X]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const O=P.textures;for(let X=0,J=O.length;X<J;X++){const j=i.get(O[X]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),s.memory.textures--),i.remove(O[X])}i.remove(P)}let C=0;function L(){C=0}function z(){const P=C;return P>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures),C+=1,P}function I(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function V(P,E){const O=i.get(P);if(P.isVideoTexture&&$(P),P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){const X=P.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,P,E);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+E)}function k(P,E){const O=i.get(P);if(P.version>0&&O.__version!==P.version){W(O,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+E)}function Y(P,E){const O=i.get(P);if(P.version>0&&O.__version!==P.version){W(O,P,E);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+E)}function G(P,E){const O=i.get(P);if(P.version>0&&O.__version!==P.version){ae(O,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+E)}const oe={[wo]:n.REPEAT,[Bo]:n.CLAMP_TO_EDGE,[zl]:n.MIRRORED_REPEAT},le={[Kn]:n.NEAREST,[zd]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[Sc]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},xe={[Ud]:n.NEVER,[Hd]:n.ALWAYS,[kd]:n.LESS,[zu]:n.LEQUAL,[Od]:n.EQUAL,[Gd]:n.GEQUAL,[Bd]:n.GREATER,[Vd]:n.NOTEQUAL};function Fe(P,E){if(E.type===Ti&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===Sc||E.magFilter===ua||E.magFilter===Si||E.minFilter===Fn||E.minFilter===Sc||E.minFilter===ua||E.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,oe[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,oe[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,oe[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,xe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Kn||E.minFilter!==ua&&E.minFilter!==Si||E.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,o.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Ce(P,E){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",b));const X=E.source;let J=d.get(X);J===void 0&&(J={},d.set(X,J));const j=I(E);if(j!==P.__cacheKey){J[j]===void 0&&(J[j]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,O=!0),J[j].usedTimes++;const Se=J[P.__cacheKey];Se!==void 0&&(J[P.__cacheKey].usedTimes--,Se.usedTimes===0&&w(E)),P.__cacheKey=j,P.__webglTexture=J[j].texture}return O}function W(P,E,O){let X=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(X=n.TEXTURE_3D);const J=Ce(P,E),j=E.source;t.bindTexture(X,P.__webglTexture,n.TEXTURE0+O);const Se=i.get(j);if(j.version!==Se.__version||J===!0){t.activeTexture(n.TEXTURE0+O);const ue=ut.getPrimaries(ut.workingColorSpace),be=E.colorSpace===po?null:ut.getPrimaries(E.colorSpace),Ke=E.colorSpace===po||ue===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let re=g(E.image,!1,o.maxTextureSize);re=de(E,re);const pe=r.convert(E.format,E.colorSpace),Re=r.convert(E.type);let De=_(E.internalFormat,pe,Re,E.colorSpace,E.isVideoTexture);Fe(X,E);let we;const je=E.mipmaps,He=E.isVideoTexture!==!0,Je=Se.__version===void 0||J===!0,N=j.dataReady,ve=T(E,re);if(E.isDepthTexture)De=x(E.format===Ks,E.type),Je&&(He?t.texStorage2D(n.TEXTURE_2D,1,De,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,De,re.width,re.height,0,pe,Re,null));else if(E.isDataTexture)if(je.length>0){He&&Je&&t.texStorage2D(n.TEXTURE_2D,ve,De,je[0].width,je[0].height);for(let K=0,te=je.length;K<te;K++)we=je[K],He?N&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,we.width,we.height,pe,Re,we.data):t.texImage2D(n.TEXTURE_2D,K,De,we.width,we.height,0,pe,Re,we.data);E.generateMipmaps=!1}else He?(Je&&t.texStorage2D(n.TEXTURE_2D,ve,De,re.width,re.height),N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,pe,Re,re.data)):t.texImage2D(n.TEXTURE_2D,0,De,re.width,re.height,0,pe,Re,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){He&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,De,je[0].width,je[0].height,re.depth);for(let K=0,te=je.length;K<te;K++)if(we=je[K],E.format!==pi)if(pe!==null)if(He){if(N)if(E.layerUpdates.size>0){const ye=Dh(we.width,we.height,E.format,E.type);for(const fe of E.layerUpdates){const Oe=we.data.subarray(fe*ye/we.data.BYTES_PER_ELEMENT,(fe+1)*ye/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,fe,we.width,we.height,1,pe,Oe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,we.width,we.height,re.depth,pe,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,De,we.width,we.height,re.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?N&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,we.width,we.height,re.depth,pe,Re,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,De,we.width,we.height,re.depth,0,pe,Re,we.data)}else{He&&Je&&t.texStorage2D(n.TEXTURE_2D,ve,De,je[0].width,je[0].height);for(let K=0,te=je.length;K<te;K++)we=je[K],E.format!==pi?pe!==null?He?N&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,we.width,we.height,pe,we.data):t.compressedTexImage2D(n.TEXTURE_2D,K,De,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?N&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,we.width,we.height,pe,Re,we.data):t.texImage2D(n.TEXTURE_2D,K,De,we.width,we.height,0,pe,Re,we.data)}else if(E.isDataArrayTexture)if(He){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ve,De,re.width,re.height,re.depth),N)if(E.layerUpdates.size>0){const K=Dh(re.width,re.height,E.format,E.type);for(const te of E.layerUpdates){const ye=re.data.subarray(te*K/re.data.BYTES_PER_ELEMENT,(te+1)*K/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,re.width,re.height,1,pe,Re,ye)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,Re,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,De,re.width,re.height,re.depth,0,pe,Re,re.data);else if(E.isData3DTexture)He?(Je&&t.texStorage3D(n.TEXTURE_3D,ve,De,re.width,re.height,re.depth),N&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,Re,re.data)):t.texImage3D(n.TEXTURE_3D,0,De,re.width,re.height,re.depth,0,pe,Re,re.data);else if(E.isFramebufferTexture){if(Je)if(He)t.texStorage2D(n.TEXTURE_2D,ve,De,re.width,re.height);else{let K=re.width,te=re.height;for(let ye=0;ye<ve;ye++)t.texImage2D(n.TEXTURE_2D,ye,De,K,te,0,pe,Re,null),K>>=1,te>>=1}}else if(je.length>0){if(He&&Je){const K=Z(je[0]);t.texStorage2D(n.TEXTURE_2D,ve,De,K.width,K.height)}for(let K=0,te=je.length;K<te;K++)we=je[K],He?N&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,pe,Re,we):t.texImage2D(n.TEXTURE_2D,K,De,pe,Re,we);E.generateMipmaps=!1}else if(He){if(Je){const K=Z(re);t.texStorage2D(n.TEXTURE_2D,ve,De,K.width,K.height)}N&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,Re,re)}else t.texImage2D(n.TEXTURE_2D,0,De,pe,Re,re);m(E)&&p(X),Se.__version=j.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ae(P,E,O){if(E.image.length!==6)return;const X=Ce(P,E),J=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+O);const j=i.get(J);if(J.version!==j.__version||X===!0){t.activeTexture(n.TEXTURE0+O);const Se=ut.getPrimaries(ut.workingColorSpace),ue=E.colorSpace===po?null:ut.getPrimaries(E.colorSpace),be=E.colorSpace===po||Se===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const Ke=E.isCompressedTexture||E.image[0].isCompressedTexture,re=E.image[0]&&E.image[0].isDataTexture,pe=[];for(let te=0;te<6;te++)!Ke&&!re?pe[te]=g(E.image[te],!0,o.maxCubemapSize):pe[te]=re?E.image[te].image:E.image[te],pe[te]=de(E,pe[te]);const Re=pe[0],De=r.convert(E.format,E.colorSpace),we=r.convert(E.type),je=_(E.internalFormat,De,we,E.colorSpace),He=E.isVideoTexture!==!0,Je=j.__version===void 0||X===!0,N=J.dataReady;let ve=T(E,Re);Fe(n.TEXTURE_CUBE_MAP,E);let K;if(Ke){He&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,je,Re.width,Re.height);for(let te=0;te<6;te++){K=pe[te].mipmaps;for(let ye=0;ye<K.length;ye++){const fe=K[ye];E.format!==pi?De!==null?He?N&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,fe.width,fe.height,De,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,je,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,0,0,fe.width,fe.height,De,we,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye,je,fe.width,fe.height,0,De,we,fe.data)}}}else{if(K=E.mipmaps,He&&Je){K.length>0&&ve++;const te=Z(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,je,te.width,te.height)}for(let te=0;te<6;te++)if(re){He?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,pe[te].width,pe[te].height,De,we,pe[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,je,pe[te].width,pe[te].height,0,De,we,pe[te].data);for(let ye=0;ye<K.length;ye++){const Oe=K[ye].image[te].image;He?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,Oe.width,Oe.height,De,we,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,je,Oe.width,Oe.height,0,De,we,Oe.data)}}else{He?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,De,we,pe[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,je,De,we,pe[te]);for(let ye=0;ye<K.length;ye++){const fe=K[ye];He?N&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,0,0,De,we,fe.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ye+1,je,De,we,fe.image[te])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),j.__version=J.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Me(P,E,O,X,J,j){const Se=r.convert(O.format,O.colorSpace),ue=r.convert(O.type),be=_(O.internalFormat,Se,ue,O.colorSpace),Ke=i.get(E),re=i.get(O);if(re.__renderTarget=E,!Ke.__hasExternalTextures){const pe=Math.max(1,E.width>>j),Re=Math.max(1,E.height>>j);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,j,be,pe,Re,E.depth,0,Se,ue,null):t.texImage2D(J,j,be,pe,Re,0,Se,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,J,re.__webglTexture,0,Q(E)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,J,re.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(P,E,O){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const X=E.depthTexture,J=X&&X.isDepthTexture?X.type:null,j=x(E.stencilBuffer,J),Se=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Q(E);ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,j,E.width,E.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,P)}else{const X=E.textures;for(let J=0;J<X.length;J++){const j=X[J],Se=r.convert(j.format,j.colorSpace),ue=r.convert(j.type),be=_(j.internalFormat,Se,ue,j.colorSpace),Ke=Q(E);O&&ee(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,be,E.width,E.height):ee(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,be,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,be,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=i.get(E.depthTexture);X.__renderTarget=E,(!X.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);const J=X.__webglTexture,j=Q(E);if(E.depthTexture.format===Xs)ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(E.depthTexture.format===Ks)ee(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Xe(P){const E=i.get(P),O=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const X=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),X){const J=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),E.__depthDisposeCallback=J}E.__boundDepthTexture=X}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pe(E.__webglFramebuffer,P)}else if(O){E.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[X]),E.__webglDepthbuffer[X]===void 0)E.__webglDepthbuffer[X]=n.createRenderbuffer(),he(E.__webglDepthbuffer[X],P,!1);else{const J=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=E.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),he(E.__webglDepthbuffer,P,!1);else{const X=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(P,E,O){const X=i.get(P);E!==void 0&&Me(X.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Xe(P)}function tt(P){const E=P.texture,O=i.get(P),X=i.get(E);P.addEventListener("dispose",S);const J=P.textures,j=P.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=E.version,s.memory.textures++),j){O.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[ue]=[];for(let be=0;be<E.mipmaps.length;be++)O.__webglFramebuffer[ue][be]=n.createFramebuffer()}else O.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let ue=0;ue<E.mipmaps.length;ue++)O.__webglFramebuffer[ue]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Se)for(let ue=0,be=J.length;ue<be;ue++){const Ke=i.get(J[ue]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),s.memory.textures++)}if(P.samples>0&&ee(P)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ue=0;ue<J.length;ue++){const be=J[ue];O.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[ue]);const Ke=r.convert(be.format,be.colorSpace),re=r.convert(be.type),pe=_(be.internalFormat,Ke,re,be.colorSpace,P.isXRRenderTarget===!0),Re=Q(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,pe,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,O.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),he(O.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Fe(n.TEXTURE_CUBE_MAP,E);for(let ue=0;ue<6;ue++)if(E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)Me(O.__webglFramebuffer[ue][be],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,be);else Me(O.__webglFramebuffer[ue],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ue=0,be=J.length;ue<be;ue++){const Ke=J[ue],re=i.get(Ke);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Fe(n.TEXTURE_2D,Ke),Me(O.__webglFramebuffer,P,Ke,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),m(Ke)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,X.__webglTexture),Fe(ue,E),E.mipmaps&&E.mipmaps.length>0)for(let be=0;be<E.mipmaps.length;be++)Me(O.__webglFramebuffer[be],P,E,n.COLOR_ATTACHMENT0,ue,be);else Me(O.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,ue,0);m(E)&&p(ue),t.unbindTexture()}P.depthBuffer&&Xe(P)}function nt(P){const E=P.textures;for(let O=0,X=E.length;O<X;O++){const J=E[O];if(m(J)){const j=y(P),Se=i.get(J).__webglTexture;t.bindTexture(j,Se),p(j),t.unbindTexture()}}}const Ze=[],F=[];function St(P){if(P.samples>0){if(ee(P)===!1){const E=P.textures,O=P.width,X=P.height;let J=n.COLOR_BUFFER_BIT;const j=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(P),ue=E.length>1;if(ue)for(let be=0;be<E.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let be=0;be<E.length;be++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);const Ke=i.get(E[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,O,X,0,0,O,X,J,n.NEAREST),c===!0&&(Ze.length=0,F.length=0,Ze.push(n.COLOR_ATTACHMENT0+be),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Ze.push(j),F.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let be=0;be<E.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,Se.__webglColorRenderbuffer[be]);const Ke=i.get(E[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Q(P){return Math.min(o.maxSamples,P.samples)}function ee(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $(P){const E=s.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function de(P,E){const O=P.colorSpace,X=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==Wr&&O!==po&&(ut.getTransfer(O)===gt?(X!==pi||J!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function Z(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=L,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Le,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ee}function Q2(n,e){function t(i,o=po){let r;const s=ut.getTransfer(o);if(i===Yi)return n.UNSIGNED_BYTE;if(i===Au)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ru)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nf)return n.BYTE;if(i===Uf)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===Eu)return n.INT;if(i===$i)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Ei)return n.HALF_FLOAT;if(i===Of)return n.ALPHA;if(i===Bf)return n.RGB;if(i===pi)return n.RGBA;if(i===Vf)return n.LUMINANCE;if(i===Gf)return n.LUMINANCE_ALPHA;if(i===Xs)return n.DEPTH_COMPONENT;if(i===Ks)return n.DEPTH_STENCIL;if(i===dc)return n.RED;if(i===Cu)return n.RED_INTEGER;if(i===Hf)return n.RG;if(i===Pu)return n.RG_INTEGER;if(i===Du)return n.RGBA_INTEGER;if(i===Ha||i===qa||i===Wa||i===Xa)if(s===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Il||i===Fl||i===Nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ul||i===kl||i===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ul||i===kl)return s===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ol)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bl||i===Vl||i===Gl||i===Hl||i===ql||i===Wl||i===Xl||i===Kl||i===jl||i===Yl||i===$l||i===Zl||i===Jl||i===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return s===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ka||i===eu||i===tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ka)return s===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qf||i===nu||i===iu||i===ou)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ka)return r.COMPRESSED_RED_RGTC1_EXT;if(i===nu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`;class nx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const o=new ln,r=e.properties.get(o);r.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ht({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ix extends Jr{constructor(e,t){super();const i=this;let o=null,r=1,s=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,v=null;const g=new nx,m=t.getContextAttributes();let p=null,y=null;const _=[],x=[],T=new ie;let b=null;const S=new gn;S.viewport=new ft;const A=new gn;A.viewport=new ft;const w=[S,A],M=new Sm;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=_[W];return ae===void 0&&(ae=new qc,_[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=_[W];return ae===void 0&&(ae=new qc,_[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=_[W];return ae===void 0&&(ae=new qc,_[W]=ae),ae.getHandSpace()};function z(W){const ae=x.indexOf(W.inputSource);if(ae===-1)return;const Me=_[ae];Me!==void 0&&(Me.update(W.inputSource,W.frame,l||s),Me.dispatchEvent({type:W.type,data:W.inputSource}))}function I(){o.removeEventListener("select",z),o.removeEventListener("selectstart",z),o.removeEventListener("selectend",z),o.removeEventListener("squeeze",z),o.removeEventListener("squeezestart",z),o.removeEventListener("squeezeend",z),o.removeEventListener("end",I),o.removeEventListener("inputsourceschange",V);for(let W=0;W<_.length;W++){const ae=x[W];ae!==null&&(x[W]=null,_[W].disconnect(ae))}C=null,L=null,g.reset(),e.setRenderTarget(p),h=null,d=null,f=null,o=null,y=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return o},this.setSession=async function(W){if(o=W,o!==null){if(p=e.getRenderTarget(),o.addEventListener("select",z),o.addEventListener("selectstart",z),o.addEventListener("selectend",z),o.addEventListener("squeeze",z),o.addEventListener("squeezestart",z),o.addEventListener("squeezeend",z),o.addEventListener("end",I),o.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,he=null,Pe=null;m.depth&&(Pe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=m.stencil?Ks:Xs,he=m.stencil?Ws:$i);const Xe={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};f=new XRWebGLBinding(o,t),d=f.createProjectionLayer(Xe),o.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new It(d.textureWidth,d.textureHeight,{format:pi,type:Yi,depthTexture:new mc(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new It(h.framebufferWidth,h.framebufferHeight,{format:pi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await o.requestReferenceSpace(a),Ce.setContext(o),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(W){for(let ae=0;ae<W.removed.length;ae++){const Me=W.removed[ae],he=x.indexOf(Me);he>=0&&(x[he]=null,_[he].disconnect(Me))}for(let ae=0;ae<W.added.length;ae++){const Me=W.added[ae];let he=x.indexOf(Me);if(he===-1){for(let Xe=0;Xe<_.length;Xe++)if(Xe>=x.length){x.push(Me),he=Xe;break}else if(x[Xe]===null){x[Xe]=Me,he=Xe;break}if(he===-1)break}const Pe=_[he];Pe&&Pe.connect(Me)}}const k=new D,Y=new D;function G(W,ae,Me){k.setFromMatrixPosition(ae.matrixWorld),Y.setFromMatrixPosition(Me.matrixWorld);const he=k.distanceTo(Y),Pe=ae.projectionMatrix.elements,Xe=Me.projectionMatrix.elements,Le=Pe[14]/(Pe[10]-1),tt=Pe[14]/(Pe[10]+1),nt=(Pe[9]+1)/Pe[5],Ze=(Pe[9]-1)/Pe[5],F=(Pe[8]-1)/Pe[0],St=(Xe[8]+1)/Xe[0],Q=Le*F,ee=Le*St,$=he/(-F+St),de=$*-F;if(ae.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(de),W.translateZ($),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Pe[10]===-1)W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Z=Le+$,P=tt+$,E=Q-de,O=ee+(he-de),X=nt*tt/P*Z,J=Ze*tt/P*Z;W.projectionMatrix.makePerspective(E,O,X,J,Z,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function oe(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(o===null)return;let ae=W.near,Me=W.far;g.texture!==null&&(g.depthNear>0&&(ae=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),M.near=A.near=S.near=ae,M.far=A.far=S.far=Me,(C!==M.near||L!==M.far)&&(o.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,L=M.far),S.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,M.layers.mask=S.layers.mask|A.layers.mask;const he=W.parent,Pe=M.cameras;oe(M,he);for(let Xe=0;Xe<Pe.length;Xe++)oe(Pe[Xe],he);Pe.length===2?G(M,S,A):M.projectionMatrix.copy(S.projectionMatrix),le(W,M,he)};function le(W,ae,Me){Me===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(Me.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let xe=null;function Fe(W,ae){if(u=ae.getViewerPose(l||s),v=ae,u!==null){const Me=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let he=!1;Me.length!==M.cameras.length&&(M.cameras.length=0,he=!0);for(let Le=0;Le<Me.length;Le++){const tt=Me[Le];let nt=null;if(h!==null)nt=h.getViewport(tt);else{const F=f.getViewSubImage(d,tt);nt=F.viewport,Le===0&&(e.setRenderTargetTextures(y,F.colorTexture,F.depthStencilTexture),e.setRenderTarget(y))}let Ze=w[Le];Ze===void 0&&(Ze=new gn,Ze.layers.enable(Le),Ze.viewport=new ft,w[Le]=Ze),Ze.matrix.fromArray(tt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(tt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(nt.x,nt.y,nt.width,nt.height),Le===0&&(M.matrix.copy(Ze.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),he===!0&&M.cameras.push(Ze)}const Pe=o.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&f){const Le=f.getDepthInformation(Me[0]);Le&&Le.isValid&&Le.texture&&g.init(e,Le,o.renderState)}}for(let Me=0;Me<_.length;Me++){const he=x[Me],Pe=_[Me];he!==null&&Pe!==void 0&&Pe.update(he,ae,l||s)}xe&&xe(W,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),v=null}const Ce=new v0;Ce.setAnimationLoop(Fe),this.setAnimationLoop=function(W){xe=W},this.dispose=function(){}}}const zo=new zn,ox=new We;function rx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Zf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,y,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,zo.copy(x),zo.x*=-1,zo.y*=-1,zo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(zo.y*=-1,zo.z*=-1),m.envMapRotation.value.setFromMatrix4(ox.makeRotationFromEuler(zo)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function sx(n,e,t,i){let o={},r={},s=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){const x=_.program;i.uniformBlockBinding(y,x)}function l(y,_){let x=o[y.id];x===void 0&&(v(y),x=u(y),o[y.id]=x,y.addEventListener("dispose",m));const T=_.program;i.updateUBOMapping(y,T);const b=e.render.frame;r[y.id]!==b&&(d(y),r[y.id]=b)}function u(y){const _=f();y.__bindingPointIndex=_;const x=n.createBuffer(),T=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,T,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function f(){for(let y=0;y<a;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=o[y.id],x=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let b=0,S=x.length;b<S;b++){const A=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,M=A.length;w<M;w++){const C=A[w];if(h(C,b,w,T)===!0){const L=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let V=0;V<z.length;V++){const k=z[V],Y=g(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,L+I,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,I),I+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,_,x,T){const b=y.value,S=_+"_"+x;if(T[S]===void 0)return typeof b=="number"||typeof b=="boolean"?T[S]=b:T[S]=b.clone(),!0;{const A=T[S];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return T[S]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function v(y){const _=y.uniforms;let x=0;const T=16;for(let S=0,A=_.length;S<A;S++){const w=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,C=w.length;M<C;M++){const L=w[M],z=Array.isArray(L.value)?L.value:[L.value];for(let I=0,V=z.length;I<V;I++){const k=z[I],Y=g(k),G=x%T,oe=G%Y.boundary,le=G+oe;x+=oe,le!==0&&T-le<Y.storage&&(x+=T-le),L.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=Y.storage}}}const b=x%T;return b>0&&(x+=T-b),y.__size=x,y.__cache={},this}function g(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){const _=y.target;_.removeEventListener("dispose",m);const x=s.indexOf(_.__bindingPointIndex);s.splice(x,1),n.deleteBuffer(o[_.id]),delete o[_.id],delete r[_.id]}function p(){for(const y in o)n.deleteBuffer(o[y]);s=[],o={},r={}}return{bind:c,update:l,dispose:p}}class ax{constructor(e={}){const{canvas:t=sp(),context:i=null,depth:o=!0,stencil:r=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=s;const v=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yo,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=Hn;let b=0,S=0,A=null,w=-1,M=null;const C=new ft,L=new ft;let z=null;const I=new Ge(0);let V=0,k=t.width,Y=t.height,G=1,oe=null,le=null;const xe=new ft(0,0,k,Y),Fe=new ft(0,0,k,Y);let Ce=!1;const W=new es;let ae=!1,Me=!1;const he=new We,Pe=new We,Xe=new D,Le=new ft,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function Ze(){return A===null?G:1}let F=i;function St(R,U){return t.getContext(R,U)}try{const R={alpha:!0,depth:o,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tu}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",fe,!1),F===null){const U="webgl2";if(F=St(U,R),F===null)throw St(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Q,ee,$,de,Z,P,E,O,X,J,j,Se,ue,be,Ke,re,pe,Re,De,we,je,He,Je,N;function ve(){Q=new gg(F),Q.init(),He=new Q2(F,Q),ee=new ug(F,Q,e,He),$=new Z2(F,Q),ee.reverseDepthBuffer&&d&&$.buffers.depth.setReversed(!0),de=new _g(F),Z=new k2,P=new J2(F,Q,$,Z,ee,He,de),E=new fg(x),O=new vg(x),X=new Em(F),Je=new cg(F,X),J=new xg(F,X,de,Je),j=new wg(F,J,X,de),De=new bg(F,ee,P),re=new hg(Z),Se=new U2(x,E,O,Q,ee,Je,re),ue=new rx(x,Z),be=new B2,Ke=new X2(Q),Re=new ag(x,E,O,$,j,h,c),pe=new Y2(x,j,ee),N=new sx(F,de,ee,$),we=new lg(F,Q,de),je=new yg(F,Q,de),de.programs=Se.programs,x.capabilities=ee,x.extensions=Q,x.properties=Z,x.renderLists=be,x.shadowMap=pe,x.state=$,x.info=de}ve();const K=new ix(x,F);this.xr=K,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const R=Q.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Q.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(k,Y,!1))},this.getSize=function(R){return R.set(k,Y)},this.setSize=function(R,U,H=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,Y=U,t.width=Math.floor(R*G),t.height=Math.floor(U*G),H===!0&&(t.style.width=R+"px",t.style.height=U+"px"),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(k*G,Y*G).floor()},this.setDrawingBufferSize=function(R,U,H){k=R,Y=U,G=H,t.width=Math.floor(R*H),t.height=Math.floor(U*H),this.setViewport(0,0,R,U)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(xe)},this.setViewport=function(R,U,H,q){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,U,H,q),$.viewport(C.copy(xe).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Fe)},this.setScissor=function(R,U,H,q){R.isVector4?Fe.set(R.x,R.y,R.z,R.w):Fe.set(R,U,H,q),$.scissor(L.copy(Fe).multiplyScalar(G).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){$.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){oe=R},this.setTransparentSort=function(R){le=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,H=!0){let q=0;if(R){let B=!1;if(A!==null){const ce=A.texture.format;B=ce===Du||ce===Pu||ce===Cu}if(B){const ce=A.texture.type,_e=ce===Yi||ce===$i||ce===qs||ce===Ws||ce===Au||ce===Ru,Te=Re.getClearColor(),Ee=Re.getClearAlpha(),Ve=Te.r,Be=Te.g,Ie=Te.b;_e?(v[0]=Ve,v[1]=Be,v[2]=Ie,v[3]=Ee,F.clearBufferuiv(F.COLOR,0,v)):(g[0]=Ve,g[1]=Be,g[2]=Ie,g[3]=Ee,F.clearBufferiv(F.COLOR,0,g))}else q|=F.COLOR_BUFFER_BIT}U&&(q|=F.DEPTH_BUFFER_BIT),H&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Re.dispose(),be.dispose(),Ke.dispose(),Z.dispose(),E.dispose(),O.dispose(),j.dispose(),Je.dispose(),N.dispose(),Se.dispose(),K.dispose(),K.removeEventListener("sessionstart",Qi),K.removeEventListener("sessionend",hs),eo.stop()};function te(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=de.autoReset,U=pe.enabled,H=pe.autoUpdate,q=pe.needsUpdate,B=pe.type;ve(),de.autoReset=R,pe.enabled=U,pe.autoUpdate=H,pe.needsUpdate=q,pe.type=B}function fe(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Oe(R){const U=R.target;U.removeEventListener("dispose",Oe),xt(U)}function xt(R){Wt(R),Z.remove(R)}function Wt(R){const U=Z.get(R).programs;U!==void 0&&(U.forEach(function(H){Se.releaseProgram(H)}),R.isShaderMaterial&&Se.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,H,q,B,ce){U===null&&(U=tt);const _e=B.isMesh&&B.matrixWorld.determinant()<0,Te=ne(R,U,H,q,B);$.setMaterial(q,_e);let Ee=H.index,Ve=1;if(q.wireframe===!0){if(Ee=J.getWireframeAttribute(H),Ee===void 0)return;Ve=2}const Be=H.drawRange,Ie=H.attributes.position;let ot=Be.start*Ve,dt=(Be.start+Be.count)*Ve;ce!==null&&(ot=Math.max(ot,ce.start*Ve),dt=Math.min(dt,(ce.start+ce.count)*Ve)),Ee!==null?(ot=Math.max(ot,0),dt=Math.min(dt,Ee.count)):Ie!=null&&(ot=Math.max(ot,0),dt=Math.min(dt,Ie.count));const Bt=dt-ot;if(Bt<0||Bt===1/0)return;Je.setup(B,q,Te,H,Ee);let Dt,at=we;if(Ee!==null&&(Dt=X.get(Ee),at=je,at.setIndex(Dt)),B.isMesh)q.wireframe===!0?($.setLineWidth(q.wireframeLinewidth*Ze()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(B.isLine){let Ne=q.linewidth;Ne===void 0&&(Ne=1),$.setLineWidth(Ne*Ze()),B.isLineSegments?at.setMode(F.LINES):B.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else B.isPoints?at.setMode(F.POINTS):B.isSprite&&at.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ja("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))at.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ne=B._multiDrawStarts,on=B._multiDrawCounts,pt=B._multiDrawCount,si=Ee?X.get(Ee).bytesPerElement:1,er=Z.get(q).currentProgram.getUniforms();for(let Bn=0;Bn<pt;Bn++)er.setValue(F,"_gl_DrawID",Bn),at.render(Ne[Bn]/si,on[Bn])}else if(B.isInstancedMesh)at.renderInstances(ot,Bt,B.count);else if(H.isInstancedBufferGeometry){const Ne=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,on=Math.min(H.instanceCount,Ne);at.renderInstances(ot,Bt,on)}else at.render(ot,Bt)};function st(R,U,H){R.transparent===!0&&R.side===Rt&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,Qo(R,U,H),R.side=ji,R.needsUpdate=!0,Qo(R,U,H),R.side=Rt):Qo(R,U,H)}this.compile=function(R,U,H=null){H===null&&(H=R),p=Ke.get(H),p.init(U),_.push(p),H.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),R!==H&&R.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return R.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ce=B.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){const Te=ce[_e];st(Te,H,B),q.add(Te)}else st(ce,H,B),q.add(ce)}),p=_.pop(),q},this.compileAsync=function(R,U,H=null){const q=this.compile(R,U,H);return new Promise(B=>{function ce(){if(q.forEach(function(_e){Z.get(_e).currentProgram.isReady()&&q.delete(_e)}),q.size===0){B(R);return}setTimeout(ce,10)}Q.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ut=null;function _n(R){Ut&&Ut(R)}function Qi(){eo.stop()}function hs(){eo.start()}const eo=new v0;eo.setAnimationLoop(_n),typeof self<"u"&&eo.setContext(self),this.setAnimationLoop=function(R){Ut=R,K.setAnimationLoop(R),R===null?eo.stop():eo.start()},K.addEventListener("sessionstart",Qi),K.addEventListener("sessionend",hs),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(U),U=K.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,U,A),p=Ke.get(R,_.length),p.init(U),_.push(p),Pe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(Pe),Me=this.localClippingEnabled,ae=re.init(this.clippingPlanes,Me),m=be.get(R,y.length),m.init(),y.push(m),K.enabled===!0&&K.isPresenting===!0){const ce=x.xr.getDepthSensingMesh();ce!==null&&fs(ce,U,-1/0,x.sortObjects)}fs(R,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(oe,le),nt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,nt&&Re.addToRenderList(m,R),this.info.render.frame++,ae===!0&&re.beginShadows();const H=p.state.shadowsArray;pe.render(H,R,U),ae===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(p.setupLights(),U.isArrayCamera){const ce=U.cameras;if(B.length>0)for(let _e=0,Te=ce.length;_e<Te;_e++){const Ee=ce[_e];ps(q,B,R,Ee)}nt&&Re.render(R);for(let _e=0,Te=ce.length;_e<Te;_e++){const Ee=ce[_e];ds(m,R,Ee,Ee.viewport)}}else B.length>0&&ps(q,B,R,U),nt&&Re.render(R),ds(m,R,U);A!==null&&S===0&&(P.updateMultisampleRenderTarget(A),P.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(x,R,U),Je.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],ae===!0&&re.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function fs(R,U,H,q){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)H=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){q&&Le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pe);const _e=j.update(R),Te=R.material;Te.visible&&m.push(R,_e,Te,H,Le.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){const _e=j.update(R),Te=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Le.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Le.copy(_e.boundingSphere.center)),Le.applyMatrix4(R.matrixWorld).applyMatrix4(Pe)),Array.isArray(Te)){const Ee=_e.groups;for(let Ve=0,Be=Ee.length;Ve<Be;Ve++){const Ie=Ee[Ve],ot=Te[Ie.materialIndex];ot&&ot.visible&&m.push(R,_e,ot,H,Le.z,Ie)}}else Te.visible&&m.push(R,_e,Te,H,Le.z,null)}}const ce=R.children;for(let _e=0,Te=ce.length;_e<Te;_e++)fs(ce[_e],U,H,q)}function ds(R,U,H,q){const B=R.opaque,ce=R.transmissive,_e=R.transparent;p.setupLightsView(H),ae===!0&&re.setGlobalState(x.clippingPlanes,H),q&&$.viewport(C.copy(q)),B.length>0&&Mt(B,U,H),ce.length>0&&Mt(ce,U,H),_e.length>0&&Mt(_e,U,H),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function ps(R,U,H,q){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new It(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ei:Yi,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));const ce=p.state.transmissionRenderTarget[q.id],_e=q.viewport||C;ce.setSize(_e.z*x.transmissionResolutionScale,_e.w*x.transmissionResolutionScale);const Te=x.getRenderTarget();x.setRenderTarget(ce),x.getClearColor(I),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Re.render(H);const Ee=x.toneMapping;x.toneMapping=yo;const Ve=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ae===!0&&re.setGlobalState(x.clippingPlanes,q),Mt(R,H,q),P.updateMultisampleRenderTarget(ce),P.updateRenderTargetMipmap(ce),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ie=0,ot=U.length;Ie<ot;Ie++){const dt=U[Ie],Bt=dt.object,Dt=dt.geometry,at=dt.material,Ne=dt.group;if(at.side===Rt&&Bt.layers.test(q.layers)){const on=at.side;at.side=en,at.needsUpdate=!0,To(Bt,H,q,Dt,at,Ne),at.side=on,at.needsUpdate=!0,Be=!0}}Be===!0&&(P.updateMultisampleRenderTarget(ce),P.updateRenderTargetMipmap(ce))}x.setRenderTarget(Te),x.setClearColor(I,V),Ve!==void 0&&(q.viewport=Ve),x.toneMapping=Ee}function Mt(R,U,H){const q=U.isScene===!0?U.overrideMaterial:null;for(let B=0,ce=R.length;B<ce;B++){const _e=R[B],Te=_e.object,Ee=_e.geometry,Ve=_e.group;let Be=_e.material;Be.allowOverride===!0&&q!==null&&(Be=q),Te.layers.test(H.layers)&&To(Te,U,H,Ee,Be,Ve)}}function To(R,U,H,q,B,ce){R.onBeforeRender(x,U,H,q,B,ce),R.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),B.onBeforeRender(x,U,H,q,R,ce),B.transparent===!0&&B.side===Rt&&B.forceSinglePass===!1?(B.side=en,B.needsUpdate=!0,x.renderBufferDirect(H,U,q,B,R,ce),B.side=ji,B.needsUpdate=!0,x.renderBufferDirect(H,U,q,B,R,ce),B.side=Rt):x.renderBufferDirect(H,U,q,B,R,ce),R.onAfterRender(x,U,H,q,B,ce)}function Qo(R,U,H){U.isScene!==!0&&(U=tt);const q=Z.get(R),B=p.state.lights,ce=p.state.shadowsArray,_e=B.state.version,Te=Se.getParameters(R,B.state,ce,U,H),Ee=Se.getProgramCacheKey(Te);let Ve=q.programs;q.environment=R.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(R.isMeshStandardMaterial?O:E).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,Ve===void 0&&(R.addEventListener("dispose",Oe),Ve=new Map,q.programs=Ve);let Be=Ve.get(Ee);if(Be!==void 0){if(q.currentProgram===Be&&q.lightsStateVersion===_e)return vs(R,Te),Be}else Te.uniforms=Se.getUniforms(R),R.onBeforeCompile(Te,x),Be=Se.acquireProgram(Te,Ee),Ve.set(Ee,Be),q.uniforms=Te.uniforms;const Ie=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ie.clippingPlanes=re.uniform),vs(R,Te),q.needsLights=it(R),q.lightsStateVersion=_e,q.needsLights&&(Ie.ambientLightColor.value=B.state.ambient,Ie.lightProbe.value=B.state.probe,Ie.directionalLights.value=B.state.directional,Ie.directionalLightShadows.value=B.state.directionalShadow,Ie.spotLights.value=B.state.spot,Ie.spotLightShadows.value=B.state.spotShadow,Ie.rectAreaLights.value=B.state.rectArea,Ie.ltc_1.value=B.state.rectAreaLTC1,Ie.ltc_2.value=B.state.rectAreaLTC2,Ie.pointLights.value=B.state.point,Ie.pointLightShadows.value=B.state.pointShadow,Ie.hemisphereLights.value=B.state.hemi,Ie.directionalShadowMap.value=B.state.directionalShadowMap,Ie.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ie.spotShadowMap.value=B.state.spotShadowMap,Ie.spotLightMatrix.value=B.state.spotLightMatrix,Ie.spotLightMap.value=B.state.spotLightMap,Ie.pointShadowMap.value=B.state.pointShadowMap,Ie.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Be,q.uniformsList=null,Be}function ms(R){if(R.uniformsList===null){const U=R.currentProgram.getUniforms();R.uniformsList=Ya.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function vs(R,U){const H=Z.get(R);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function ne(R,U,H,q,B){U.isScene!==!0&&(U=tt),P.resetTextureUnits();const ce=U.fog,_e=q.isMeshStandardMaterial?U.environment:null,Te=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Wr,Ee=(q.isMeshStandardMaterial?O:E).get(q.envMap||_e),Ve=q.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Be=!!H.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!H.morphAttributes.position,ot=!!H.morphAttributes.normal,dt=!!H.morphAttributes.color;let Bt=yo;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Bt=x.toneMapping);const Dt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,at=Dt!==void 0?Dt.length:0,Ne=Z.get(q),on=p.state.lights;if(ae===!0&&(Me===!0||R!==M)){const bn=R===M&&q.id===w;re.setState(q,R,bn)}let pt=!1;q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==on.state.version||Ne.outputColorSpace!==Te||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==Ee||q.fog===!0&&Ne.fog!==ce||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==re.numPlanes||Ne.numIntersection!==re.numIntersection)||Ne.vertexAlphas!==Ve||Ne.vertexTangents!==Be||Ne.morphTargets!==Ie||Ne.morphNormals!==ot||Ne.morphColors!==dt||Ne.toneMapping!==Bt||Ne.morphTargetsCount!==at)&&(pt=!0):(pt=!0,Ne.__version=q.version);let si=Ne.currentProgram;pt===!0&&(si=Qo(q,U,B));let er=!1,Bn=!1,gs=!1;const Et=si.getUniforms(),jn=Ne.uniforms;if($.useProgram(si.program)&&(er=!0,Bn=!0,gs=!0),q.id!==w&&(w=q.id,Bn=!0),er||M!==R){$.buffers.depth.getReversed()?(he.copy(R.projectionMatrix),cp(he),lp(he),Et.setValue(F,"projectionMatrix",he)):Et.setValue(F,"projectionMatrix",R.projectionMatrix),Et.setValue(F,"viewMatrix",R.matrixWorldInverse);const Ln=Et.map.cameraPosition;Ln!==void 0&&Ln.setValue(F,Xe.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Et.setValue(F,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(F,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,Bn=!0,gs=!0)}if(B.isSkinnedMesh){Et.setOptional(F,B,"bindMatrix"),Et.setOptional(F,B,"bindMatrixInverse");const bn=B.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Et.setValue(F,"boneTexture",bn.boneTexture,P))}B.isBatchedMesh&&(Et.setOptional(F,B,"batchingTexture"),Et.setValue(F,"batchingTexture",B._matricesTexture,P),Et.setOptional(F,B,"batchingIdTexture"),Et.setValue(F,"batchingIdTexture",B._indirectTexture,P),Et.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&Et.setValue(F,"batchingColorTexture",B._colorsTexture,P));const Yn=H.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&De.update(B,H,si),(Bn||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,Et.setValue(F,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(jn.envMap.value=Ee,jn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(jn.envMapIntensity.value=U.environmentIntensity),Bn&&(Et.setValue(F,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights&&ze(jn,gs),ce&&q.fog===!0&&ue.refreshFogUniforms(jn,ce),ue.refreshMaterialUniforms(jn,q,G,Y,p.state.transmissionRenderTarget[R.id]),Ya.upload(F,ms(Ne),jn,P)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ya.upload(F,ms(Ne),jn,P),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(F,"center",B.center),Et.setValue(F,"modelViewMatrix",B.modelViewMatrix),Et.setValue(F,"normalMatrix",B.normalMatrix),Et.setValue(F,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const bn=q.uniformsGroups;for(let Ln=0,Mc=bn.length;Ln<Mc;Ln++){const Eo=bn[Ln];N.update(Eo,si),N.bind(Eo,si)}}return si}function ze(R,U){R.ambientLightColor.needsUpdate=U,R.lightProbe.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function it(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,U,H){const q=Z.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Z.get(R.texture).__webglTexture=U,Z.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:H,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){const H=Z.get(R);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0};const Xt=F.createFramebuffer();this.setRenderTarget=function(R,U=0,H=0){A=R,b=U,S=H;let q=!0,B=null,ce=!1,_e=!1;if(R){const Ee=Z.get(R);if(Ee.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(F.FRAMEBUFFER,null),q=!1;else if(Ee.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Ee.__hasExternalTextures)P.rebindTextures(R,Z.get(R.texture).__webglTexture,Z.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ie=R.depthTexture;if(Ee.__boundDepthTexture!==Ie){if(Ie!==null&&Z.has(Ie)&&(R.width!==Ie.image.width||R.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const Ve=R.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(_e=!0);const Be=Z.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Be[U])?B=Be[U][H]:B=Be[U],ce=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?B=Z.get(R).__webglMultisampledFramebuffer:Array.isArray(Be)?B=Be[H]:B=Be,C.copy(R.viewport),L.copy(R.scissor),z=R.scissorTest}else C.copy(xe).multiplyScalar(G).floor(),L.copy(Fe).multiplyScalar(G).floor(),z=Ce;if(H!==0&&(B=Xt),$.bindFramebuffer(F.FRAMEBUFFER,B)&&q&&$.drawBuffers(R,B),$.viewport(C),$.scissor(L),$.setScissorTest(z),ce){const Ee=Z.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ee.__webglTexture,H)}else if(_e){const Ee=Z.get(R.texture),Ve=U;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,H,Ve)}else if(R!==null&&H!==0){const Ee=Z.get(R.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(R,U,H,q,B,ce,_e){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){$.bindFramebuffer(F.FRAMEBUFFER,Te);try{const Ee=R.texture,Ve=Ee.format,Be=Ee.type;if(!ee.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-q&&H>=0&&H<=R.height-B&&F.readPixels(U,H,q,B,He.convert(Ve),He.convert(Be),ce)}finally{const Ee=A!==null?Z.get(A).__webglFramebuffer:null;$.bindFramebuffer(F.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(R,U,H,q,B,ce,_e){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te)if(U>=0&&U<=R.width-q&&H>=0&&H<=R.height-B){$.bindFramebuffer(F.FRAMEBUFFER,Te);const Ee=R.texture,Ve=Ee.format,Be=Ee.type;if(!ee.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ie=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ie),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),F.readPixels(U,H,q,B,He.convert(Ve),He.convert(Be),0);const ot=A!==null?Z.get(A).__webglFramebuffer:null;$.bindFramebuffer(F.FRAMEBUFFER,ot);const dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ap(F,dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ie),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(Ie),F.deleteSync(dt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,H=0){const q=Math.pow(2,-H),B=Math.floor(R.image.width*q),ce=Math.floor(R.image.height*q),_e=U!==null?U.x:0,Te=U!==null?U.y:0;P.setTexture2D(R,0),F.copyTexSubImage2D(F.TEXTURE_2D,H,0,0,_e,Te,B,ce),$.unbindTexture()};const ri=F.createFramebuffer(),Pt=F.createFramebuffer();this.copyTextureToTexture=function(R,U,H=null,q=null,B=0,ce=null){ce===null&&(B!==0?(ja("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=B,B=0):ce=0);let _e,Te,Ee,Ve,Be,Ie,ot,dt,Bt;const Dt=R.isCompressedTexture?R.mipmaps[ce]:R.image;if(H!==null)_e=H.max.x-H.min.x,Te=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,Ve=H.min.x,Be=H.min.y,Ie=H.isBox3?H.min.z:0;else{const Yn=Math.pow(2,-B);_e=Math.floor(Dt.width*Yn),Te=Math.floor(Dt.height*Yn),R.isDataArrayTexture?Ee=Dt.depth:R.isData3DTexture?Ee=Math.floor(Dt.depth*Yn):Ee=1,Ve=0,Be=0,Ie=0}q!==null?(ot=q.x,dt=q.y,Bt=q.z):(ot=0,dt=0,Bt=0);const at=He.convert(U.format),Ne=He.convert(U.type);let on;U.isData3DTexture?(P.setTexture3D(U,0),on=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(P.setTexture2DArray(U,0),on=F.TEXTURE_2D_ARRAY):(P.setTexture2D(U,0),on=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const pt=F.getParameter(F.UNPACK_ROW_LENGTH),si=F.getParameter(F.UNPACK_IMAGE_HEIGHT),er=F.getParameter(F.UNPACK_SKIP_PIXELS),Bn=F.getParameter(F.UNPACK_SKIP_ROWS),gs=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Dt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Dt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,Be),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ie);const Et=R.isDataArrayTexture||R.isData3DTexture,jn=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){const Yn=Z.get(R),bn=Z.get(U),Ln=Z.get(Yn.__renderTarget),Mc=Z.get(bn.__renderTarget);$.bindFramebuffer(F.READ_FRAMEBUFFER,Ln.__webglFramebuffer),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mc.__webglFramebuffer);for(let Eo=0;Eo<Ee;Eo++)Et&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Z.get(R).__webglTexture,B,Ie+Eo),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Z.get(U).__webglTexture,ce,Bt+Eo)),F.blitFramebuffer(Ve,Be,_e,Te,ot,dt,_e,Te,F.DEPTH_BUFFER_BIT,F.NEAREST);$.bindFramebuffer(F.READ_FRAMEBUFFER,null),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(B!==0||R.isRenderTargetTexture||Z.has(R)){const Yn=Z.get(R),bn=Z.get(U);$.bindFramebuffer(F.READ_FRAMEBUFFER,ri),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pt);for(let Ln=0;Ln<Ee;Ln++)Et?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Yn.__webglTexture,B,Ie+Ln):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Yn.__webglTexture,B),jn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bn.__webglTexture,ce,Bt+Ln):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,bn.__webglTexture,ce),B!==0?F.blitFramebuffer(Ve,Be,_e,Te,ot,dt,_e,Te,F.COLOR_BUFFER_BIT,F.NEAREST):jn?F.copyTexSubImage3D(on,ce,ot,dt,Bt+Ln,Ve,Be,_e,Te):F.copyTexSubImage2D(on,ce,ot,dt,Ve,Be,_e,Te);$.bindFramebuffer(F.READ_FRAMEBUFFER,null),$.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else jn?R.isDataTexture||R.isData3DTexture?F.texSubImage3D(on,ce,ot,dt,Bt,_e,Te,Ee,at,Ne,Dt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(on,ce,ot,dt,Bt,_e,Te,Ee,at,Dt.data):F.texSubImage3D(on,ce,ot,dt,Bt,_e,Te,Ee,at,Ne,Dt):R.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,ot,dt,_e,Te,at,Ne,Dt.data):R.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,ot,dt,Dt.width,Dt.height,at,Dt.data):F.texSubImage2D(F.TEXTURE_2D,ce,ot,dt,_e,Te,at,Ne,Dt);F.pixelStorei(F.UNPACK_ROW_LENGTH,pt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,si),F.pixelStorei(F.UNPACK_SKIP_PIXELS,er),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,gs),ce===0&&U.generateMipmaps&&F.generateMipmap(on),$.unbindTexture()},this.copyTextureToTexture3D=function(R,U,H=null,q=null,B=0){return ja('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,U,H,q,B)},this.initRenderTarget=function(R){Z.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),$.unbindTexture()},this.resetState=function(){b=0,S=0,A=null,$.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const oi=[{id:"hall_to_glass_pool",rooms:["old","glass"],axis:"z",lo:9,hi:9.6,centre:0,half:1.1,spring:2.28,rise:.86,leaf:{hinge:9.46,offset:1.06,length:1.055,skin:.046,arched:!1},swing:{from:9.2,to:10.56,aisle:.44,reach:2.04,ease:1.62},touch:{from:9.1,to:10.9,aside:1.65},uniform:"uDoor",opaque:!1,blend:2.8},{id:"glass_to_underwater",rooms:["glass","abyss"],axis:"x",lo:7,hi:7.7,centre:31.2,half:1.15,spring:2.35,rise:.85,leaf:{hinge:7.56,offset:1.11,length:1.105,skin:.06,arched:!1},swing:{from:7.2,to:8.68,aisle:.46,reach:2.1,ease:1.65},touch:{from:7.2,to:9,aside:1.7},uniform:"uDoor2",opaque:!1,blend:2.8},{id:"underwater_to_geothermal",rooms:["abyss","thermal"],axis:"z",lo:37.2,hi:38,centre:33.7,half:1.1,spring:2.25,rise:.8,house:{half:1.4,back:37.7,top:3.16},leaf:{hinge:37.86,offset:1.06,length:1.058,skin:.065,arched:!0},swing:{from:37.42,to:38.98,aisle:.46,reach:2.1,ease:1.65},touch:{from:37.42,to:39.3,aside:1.65},uniform:"uDoor3",opaque:!0,blend:2.8},{id:"geothermal_to_conservatory",rooms:["thermal","storm"],axis:"x",lo:39.7,hi:40.4,centre:60.4,half:1.15,spring:2.4,rise:.9,leaf:{hinge:40.26,offset:1.11,length:1.108,skin:.045,arched:!0},swing:{from:39.9,to:41.38,aisle:.46,reach:2.1,ease:1.65},touch:{from:39.9,to:41.7,aside:1.7},uniform:"uDoor4",opaque:!0,blend:2.8},{id:"conservatory_to_cliff",rooms:["storm","dawn"],axis:"z",lo:70.4,hi:71.3,centre:51.4,half:1.3,spring:3.1,rise:.3,leaf:{hinge:71.08,offset:1.24,length:1.237,skin:.09,arched:!0,shift:.05,tail:.07},swing:{from:70.6,to:72.34,aisle:.5,reach:2.2,ease:1.7},touch:{from:70.7,to:72.7,aside:1.8},uniform:"uDoor5",opaque:!0,blend:2.8}],Zi=n=>(n.lo+n.hi)*.5;function _c(n,e){const t=Math.min(1,Math.max(0,.5+(e-Zi(n))/n.blend));return t*t*(3-2*t)}function os(n,e,t){const i=n.axis==="z"?t:e,o=Math.abs((n.axis==="z"?e:t)-n.centre),r=Math.hypot(Math.max(0,o-n.swing.aisle),Math.max(0,n.swing.from-i,i-n.swing.to)),s=Math.max(0,Math.min(1,(n.swing.reach-r)/n.swing.ease));return Math.PI/2*s*s*(3-2*s)}const[Ni,bi,rs,ss,as]=oi,Ft={z0:Ni.lo,z1:Ni.hi,x:Ni.half,spring:Ni.spring,rise:Ni.rise,hinge:Ni.leaf.hinge},Vu=Zi(Ni),b0=n=>_c(Ni,n),w0=(n,e)=>os(Ni,n,e);function cx(n){const e=Math.min(1,Math.max(0,(n-9.02)/1.6));return e*e*(3-2*e)}const Ae={x0:bi.lo,x1:bi.hi,z:bi.centre,halfZ:bi.half,spring:bi.spring,rise:bi.rise,hinge:bi.leaf.hinge},nc=Zi(bi),M0=n=>_c(bi,n),S0=(n,e)=>os(bi,n,e),bt=rs,bo=Zi(rs),T0=(n,e)=>n>20?_c(rs,e):0,E0=(n,e)=>n>20?os(rs,n,e):0,xn=ss,Go=Zi(ss),mi=as,Vi=Zi(as);function A0(n,e,t){const i=_c(n,e),o=Math.min(1,Math.max(0,(4.6-Math.abs(t-n.centre))/2.9)),r=o*o*(3-2*o);return e<Zi(n)?i*r:1-(1-i)*r}const R0=(n,e)=>n<30||e<40?0:e>Vi?1:A0(ss,n,e),C0=(n,e)=>n<38?0:A0(as,e,n),P0=(n,e)=>e>46&&e<70?os(ss,n,e):0,du=(n,e)=>n>38?os(as,n,e):0,At=n=>Number.isInteger(n)?n+".":String(+n.toFixed(5));function nl(n,e){var u;const t=n.axis,i=n.axis==="z"?"x":"z",o=[n.half,n.spring,n.rise].map(At),r=At(n.lo),s=At(n.hi),a=At(((u=n.house)==null?void 0:u.back)??n.lo),c=n.leaf,l=c.arched?n.spring+n.rise+.004:n.spring;return`
float field${e}(vec2 p){
  return max(-p.y,(length(vec2(p.x/${o[0]},max(0.,p.y-${o[1]})/${o[2]}))-1.)*${o[2]});
}
bool free${e}(vec3 a,vec3 b){
  if(min(a.${t},b.${t})>=${s})return true;
  float d=b.${t}-a.${t};
  vec2 o=vec2(a.${i}-${At(n.centre)},a.y),e=vec2(b.${i}-a.${i},b.y-a.y);
  if(max(a.${t},b.${t})>${a}){
    vec2 t=abs(d)<1.e-7?vec2(0.,1.):clamp((vec2(${a},${s})-a.${t})/d,0.,1.);
    if(max(field${e}(o+e*t.x),field${e}(o+e*t.y))>0.)return false;
  }${n.house?`
  vec2 g=vec2(d,e.x);
  g=mix(g,vec2(1.e-7),lessThan(abs(g),vec2(1.e-7)));
  vec2 p=(vec2(${r},-${At(n.house.half)})-vec2(a.${t},o.x))/g,q=(vec2(${a},${At(n.house.half)})-vec2(a.${t},o.x))/g;
  float r=max(0.,max(min(p.x,q.x),min(p.y,q.y))),k=min(1.,min(max(p.x,q.x),max(p.y,q.y)));
  if(r<k&&max(field${e}(o+e*r),field${e}(o+e*k))>0.)return false;`:""}
  return true;
}
bool leaf${e}(vec3 a,vec3 b,float side){
  float c=cos(${n.uniform}),s=sin(${n.uniform});
  vec2 h=vec2(${At(n.centre)}+${At(c.offset)}*side,${At(c.hinge)});
  vec2 along=vec2(-side*c,s),skin=vec2(side*s,c);
  vec2 p=vec2(a.${i},a.${t})-h,q=vec2(b.${i},b.${t})-h;
  a=vec3(dot(p,along),a.y,dot(p,skin));b=vec3(dot(q,along),b.y,dot(q,skin));
  vec3 d=b-a;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-${At(c.tail??.045)},.0,${At((c.shift??0)-c.skin)})-a)/d,v=(vec3(${At(c.length+.004)},${At(l)},${At((c.shift??0)+c.skin)})-a)/d;
  vec3 l=min(u,v),r=max(u,v);
  float t0=max(max(l.x,l.y),max(l.z,0.)),t1=min(min(r.x,r.y),min(r.z,1.));
  if(t0>t1)return false;${c.arched?`
  vec3 m=a+d*clamp(${c.shift?`(${At(c.shift)}-a.z)`:"-a.z"}/d.z,t0,t1);
  return field${e}(vec2(${At(c.offset)}-m.x,m.y))<.012||m.x<.0;`:`
  return true;`}
}`}function il(n,e,t=""){const i=n.axis,o=n.axis==="z"?"x":"z",r=n.leaf;return`
  if(${t?t+" && ":""}max(a.${i},b.${i})>${At(n.lo)} && min(a.${i},b.${i})<${At(r.hinge+r.length+.05)}){
    if(!free${e}(a,b))return false;
    if(max(a.${i},b.${i})>${At(r.hinge-r.skin-.01)} && min(a.${o},b.${o})<${At(n.centre+r.offset+.05)} && max(a.${o},b.${o})>${At(n.centre-r.offset-.05)} &&
       (leaf${e}(a,b,1.)||leaf${e}(a,b,-1.)))return false;
  }`}const lx=`float archField(vec2 p){
  return max(-p.y,(length(vec2(p.x/${Ft.x},max(0.,p.y-${Ft.spring})/${Ft.rise}))-1.)*${Ft.rise});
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
  vec2 h=vec2(1.06*side,${Ft.hinge});
  a.xz=basis*(a.xz-h);b.xz=basis*(b.xz-h);
  vec3 d=b-a;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-.012,.018,-.045)-a)/d, v=(vec3(1.055,2.252,.045)-a)/d;
  vec3 l=min(u,v),r=max(u,v);
  return max(max(l.x,l.y),max(l.z,0.))<=min(min(r.x,r.y),min(r.z,1.));
}
`,ux=`float bulkheadArchField(vec2 zy){
  return max(-zy.y,(length(vec2((zy.x-${Ae.z})/${Ae.halfZ},max(0.,zy.y-${Ae.spring})/${Ae.rise}))-1.)*${Ae.rise});
}
bool throughBulkhead(vec3 a, vec3 b){
  if(max(a.z,b.z)<=9.6||max(a.x,b.x)<=float(${Ae.x0})||min(a.x,b.x)>=float(${Ae.x1}))return true;
  vec2 t=abs(a.x-b.x)<1.e-7?vec2(0.,1.):clamp((vec2(float(${Ae.x0}),float(${Ae.x1}))-a.x)/(b.x-a.x),0.,1.);
  vec2 p0=mix(a.zy,b.zy,t.x), p1=mix(a.zy,b.zy,t.y);
  if(p0.x>9.6 && bulkheadArchField(p0)>0.)return false;
  if(p1.x>9.6 && bulkheadArchField(p1)>0.)return false;
  return true;
}
bool hitBulkheadLeaf(vec3 a, vec3 b, float side){
  // Watertight bronze door leaves hinged at (${Ae.hinge}, ${Ae.z} + 1.11*side), swinging into +X.
  float c=cos(uDoor2), s=sin(uDoor2);
  mat2 basis=mat2(c,s,side*s,-side*c);
  vec2 h=vec2(float(${Ae.hinge}),float(${Ae.z})+1.11*side);
  vec2 al=basis*(a.xz-h), bl=basis*(b.xz-h);
  vec3 a3=vec3(al.x,a.y,al.y), b3=vec3(bl.x,b.y,bl.y);
  vec3 d=b3-a3;
  d=mix(d,vec3(.0000001),lessThan(abs(d),vec3(.0000001)));
  vec3 u=(vec3(-.06,.02,-.015)-a3)/d, v=(vec3(.06,2.33,1.105)-a3)/d;
  vec3 l=min(u,v),r=max(u,v);
  return max(max(l.x,l.y),max(l.z,0.))<=min(min(r.x,r.y),min(r.z,1.));
}
`,hx=`  if(max(a.z,b.z)>9.&&min(a.z,b.z)<10.57){
    if(!throughWall(a,b))return false;
    if(min(a.y,b.y)<2.26 && max(a.z,b.z)>9.41 && min(a.x,b.x)<1.11 && max(a.x,b.x)>-1.11 &&
       (hitLeaf(a,b,1.)||hitLeaf(a,b,-1.)))return false;
  }
`,fx=`  if(max(a.z,b.z)>9.6 && max(a.x,b.x)>float(${Ae.x0}) && min(a.x,b.x)<8.74){
    if(!throughBulkhead(a,b))return false;
    if(min(a.y,b.y)<2.34 && max(a.x,b.x)>7.48 && min(a.z,b.z)<32.36 && max(a.z,b.z)>30.04 &&
       (hitBulkheadLeaf(a,b,1.)||hitBulkheadLeaf(a,b,-1.)))return false;
  }
`,dx=`  // The older plant's rectangle is only present between its original end walls.
  for(int i=0;i<2;i++){
    float x=5.5+.4*float(i);
    if((a.x-x)*(b.x-x)<0.){
      vec2 yz=mix(a.yz,b.yz,(x-a.x)/(b.x-a.x));
      if(yz.y<9. && (abs(yz.y)>.7||yz.x<0.||yz.x>2.35))return false;
    }
  }
`,D0=`// Two caged amber work lamps over the watertight door, one on each face of the bulkhead.
vec3 lampAt(vec3 p){return vec3(p.x<7.35?6.68:8.06,3.29,${Ae.z});}
vec3 doorLamp(vec3 p, vec3 n, out vec3 L){
  vec3 d=lampAt(p)-p;
  float r2=dot(d,d);
  L=d*inversesqrt(max(r2,1.e-4));
  if(r2>42.||p.z<${(Ae.z-6.5).toFixed(1)}||!clearPath(lampAt(p),p+n*.045))return vec3(0.);
  return vec3(1.,.53,.17)*7.2*(1.-smoothstep(16.,42.,r2))/(1.1+r2)*smoothstep(-.35,.45,L.y);
}
`,z0=`
const vec3 pilotLight=vec3(0.,3.015,8.64);
vec3 pilot(vec3 p, vec3 n, float t){
  vec3 delta=pilotLight-p;
  float r2=dot(delta,delta);
  if(uLamp<=0. || r2>30. || !clearPath(pilotLight,p+n*.002))return vec3(0.);
  float atten=(1.-smoothstep(12.,30.,r2))/(1.+r2);
  return vec3(1.,.54,.19)*max(0.,dot(normalize(delta),n))*atten*(2.25+.075*sin(t*6.));
}
`,pu=[34.86,2.7,36.93],px=`
vec3 heatLamp(vec3 p, vec3 n, out vec3 L){
  vec3 d=vec3(${pu.map(At).join(",")})-p;
  float r2=dot(d,d);
  L=d*inversesqrt(max(r2,1.e-4));
  if(r2>30.||p.z>37.72||!clearPath(vec3(${pu.map(At).join(",")}),p+n*.03))return vec3(0.);
  return vec3(1.,.47,.13)*5.6*(1.-smoothstep(12.,30.,r2))/(.9+r2)*smoothstep(-.45,.40,L.y);
}
`,mx={old:[0,1],glass:[0,1,2],abyss:[2,3],thermal:[3,4],storm:[4,5],dawn:[5]},vx={0:"",1:", uDoor",2:", uDoor2",3:", uDoor3",4:", uDoor4",5:", uDoor5"},gx={0:"",1:lx,2:ux,3:nl(rs,3),4:nl(ss,4),5:nl(as,5)},xx={0:dx,1:hx,2:fx,3:il(rs,3),4:il(ss,4,"max(a.z,b.z)>50.4 && min(a.z,b.z)<70.4"),5:il(as,5,"max(a.x,b.x)>39.")};function Gu(n){const e=[...n].sort((t,i)=>(t||9)-(i||9));return`
uniform float uOcclusion${e.map(t=>vx[t]).join("")}, uLamp;
${e.map(t=>gx[t]).join("")}
bool clearPath(vec3 a,vec3 b){
  if(uOcclusion<.5)return true;
${e.map(t=>xx[t]).join("")}
  return true;
}
`}function cs(n){const e=mx[n];return Gu(e)+(e.includes(1)?z0:"")+(e.includes(2)?D0:"")+(e.includes(3)?px:"")}Gu([0,1,2])+z0+D0;function vr(n){const[e,t,i]=n.grid,o=e*t*i;if(n.probes.length!==o)throw Error("光照探针尺寸不符");const r=new Uint16Array(o*12*4),s=["sky","bounce"];for(const[l,u]of s.entries())for(const[f,d]of["+x","-x","+y","-y","+z","-z"].entries())for(const[h,v]of n.probes.entries())v[u][d].forEach((g,m)=>r[((6*l+f)*o+h)*4+m]=Ep.toHalfFloat(g));const a=new Kf(r,e,t,12*i);a.type=Ei,a.minFilter=a.magFilter=Fn,a.needsUpdate=!0;const c=new D(...n.bounds_min);return{volume:a,min:c,span:new D(...n.bounds_max).sub(c),dims:new D(...n.grid)}}function ls(n,e){const t=document.createElement("canvas"),{width:i,height:o}=n.image;t.width=i,t.height=o*2;const r=t.getContext("2d");r.drawImage(n.image,0,0),r.drawImage(e.image,0,o),n.image.close(),e.image.close();const s=new t0(t);return s.flipY=!1,s.generateMipmaps=!1,s.minFilter=Fn,s}const Js={poolFloor:1,poolWall:2,deck:3,west:4,east:5,end:6,ceiling:7,balcony:8,door:9,corridorFloor:10,corridorWall:11,corridorCeiling:12,ramp:13,portal:14,whiteWall:15,lancets:16,rose:17,vault:18,porcelain:19,basin:41,chrome:42,navy:43,lamp:44,abyssPortal:45,basaltWall:46,basaltDeck:47,abyssBasin:48,amberLamp:49,gunmetal:50,porthole:51,brickWall:52,brickVault:53,brickPaver:54,springBasin:55,ashlar:56,lockPlate:57,limestone:58,verdigris:59,castIron:60,cageLamp:61,ember:62,gauge:63,limeCrust:64,coldVent:65,heatPort:66,stream:67,stormSlate:68,stormBrick:69,stormPlaster:70,stormMonolith:71,stormGallery:72,stormBeam:73,stormPool:74,wroughtIron:75,baluster:76,basaltCurb:77,wallLamp:78,mistPane:79,ivy:80,fern:81,stem:82,litter:83,dawnStone:84,dawnConcrete:85,dawnPortal:86,dawnBed:87,dawnWeir:88,pivotSlab:89,brushedBronze:90,crag:91,shrub:92,iron:20,paint:21,brass:22,plaster:23,tile:24,wood:25,rubber:26,cloth:27,sign:28,brick:29,leaf:30,bark:31,bulb:32,screen:33,shard:34,glass:35,stone:36,wallTile:37,dial:38,mud:39,railing:40},Mo=Object.fromEntries(Object.entries(Js).map(([n,e])=>["K_"+n,e])),Yo=`attribute float surface;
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
    #ifndef FOLIAGE
    if(uv.x>.25){
      // Clip the free end differently on each shard while keeping its bearing
      // corner (negative X) and the two sides of its rim aligned.
      vec2 t=fract(instanceMatrix[3].xz*vec2(31.3,51.7));
      pos.z*=1.-.57*t.x*max(0.,pos.x);
      pos.x-=.39*t.y*max(pos.x+.18,0.)*max(0.,-pos.z);
    }
    #endif
    pos=(instanceMatrix*vec4(pos,1.)).xyz;
    mat3 basis=mat3(instanceMatrix);
    N=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
    base*=instanceColor;
  #endif
  if(kind==K_leaf)
    pos.xz+=.021*vec2(sin(uTime*.87+pos.y*2.+pos.z),cos(uTime*.63+pos.x+pos.y));
  #ifdef FOLIAGE
    // Wet leaves nod: \`uv2.x\` is how far a vertex hangs from its stem. Drops knock single leaves.
    if(kind==K_ivy||kind==K_fern){
      float beat=uTime*1.3+pos.x*1.7+pos.z*2.3,tap=fract(uTime*.61+dot(instanceMatrix[3].xz,vec2(3.17,5.71)));
      pos+=uv2.x*(vec3(sin(beat),.4*cos(beat*1.3),cos(beat*.8))*.012-vec3(0.,.030*exp(-tap*9.)*sin(tap*42.),0.));
    }
  #endif
  chart=uv2; st=uv;
  probe=vec3(0.);
  if(kind>=20 && kind!=K_basin){
    vec3 q=(clamp((pos-uGridMin)/uSpan,0.,1.)*(uDims-1.)+.5)/uDims;
    probe=sampleProbe(uGrid,q,N,0.)+sampleProbe(uGrid,q,N,6.)*uBounceScale;
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}
`,yx=`uniform sampler2D uLight, uMicro, uCeramic, uGlassMirror, uFocus;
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
// PATINA
vec3 decodeLight(vec3 x) {
  vec3 t=pow(x,vec3(2.2));
  return t/max(1.-t,vec3(.001));
}
vec3 irradiance(vec2 uv) {
  vec3 sky=decodeLight(texture2D(uLight,uv*vec2(1.,.5)).rgb);
  vec3 rgb=decodeLight(texture2D(uLight,uv*vec2(1.,.5)+vec2(0.,.5)).rgb);
  return sky+uBounceScale*rgb;
}
// Nine taps over the solar penumbra: a patch thrown fourteen metres has soft leading.
float visibility(vec3 p,vec3 n,float w){
  vec3 s=(uGalleryVP*vec4(p+n*.012,1.)).xyz-vec3(0.,0.,.00023);
  vec2 o=vec2(w/30.,w/20.);
  float v=texture(uGalleryDepth,s)*2.;
  if(uPlanar<.5)return v*.5; // mirror and cube passes: one hardware-filtered tap is enough
  for(int i=0;i<8;i++){
    float a=float(i)*2.39996+.4,r=sqrt((float(i)+.7)/8.);
    v+=texture(uGalleryDepth,s+vec3(vec2(cos(a),sin(a))*r*o,0.));
  }
  return v*.1;
}
const vec3 dayCol=vec3(13.0,11.0,9.2); // twin of glassDay in baker/glass_hall.h
// Metres covered by one pixel (geometric mean of both axes). At a grazing distance that exceeds
// the penumbra, and an unfiltered pattern would sparkle along the far rim while walking.
float footprint=0.;
vec3 sunAt(vec3 p,vec3 n) {
  float r=max(0.,p.x+7.);
  if(p.z<9.6||r<.008||p.y>7.53)return vec3(0.);
  float w=max(.004+.0052*r,.5*footprint);
  vec3 dye=softShaft(p,uSun,max(log2(1.+r*1.05),log2(max(footprint,.0001)*290.)),w);
  if(dot(dye,vec3(1.))<.0008)return vec3(0.);
  return dayCol*dye*visibility(p,n,w);
}
// The low sun skims the pool and is thrown back up: a slow, coloured light web on the piers,
// the porcelain and the vault. Trace the mirrored ray to the water and look at what lit it.
vec3 waterBounce(vec3 p,vec3 n){
  vec3 away=vec3(uSun.x,-uSun.y,uSun.z); // from the receiver back to the water
  float ndl=dot(n,away);
  if(ndl<=0.||p.y<.02)return vec3(0.);
  float s=(p.y+.105)/uSun.y;
  vec3 w=p+away*s;
  vec2 rim=vec2(4.35,9.1)-abs(w.xz-vec2(0.,21.65));
  float inside=smoothstep(0.,.35,min(rim.x,rim.y));
  if(inside<=0.)return vec3(0.);
  vec3 dye=softShaft(w,uSun,4.2,.12);
  float lod=1.2+.42*s;
  float web=textureLod(uFocus,w.xz*.115+.21,lod).r*.62+textureLod(uFocus,w.zx*.071+.4,lod).r*.55;
  web=pow(max(0.,web-.40),2.2)*1.9;
  return dayCol*dye*web*ndl*inside*.150;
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
// Parallax-corrected room reflection: slide the ray to the walls the cube was shot from.
vec3 roomEnv(vec3 dir,float lod){
  vec3 lo=vec3(-7.,-.1,9.6)-pos,hi=vec3(7.,11.2,33.6)-pos;
  vec3 t=max(lo/dir,hi/dir);
  float s=max(.0,min(t.x,min(t.y,t.z)));
  return textureLod(uVault,pos+dir*s-vec3(0.,2.1,21.65),lod).rgb;
}
float ggx(vec3 n,vec3 v,vec3 l,float rough) {
  float nv=sat(dot(n,v)), nl=sat(dot(n,l));
  vec3 h=normalize(v+l);
  float nh=sat(dot(n,h)),a2=pow(max(.075,rough),4.);
  float d=1.-nh*nh*(1.-a2),k=pow(rough+1.,2.)*.125;
  return min(40.,nl*.25*a2/(3.141593*d*d*max(.0001,mix(nv,1.,k)*mix(nl,1.,k))));
}
// Backlit leaded glass. Streaks, seeds and uneven daylight behind it come from the material,
// the lead cames are raised metal with their own normal.
vec3 glassEmission(vec2 uv,vec2 m,vec3 n,vec3 v){
  vec2 dim=vec2(3072.,2048.);
  float lod=clamp(log2(max(.001,length(fwidth(uv)*dim))),0.,6.6);
  vec2 warp=texture2D(uMicro,m*.31).rg-.5;
  vec2 fine=texture2D(uMicro,m*1.9).rg-.5;
  vec3 pane=transmission(uv+warp*vec2(.0011,.0015),lod);
  float lum=max(pane.r,max(pane.g,pane.b));
  float lead=1.-smoothstep(.0006,.030,lum);
  // Came relief from the ink itself: brightness falls off towards the solder line.
  vec2 e=1.6/dim*exp2(lod*.5);
  float hx=dot(textureLod(uGlass,uv+vec2(e.x,0.),lod+.6).rgb-textureLod(uGlass,uv-vec2(e.x,0.),lod+.6).rgb,vec3(.33));
  float hy=dot(textureLod(uGlass,uv+vec2(0.,e.y),lod+.6).rgb-textureLod(uGlass,uv-vec2(0.,e.y),lod+.6).rgb,vec3(.33));
  // Pot-metal streaks change the density of the dye rather than painting over it.
  float streak=texture2D(uMicro,vec2(m.x*.93+warp.y*.5,m.y*.17+warp.x*.4)).r*.62+texture2D(uMicro,m*vec2(3.1,.9)+warp).g*.38;
  float density=1.+2.1*(streak-.46);
  pane=pow(max(pane,vec3(1.e-4)),vec3(clamp(density,.55,1.9)));
  float seedy=smoothstep(.70,.86,texture2D(uMicro,m*2.7).a)*.22;
  pane*=1.+seedy+.55*fine.x;
  // Trees and the neighbouring roof line stand somewhere behind the panes.
  float yard=stainField(m*.55+3.1);
  float sky=smoothstep(-.4,3.6,m.y-2.3*yard);
  vec3 day=mix(vec3(.92,.80,.62),vec3(2.75,2.55,2.40),sky)*(.62+.75*yard);
  // Soot gathers along the leads and in the lower corners.
  float soot=smoothstep(.62,.20,textureLod(uGlass,uv,lod+3.2).g)*.45+.35*exp(-max(0.,m.y-.68)*2.6);
  pane*=1.-.62*clamp(soot*(.5+stainField(m*2.3)),0.,1.);
  vec3 gn=normalize(n+vec3(fine.x+hy,fine.y-hy,fine.x+hx)*.20+vec3(warp.x,warp.y,warp.x)*.10);
  vec3 reflection=textureLod(uVault,reflect(-v,gn),mix(2.,4.,lead)).rgb;
  float fr=.03+.36*pow(1.-sat(dot(gn,v)),4.);
  return pane*day+vec3(.010,.009,.008)*lead+reflection*uReflect*mix(fr,.24,lead);
}
// Wet deck: polished glaze near the water, soaked grout, thin standing films in the low spots.
float deckWater(vec2 p,float d,out float damp){
  float f=stainField(p*.9)+.22*(texture2D(uMicro,p*.47).a-.5);
  float near=exp(-max(0.,d)*1.05);
  float level=f+.21*near-.655;
  damp=max(smoothstep(-.17,.02,level),near*.72);
  return smoothstep(0.,.012,level);
}
// WATER
void main(){
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 v=normalize(cameraPosition-pos);
  footprint=sqrt(length(dFdx(pos))*length(dFdy(pos)));
  #ifdef WATER
    gl_FragColor=vec4(poolWater(pos,v),1.);
    return;
  #endif
  vec2 uv;
  float range=length(cameraPosition-pos);
  if(kind==K_lancets && lancet(pos.zy,uv)){
    gl_FragColor=vec4(glassEmission(uv,pos.zy,n,v),1.);return;
  }
  if(kind==K_rose && roseWindow(pos.xy,uv)){
    gl_FragColor=vec4(glassEmission(uv,pos.xy,n,v)*.86,1.);return;
  }
  if(kind==K_lamp){gl_FragColor=vec4(base*(.11+uLamp*5.),1.);return;}
  vec3 c=base;
  vec3 light=(kind<20||kind==K_basin)?irradiance(chart):probe;
  float metal=0.,rough=.31,ao=1.,gloss=1.,film=0.,damp=0.;
  vec3 flatN=n;
  bool wall=kind==K_whiteWall||kind==K_lancets||kind==K_rose;
  bool vertical=abs(n.y)<.5, along=abs(n.x)>.5;
  vec3 ux=along?vec3(0,0,1):vec3(1,0,0), uy=vertical?vec3(0,1,0):vec3(0,0,1);
  vec2 q=vec2(dot(pos,ux),dot(pos,uy));
  if(wall||kind==K_porcelain||kind==K_portal||kind==K_basin||kind==K_tile||kind==K_navy){
    float scale=wall?.1875:(kind==K_porcelain?.256:(kind==K_basin?.096:.225));
    Tile t=glazed(q/scale,wall?.115:.060,wall?.085:.11);
    float age=stainField(q*.72);
    vec3 dirt=vec3(1.);
    if(wall){
      // Ivory lead glaze that yellowed unevenly, course by course.
      c=mix(vec3(.665,.60,.475),vec3(.735,.70,.615),age)*mix(vec3(1.),texture2D(uCeramic,q*.49).rgb*1.12,.38);
      float d=mod(q.x,4.8)-2.4;
      // Every tile of the mural was painted and fired alone: millimetre misregistration.
      vec2 slip=(vec2(t.seed,hash(t.id+3.7))-.5)*.017;
      vec3 plain=c;
      if(pos.x>6.99 && pos.z<28.8)c=faience(c,vec2(d,pos.y-2.58)+slip);
      if(kind==K_rose&&abs(pos.x)>4.6)c=faience(c,vec2(abs(pos.x)-5.79,pos.y-3.5)*1.29+slip);
      if(kind!=K_rose||abs(pos.x)>4.49)c=band(c,min(pos.y,5.35-pos.y)+slip.y*.4);
      float painted=smoothstep(.02,.12,distance(c,plain));
      c*=mix(1.,.82+.36*texture2D(uMicro,q*1.3+t.seed).r,painted);
      metal=.34*smoothstep(.10,.24,c.r-c.b)*painted*smoothstep(.34,.55,age);
      // Rising damp: soaked skirt, a pale salt tide line where it dries, soot under the cornice.
      float tide=.30+.62*texture2D(uMicro,vec2(q.x*.21,.33)).r+.14*texture2D(uMicro,vec2(q.x*1.1,.71)).g;
      damp=(1.-smoothstep(tide-.24,tide,pos.y))*.85;
      float salt=(1.-smoothstep(.0,.075,abs(pos.y-tide)))*smoothstep(.36,.62,age);
      c=mix(c,vec3(.70,.66,.56),salt*.42);
      dirt*=mix(vec3(1.),vec3(.52,.47,.36),damp*.62);
      float drip=.85*runs(q,7.45-pos.y,2.9);
      if(kind==K_lancets)drip=max(drip,runs(q*1.4,.70-pos.y,.95)*step(abs(d),1.86)*1.1);
      drip=max(drip,.8*runs(q*1.2+4.,5.02-pos.y,1.35)*step(pos.y,5.02));
      dirt*=mix(vec3(1.),vec3(.40,.325,.20),drip*.80);
      dirt*=1.-.34*smoothstep(4.6,7.6,pos.y);
      ao*=1.-.62*exp(-max(0.,pos.y)*7.);
      if(along)ao*=1.-.55*exp(-max(0.,2.08-abs(d))*5.5);
      else ao*=1.-.5*exp(-max(0.,7.-abs(pos.x))*4.);
    }else if(kind==K_porcelain){
      c=mix(vec3(.50,.45,.365),vec3(.63,.59,.505),age)*mix(vec3(1.),texture2D(uCeramic,q*.41).rgb*1.12,.45);
      float d=max(abs(pos.x)-4.35,abs(pos.z-21.65)-9.10);
      c=band(c,d);
      float a=fwidth(d)+.0001;
      float grain=abs(pos.x)-4.35>abs(pos.z-21.65)-9.10?pos.z:pos.x;
      float grill=strip(d,.314,.041,a);
      float bars=(1.-smoothstep(.16,.39,abs(fract(grain*23.)-.5)))*(1.-smoothstep(.21,.58,fwidth(grain*23.)));
      c=mix(c,mix(vec3(.10,.085,.055),vec3(.006),bars),grill);
      film=deckWater(pos.xz,d,damp)*(1.-grill);
      // Decades of bare feet polished a path; dirt survives along the walls.
      float edge=min(7.-abs(pos.x),12.-abs(pos.z-21.6));
      dirt*=mix(vec3(1.),vec3(.40,.34,.24),smoothstep(.50,.74,age+.30*exp(-edge*2.6))*.78);
      ao*=1.-.62*exp(-max(0.,edge)*5.);
    }else if(kind==K_portal){
      c=vec3(.50,.44,.335)*(.75+.5*age);
      damp=(1.-smoothstep(.1,.7,pos.y+age*.5))*.6;
    }else{
      c*=kind==K_navy?vec3(.75):mix(vec3(.58,.53,.42),vec3(.74,.69,.58),age);
      damp=.6; film=0.;
      dirt*=mix(vec3(1.),vec3(.52,.46,.33),smoothstep(.52,.72,age)*.7);
    }
    float craze=crazing(q/scale*.36+t.seed,t.seed,range);
    c*=t.tone*dirt*(1.-.42*craze);
    vec3 grout=mix(vec3(.30,.262,.195),vec3(.090,.082,.058),damp)*(.6+.8*age);
    vec3 biscuit=vec3(.43,.335,.225)*(.55+.7*texture2D(uCement,q*2.3).r);
    c=mix(mix(c,biscuit,t.chip),grout,t.joint);
    metal*=t.gloss;
    float haze=texture2D(uMicro,q*.57+.2).g;
    rough=mix(.86,clamp(.105+.10*t.seed+.40*smoothstep(.40,.74,age)*haze+.05*craze,.07,.55),t.gloss);
    rough=mix(rough,rough*.55+.04,damp*t.gloss);
    gloss=mix(.30,1.,t.gloss);
    ao*=mix(1.,.58,t.joint)*mix(1.,.80,t.chip);
    c*=mix(1.,mix(.46,.80,t.gloss),damp);
    vec2 g=t.grad*(1.-film);
    n=normalize(n+ux*g.x+uy*g.y);
    if(film>0.){
      vec2 swell=(texture2D(uMicro,pos.xz*.21).rg-.5)*.010;
      n=normalize(mix(n,normalize(vec3(swell.x,1.,swell.y)),film));
      rough=mix(rough,.035,film); gloss=mix(gloss,1.,film);
      c*=mix(1.,.62,film);
    }
  }else if(kind==K_vault){
    // Lime plaster on lath: tide rings around the ribs, hairline cracks, a few lost patches.
    q=vec2(asin(clamp(pos.x/7.,-1.,1.))*5.72,pos.z);
    float grit=texture2D(uCement,q*.42).r-.755,age=stainField(q*.62),fine=texture2D(uMicro,q*.83).g;
    float bay=abs(mod(pos.z-9.6,4.8)-2.4);
    float leak=smoothstep(.50,.68,age*.80+.17*smoothstep(1.35,2.35,bay)+.16*smoothstep(4.4,7.,abs(pos.x)));
    float ring=leak*(1.-leak)*4.;
    float lost=smoothstep(.660,.678,age*.70+fine*.24+grit*.55+.075*leak);
    c=mix(vec3(.58,.51,.395),vec3(.66,.60,.49),fine)*(1.+grit*1.7);
    c=mix(c,vec3(.335,.255,.150)*(.7+.7*fine),leak*.58);
    c=mix(c,vec3(.215,.160,.090),ring*.35);
    c=mix(c,vec3(.150,.112,.076)*(.6+1.1*fine),lost);
    float crack=texture2D(uMicro,q*.052+.13).b*smoothstep(.40,.60,age);
    c*=1.-.45*crack*(1.-smoothstep(9.,22.,range));
    float rim=4.*lost*(1.-lost);
    vec2 g=vec2(grit,fine-.5)*.30+rim*vec2(.26,-.22);
    n=normalize(n+vec3(g.x,0.,g.y));
    rough=.90;gloss=.10;
    ao*=1.-.42*exp(-max(0.,2.4-bay)*4.2);
  }else if(kind==K_brass||kind==K_iron){
    metal=kind==K_iron?.45:.95; rough=kind==K_brass?.33:.46;
    c=kind==K_brass?vec3(.60,.405,.165):base*1.05;
    q=vec2(dot(pos.xz,vec2(.8,.6)),pos.y)+pos.zx*.31;
    vec2 g=vec2(0.);
    bronze(c,metal,rough,g,q,kind==K_iron?-.45:.45*(1.-smoothstep(.0,1.6,pos.y)));
    n=normalize(n+vec3(g.x,g.y,g.x)*.8);
  }else if(kind==K_chrome){
    float smear=stainField(pos.xz*2.+pos.y*3.);
    metal=.95; c=vec3(.60,.585,.55);
    rough=.13+.26*smoothstep(.42,.66,smear)+.10*texture2D(uMicro,pos.yz*1.7).r;
    // Hard-water scale just above the surface.
    float scale=exp(-abs(pos.y-.02)*7.)*.8;
    c=mix(c,vec3(.44,.40,.31),scale*.7);rough=mix(rough,.7,scale);metal*=1.-.6*scale;
  }else if(kind==K_paint){
    float a=0.;vec2 g=vec2(0.);
    marinePaint(c,metal,rough,g,vec2(pos.x+pos.z*.7,pos.y),.7*exp(-pos.y*2.4));
    n=normalize(n+vec3(g.x,g.y,g.x)*.7);
  }else{
    // Limestone: drum joints, tooled pitting, runs from the capital and a soaked foot.
    float side=pos.x>0.?1.:0.;
    // Unroll round shafts by their normal and flat faces by position, both in pier-local metres.
    vec2 pier=pos.xz-vec2(pos.x>0.?6.765:-6.765,floor((pos.z-7.2)/4.8)*4.8+9.6);
    vec2 t2=normalize(vec2(-flatN.z,flatN.x)+1.e-5);
    bool top=abs(flatN.y)>.7;
    bool shaftZ=!top&&pos.y>.66&&pos.y<6.92&&abs(pos.x)>6.1;
    q=shaftZ?vec2(atan(flatN.z,-flatN.x*sign(pos.x))*.15+clamp(floor(pier.y/.19+.5),-1.,1.)*1.7+side*3.,pos.y):pos.y<7.55&&abs(pos.x)>6.1?vec2(dot(pier,t2)+side*3.,pos.y):vec2(dot(pos.xz,vec2(.71,.71))+side*3.,pos.y);
    vec2 w=q*vec2(1.,.8)+vec2(floor(pos.z/4.8+.1)*2.3,0.);
    if(top)q=pos.xz;
    if(top)w=q*vec2(1.,.9)+1.7;
    float age=stainField(w*1.25),grit=texture2D(uCement,w*.85).r-.755,fine=texture2D(uMicro,w*1.6).a;
    c=base*mix(vec3(.62,.56,.46),vec3(.84,.785,.675),age)*(1.+grit*2.3);
    float shaftZone=smoothstep(.66,.70,pos.y)*(1.-smoothstep(6.85,6.95,pos.y))*step(6.2,abs(pos.x));
    float drum=abs(fract(pos.y/1.12+hash(vec2(floor(pos.z/2.4),side))*.4)-.5)*1.12;
    float seam=(1.-smoothstep(.003,.009+fwidth(pos.y),.56-drum))*shaftZone;
    float pit=smoothstep(.60,.74,fine*.55+texture2D(uMicro,w*.71).g*.45);
    float run=runs(vec2(q.x*2.2,pos.y),7.0-pos.y,3.6)*step(pos.y,7.)*step(6.2,abs(pos.x));
    c*=1.-.62*seam-.34*pit;
    c=mix(c,vec3(.165,.128,.074),run*.62);
    damp=(1.-smoothstep(.12,.95,pos.y+(age-.5)*1.4))*.8;
    if(pos.y>7.6)c*=.80+.25*age;
    c=mix(c,c*vec3(.46,.44,.36),damp);
    n=normalize(n+vec3(grit*1.1+(fine-.5)*.16,(texture2D(uMicro,w*.9).r-.5)*.20,grit*1.1-(fine-.5)*.16)-seam*vec3(0.,.25,0.));
    rough=mix(.84,.42,damp*.7);gloss=mix(.16,.7,damp);
    // Shafts turn away from the room into the wall: narrow, dark re-entrant corners.
    if(pos.y<7.6&&abs(pos.x)>6.2)ao*=mix(.42,1.,smoothstep(.0,.36,7.-abs(pos.x)+.22*sat(-flatN.x*sign(pos.x))));
    ao*=1.-.5*exp(-pos.y*9.);
  }
  // Specular anti-aliasing, so pillowed glaze does not sparkle at a distance.
  vec3 dn=fwidth(n);
  rough=sqrt(clamp(rough*rough+.30*dot(dn,dn),0.,1.));
  vec3 sun=sunAt(pos,flatN);
  vec3 indirect=light;
  light+=sun*sat(dot(n,uSun));
  if(pos.z>10.)light+=waterBounce(pos,n);
  if(uFlash>0.)light+=flashlight(pos,n);
  if(pos.z<14.)light+=pilot(pos,n,uTime);
  vec3 lampL=vec3(0.,1.,0.),lampE=vec3(0.);
  if(pos.x>0.&&pos.z>24.7){lampE=doorLamp(pos,flatN,lampL);light+=lampE*sat(dot(n,lampL));}
  vec3 result=c*light*ao*(1.-metal*.88);
  if(uReflect>0.){
    vec3 dir=reflect(-v,n);
    vec3 env=roomEnv(dir,rough*7.);
    float nv=sat(dot(n,v));
    vec3 f0=mix(vec3(.040),c,metal);
    vec3 fr=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);
    // One central cube knows nothing about local shade. Weight it by the baked light here.
    float open=clamp(dot(indirect,vec3(.3,.6,.1))*3.4,.16,1.);
    env*=mix(open,1.,.30*(1.-rough));
    if(kind==K_porcelain&&uPlanar>0.){
      // The pool's mirror camera also serves the deck 105 mm above it.
      vec4 h=uGlassVP*vec4(pos.x,-.21-pos.y,pos.z,1.);
      vec2 m=h.xy/max(h.w,.0001)*.5+.5+vec2(n.x,-n.z)*mix(.10,.05,film);
      vec3 mirror=textureLod(uGlassMirror,clamp(m,.002,.998),clamp(rough*9.5,0.,6.)).rgb;
      env=mix(env,mirror,(1.-smoothstep(.30,.62,rough))*(1.-.9*smoothstep(.0,.08,max(abs(m.x-.5),abs(m.y-.5))-.44)));
    }
    result+=fr*gloss*mix(ao,1.,film)*(env*mix(1.,1.5,metal)*(1.-rough*rough*.8)+sun*ggx(n,v,uSun,rough)*1.1+lampE*ggx(n,v,lampL,max(rough,.12)));
  }
  gl_FragColor=vec4(result,1.);
}
`,L0=`// The side light occupies the right third, the rose the left two thirds.
// UV origin = first decoded pixel, matching GlassPlate::transmit.
uniform sampler2D uGlass;
// Old cathedral glass: denser dyes, and clear lights turned smoky amber.
// Twin of GlassPlate::antique in baker/glass_hall.h.
vec3 antique(vec3 c){
  float w=smoothstep(.26,.88,min(c.r,min(c.g,c.b)));
  c*=.38+.62*c;
  c=.86*c+.14*dot(c,vec3(.30,.59,.11))*vec3(1.,.90,.80);
  return c*mix(vec3(1.),vec3(.80,.61,.37),w);
}
vec3 transmission(vec2 uv, float lod) {
  vec3 ink=textureLod(uGlass,uv,lod).rgb;
  return antique(pow(max(vec3(0.),(ink*255.-37.)/218.),vec3(2.2)));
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
// Sun through a lancet with the reveal softened to the solar penumbra \`w\` (metres),
// so a distant patch has no stair-stepped outline.
vec3 softShaft(vec3 p,vec3 sunDir,float blur,float w) {
  float ray=(-7.-p.x)/sunDir.x;
  if(ray<0.)return vec3(0.);
  vec2 zy=p.zy+sunDir.zy*ray;
  float k=floor((zy.x-9.6)/4.8);
  if(k<0.||k>4.)return vec3(0.);
  float a=(zy.x-12.-k*4.8)/1.76,t=min(1.,abs(a));
  float crown=5.20+2.32*sqrt(max(0.,(1.-t)*(1.+.45*t)));
  float d=min(min((1.-abs(a))*1.76,zy.y-.68),(crown-zy.y)*.62);
  float open=smoothstep(-w,w,d);
  if(open<=0.)return vec3(0.);
  float u=clamp(.5-.5*a,.004,.996),v=clamp((7.52-zy.y)/6.84,.004,.996);
  if(k!=4.&&v>.795&&v<.915&&u>.08&&u<.33)u=1.-u;
  return transmission(vec2((2.+u)/3.,v),blur)*open;
}
`,us=`// One blockage decision for both wings, direct light and the moving bounce.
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
`,_x=`// Snell ray into the five actual charts, then Beer-Lambert attenuation.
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
    float env = exp(-3.61 * (r - waveR) * (r - waveR)) * exp(-age * 0.65) * rp.w;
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
  // The photon sheet needs the full swell; the visible skin of an indoor pool is much calmer.
  vec2 rings=interactiveRipple(p.xz,uTime,rCrest);
  slope=.50*slope+.030*ripple+.62*rings;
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
  float age=stainField(coords*.9+3.);
  vec3 china=mix(vec3(.21,.37,.41),vec3(.31,.49,.51),age)*(.78+.42*hash(floor(cell+.5)));
  // Scale line at the water surface, silt towards the foot of the walls.
  if(index>0)china=mix(china,vec3(.42,.38,.27),.55*exp(-abs(q.y+.13)*13.));
  else china*=mix(vec3(1.),vec3(.52,.55,.42),smoothstep(.50,.70,age+.25*exp(-8.*min(min(local.x,1.-local.x)*8.7,min(local.y,1.-local.y)*18.2)*.25)));
  float line=abs(mod(q.x+1.315,2.63)-1.315);
  float trim=max(strip(line,0.,.068,.022),strip(line,.19,.019,.017));
  if(index==0)china=mix(china,vec3(.012,.113,.201),trim);
  china*=1.-.48*max(grout.x,grout.y)*(1.-smoothstep(.26,.66,max(w.x,w.y)));
  vec3 towardSurface=-refract(-uSun,vec3(0,1,0),1./1.333);
  vec3 impact=q+towardSurface*((-.105-q.y)/towardSurface.y);
  float focus=texture2D(uFocus,coords/4.,.8).r;
  // Every ripple tilts the beam, so by the time it lands the leading has dissolved into colour.
  vec3 jitter=vec3(slope.x,0.,slope.y)*(-.105-q.y)*1.1;
  vec3 sunlight=(.36*sunAt(impact+jitter,vec3(0,1,0))+.64*dayCol*softShaft(impact,uSun,5.4,.22))*max(0.,dot(normal,towardSurface));
  float foot=index==0?1.:1.-.45*exp((-1.48-q.y)*5.);
  vec3 pool=china*foot*(indirect*1.15+sunlight*(.12+.60*focus));
  if(uFlash>0.)pool+=china*flashlight(q,normal);
  vec3 absorb=exp(-vec3(.46,.105,.085)*d);
  // Suspended matter glows only with the light that actually enters the water here.
  vec3 entering=indirect*.55+sunAt(p,vec3(0,1,0))*uSun.y*.32;
  pool=pool*absorb+entering*vec3(.070,.205,.200)*(1.-absorb);
  float f=.0204+.9796*pow(1.-sat(dot(n,v)),5.);
  vec4 h=uGlassVP*vec4(p,1.);
  vec2 uv=h.xy/max(h.w,.0001)*.5+.5;
  uv+=vec2(n.x,-n.z)*(.082+.064*sat(dot(n,v)));
  vec3 reflection=textureLod(uGlassMirror,clamp(uv,.001,.999),.35).rgb;
  float fringe=smoothstep(.0,.032,min(min(local.x,local.y),min(1.-local.x,1.-local.y)));
  vec3 color=mix(pool,reflection*1.06,uReflect*uPlanar*min(.965,f+.022));
  color+=sunAt(p,n)*ggx(n,v,uSun,.09)*.10;
  color+=vec3(.55,.88,.96)*rCrest*.012*(.3+dot(indirect,vec3(1.)));
  return color*mix(.70,1.,fringe);
}
`,la=`// Ageing vocabulary shared by Wings 2 to 6. Every mask is driven by building semantics
// (height above floor, distance to a sill, a rib or a water edge), never by a painted picture.
// Needs: uMicro (value fields rg, crazing b, fine a), uCement, uRust, and sat()/hash().
uniform sampler2D uCement, uRust;

// Three-octave stain field, bandwidth-limited by the texture mips.
float stainField(vec2 q){
  return .55*texture2D(uMicro,q*.083).r+.30*texture2D(uMicro,q*.31+.37).g+.15*texture2D(uMicro,q*1.27).r;
}
// Vertical runs below a horizontal source: \`below\` metres under it, \`len\` typical length.
float runs(vec2 q,float below,float len){
  if(below<0.)return 0.;
  float a=texture2D(uMicro,vec2(q.x*1.35,q.y*.045)).r*.6+texture2D(uMicro,vec2(q.x*4.1,q.y*.10)+.3).g*.4;
  float reach=len*(.35+1.3*texture2D(uMicro,vec2(q.x*.61,.17)).g);
  return smoothstep(.47,.72,a)*(1.-smoothstep(.12*reach,reach,below));
}
struct Tile { vec3 tone; vec2 grad; vec2 id; float joint, gloss, chip, seed; };
// Hand-pressed glazed tile. The pillowed face gives every tile its own moving highlight, the
// grout is a recess with its own roughness, and a few corners have lost their glaze.
Tile glazed(vec2 q,float pillow,float wear){
  vec2 id=floor(q),f=q-id-.5,pixel=max(fwidth(q),vec2(.0015));
  float seed=hash(id),seed2=hash(id+7.31);
  float vis=1.-smoothstep(.20,.62,max(pixel.x,pixel.y));
  float wob=(texture2D(uMicro,q*.41).a-.5)*.010;
  vec2 edge=.5-abs(f)+wob;
  vec2 joint=1.-smoothstep(vec2(.011)-pixel*.5,vec2(.019)+pixel*.6,edge);
  vec2 bevel=(1.-smoothstep(vec2(.012),vec2(.058)+pixel*.4,edge))*sign(f);
  float g=max(joint.x,joint.y)*vis;
  float chip=smoothstep(.10,.075,edge.x+edge.y+.10*(texture2D(uMicro,q*.77).a-.5))*step(1.-wear,seed2);
  chip=max(chip,smoothstep(.72,.76,texture2D(uMicro,q*.23+seed*.4).g+.30*wear)*step(1.-wear*.55,seed))*vis;
  vec2 tilt=(vec2(seed,seed2)-.5)*.034;
  // Biased mip: orange peel is a slow swell. Finer noise would shred the reflections.
  vec2 orange=(texture2D(uMicro,q*.33,3.2).rg-.5)*.075;
  Tile t;
  t.id=id; t.seed=seed; t.chip=chip; t.joint=g;
  t.grad=(tilt+pillow*f*f*f*8.+orange)*(1.-chip)+bevel*.30*vis+chip*(texture2D(uMicro,q*1.9).rg-.5)*.55;
  // Each firing lands on a slightly different tone. Fade it out with distance to stay quiet.
  t.tone=mix(vec3(1.),vec3(.80)+.30*seed+vec3(.05,.015,-.06)*(seed2-.5)*2.,.35+.65*vis);
  t.gloss=(1.-g)*(1.-chip);
  return t;
}
// Craquelure under the glaze, visible only within arm's reach.
float crazing(vec2 q,float seed,float range){
  return texture2D(uMicro,q).b*smoothstep(.22,.80,seed)*(1.-smoothstep(1.6,5.2,range));
}
// Copper alloys: worn bright edges, brown skin, verdigris where water sits or runs.
void bronze(inout vec3 c,inout float metal,inout float rough,inout vec2 grad,vec2 q,float damp){
  float a=stainField(q*2.6),fine=texture2D(uMicro,q*1.9).r;
  float skin=smoothstep(.36,.62,a+.22*(fine-.5));
  float green=smoothstep(.56,.76,a*.72+.28*texture2D(uMicro,vec2(q.x*.9,q.y*.23)).g+.17*damp);
  c=mix(c,c*vec3(.40,.31,.25),skin*.82);
  c=mix(c,vec3(.115,.225,.185)*(.55+.9*fine),green*.86);
  metal*=1.-.90*green;
  rough=mix(rough+.10*skin+.10*(fine-.5),.78,green);
  grad+=(texture2D(uMicro,q*3.1).rg-.5)*(.05+.22*green);
}
// Heavy marine paint over riveted steel: brush texture, chips to primer and rust on edges.
void marinePaint(inout vec3 c,inout float metal,inout float rough,inout vec2 grad,vec2 q,float damp){
  float a=stainField(q*2.1),fine=texture2D(uMicro,q*2.7).a;
  float chip=smoothstep(.590,.622,a+.12*(fine-.5)+.09*damp);
  vec3 rust=pow(texture2D(uRust,q*.9).rgb,vec3(2.2));
  rust=mix(rust,vec3(.155,.082,.040)*(.5+1.1*fine),.62);
  c=mix(c*(.72+.55*a),rust*.52,chip);
  metal=mix(.12,.05,chip);
  rough=mix(.36+.20*fine,.86,chip);
  float rim=4.*chip*(1.-chip);
  grad+=(texture2D(uMicro,q*1.7).rg-.5)*.10+rim*.24;
}

// Kiln brick, tufa ashlar and paving, all in metres of the chart's own unwrap: \`q.x\` runs along the
// course, \`q.y\` across it, on flat walls and on curved vaults alike.
struct Masonry { vec3 tone; vec2 grad; float joint, seed, vis; };
Masonry masonry(vec2 id,vec2 f,vec2 size,vec2 q,float mortar){
  Masonry m;
  vec2 pixel=max(fwidth(q),vec2(.0004));
  float seed=hash(id),seed2=hash(id+9.2);
  m.seed=seed;
  m.vis=1.-smoothstep(size.y*.20,size.y*.70,max(pixel.x,pixel.y));
  // Hand-struck arrises: each edge wanders a few millimetres and some corners are gone.
  vec2 edge=size*.5-abs(f)+(texture2D(uMicro,q*1.7+seed).rg-.5)*.010;
  float lost=smoothstep(.030,.012,edge.x+edge.y+.022*(texture2D(uMicro,q*2.9).a-.5))*step(.62,seed2);
  vec2 joint=1.-smoothstep(vec2(mortar)-pixel*.4,vec2(mortar*1.9)+pixel*.7,edge);
  // Beyond the resolution of a course the mortar survives as its average share of the wall.
  float share=2.*mortar*(1./size.x+1./size.y);
  m.joint=mix(share,max(max(joint.x,joint.y),lost*.8),m.vis);
  vec2 bevel=(1.-smoothstep(vec2(mortar*.9),vec2(mortar*3.6)+pixel,edge))*sign(f);
  m.grad=(bevel*.62+(vec2(seed,seed2)-.5)*.085)*m.vis+(texture2D(uMicro,q*1.1+seed*3.).rg-.5)*.20;
  return m;
}
Masonry courses(vec2 q,vec2 size,float mortar){
  vec2 cell=q/size;
  float row=floor(cell.y);
  cell.x+=mod(row,2.)*.5+(hash(vec2(row,3.7))-.5)*.10;
  return masonry(floor(cell),(fract(cell)-.5)*size,size,q,mortar);
}
// Two-to-one herringbone laid at 45 degrees; \`w\` is the brick width including its joint.
Masonry herringbone(vec2 q,float w){
  vec2 p=vec2(q.x+q.y,q.y-q.x)*.70710678/w,i=floor(p);
  float k=mod(i.x-i.y,4.);
  bool lying=k<1.5;
  vec2 c=lying?i+vec2(k<.5?1.:0.,.5):i+vec2(.5,k<2.5?0.:1.);
  vec2 f=(p-c)*w;
  Masonry m=masonry(c,lying?f:f.yx,vec2(2.*w,w),q,.0042);
  vec2 g=lying?m.grad:m.grad.yx;
  m.grad=vec2(g.x-g.y,g.x+g.y)*.70710678;
  return m;
}
// Every firing leaves its own colour: salmon, blood red, liver, a few glassy overburnt headers.
vec3 kiln(float seed,float fine,float age){
  float k=fract(seed*7.31);
  vec3 c=mix(vec3(.235,.112,.072),vec3(.345,.178,.104),k);
  c=mix(c,vec3(.440,.270,.165),smoothstep(.80,.97,k)*.8);
  c=mix(c,vec3(.105,.062,.054),smoothstep(.66,.88,seed));
  // Sand-struck faces: grey dust in the pores, never one flat red.
  c=mix(c,vec3(dot(c,vec3(.4,.4,.2)))*vec3(1.12,1.,.84),.30*fine);
  return c*(.50+.62*fine+.36*age);
}
// Efflorescence: salts bloom where water has just dried. \`bias\` carries the reason (a springing, a
// crown, a splash line); the mask itself is only noise around that threshold.
float efflorescence(vec2 q,float bias,float joint){
  float a=stainField(q*.72+7.),fine=texture2D(uMicro,q*1.9).a;
  return smoothstep(.520,.640,a+bias+.10*(fine-.5)+.05*joint);
}
// Sixty years of steam: soft black films that condense on the cold crown of a vault.
float steamBlack(vec2 q,float bias){
  return smoothstep(.44,.70,.62*texture2D(uMicro,q*.055+.61).r+.38*texture2D(uMicro,q*.21).g+bias);
}

// ---- Wing 5: rain-soaked stone, flaking plaster, rusted garden iron.
// Sawn slabs in broken bond: every course is cut at its own random lengths. A few have cracked.
Masonry slabs(vec2 q,vec2 size,float mortar,out float crack){
  float row=floor(q.y/size.y),h=hash(vec2(row,5.1)),w=size.x*(.78+.44*hash(vec2(row,8.7)));
  vec2 cell=vec2(q.x/w+h*7.,q.y/size.y),id=vec2(floor(cell.x),row);
  Masonry m=masonry(id,(fract(cell)-.5)*vec2(w,size.y),vec2(w,size.y),q,mortar);
  crack=texture2D(uMicro,q*.052+m.seed*3.7).b*step(.58,hash(id+2.6))*m.vis;
  m.grad+=crack*(texture2D(uMicro,q*.9).rg-.5)*.9;
  return m;
}
// Moss needs three things: water, shade and a crevice. \`bias\` adds them up; the pile is soft.
float mossField(vec2 q,float bias){
  float a=stainField(q*1.7+11.),pile=texture2D(uMicro,q*4.3).r*.6+texture2D(uMicro,q*2.1).a*.4;
  return smoothstep(.50,.62,a+bias+.16*(pile-.5));
}
vec3 mossTone(vec2 q){
  float a=texture2D(uMicro,q*3.7).r,b=texture2D(uMicro,q*.33+.2).g;
  return mix(vec3(.020,.036,.010),vec3(.082,.118,.026),a*.62+b*.5)*(.55+.8*texture2D(uMicro,q*5.1).a);
}
// Lime render that has let go of its brick: 0 = sound plaster, 1 = bare wall. \`lip\` is the broken edge.
float flaking(vec2 q,float bias,out float lip){
  float a=.62*texture2D(uMicro,q*.043+.13).r+.26*texture2D(uMicro,q*.19).g+.12*texture2D(uMicro,q*.83).r+bias;
  lip=smoothstep(.520,.548,a)*(1.-smoothstep(.552,.590,a));
  return smoothstep(.545,.556,a);
}
// Garden iron: coats of dark green lead paint, blown off by rust from the joints outwards.
void gardenIron(inout vec3 c,out float metal,out float rough,inout vec2 grad,vec2 q,float damp){
  float a=stainField(q*1.9),fine=texture2D(uMicro,q*2.7).a,coat=texture2D(uMicro,q*.31).g;
  c*=.62+.75*coat;
  c=mix(c,c*vec3(1.25,1.45,1.30)+vec3(.012,.020,.014),smoothstep(.46,.66,coat)*.7);
  float eaten=smoothstep(.535,.60,a+.14*(fine-.5)+.14*damp);
  vec3 rust=mix(pow(texture2D(uRust,q*.8).rgb,vec3(2.2)),vec3(.135,.062,.026)*(.4+1.3*fine),.70);
  float run=runs(q*vec2(2.3,1.),fract(q.y*.29)*3.,2.2);
  c=mix(c,rust*.72,max(eaten,.55*run));
  metal=.10*(1.-eaten);rough=mix(.40+.18*fine,.82,eaten);
  float rim=4.*eaten*(1.-eaten);
  grad+=(texture2D(uMicro,q*1.9).rg-.5)*(.10+.26*eaten)+rim*.22;
}

// ---- Wing 6: travertine and board-marked concrete.
// Hot-spring limestone cut across its beds: strata along q.x, drawn-out pores that follow them.
// Returns the tone; \`pore\` is how deep the surface is open here.
vec3 travertine(vec2 q,float seed,out float pore){
  vec2 s=q+vec2(seed*17.,seed*31.);
  float wave=(texture2D(uMicro,s*vec2(.05,.09)).r-.5)*.34;
  float y=s.y+wave;
  float bed=texture2D(uMicro,vec2(s.x*.018,y*.46)).r*.50+texture2D(uMicro,vec2(s.x*.035,y*1.35)).g*.32+texture2D(uMicro,vec2(s.x*.09,y*4.1)).r*.18;
  vec3 c=mix(vec3(.395,.330,.250),vec3(.570,.500,.410),smoothstep(.30,.68,bed));
  c=mix(c,vec3(.440,.335,.225),smoothstep(.58,.72,texture2D(uMicro,vec2(s.x*.026+.4,y*.71)).g)*.32);
  float a=texture2D(uMicro,vec2(s.x*.85,y*3.4)).a*.55+texture2D(uMicro,vec2(s.x*.42,y*1.9)).g*.45;
  float swarm=smoothstep(.42,.60,texture2D(uMicro,vec2(s.x*.05+.7,y*.55)).r);
  pore=smoothstep(.665-.075*swarm,.735-.06*swarm,a);
  return c*(.86+.24*seed)*(1.-.62*pore);
}
struct Board { vec3 tone; vec2 grad; float fin, hole, seed; };
// Fair-faced concrete keeps the print of its rough-sawn shuttering: grain, fins between the boards,
// a paler or darker cast per board, and the plugged tie-bolt holes on a regular grid.
Board boardMarked(vec2 q,float width){
  Board b;
  float row=floor(q.y/width),shift=hash(vec2(row,2.9))*3.4,plank=floor((q.x+shift)/3.4);
  float f=q.y/width-row-.5,pixel=max(fwidth(q.y/width),.004),vis=1.-smoothstep(.22,.75,pixel);
  b.seed=hash(vec2(row,plank));
  float grain=texture2D(uMicro,vec2(q.x*.11+b.seed*5.,q.y*2.7)).g*.6+texture2D(uMicro,vec2(q.x*.31+b.seed*9.,q.y*6.5)).r*.4;
  float cloud=stainField(q*.55+4.);
  float end=abs(fract((q.x+shift)/3.4)-.5)*3.4;
  b.fin=max(smoothstep(.040+pixel,.012,.5-abs(f)),smoothstep(.012+fwidth(q.x),.003,1.7-end)*.8)*vis;
  b.tone=mix(vec3(.205,.190,.165),vec3(.345,.322,.285),cloud*.80+.10*(b.seed-.3))*(.90+.20*grain);
  b.grad=vec2((texture2D(uMicro,vec2(q.x*.2,q.y*2.9)).a-.5)*.05,(grain-.5)*.24+sign(f)*b.fin*.12)*vis;
  vec2 t=vec2(fract(q.x/1.70+.5)-.5,fract((q.y-.62)/1.24+.5)-.5)*vec2(1.70,1.24);
  float r=length(t),e=fwidth(r)+.002;
  b.hole=1.-smoothstep(.016-e*.5,.019+e,r);
  b.grad+=t/max(r,.004)*smoothstep(.030+e,.022,r)*smoothstep(.012,.020,r)*.8;
  return b;
}
`,I0=`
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
}`;function bx(n,e){const t=new It(512,512,{type:Ei,depthBuffer:!1,wrapS:wo,wrapT:wo,generateMipmaps:!0,minFilter:Si}),i=new vt(new tn(4.64,4.64,176,176),new ht({uniforms:{uTime:n,uSun:e},side:Rt,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ko,forceSinglePass:!0,vertexShader:I0+`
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
      }`}));i.frustumCulled=!1;const o=new sa;let r=-1;return{texture:t.texture,update(s){r!==n.value&&(r=n.value,s.setRenderTarget(t),s.render(i,o),s.setRenderTarget(null))}}}function wx(n,e,t){const i=bx(t.uniforms.uTime,t.uniforms.uSun),o=["mosaic","wet-w","wet-e","wet-n","wet-s"].map(l=>{const u=n.hall.surfaces.find(f=>f.name===l);return new ft(...u.rect).multiplyScalar(1/n.hall.width)}),r={...t.uniforms,uLight:{value:ls(n.day,n.tint)},uGrid:{value:n.galleryGI.volume},uGridMin:{value:n.galleryGI.min},uSpan:{value:n.galleryGI.span},uDims:{value:n.galleryGI.dims},uGlass:{value:n.glass},uVault:{value:null},uGalleryVP:{value:e.gallery.matrix},uGalleryDepth:{value:e.gallery.depth},uGlassVP:{value:new We},uGlassMirror:{value:null},uFocus:{value:i.texture},uBasinRect:{value:o}},s=yx.replace("// COMMON",L0+cs("glass")+us).replace("// PATINA",la),a=new ht({uniforms:r,defines:Mo,vertexShader:Yo,fragmentShader:s,vertexColors:!0,side:Rt}),c=new vt(new tn(8.7,18.2).rotateX(-Math.PI/2).translate(0,-.105,21.65),new ht({uniforms:r,defines:{...Mo,WATER:1},vertexShader:`varying vec3 pos,base,N,probe;varying vec2 chart,st;flat out int kind;
        void main(){pos=position;N=normal;base=probe=vec3(0.);chart=st=uv;kind=K_basin;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:s.replace("// WATER",I0+_x)}));return c.name="Clear water",{hall:a,sheet:c,focus:i}}const Mx=`uniform sampler2D uLight, uMicro, uCeramic, uAbyssMirror, uFocus;
uniform highp sampler2DShadow uTorchDepth;
uniform samplerCube uAbyssEnv, uVault;
uniform mat4 uAbyssVP, uTorchVP;
uniform vec3 uEye, uRay, uHit, uTint, uHitN;
uniform float uTime, uBounceScale, uReflect, uFlash, uPlanar;
uniform vec4 uAbyssBasinRect[5];
uniform vec4 uRipples[8];
varying vec3 pos, base, N, probe;
varying vec2 chart, st;
flat in int kind;
// COMMON

float sat(float x) { return clamp(x, 0., 1.); }
float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
// PATINA
vec3 decodeLight(vec3 x) {
  vec3 t = pow(x, vec3(2.2));
  return t / max(1. - t, vec3(.001));
}
// Sky + lamps and the path-traced bounce. The moon itself is added per pixel by moonAt().
vec3 irradiance(vec2 uv) {
  vec3 sky = decodeLight(texture2D(uLight, uv * vec2(1., .5)).rgb);
  vec3 bounce = decodeLight(texture2D(uLight, uv * vec2(1., .5) + vec2(0., .5)).rgb);
  return sky + uBounceScale * bounce;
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
// The sea surface focuses the moon into a wandering net. Two scales of the real photon sheet
// slide across each other, so the pattern never repeats visibly along the 28 m hall.
float seaWeb(vec2 p, float lod) {
  float a = textureLod(uFocus, p * .118 + vec2(.006, -.004) * uTime, lod).r;
  float b = textureLod(uFocus, mat2(.8, .6, -.6, .8) * p * .071 - vec2(.004, .005) * uTime + .3, lod).r;
  return pow(max(0., .56 * a + .56 * b - .22), 1.7);
}
// Direct moon at p: pane shapes from the vault, caustic net from the sea above it.
vec3 moonAt(vec3 p) {
  if (p.x < 7.7) return vec3(0.);
  vec3 hit;
  float open = moonPane(p, hit);
  if (open <= 0.) return vec3(0.);
  return moonCol * open * (.40 + .78 * seaWeb(hit.xz + hit.y * .3, 2.6));
}
// Specular of the 13 dado sconces (door 3 took the place of the last one on the south side). Their diffuse light is already in the atlas and the probes.
// The two nearest bays, both walls, evaluated as one vec4 without loops or branches: a loop here
// costs the whole uber-shader registers (4 ms at 1080p). A lamp fades to exactly zero four
// metres along the wall, where the next bay takes over, so there is no seam. Mirror passes skip
// it, the lamps themselves are visible in the mirror.
vec3 sconceSpec(vec3 p, vec3 n, vec3 v, float rough) {
  if (uPlanar < .5) return vec3(0.);
  float r = max(rough, .16), a2 = r * r * r * r, k = (r + 1.) * (r + 1.) * .125;
  float nv = dot(n, v), gv = mix(sat(nv), 1., k), bay = floor((p.x - 9.7) * .25);
  vec4 dx = (9.7 + 4. * bay - p.x) + vec4(0., 0., 4., 4.);
  vec4 dz = (31.2 - p.z) + vec4(-6.32, 6.32, -6.32, 6.32);
  float dy = .48 - p.y;
  vec4 r2 = dx * dx + dz * dz + dy * dy, inv = inversesqrt(r2);
  vec4 nl = max((dx * n.x + dz * n.z + dy * n.y) * inv, 0.);
  vec4 vl = (dx * v.x + dz * v.z + dy * v.y) * inv;
  vec4 nh2 = (nl + nv) * (nl + nv) / max(2. + 2. * vl, .0001);
  vec4 q = 1. - min(nh2, 1.) * (1. - a2);
  vec4 spec = min(vec4(36.), nl * .0795775 * a2 / (q * q * max(vec4(.0001), gv * mix(nl, vec4(1.), k))));
  vec4 exists = step(vec4(-.5), vec4(bay, bay, bay + 1., bay + 1.)) * step(vec4(bay, bay, bay + 1., bay + 1.), vec4(6.5, 5.5, 6.5, 5.5));
  vec4 fade = clamp((4. - abs(dx)) * .625, 0., 1.);
  vec4 inward = clamp((dz * inv * vec4(-1., 1., -1., 1.) + .1) * 2.2222, 0., 1.);
  float inside = step(7.2, p.x) * step(p.y, 6.5);
  return vec3(2.9, 1.22, .30) * inside * dot(exists * fade * fade * (3. - 2. * fade) * inward * clamp((60. - r2) * .0556, 0., 1.), spec / (.30 + r2 * .9));
}
vec3 hallEnv(vec3 dir, float lod) {
  vec3 lo = vec3(7.7, -.1, 24.7) - pos, hi = vec3(35.7, 7.55, 37.7) - pos;
  vec3 t = max(lo / dir, hi / dir);
  float s = max(0., min(t.x, min(t.y, t.z)));
  return textureLod(uAbyssEnv, pos + dir * s - vec3(21.7, 2.35, 31.2), lod).rgb;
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
    float env = exp(-3.61 * (r - waveR) * (r - waveR)) * exp(-age * 0.65) * rp.w;
    if (env < 0.002) continue;
    float ph = (r - waveR) * 16.5;
    s += (d / max(r, 0.03)) * cos(ph) * env * 0.20;
    crest += abs(sin(ph)) * env;
  }
  return s;
}
vec3 abyssWater(vec3 p, vec3 v) {
  float rCrest = 0.;
  // Still black water: long low swell, faint capillaries, visitors' rings on top.
  vec2 slope = .30 * waveSlope(p.xz, uTime) +
    .016 * (texture2D(uMicro, p.xz * .31 + vec2(.005, -.006) * uTime).rg - .5) + interactiveRipple(p.xz, uTime, rCrest);
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 r = refract(-v, n, 1. / 1.333);
  vec2 limits = sign(r.xz) * vec2(10.5, 3.3) + vec2(21.7, 31.2) - p.xz;
  vec2 side = abs(limits) / max(abs(r.xz), vec2(.00001));
  float bottom = (-1.85 - p.y) / min(-.001, r.y);
  float d = min(bottom, min(side.x, side.y));
  vec3 q = p + d * r;
  vec2 local = (q.xz - vec2(11.2, 27.9)) / vec2(21.0, 6.6);
  vec2 tex = local, coords = q.xz;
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
  vec2 grout = 1. - smoothstep(.020 - .5 * w, .020 + .5 * w, abs(fract(cell) - .5));
  float age = stainField(coords * .8 + 5.);
  vec3 slate = mix(vec3(.060, .135, .150), vec3(.115, .235, .245), age) * (.70 + .55 * hash(floor(cell + .5)));
  // Silt lies along the foot of the walls and drifts over the floor.
  float foot = index == 0 ? min(min(local.x, 1. - local.x) * 21., min(local.y, 1. - local.y) * 6.6) : (q.y + 1.85);
  slate = mix(slate, vec3(.095, .092, .070), smoothstep(.52, .70, age + .30 * exp(-foot * 2.2)) * .75);
  slate *= 1. - .55 * max(grout.x, grout.y) * (1. - smoothstep(.26, .66, max(w.x, w.y)));
  vec3 down = refract(-moonDir, vec3(0, 1, 0), 1. / 1.333);
  vec3 entry = q - down * ((-.095 - q.y) / -down.y);
  vec3 hit;
  float open = moonPane(entry, hit);
  float web = texture2D(uFocus, (coords + normal.xz * .2) / 4., 1.4).r;
  vec3 moon = moonCol * open * max(0., dot(normal, -down)) * (.13 + .42 * web) * smoothstep(.10, 1.25, seaWeb(hit.xz * .8, 3.6)) * 1.35;
  vec3 pool = slate * (gi + moon) * (1. - .45 * exp(-foot * 4.));
  if (uFlash > 0.) pool += slate * flashlight(q, normal);
  vec3 absorb = exp(-vec3(.62, .150, .100) * d);
  vec3 h0;
  vec3 entering = gi * .5 + moonCol * moonPane(p, h0) * .12;
  pool = pool * absorb + entering * vec3(.020, .105, .125) * (1. - absorb);
  float f = .0204 + .9796 * pow(1. - sat(dot(n, v)), 5.);
  vec4 h = uAbyssVP * vec4(p, 1.);
  vec2 uv = h.xy / max(h.w, .0001) * .5 + .5;
  uv += vec2(n.x, -n.z) * (.076 + .062 * sat(dot(n, v)));
  vec3 reflection = textureLod(uAbyssMirror, clamp(uv, .001, .999), .3).rgb;
  float fringe = smoothstep(.0, .028, min(min(local.x, local.y), min(1. - local.x, 1. - local.y)));
  vec3 color = mix(pool, reflection * 1.05, uReflect * uPlanar * min(.965, f + .03));
  color += moonAt(p) * ggx(n, v, moonDir, .085) * .10;
  color += sconceSpec(p, n, v, .12) * .30;
  color += vec3(.32, .70, .85) * rCrest * .010;
  return color * mix(.72, 1., fringe);
}
#endif

void main() {
  vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
  vec3 v = normalize(cameraPosition - pos);
  float range = length(cameraPosition - pos);
  #ifdef WATER
    gl_FragColor = vec4(abyssWater(pos, v), 1.);
    return;
  #endif
  if (kind == K_amberLamp) {
    // Ribbed opal lens with a filament behind it: a hot core that dies towards the frame.
    vec2 q = st - .5;
    float core = exp(-dot(q * vec2(1.7, 2.6), q * vec2(1.7, 2.6)) * 3.2);
    float ribs = .80 + .20 * cos(st.x * 6.2831853 * 11.);
    gl_FragColor = vec4(mix(vec3(1.05, .30, .035), vec3(6.2, 3.3, 1.15), core * core) * ribs * (.30 + .95 * core), 1.);
    return;
  }
  if (kind == K_porthole) {
    // Thick domed glass. What is seen through it is the other room's own light field.
    vec2 q = vec2(pos.y - 1.68, (st.x - .5) * .46);
    vec2 disc = vec2(pos.y - 1.68, 0.);
    vec3 look = -v;
    vec3 gn = normalize(n + vec3(0., disc.x * 1.6, 0.) + vec3(0., 1., 1.) * (texture2D(uMicro, pos.yz * 1.3).rgr - .5) * .05);
    vec3 through = refract(look, gn, .82);
    bool intoSea = look.x > 0.;
    vec3 far = intoSea ? textureLod(uAbyssEnv, through, 1.5).rgb : textureLod(uVault, through, 1.5).rgb;
    float fr = .05 + .7 * pow(1. - sat(abs(dot(gn, v))), 4.);
    float grime = smoothstep(.38, .66, stainField(pos.yz * 5.));
    vec3 near = intoSea ? textureLod(uVault, reflect(look, gn), 2.).rgb : textureLod(uAbyssEnv, reflect(look, gn), 2.).rgb;
    gl_FragColor = vec4(far * vec3(.52, .80, .78) * (1. - .55 * grime) + near * fr * uReflect + probe * .05 * grime, 1.);
    return;
  }
  if (kind == K_lamp) {
    gl_FragColor = vec4(base * (base.r > base.b ? 5.5 : .9), 1.);
    return;
  }
  vec3 c = base;
  bool isBaked = kind == K_abyssPortal || kind == K_basaltWall || kind == K_basaltDeck || kind == K_abyssBasin;
  vec3 light = isBaked ? irradiance(chart) : probe;
  vec3 indirect = light, flatN = n;
  float metal = 0., rough = .30, ao = 1., gloss = 1., film = 0., damp = 0.;

  if (kind == K_basaltDeck || kind == K_basaltWall || kind == K_abyssBasin) {
    bool vertical = abs(n.y) < .5, alongX = abs(n.x) > .5;
    vec3 ux = alongX ? vec3(0, 0, 1) : vec3(1, 0, 0), uy = vertical ? vec3(0, 1, 0) : vec3(0, 0, 1);
    vec2 q = vec2(dot(pos, ux), dot(pos, uy));
    vec2 size = kind == K_basaltDeck ? vec2(.92, .46) : vec2(.80, .35);
    vec2 cell = q / size;
    cell.x += mod(floor(cell.y), 2.) * .5;
    vec2 id = floor(cell), f = (fract(cell) - .5) * size, pixel = max(fwidth(q), vec2(.0006));
    float seed = hash(id), age = stainField(q * .85), fine = texture2D(uMicro, q * 1.45).a;
    float grit = texture2D(uCement, q * .63 + seed).r - .755;
    vec2 edge = size * .5 - abs(f) + (texture2D(uMicro, q * .9).r - .5) * .010;
    vec2 joint = 1. - smoothstep(vec2(.004) - pixel * .4, vec2(.008) + pixel * .7, edge);
    vec2 bevel = (1. - smoothstep(vec2(.006), vec2(.022) + pixel, edge)) * sign(f);
    float vis = 1. - smoothstep(.05, .16, max(pixel.x, pixel.y));
    float g = max(joint.x, joint.y) * vis;
    // Split-faced basalt: vesicles, a grey bloom of salt, slabs from different beds.
    float pit = smoothstep(.62, .78, fine * .6 + texture2D(uMicro, q * .67).g * .4);
    c = mix(vec3(.058, .062, .066), vec3(.108, .110, .107), age) * (.74 + .46 * seed) * (1. + grit * 3.2);
    c *= 1. - .45 * pit;
    float bloomSalt = smoothstep(.56, .74, age + .10 * fine);
    c = mix(c, vec3(.20, .205, .195), bloomSalt * .26);
    vec2 tilt = (vec2(seed, hash(id + 5.1)) - .5) * .040;
    vec2 grad = tilt + bevel * .34 * vis + (texture2D(uMicro, q * .55).rg - .5) * .13 + vec2(grit, -grit) * .8;
    rough = mix(.50, .74, bloomSalt) + .12 * pit;
    if (kind == K_basaltDeck) {
      float d = max(abs(pos.x - 21.7) - 10.5, abs(pos.z - 31.2) - 3.3);
      float wall = min(6.5 - abs(pos.z - 31.2), min(pos.x - 7.7, 35.7 - pos.x));
      float level = age + .20 * (fine - .5) + .15 * exp(-max(0., d) * 1.3) - .10 * g + .06 * (seed - .5) - .535;
      damp = max(smoothstep(-.16, .02, level), .55 * exp(-max(0., d - .1) * 1.6));
      film = smoothstep(0., .014, level) * (1. - pit * .5);
      float a = fwidth(d) + .0002, inlay = strip(d, .28, .018, a);
      vec3 b = vec3(.52, .35, .14); float bm = .9, br = .34; vec2 bg = vec2(0.);
      bronze(b, bm, br, bg, q * 1.3, .5);
      c = mix(c, b, inlay); metal = bm * inlay; rough = mix(rough, br, inlay); film *= 1. - inlay;
      ao *= 1. - .66 * exp(-max(0., wall) * 5.5);
    } else {
      damp = (1. - smoothstep(.02, .55, pos.y - .35 * age)) * .85;
      damp = max(damp, .8 * runs(q * 1.3, (pos.x < 7.75 ? 5.8 : 1.02) - pos.y, pos.x < 7.75 ? 4.2 : .8));
      c = mix(c, vec3(.062, .078, .055), damp * smoothstep(.42, .62, age) * .6);
      ao *= 1. - .60 * exp(-max(0., pos.y) * 7.);
      if (flatN.y < .5 && pos.x > 7.75) ao *= 1. - .45 * exp(-max(0., 1.03 - pos.y) * 11.);
      float a = fwidth(pos.y) + .0002, belt = strip(pos.y, .96, .014, a) * step(flatN.y, .5);
      c = mix(c, vec3(.30, .205, .095), belt); metal = .8 * belt;
    }
    c = mix(c, vec3(.024, .025, .024), g);
    rough = mix(rough, .90, g);
    c *= mix(1., .50, damp);
    rough = mix(rough, .24 + .16 * fine, damp * (1. - g));
    gloss = mix(.55, 1., damp) * (1. - .7 * g);
    ao *= 1. - .40 * g;
    grad *= 1. - .93 * film;
    n = normalize(n + ux * grad.x + uy * grad.y);
    rough = mix(rough, .035, film);
    c *= mix(1., .70, film);
  } else {
    // Cast and rolled metal. Local axes follow the member, so grain never swims.
    vec2 q = abs(flatN.x) > .7 ? pos.zy : abs(flatN.y) > .7 ? vec2(pos.x + 3., pos.z * 2.3) : vec2(pos.x + pos.z * .37, pos.y + pos.z * .29);
    // A probe that lands beside a sconce would flood its own hood; keep the casting in range.
    light *= min(1., 1.1 / max(.01, dot(light, vec3(.3, .5, .2))));
    vec2 g = vec2(0.);
    float low = 1. - smoothstep(.0, 1.5, pos.y);
    if (kind == K_abyssPortal) {
      // Riveted bronze liner plates inside the 70 cm reveal.
      c = vec3(.40, .275, .125); metal = .92; rough = .36;
      bronze(c, metal, rough, g, q * .9, .5 * low + .1);
      vec2 plate = abs(fract(vec2(q.x / .70, q.y / .62)) - .5);
      float seam = smoothstep(.485, .497, max(plate.x, plate.y));
      c *= 1. - .7 * seam; g += seam * .3;
      damp = .5 * low;
    } else if (kind == K_gunmetal) {
      c = vec3(.064, .084, .088); metal = .15; rough = .40;
      marinePaint(c, metal, rough, g, q, .6 * low + .35 * smoothstep(.2, .9, flatN.y));
      damp = .35 * low;
    } else if (kind == K_iron) {
      c = vec3(.36, .235, .105); metal = .93; rough = .37;
      bronze(c, metal, rough, g, q, .45 * low + .30 * smoothstep(.3, .95, flatN.y));
      // Hammered skin of the cast leaves.
      g += (texture2D(uMicro, q * .72).rg - .5) * .16;
    } else if (kind == K_brass) {
      c = vec3(.62, .42, .175); metal = .96; rough = .27;
      bronze(c, metal, rough, g, q * 1.4, .25 * low);
    } else if (kind == K_stone) {
      float age = stainField(q * 1.1), grit = texture2D(uCement, q * .8).r - .755, fine = texture2D(uMicro, q * 1.6).a;
      c = mix(vec3(.056, .060, .064), vec3(.108, .110, .107), age) * (1. + grit * 3.);
      damp = max(low * .75, .8 * runs(q * 1.4, 1.05 - pos.y, .9));
      c *= mix(1., .52, damp);
      rough = mix(.62, .28, damp); gloss = mix(.5, 1., damp); metal = 0.;
      g += vec2(grit, fine - .5) * .55;
      ao *= 1. - .5 * exp(-max(0., pos.y) * 7.);
    } else {
      rough = .5;
    }
    vec3 t1 = normalize(cross(flatN, abs(flatN.y) > .8 ? vec3(1, 0, 0) : vec3(0, 1, 0)));
    n = normalize(n + (t1 * g.x + cross(flatN, t1) * g.y) * .75);
  }
  vec3 dn = fwidth(n);
  rough = sqrt(clamp(rough * rough + .30 * dot(dn, dn), 0., 1.));

  vec3 moon = moonAt(pos + flatN * .015);
  light += moon * sat(dot(n, moonDir)) * smoothstep(-.02, .10, dot(flatN, moonDir));
  vec3 lampL = vec3(0., 1., 0.), lampE = vec3(0.);
  if (pos.x < 15.) { lampE = doorLamp(pos, flatN, lampL); light += lampE * sat(dot(n, lampL)); }
  else if (pos.x > 27.5 && pos.z > 31.) { lampE = heatLamp(pos, flatN, lampL); light += lampE * sat(dot(n, lampL)); }
  if (uFlash > 0.) light += flashlight(pos, n);
  vec3 result = c * light * ao * (1. - metal * .70);

  if (uReflect > 0.) {
    vec3 dir = reflect(-v, n);
    vec3 env = hallEnv(dir, rough * 7.);
    float nv = sat(dot(n, v));
    vec3 f0 = mix(vec3(.042), c, metal);
    vec3 fr = f0 + (max(vec3(1. - rough), f0) - f0) * pow(1. - nv, 5.);
    float open = clamp(dot(indirect, vec3(.3, .5, .2)) * 6., .32, 1.);
    env *= mix(open, 1., .5 * (1. - rough));
    if (kind == K_basaltDeck && uPlanar > 0.) {
      vec4 h = uAbyssVP * vec4(pos.x, -.19 - pos.y, pos.z, 1.);
      vec2 m = h.xy / max(h.w, .0001) * .5 + .5 + vec2(n.x, -n.z) * mix(.11, .05, film);
      vec3 mirror = textureLod(uAbyssMirror, clamp(m, .002, .998), clamp(rough * 9.5, 0., 6.)).rgb;
      env = mix(env, mirror, 1. - smoothstep(.34, .66, rough));
    }
    vec3 lamps = sconceSpec(pos, n, v, rough);
    result += fr * gloss * mix(ao, 1., film) * (env * mix(1., 1.6, metal) * (1. - rough * rough * .75)
      + moon * ggx(n, v, moonDir, rough) * step(0., dot(flatN, moonDir)) + lamps + lampE * ggx(n, v, lampL, max(rough, .12)));
  }
  gl_FragColor = vec4(result, 1.);
}
`,Sx=`// Night sea outside Wing 3. Seen through the vault, so every ray is first bent by the pane it
// crosses; then a layered seabed, parallel moon shafts, drifting snow and the bright Snell
// window are composited back to front in one shared radiance model (ocean.glsl).
uniform float uTime, uReflect, uBounceScale, uPlanar;
uniform sampler2D uMicro, uFocus;
varying vec3 pos, N;
// OCEAN

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
// Laminated acrylic, slightly bulged between the frames: a small prism step at every mullion.
vec3 throughPane(vec3 r) {
  vec2 o = vec2(cameraPosition.z - 31.2, cameraPosition.y - 1.05), d = vec2(r.z, r.y);
  float a = dot(d, d), b = dot(o, d), c = dot(o, o) - 6.46 * 6.46;
  float k = b * b - a * c;
  if (k <= 0. || a < 1.e-5 || c > 0.) return r;
  float s = (-b + sqrt(k)) / a;
  vec3 h = cameraPosition + r * s;
  if (h.x > 35.7) {
    float e = (35.7 - cameraPosition.x) / max(r.x, 1.e-4);
    h = cameraPosition + r * e;
    vec2 cell = vec2(fract((h.z - 31.2) / 3.6) - .5, (h.y - 3.6) * .3);
    return normalize(r + vec3(0., cell.y * .020, cell.x * .045));
  }
  float ang = atan(h.y - 1.05, -(h.z - 31.2)) * 57.29578;
  float m = min(ang, 180. - ang), pane = m < 20. ? m / 20. - .5 : m < 46. ? (m - 33.) / 26. : m < 72. ? (m - 59.) / 26. : (ang - 90.) / 36.;
  if (m < 72. && ang > 90.) pane = -pane;
  vec2 cell = vec2(fract((h.x - 7.7) * .25) - .5, pane);
  vec2 wave = texture2D(uMicro, vec2(h.x * .031, ang * .0035)).rg - .5;
  vec3 t = normalize(vec3(0., -(h.z - 31.2), h.y - 1.05));
  return normalize(r + vec3(1., 0., 0.) * (cell.x * .050 + wave.x * .030) + t * (cell.y * .034 + wave.y * .030));
}

void main() {
  if (seaHidden(pos)) discard;
  vec3 r = throughPane(normalize(pos - cameraPosition));
  vec3 eye = cameraPosition;
  vec3 c = seaBody(r);
  float flatLen = max(length(r.xz), .02);

  // Sea surface: total reflection outside the Snell window, silver glitter around the moon.
  if (r.y > .10) {
    float s = (seaTop - eye.y) / r.y;
    vec2 w = eye.xz + r.xz * s;
    vec2 swell = texture2D(uMicro, w * .0125 + vec2(.0021, -.0014) * uTime).rg - .5;
    vec2 chop = texture2D(uMicro, w * .0410 - vec2(.0040, .0030) * uTime).rg - .5;
    vec3 bent = normalize(r + vec3(swell.x + chop.x * .6, 0., swell.y + chop.y * .6) * .55);
    float m = max(0., dot(bent, moonDir));
    float web = texture2D(uFocus, w * .052 + swell * .4).r;
    float window = smoothstep(.55, .86, r.y + chop.x * .22);
    float fade = exp(-s * .040);
    c += fade * (vec3(1.5, 2.35, 2.9) * pow(m, 260.) * 2.6 + vec3(.42, .80, 1.02) * pow(m, 30.) * (.35 + .9 * web)
      + vec3(.035, .135, .185) * window * (.5 + .8 * web));
  }

  // Parallel shafts. Density falls with depth below the surface and along the sight line.
  float beams = 0.;
  // Mirror and cube passes march a third of the steps.
  int steps = uPlanar > .5 ? 12 : 4;
  float stride = 31.2 / float(steps);
  for (int i = 0; i < steps; i++) {
    float d = 7. + (float(i) + .5) * stride;
    vec3 p = eye + r * d;
    float depth = max(0., seaTop - p.y);
    beams += stride / 2.6 * seaBeam(p, uTime) * exp(-depth * .085 - d * .050) * smoothstep(-7., 3., p.y);
  }
  float phase = .30 + 1.5 * pow(max(0., dot(r, moonDir)), 3.);
  c += vec3(.050, .135, .175) * beams * phase;

  // Reef ridges at four true distances, so they slide past each other as you walk.
  if (r.y < .42) {
    for (int i = 3; i >= 0; i--) {
      float D = 9.5 + float(i) * 6.5;
      vec3 p = eye + r * (D / flatLen);
      vec2 a = vec2(atan(p.z - 31.2, p.x - 21.7) * 2.2 + float(i) * 1.7, float(i) * .37);
      float ridge = texture2D(uMicro, vec2(a.x * .055, a.y)).r * 7.2 + texture2D(uMicro, vec2(a.x * .19, a.y + .3)).g * 2.3
        + texture2D(uMicro, vec2(a.x * .74, a.y + .6)).r * .7;
      // Kelp: tall thin blades rooted on the nearer ridges, bending with the swell.
      float blade = texture2D(uMicro, vec2(a.x * 1.9 + .012 * p.y * sin(uTime * .35 + a.x * 3.), a.y + .8)).a;
      float kelp = i < 3 ? smoothstep(.60, .74, blade) * 4.6 * texture2D(uMicro, vec2(a.x * .13, a.y + .5)).r : 0.;
      float top = ridge - 5.1 + .35 * float(i);
      float soft = .10 + .05 * float(i);
      float rock = smoothstep(soft, -soft, p.y - top);
      rock = max(rock, smoothstep(soft, -soft, p.y - top - kelp) * .85);
      float mist = 1. - exp(-D * .070);
      float lit = textureLod(uFocus, p.xz * .06 + p.y * .05, 4.).r * smoothstep(1.6, 0., top - p.y);
      vec3 stone = vec3(.0022, .0068, .0088) + vec3(.012, .036, .044) * lit;
      c = mix(c, mix(stone, seaBody(normalize(vec3(r.x, max(r.y, .03), r.z))) * .92, mist), rock);
    }
  }

  // Marine snow on three shells. Points shrink and dim with distance, no glowing blobs.
  for (int k = 0; k < 3; k++) {
    float scale = 26. + 24. * float(k);
    vec2 g = vec2(atan(r.z, r.x) * scale, r.y / flatLen * scale * .8 + uTime * (.16 - .03 * float(k)));
    vec2 id = floor(g), f = fract(g) - .5;
    float seed = hash21(id + float(k) * 17.);
    if (seed > .80 && abs(r.y) < .92) {
      vec2 j = (vec2(hash21(id + 4.2), hash21(id + 8.9)) - .5) * .7;
      float size = mix(.030, .075, hash21(id + 2.7));
      float dot1 = smoothstep(size, size * .25, length(f - j));
      c += vec3(.09, .19, .22) * dot1 * (.30 + .9 * beams * .35) * (1. - .22 * float(k));
    }
  }
  c *= mix(.86, 1., uBounceScale);
  gl_FragColor = vec4(c, 1.);
}
`,Ur=`// Moonlight through the ribbed vault of Wing 3, solved analytically.
// The baked atlas stores sky + lamps + bounces; this directional term stays at runtime so the
// pane shapes are crisp at 4K and the sea-surface caustics inside them can move.
// moonDir / moonCol are the twins of moonDir / moonDirectColor in baker/underwater_hall.h.
const vec3 moonDir=normalize(vec3(0.34,0.74,-0.52));
const vec3 moonCol=vec3(1.15,1.80,2.45);
const float vaultR=6.36;

// Fraction of the moon left by ribs, purlins, apse mullions and the stone dado. \`hit\` is where
// the ray leaves the glass; the penumbra widens with the distance to the frame.
float moonPane(vec3 p,out vec3 hit){
  vec2 o=vec2(p.z-31.2,p.y-1.05), d=vec2(moonDir.z,moonDir.y);
  float a=dot(d,d), b=dot(o,d), c=dot(o,o)-vaultR*vaultR;
  float s=(-b+sqrt(max(0.,b*b-a*c)))/a;
  hit=p+moonDir*s;
  float open=1.;
  if(hit.x>35.7){
    float e=max(0.,(35.7-p.x)/moonDir.x);
    hit=p+moonDir*e;
    float w=.012+.010*e;
    float bar=min(min(abs(hit.z-31.2),abs(abs(hit.z-31.2)-3.6)),abs(hit.y-3.6)*1.25);
    open*=smoothstep(.09-w,.09+w,bar)*smoothstep(1.05-w,1.05+w,hit.y);
  }else{
    float w=.014+.010*s;
    float rib=abs(fract((hit.x-7.7)*.25+.5)-.5)*4.;
    open*=smoothstep(.15-w,.15+w,rib);
    // Six purlins at 20, 46, 72 and the mirrored angles.
    float ang=atan(hit.y-1.05,-(hit.z-31.2))*57.29578;
    float m=min(ang,180.-ang);
    float pur=min(min(abs(m-20.),abs(m-46.)),abs(m-72.))*.1110;
    open*=smoothstep(.07-w,.07+w,pur);
    // North dado (z = 24.7) shades whatever sits right behind it.
    float t=(24.98-p.z)/moonDir.z;
    if(t>0.)open*=smoothstep(1.05-.02-.01*t,1.05+.02+.01*t,p.y+moonDir.y*t);
  }
  return open*step(7.7,hit.x);
}
`,ic=`// One night sea for the backdrop dome, the whale's fog, the porthole glass and the vault haze.
// Radiance is a function of direction plus world-space beams, so anything placed in the water
// dissolves into exactly the colour that is drawn behind it.
const float seaTop=17.5;
vec3 seaBody(vec3 r){
  float up=r.y;
  vec3 c=mix(vec3(.0012,.0042,.0085),vec3(.0030,.0130,.0240),smoothstep(-.30,.10,up));
  c=mix(c,vec3(.0085,.0410,.0700),smoothstep(.02,.52,up));
  c=mix(c,vec3(.0300,.1300,.2000),smoothstep(.42,.95,up));
  // Forward scattering around the moon: broad veil plus a tight core.
  float m=max(0.,dot(r,moonDir));
  c+=vec3(.058,.165,.225)*pow(m,6.)+vec3(.18,.38,.48)*pow(m,34.);
  return c;
}
// Parallel shafts: the density is constant along moonDir and only varies across it.
// Explicit LOD: inside a ray march the 2x2 derivatives straddle depth edges and would drop to
// the coarsest mip there, punching dark blocks along every silhouette.
float seaBeam(vec3 p,float t){
  vec2 q=p.xz-moonDir.xz*(p.y/moonDir.y);
  float a=textureLod(uMicro,q*.0105+vec2(.0011,-.0007)*t,2.).r;
  float b=textureLod(uMicro,q*.0290-vec2(.0016,.0012)*t,3.).g;
  return smoothstep(.53,.80,a*.62+b*.46);
}
`,Tx=`// The inner face of the 6.5 m acrylic vault: warm lamp glints, a soft picture of the hall,
// a milky condensation line that follows the cold frames, and droplets with cleared runs.
uniform float uTime, uReflect;
uniform sampler2D uMicro;
uniform samplerCube uAbyssEnv;
varying vec3 pos, N;
float sat(float x) { return clamp(x, 0., 1.); }
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
void main() {
  // The heat-lock housing stands where three panes of bay 7 used to be.
  if (seaHidden(pos) || (pos.z > 37.1 && abs(pos.x - 33.7) < 1.4 && pos.y < 3.17)) discard;
  bool apse = abs(N.x) > .5;
  vec3 n = -normalize(N), v = normalize(cameraPosition - pos);
  float ang = atan(pos.y - 1.05, -(pos.z - 31.2)) * 57.29578, m = min(ang, 180. - ang);
  vec2 q = apse ? pos.zy : vec2(pos.x, ang * .1127); // metres on the developed surface
  float rib = apse ? min(abs(pos.z - 31.2), abs(abs(pos.z - 31.2) - 3.6)) : abs(fract((pos.x - 7.7) * .25 + .5) - .5) * 4.;
  float purlin = apse ? abs(pos.y - 3.6) : min(min(abs(m - 20.), abs(m - 46.)), abs(m - 72.)) * .1127;
  float frame = min(max(0., rib - .15), max(0., purlin - .07));
  float sill = max(0., pos.y - 1.09);
  vec2 warp = texture2D(uMicro, q * .062).rg - .5, fine = texture2D(uMicro, q * .37).rg - .5;

  // Condensation: heaviest above the sill and in the corners of the frames.
  float cloud = texture2D(uMicro, q * .115 + .3).r * .6 + texture2D(uMicro, q * .43).g * .4;
  float cold = .95 * exp(-sill * 1.15) + .62 * exp(-frame * 5.2);
  float fog = smoothstep(.36, .98, cold * (.62 + .9 * cloud));
  // Drops that grew too heavy have wiped vertical tracks through the bloom.
  float lane = texture2D(uMicro, vec2(q.x * 1.05 + warp.y * .12, .37)).a;
  float track = smoothstep(.66, .74, lane) * smoothstep(.2, 1.2, sill) * step(.4, .4 + cloud);
  fog *= 1. - .82 * track;

  // Beads: two sizes, each a tiny lens with its own bright and dark limb.
  vec3 bead = vec3(0.);
  float range = length(cameraPosition - pos), wet = 0.;
  float near = 1. - smoothstep(3.2, 9., range);
  for (int k = 0; k < 2 && near > 0.; k++) {
    float s = k == 0 ? 26. : 61.;
    vec2 g = q * s, id = floor(g), f = fract(g) - .5;
    float seed = hash21(id + float(k) * 9.);
    float need = sat(cold * 1.5 + track * .5);
    if (seed < need * .52) {
      vec2 o = (vec2(hash21(id + 1.7), hash21(id + 5.3)) - .5) * .5;
      float rad = .12 + .26 * hash21(id + 3.1);
      vec2 d = (f - o) / rad;
      float inside = smoothstep(1., .82, length(d));
      wet = max(wet, inside);
      bead += inside * (vec3(.10, .20, .24) * smoothstep(-.1, 1., d.y) + vec3(.55, .74, .80) * smoothstep(.34, .10, length(d - vec2(-.3, .42))) - .015);
    }
  }
  bead *= near;

  vec3 gn = normalize(n + vec3(warp.x, warp.y, warp.x) * .055 + vec3(fine.x, fine.y, -fine.x) * .020);
  float nv = sat(abs(dot(gn, v)));
  float fr = .030 + .78 * pow(1. - nv, 4.6);
  vec3 dir = reflect(-v, gn);
  vec3 lo = vec3(7.7, 0., 24.7) - pos, hi = vec3(35.7, 7.55, 37.7) - pos, t = max(lo / dir, hi / dir);
  vec3 hall = textureLod(uAbyssEnv, pos + dir * max(0., min(t.x, min(t.y, t.z))) - vec3(21.7, 2.35, 31.2), 1.6).rgb;
  hall = min(hall, vec3(.45));
  vec3 calm = reflect(-v, normalize(n + vec3(warp.x, warp.y, warp.x) * .010 + vec3(fine.x, fine.y, -fine.x) * .010));
  // Amber sconces: stretched glints in the pane, and a halo where they light the fog.
  vec3 glint = vec3(0.);
  float halo = 0., bay = floor((pos.x - 7.7) * .25);
  for (int i = -2; i <= 2; i++)
    for (int s = -1; s <= 1; s += 2) {
      float k = bay + float(i);
      if (k < 0. || k > (s > 0 ? 5. : 6.)) continue;
      vec3 L = vec3(9.7 + 4. * k, .48, 31.2 + float(s) * 6.3) - pos;
      float d2 = dot(L, L);
      L *= inversesqrt(d2);
      vec3 e = L - calm;
      float lobe = exp(-(dot(e.xz, e.xz) * 5200. + e.y * e.y * 1300.));
      glint += vec3(2.6, 1.15, .29) * lobe / (1. + d2 * .012);
      halo += 1. / (.8 + d2 * d2 * 1.1 + d2);
    }
  // Eighty millimetres of acrylic read as a green-black edge right beside the frame.
  float edge = exp(-frame * 26.);
  float seam = smoothstep(.018, .006, abs(frame - .034)) * .5;
  vec3 mist = vec3(.018, .047, .062) + vec3(.36, .155, .040) * halo * .17;
  vec3 add = (hall * fr + glint * (.25 + fr * 1.6)) * uReflect * (1. - .75 * fog) + mist * fog + bead * (.12 + .6 * halo + .10) + vec3(.030, .085, .090) * seam;
  float cover = sat(fog * .50 + edge * .62 + fr * .50 + wet * near * .10);
  gl_FragColor = vec4(add, cover);
}
`,Gi=`// Doorway sight clip for door 3 (z = 37.6, arch 2.2 x 3.05 m around x = 33.7).
// The ocean outside the glass and the brick vault behind the heat lock share the same cubic metres
// of world space. A fragment is real only if the straight line from the lens reaches it through the
// right side of the wall, so one plane intersection per fragment replaces any stencil or portal
// render. Mirror cameras need no special case: a virtual sight line crosses the door exactly where
// the reflected one does. Below zero = inside the arch.
float sight3(vec3 p) {
  vec2 q = mix(cameraPosition.xy, p.xy, (37.6 - cameraPosition.z) / (p.z - cameraPosition.z));
  return length(vec2((q.x - 33.7) / 1.1, max(0., q.y - 2.25) / .8)) - 1.;
}
// Brick vault, steam and heat-lock leaves seen from the gallery: only through the arch.
bool vaultHidden(vec3 p) { return p.z > 37.6 && cameraPosition.z < 37.6 && sight3(p) > 0.; }
// Sea, whale, jellyfish and acrylic: everywhere except through the arch, and from inside the vault
// nothing but what the arch frames.
bool seaHidden(vec3 p) {
  bool beyond = p.z > 37.6, framed = sight3(p) < 0.;
  return cameraPosition.z < 37.6 ? beyond && framed : beyond || !framed;
}
// Door 4 (x = 40.05, arch 2.3 x 3.3 m around z = 60.4) and door 5 (z = 70.85, arch 2.6 x 3.4 m around
// x = 51.4), signed the same way.
float sight4(vec3 p) {
  vec2 q = mix(cameraPosition.zy, p.zy, (40.05 - cameraPosition.x) / (p.x - cameraPosition.x));
  return length(vec2((q.x - 60.4) / 1.15, max(0., q.y - 2.4) / .9)) - 1.;
}
float sight5(vec3 p) {
  vec2 q = mix(cameraPosition.xy, p.xy, (70.85 - cameraPosition.z) / (p.z - cameraPosition.z));
  return length(vec2((q.x - 51.4) / 1.3, max(0., q.y - 3.1) / .3)) - 1.;
}
// Solid things of two rooms that share a door: seen from the far side only through the arch.
bool beyond4(vec3 p) { return (p.x < 40.05) != (cameraPosition.x < 40.05) && sight4(p) > 0.; }
bool beyond5(vec3 p) { return (p.z < 70.85) != (cameraPosition.z < 70.85) && sight5(p) > 0.; }
// The two skies are both 94 m spheres around the lens. A ray belongs to the storm unless it leaves
// through door 5, and to the dawn exactly when it does not belong to the storm: every pixel is
// claimed once, from either side, with no blend and no stencil.
bool stormHidden(vec3 p) {
  bool south = p.z > 70.85, framed = sight5(p) < 0.;
  return cameraPosition.z < 70.85 ? south && framed : south || !framed;
}
bool dawnHidden(vec3 p) { return !stormHidden(p); }
`,F0={x:24.6,z:31.2,y:9.7,rx:11.2,rz:5.6,speed:.062,phase:4.95};function Ex(n,e,t,i){const o=["abyss-mosaic","abyss-wet-w","abyss-wet-e","abyss-wet-n","abyss-wet-s"].map(v=>{const g=n.abyss.surfaces.find(m=>m.name===v);return new ft(...g.rect).multiplyScalar(1/n.abyss.width)}),r={...t.uniforms,uLight:{value:ls(n.abyssSky,n.abyssBounce)},uGrid:{value:n.abyssGI.volume},uGridMin:{value:n.abyssGI.min},uSpan:{value:n.abyssGI.span},uDims:{value:n.abyssGI.dims},uAbyssEnv:{value:null},uFocus:i.uniforms.uFocus,uVault:i.uniforms.uVault,uAbyssVP:{value:new We},uAbyssMirror:{value:null},uAbyssBasinRect:{value:o}},s=Mx.replace("// COMMON",cs("abyss")+us+Ur).replace("// PATINA",la),a=new ht({uniforms:r,defines:Mo,vertexShader:Yo,fragmentShader:s,vertexColors:!0,side:Rt}),c=new vt(new tn(21,6.6).rotateX(-Math.PI/2).translate(21.7,-.095,31.2),new ht({uniforms:r,defines:{...Mo,WATER:1},vertexShader:`varying vec3 pos,base,N,probe;varying vec2 chart,st;flat out int kind;
        void main(){pos=position;N=normal;base=probe=vec3(0.);chart=st=uv;kind=K_abyssBasin;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:s}));c.name="Abyss reflection pool";const l=new ht({uniforms:{uTime:t.uniforms.uTime,uReflect:t.uniforms.uReflect,uBounceScale:t.uniforms.uBounceScale,uMicro:t.uniforms.uMicro,uFocus:r.uFocus,uPlanar:t.uniforms.uPlanar},side:en,vertexShader:`varying vec3 pos, N;
      void main(){ pos=(modelMatrix*vec4(position,1.)).xyz; N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.); }`,fragmentShader:Sx.replace("// OCEAN",Ur+ic+Gi)}),u=new ht({uniforms:{uTime:t.uniforms.uTime,uReflect:t.uniforms.uReflect,uMicro:t.uniforms.uMicro,uAbyssEnv:r.uAbyssEnv},transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:en,vertexShader:`varying vec3 pos, N;
      void main(){ pos=(modelMatrix*vec4(position,1.)).xyz; N=mat3(modelMatrix)*normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.); }`,fragmentShader:Gi+Tx}),f=F0,d=new ht({uniforms:{uTime:t.uniforms.uTime,uMicro:t.uniforms.uMicro,uFocus:r.uFocus},side:Rt,vertexShader:`
      uniform float uTime;
      attribute float aSpine, aPart;
      varying vec3 pos, N, skin;
      varying float fin;
      void main(){
        vec3 p=position, n=normal;
        float a=uTime*${f.speed.toFixed(4)}+${f.phase.toFixed(4)};
        float beat=uTime*.62-aSpine*3.4, amp=.05+.95*aSpine*aSpine;
        p.y+=amp*.62*sin(beat);
        float bend=amp*.62*cos(beat)*3.4/15.; // slope of the wave along the body
        n=normalize(vec3(n.x-bend*n.y,n.y+bend*n.x,n.z));
        if(aPart>.5&&aSpine<.5)p.y-=.14*abs(p.z)*sin(uTime*.31+1.);
        // Follow the oval, curving the spine with it.
        float s=p.x/11.;
        float t=a+s;
        vec3 c=vec3(${f.x.toFixed(2)}+${f.rx.toFixed(2)}*cos(t),${f.y.toFixed(2)}+.45*sin(uTime*.09+t*2.),${f.z.toFixed(2)}+${f.rz.toFixed(2)}*sin(t));
        vec3 f=normalize(vec3(-${f.rx.toFixed(2)}*sin(t),0.,${f.rz.toFixed(2)}*cos(t)));
        vec3 r=vec3(-f.z,0.,f.x);
        float roll=.16;
        vec3 u=normalize(vec3(0.,1.,0.)-r*roll); r=normalize(cross(f,u));
        pos=c+u*p.y+r*p.z;
        N=f*n.x+u*n.y+r*n.z;
        skin=position; fin=aPart;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
      }`,fragmentShader:`
      uniform float uTime;
      uniform sampler2D uMicro,uFocus;
      varying vec3 pos,N,skin;
      varying float fin;
      ${Ur}
      ${ic}
      ${Gi}
      void main(){
        if(seaHidden(pos))discard;
        vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
        vec3 r=normalize(pos-cameraPosition);
        float d=length(pos-cameraPosition);
        float belly=smoothstep(.25,-.75,skin.y);
        float mott=texture2D(uMicro,skin.xz*.21).r*.6+texture2D(uMicro,skin.xy*.67).g*.4;
        vec3 c=mix(vec3(.070,.105,.125),vec3(.165,.205,.215),belly);
        c*=.55+.95*smoothstep(.30,.68,mott);
        // Throat pleats run from the chin to the navel.
        float groove=0.;
        if(fin<.5&&skin.x>-.6&&skin.x<7.&&skin.y<-.12){
          float g=abs(fract(skin.z*5.2+skin.y*.8)-.5);
          groove=smoothstep(.20,.02,g)*smoothstep(-.6,1.4,skin.x)*smoothstep(-.12,-.45,skin.y);
          n=normalize(n+vec3(0.,0.,(fract(skin.z*5.2+skin.y*.8)-.5)*.5*groove));
        }
        c*=1.-.55*groove;
        float web=texture2D(uFocus,pos.xz*.085+uTime*.004).r;
        float ndl=max(0.,dot(n,moonDir));
        vec3 light=moonCol*ndl*(.16+.50*web*web)*1.6+vec3(.030,.090,.120)*(.5+.5*n.y)+vec3(.012,.036,.048);
        float rim=pow(1.-abs(dot(n,r)),3.5);
        vec3 col=c*light+seaBody(reflect(r,n))*rim*.35;
        // Extinction to the exact radiance behind the animal.
        float fog=1.-exp(-max(0.,d-3.)*.036);
        gl_FragColor=vec4(mix(col,seaBody(r)*1.02,fog),1.);
      }`}),h=new ht({uniforms:{uTime:t.uniforms.uTime},transparent:!0,depthWrite:!1,blending:Ko,side:Rt,vertexShader:`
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
      ${Gi}
      void main() {
        if (seaHidden(vPos)) discard;
        vec3 d = cameraPosition - vPos;
        vec3 v = normalize(d), n = normalize(vN);
        float edge = 1.0 - abs(dot(n, v));
        float pulse = 0.74 + 0.26 * sin(uTime * 1.65 + vPhase);
        float mist = exp(-max(0., length(d) - 4.) * 0.050);
        vec3 col;
        if (vTent < 0.5) {
          // Thin gel: bright only where the sight line grazes it, with radial canals inside.
          float a = atan(n.z, n.x);
          float canal = pow(0.5 + 0.5 * cos(a * 16.0), 10.0) * smoothstep(0.30, -0.10, vLocalY);
          float margin = smoothstep(-0.02, -0.12, vLocalY);
          col = vec3(0.030, 0.105, 0.135) * (0.25 + 2.6 * edge * edge) + vec3(0.05, 0.21, 0.23) * canal
              + vec3(0.18, 0.40, 0.42) * margin + vec3(0.15, 0.085, 0.13) * smoothstep(0.55, 0.95, abs(dot(n, v))) * smoothstep(0.1, 0.4, vLocalY);
        } else {
          float fade = smoothstep(-2.3, -0.05, vLocalY);
          col = mix(vec3(0.022, 0.030, 0.062), vec3(0.070, 0.190, 0.215), fade) * (vTent > 1.5 ? 0.62 : 0.85) * fade;
        }
        gl_FragColor = vec4(col * pulse * mist, 1.0);
      }`});return{abyss:a,poolSheet:c,oceanMat:l,glassVaultMat:u,jellyMat:h,whaleMat:d}}const Tt={lock:{x0:32.3,x1:35.1,z0:38,z1:40.6,spring:2.45},x0:27.7,x1:39.7,z0:40.6,z1:62.6,cx:33.7,spring:3.05,pier:{inner:4.3,outer:5.1},rib:{a:4.3,b:3.91},aisle:{spring:2.45,rise:.45},strips:[[40.6,42],[45.2,46],[49.2,50],[53.2,54],[57.2,58],[61.2,62.6]],pool:{x0:30.4,x1:37,z0:44.2,z1:59,water:-.1},lamp:{first:41.6,pitch:4,count:5,reach:4.16,y:.86},drain:{x0:3.97,x1:4.13},niche:{half:1.25,spring:3,depth:1},bowl:{z:62.2,r:1.02},door4:{z:60.4,half:1.15}},N0=[{side:-1,z:41.02},{side:1,z:41.02},{side:1,z:45.87},{side:-1,z:49.87},{side:1,z:53.87},{side:-1,z:57.87}],rn=1.42,nf=N0.map(({side:n,z:e},t)=>({at:[Tt.cx+n*4.03,rn+.05,e],dir:[-n*.8,.22,t%2?.55:-.55]})),Ax=[{x:Tt.cx-2.62,z:Tt.z1,face:"z"},{x:Tt.cx+2.62,z:Tt.z1,face:"z"},{x:Tt.x0,z:47.6,face:"x"},{x:Tt.x0,z:55.6,face:"x"},{x:Tt.x1,z:47.6,face:"x"},{x:Tt.x1,z:55.6,face:"x"}],Rx=[{side:-1,z:47.6},{side:-1,z:55.6},{side:1,z:51.6}],ol=n=>Math.sqrt(Math.max(0,n));function Cx(n,e,t=0){const{lock:i,cx:o,spring:r,pier:s,rib:a,aisle:c}=Tt,l=Math.abs(n-o);if(e<i.z1+t)return i.spring+1.4*ol(1-Math.min(1,(l+t)/1.4)**2);if(l<s.inner)return r+a.b*ol(1-Math.min(1,(l+t)/a.a)**2);const u=(s.outer+6)/2;return c.spring+c.rise*ol(1-Math.min(1,(Math.abs(l-u)+t)/c.rise)**2)}async function Px(){let n=0;const e=()=>{Trial.step(5+Math.floor(28*++n/28),"取回六座光影展厅的贴图与光场",n+" / 28")};async function t(k){const Y=JSON.parse(new TextDecoder().decode(await Trial.bytes("./baked/"+k+".json")));return e(),Y}async function i(k,Y=!1){const G=k.startsWith("b112_wing"),oe=G?"webp":"png",le=Y?"./baked/"+k+"."+oe:"./textures/"+k+"_albedo.png",xe=await Trial.bytes(le),Fe=await createImageBitmap(new Blob([xe],{type:"image/"+oe}),{colorSpaceConversion:"none"}),Ce=new ln(Fe);return Ce.flipY=!1,k==="b112/glass"?Ce.anisotropy=4:Y?(Ce.generateMipmaps=!1,Ce.minFilter=Fn):(Ce.wrapS=Ce.wrapT=wo,Ce.anisotropy=4),Ce.needsUpdate=!0,e(),Ce}const[o,r,s,a,c,l,u,f,d,h,v,g,m,p,y,_,x,T,b,S,A,w,M,C,L,z,I,V]=await Promise.all([t("atlas"),t("light_probes"),i("sky",!0),i("bounce",!0),i("ceramic"),i("concrete_plaster"),i("rust_stain"),t("b112/atlas"),t("b112/light_probes"),i("b112/sky",!0),i("b112/bounce",!0),i("b112/glass",!0),t("b112_wing3/atlas"),t("b112_wing3/light_probes"),i("b112_wing3/sky",!0),i("b112_wing3/bounce",!0),t("b112_wing4/atlas"),t("b112_wing4/light_probes"),i("b112_wing4/sky",!0),i("b112_wing4/bounce",!0),t("b112_wing5/atlas"),t("b112_wing5/light_probes"),i("b112_wing5/sky",!0),i("b112_wing5/bounce",!0),t("b112_wing6/atlas"),t("b112_wing6/light_probes"),i("b112_wing6/sky",!0),i("b112_wing6/bounce",!0)]);return{atlas:o,gi:vr(r),sky:s,bounce:a,ceramic:c,concrete:l,rust:u,hall:f,galleryGI:vr(d),day:h,tint:v,glass:g,abyss:m,abyssGI:vr(p),abyssSky:y,abyssBounce:_,thermal:x,thermalGI:vr(T),thermalSky:b,thermalBounce:S,storm:A,stormGI:vr(w),stormSky:M,stormBounce:C,dawn:L,dawnGI:vr(z),dawnSky:I,dawnBounce:V}}function kt(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}const Dx=`// Wing 4, the geothermal brick vault. Everything is lit by the path-traced atlas (masonry) or its
// probe grid (fittings); ten cage lamps add their highlights and rake the brick relief per pixel.
uniform sampler2D uLight, uMicro, uThermalMirror, uFocus;
uniform highp sampler2DShadow uTorchDepth;
uniform samplerCube uThermalEnv, uAbyssEnv;
uniform mat4 uThermalVP, uTorchVP;
uniform vec3 uEye, uRay, uHit, uTint, uHitN;
uniform float uTime, uBounceScale, uReflect, uFlash, uPlanar;
uniform vec4 uSpringRect[5];
uniform vec4 uRipples[8];
varying vec3 pos, base, N, probe;
varying vec2 chart, st;
flat in int kind;
// COMMON

float sat(float x) { return clamp(x, 0., 1.); }
float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
// PATINA
vec3 decodeLight(vec3 x) {
  vec3 t = pow(x, vec3(2.2));
  return t / max(1. - t, vec3(.001));
}
vec3 irradiance(vec2 uv) {
  vec3 sky = decodeLight(texture2D(uLight, uv * vec2(1., .5)).rgb);
  vec3 bounce = decodeLight(texture2D(uLight, uv * vec2(1., .5) + vec2(0., .5)).rgb);
  return sky + uBounceScale * bounce;
}
float ggx(vec3 n, vec3 v, vec3 l, float rough) {
  float nv = sat(dot(n, v)), nl = sat(dot(n, l));
  vec3 h = normalize(v + l);
  float nh = sat(dot(n, h)), a2 = pow(max(.07, rough), 4.);
  float d = 1. - nh * nh * (1. - a2), k = pow(rough + 1., 2.) * .125;
  return min(36., nl * .25 * a2 / (3.141593 * d * d * max(.0001, mix(nv, 1., k) * mix(nl, 1., k))));
}

// The two nearest lamp bays, both sides, as one vec4: west/east of this bay, west/east of the next.
// No loop and no branch, so ten lamps cost the shader one set of vector registers. Each lamp fades
// to exactly zero four metres along the hall, where the next bay takes over, hence no seam.
const vec3 lampI = vec3(6.4, 2.75, .74);
struct Quad { vec4 x, z, inv, w; float y; };
Quad lampQuad(vec3 p) {
  Quad q;
  float bay = floor((p.z - 41.6) * .25);
  vec4 k = vec4(bay, bay, bay + 1., bay + 1.);
  q.x = (33.7 - p.x) + vec4(-4.16, 4.16, -4.16, 4.16);
  q.z = 41.6 + 4. * k - p.z;
  q.y = .86 - p.y;
  vec4 r2 = q.x * q.x + q.z * q.z + q.y * q.y;
  q.inv = inversesqrt(max(r2, vec4(.0009)));
  vec4 inward = q.x * q.inv * vec4(-1., 1., -1., 1.), rise = -q.y * q.inv;
  vec4 fade = clamp((4. - abs(q.z)) * .5, 0., 1.);
  // Same hood as the baker: a pool-ward lobe that dies above the horizon, and the faint lens.
  vec4 lobe = smoothstep(vec4(-.10), vec4(.40), inward) * (1. - smoothstep(vec4(.02), vec4(.36), rise)) + .075;
  float shelter = (1. - smoothstep(4.36, 4.95, abs(p.x - 33.7))) * step(40.55, p.z);
  q.w = step(vec4(-.5), k) * step(k, vec4(4.5)) * fade * fade * (3. - 2. * fade) * lobe * shelter;
  return q;
}
vec4 toward(Quad q, vec3 n) { return max((q.x * n.x + q.z * n.z + q.y * n.y) * q.inv, 0.); }
// Brick relief under raking light: how much brighter this normal is than the flat wall it sits on.
// The bake already holds the shadowed, flat-wall result, so only the ratio is applied.
float rake(Quad q, vec3 n, vec3 flatN, vec3 light) {
  vec4 e = q.w * min(q.inv * q.inv, vec4(40.));
  float smoothE = dot(e, toward(q, flatN)), bumpy = dot(e, toward(q, n));
  float share = sat(smoothE * lampI.x / max(light.x, .02));
  return mix(1., clamp(bumpy / max(smoothE, .0004), .12, 2.6), share);
}
vec3 lampSpec(Quad q, vec3 n, vec3 v, float rough) {
  float r = max(rough, .15), a2 = r * r * r * r, k = (r + 1.) * (r + 1.) * .125;
  float nv = dot(n, v), gv = mix(sat(nv), 1., k);
  vec4 nl = toward(q, n), vl = (q.x * v.x + q.z * v.z + q.y * v.y) * q.inv;
  vec4 nh2 = (nl + nv) * (nl + nv) / max(2. + 2. * vl, .0001);
  vec4 d = 1. - min(nh2, 1.) * (1. - a2);
  vec4 spec = min(vec4(36.), nl * .0795775 * a2 / (d * d * max(vec4(.0001), gv * mix(nl, vec4(1.), k))));
  return lampI * dot(q.w / (.22 + .85 / (q.inv * q.inv)), spec);
}
// Lamp light thrown up by the moving water: a slow warm net on the piers and the vault.
float waterNet(vec3 p) {
  vec2 q = p.zy * .115 + p.xz * vec2(.071, .043);
  float a = textureLod(uFocus, q + vec2(.007, -.005) * uTime, 2.).r;
  float b = textureLod(uFocus, q.yx * .83 + .31 - vec2(.005, .008) * uTime, 2.).r;
  return pow(max(0., .56 * a + .56 * b - .20), 1.6);
}
vec3 vaultEnv(vec3 dir, float lod) {
  bool lock = pos.z < 40.6;
  float half_ = lock ? 1.4 : abs(pos.x - 33.7) < 4.4 ? 4.6 : 6.;
  vec3 lo = vec3(33.7 - half_, -.1, lock ? 38. : 40.6) - pos, hi = vec3(33.7 + half_, 7., 62.8) - pos;
  vec3 t = max(lo / dir, hi / dir);
  return textureLod(uThermalEnv, pos + dir * max(0., min(t.x, min(t.y, t.z))) - vec3(33.7, 2.1, 51.6), lod).rgb;
}
float stripe(float x, float c, float h, float aa) {
  return 1. - smoothstep(max(0., h - aa), h + aa, abs(x - c));
}
// Six warm springs in two rows; the seams between them glow under the silt.
float seam(vec2 q) {
  float side = q.x < 33.7 ? -1. : 1.;
  float line = abs(q.x - 33.7 - side * 1.55 - .24 * sin(q.y * 1.31 + side) - .11 * sin(q.y * 3.7));
  float well = abs(q.y - 46.9 - 4.7 * clamp(floor((q.y - 44.55) / 4.7), 0., 2.));
  float broken = smoothstep(.36, .62, texture2D(uMicro, q * .19).r);
  return exp(-line * 11.) * (.16 + .84 * exp(-well * well * .9)) * (.35 + .65 * broken);
}

#ifdef WATER
vec2 interactiveRipple(vec2 p, float t, out float crest) {
  vec2 s = vec2(0.);
  crest = 0.;
  for (int i = 0; i < 8; i++) {
    vec4 rp = uRipples[i];
    float age = t - rp.z;
    if (rp.w <= 0. || age < 0. || age > 4.6) continue;
    vec2 d = p - rp.xy;
    float r = length(d), waveR = age * 1.48;
    float env = exp(-3.61 * (r - waveR) * (r - waveR)) * exp(-age * .65) * rp.w;
    if (env < .002) continue;
    float ph = (r - waveR) * 16.5;
    s += (d / max(r, .03)) * cos(ph) * env * .20;
    crest += abs(sin(ph)) * env;
  }
  return s;
}
vec3 springWater(vec3 p, vec3 v) {
  float crest = 0.;
  // Hot water: a lazy swell, fine convection cells, and slow domes over the six springs.
  vec2 a = p.xz * 1.57079633;
  vec2 slope = vec2(.0050, .0036) * sin(dot(a, vec2(3., 2.)) - 2.6 * uTime) + vec2(-.0030, .0056) * sin(dot(a, vec2(-2., 5.)) - 3.7 * uTime + .7)
    + vec2(.0040, .0028) * sin(dot(a, vec2(7., -5.)) - 5.1 * uTime + 1.2);
  slope += .026 * (texture2D(uMicro, p.xz * .27 + vec2(.006, -.007) * uTime).rg - .5) + .014 * (texture2D(uMicro, p.zx * .9 - vec2(.011, .009) * uTime).rg - .5);
  vec2 well = p.xz - vec2(33.7 + (p.x < 33.7 ? -1.55 : 1.55), 46.9 + 4.7 * clamp(floor((p.z - 44.55) / 4.7), 0., 2.));
  float wr = length(well);
  slope += well / max(wr, .05) * sin(wr * 17. - uTime * 4.4) * exp(-wr * 1.7) * .030;
  slope += interactiveRipple(p.xz, uTime, crest);
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 r = refract(-v, n, 1. / 1.333);
  vec2 limits = sign(r.xz) * vec2(3.3, 7.4) + vec2(33.7, 51.6) - p.xz;
  vec2 side = abs(limits) / max(abs(r.xz), vec2(.00001));
  float bottom = (-1.5 - p.y) / min(-.001, r.y), d = min(bottom, min(side.x, side.y));
  vec3 q = p + d * r;
  vec2 local = (q.xz - vec2(30.4, 44.2)) / vec2(6.6, 14.8), tex = local, coords = q.xz;
  int index = 0;
  vec3 normal = vec3(0., 1., 0.);
  if (d < bottom) {
    bool xFace = side.x < side.y;
    index = xFace ? (q.x < 33.7 ? 1 : 2) : (q.z < 51.6 ? 3 : 4);
    tex = vec2(xFace ? local.y : local.x, 1. + q.y / 1.5);
    coords = vec2(xFace ? q.z : q.x, q.y);
    normal = xFace ? vec3(q.x < 33.7 ? 1. : -1., 0., 0.) : vec3(0., 0., q.z < 51.6 ? 1. : -1.);
  }
  vec4 rect = uSpringRect[index];
  vec3 gi = irradiance(rect.xy + clamp(tex, 0., 1.) * rect.zw);
  // Small glazed setts, furred with mineral scale, silt banked along the walls.
  vec2 cell = coords / .125, w = clamp(fwidth(cell), .001, 1.);
  cell.x += mod(floor(cell.y), 2.) * .5;
  vec2 grout = 1. - smoothstep(.030 - .5 * w, .030 + .5 * w, .5 - abs(fract(cell) - .5));
  float age = stainField(coords * .7 + 3.), foot = index == 0 ? min(min(local.x, 1. - local.x) * 6.6, min(local.y, 1. - local.y) * 14.8) : q.y + 1.5;
  vec3 lining = mix(vec3(.060, .125, .098), vec3(.150, .245, .175), age) * (.66 + .62 * hash(floor(cell)));
  lining = mix(lining, vec3(.36, .37, .25), smoothstep(.50, .66, age + .20 * exp(-foot * 2.4)) * .60);
  lining *= 1. - .55 * max(grout.x, grout.y) * (1. - smoothstep(.26, .66, max(w.x, w.y)));
  float web = texture2D(uFocus, coords / 3.6 + vec2(.004, -.003) * uTime, 1.2).r;
  vec3 pool = lining * gi * (.72 + .36 * web) * (1. - .40 * exp(-foot * 4.));
  if (index == 0) pool += vec3(.040, .46, .32) * seam(q.xz) * (.80 + .20 * sin(uTime * .7 + q.z * 1.7)) * .34;
  if (uFlash > 0.) pool += lining * flashlight(q, normal);
  vec3 absorb = exp(-vec3(1.55, .34, .52) * d);
  float haze = exp(-wr * wr * .55);
  pool = pool * absorb + (gi * .40 + vec3(.012) * uBounceScale + vec3(.03, .30, .20) * haze * .06) * vec3(.014, .078, .064) * (1. - absorb.g);
  float f = .0204 + .9796 * pow(1. - sat(dot(n, v)), 5.);
  vec4 h = uThermalVP * vec4(p, 1.);
  vec2 uv = h.xy / max(h.w, .0001) * .5 + .5 + vec2(n.x, -n.z) * (.070 + .060 * sat(dot(n, v)));
  vec3 reflection = textureLod(uThermalMirror, clamp(uv, .001, .999), .4).rgb;
  float edge = min(min(p.x - 30.4, 37. - p.x), min(p.z - 44.2, 59. - p.z));
  vec3 color = mix(pool, reflection, uReflect * uPlanar * min(.96, f + .022));
  if (uPlanar > .5) color += lampSpec(lampQuad(p), n, v, .15) * .30 * uReflect;
  color += vec3(.80, .62, .36) * crest * .010;
  return color * mix(.55, 1., smoothstep(0., .035, edge));
}
#endif

void main() {
  #ifdef SIGHT
    if (vaultHidden(pos) || beyond4(pos)) discard;
  #endif
  vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
  vec3 v = normalize(cameraPosition - pos);
  float range = length(cameraPosition - pos);
  #ifdef WATER
    gl_FragColor = vec4(springWater(pos, v), 1.);
    return;
  #endif
  if (kind == K_cageLamp) {
    // Frosted jar with a filament: hottest where the sight line runs through its middle.
    float core = pow(sat(abs(dot(n, v))), 2.2), hang = 1. - .35 * abs(st.y - .5);
    float breath = 1. + .035 * sin(uTime * 7.3 + pos.z * 9.) * sin(uTime * 2.1 + pos.x);
    gl_FragColor = vec4(mix(vec3(1.9, .62, .085), vec3(7.8, 3.7, .92), core) * hang * breath, 1.);
    return;
  }
  if (kind == K_ember) {
    // Coal bed behind the grate: crusts drift over a bright bed that breathes with the draught.
    vec2 q = st * vec2(1., .8);
    float bed = texture2D(uMicro, q * .55 + vec2(0., -.010) * uTime).r * .6 + texture2D(uMicro, q * 1.7 + vec2(.007, -.021) * uTime).g * .4;
    float hot = smoothstep(.26, .62, bed + .20 * (.5 - st.y)) * (.86 + .14 * sin(uTime * 3.1 + pos.x * 5. + pos.z));
    gl_FragColor = vec4(mix(vec3(.30, .040, .005), vec3(5.2, 1.55, .20), hot * hot), 1.);
    return;
  }
  if (kind == K_coldVent) {
    gl_FragColor = vec4(vec3(1.35, 1.75, 2.15) * (.55 + .45 * st.y) * (.75 + .5 * texture2D(uMicro, st * .6 + uTime * .013).r), 1.);
    return;
  }
  if (kind == K_heatPort) {
    // Pressure glass in the door: each side looks into the other room's own light.
    vec2 disc = st - .5;
    vec3 gn = normalize(n + vec3(disc.x, disc.y, 0.) * .9 + vec3(texture2D(uMicro, pos.xy * 1.3).rg - .5, 0.) * .06);
    vec3 look = -v;
    bool intoHeat = look.z > 0.;
    vec3 far = intoHeat ? textureLod(uThermalEnv, refract(look, gn, .82), 1.5).rgb : textureLod(uAbyssEnv, refract(look, gn, .82), 1.5).rgb;
    vec3 near = intoHeat ? textureLod(uAbyssEnv, reflect(look, gn), 2.).rgb : textureLod(uThermalEnv, reflect(look, gn), 2.).rgb;
    float fr = .05 + .7 * pow(1. - sat(abs(dot(gn, v))), 4.), fog = smoothstep(.36, .64, stainField(pos.xy * 4.));
    gl_FragColor = vec4(far * vec3(.86, .74, .55) * (1. - .6 * fog) + near * fr * uReflect + probe * .10 * fog, 1.);
    return;
  }
  bool isBaked = kind >= K_brickWall && kind <= K_lockPlate;
  vec3 c = base, light = isBaked ? irradiance(chart) : probe;
  vec3 indirect = light, flatN = n;
  float m_joint = 0., metal = 0., rough = .7, ao = 1., gloss = 1., film = 0., damp = 0., dx = pos.x - 33.7, ad = abs(dx);

  if (isBaked && kind != K_lockPlate) {
    // Tangent frame from the metric unwrap, valid on flat walls and curved vaults alike.
    vec3 px = dFdx(pos), py = dFdy(pos);
    vec2 ux = dFdx(st), uy = dFdy(st);
    vec3 a = cross(py, n), b = cross(n, px);
    vec3 tx = normalize(a * ux.x + b * uy.x + 1e-9), ty = normalize(a * ux.y + b * uy.y + 1e-9);
    float fine = texture2D(uMicro, st * 1.6).a;
    Masonry m;
    float soot = 0., lime = 0., green = 0.;
    if (kind == K_brickPaver) {
      m = herringbone(st, .118);
      float age = stainField(st * .80), pool = max(ad - 3.3, abs(pos.z - 51.6) - 7.4), gutter = abs(ad - 4.05);
      bool hall = pos.z > 40.6;
      // Trodden brick: the arrises are polished, the joints are full of silt and standing water.
      c = kiln(m.seed, fine, age) * vec3(.60, .68, .76);
      float level = age + .22 * (fine - .5) + .10 * (m.seed - .5) - .10 * m.joint - .435;
      if (hall) level += .13 * exp(-max(0., pool - .3) * 1.1) + .10 * exp(-gutter * 4.);
      damp = max(.70, smoothstep(-.14, .02, level));
      film = smoothstep(0., .020, level) * (1. - .35 * m.joint);
      rough = mix(.32, .115, damp) + .07 * fine + .20 * m.joint;
      m.grad *= .50;
      c = mix(c, vec3(.040, .034, .028), m.joint * .85);
      lime = efflorescence(st, -.06 + .10 * exp(-max(0., pool - .3) * 3.), 0.) * (1. - film) * .45;
      float wall = hall ? min(6. - ad, pos.z - 40.6) : 1.4 - ad;
      ao *= 1. - .55 * exp(-max(0., wall) * 6.);
      if (hall && pos.z < 61.2) ao *= 1. - .45 * exp(-max(0., max(abs(ad - 4.7) - .45, abs(abs(fract((pos.z - 45.6) * .25 + .5) - .5) * 4.) - .45)) * 9.) * step(ad, 5.6) * step(3.9, ad);
      // Cast-iron gutter covers sit over an open channel.
      float slot = stripe(ad, 4.05, .078, fwidth(ad)) * step(42.2, pos.z) * step(pos.z, 60.9);
      c *= 1. - .96 * slot; film *= 1. - slot; gloss *= 1. - slot; ao *= 1. - .85 * slot;
      m.grad *= 1. - .94 * film;
    } else if (kind == K_ashlar || kind == K_springBasin) {
      // Tufa: pitted, water-worn, crusted where the steam has been at it.
      m = courses(st, vec2(.62, .405), .0042);
      float age = stainField(st * .9 + 2.), pit = smoothstep(.64, .80, fine * .55 + texture2D(uMicro, st * .83).g * .45);
      c = mix(vec3(.235, .195, .140), vec3(.430, .375, .285), age) * (.80 + .30 * m.seed) * (1. - .55 * pit);
      damp = max(1. - smoothstep(.02, .62, pos.y - .4 * age), .75 * runs(st * 1.2, 3.05 - pos.y, 1.2));
      green = damp * smoothstep(.40, .60, age);
      lime = efflorescence(st, .05, m.joint);
      soot = .55 * steamBlack(st * 1.7, .02);
      rough = .74 - .30 * damp + .10 * pit;
      c = mix(c, vec3(.075, .062, .048), m.joint);
      m.grad += (texture2D(uMicro, st * .62).rg - .5) * .20 + pit * .12;
      m.grad *= .85;
      ao *= 1. - .5 * exp(-max(0., pos.y) * 7.);
    } else {
      m = courses(st, vec2(.245, .078), .0050);
      float age = stainField(st * .62 + 7.);
      c = kiln(m.seed, fine, age);
      vec3 mortar = mix(vec3(.060, .050, .042), vec3(.215, .180, .140), smoothstep(.36, .60, age)) * (.55 + .7 * fine);
      if (kind == K_brickVault) {
        float crown = smoothstep(4.8, 6.6, pos.y), spring = 1. - smoothstep(3.05, 3.75, pos.y);
        // Salts follow the ribs and the springings; the crown hangs with lime and steam black.
        float rib = ad < 4.6 && pos.z > 42. ? exp(-abs(abs(fract((pos.z - 45.6) * .25 + .5) - .5) * 4. - .40) * 3.4) : 0.;
        lime = efflorescence(st, .000 + .090 * rib + .080 * spring + .012 * crown - .02, m.joint);
        // Sheets of scale spread from the cracks where the stalactites hang.
        lime = max(lime, smoothstep(.605, .675, stainField(st * vec2(1.10, .62) + 3.3) + .035 * crown + .055 * rib));
        soot = steamBlack(st, .02 + .09 * crown) * (1. - .75 * lime);
        damp = .35 + .4 * smoothstep(.5, .7, age);
      } else {
        float below = (ad > 4.2 && ad < 5.2 ? 2.70 : 3.05) - pos.y, streak = sat(1.5 * runs(st * vec2(1.25, 1.), max(below, .0), 2.1)) * step(0., below);
        lime = max(efflorescence(st, .11 * exp(-abs(pos.y - .72) * 2.6) + .022, m.joint), streak * .95);
        soot = .70 * steamBlack(st, .0) * (1. - .75 * lime);
        damp = max(1. - smoothstep(.05, .75, pos.y - .5 * age), .6 * streak);
        green = (1. - smoothstep(.0, .55, pos.y)) * smoothstep(.46, .66, age);
        ao *= 1. - .55 * exp(-max(0., pos.y) * 6.);
        // Smoke above each cage lamp and each furnace mouth.
        float lampZ = abs(fract((pos.z - 41.6) * .25 + .5) - .5) * 4., up = pos.y - 1.02;
        if (abs(ad - 4.3) < .02 && up > 0.) soot = max(soot, .85 * smoothstep(.16 + .18 * up, .02, lampZ) * exp(-up * 1.5));
        float fz = min(abs(pos.z - 47.6), abs(pos.z - 55.6)), fd = ad > 5.9 ? fz : pos.z > 62.5 ? abs(ad - 2.62) : 9.;
        up = pos.y - .95;
        if (up > 0.) soot = max(soot, smoothstep(.34 + .20 * up, .05, fd) * exp(-up * 1.1));
      }
      rough = .84 - .34 * damp + .10 * (fine - .5);
      c = mix(c, mortar, m.joint);
    }
    c = mix(c, vec3(.60, .56, .455) * (.62 + .55 * fine), lime * .84);
    c = mix(c, vec3(.060, .082, .034), green * .60);
    c *= mix(1., .30, soot);
    c *= mix(1., .56, damp * (1. - .6 * lime));
    rough = mix(rough, .80, lime * .7 * (1. - film));
    ao *= 1. - .46 * m.joint * (1. - film);
    m_joint = m.joint;
    gloss *= mix(.55, 1., damp) * (1. - .6 * m.joint * (1. - film)) * (kind == K_brickPaver ? 1.9 : 1.);
    n = normalize(n + tx * m.grad.x + ty * m.grad.y);
    rough = mix(rough, .045, film);
    c *= mix(1., .62, film);
  } else {
    // Cast, forged and turned parts. Local axes follow the member, so grain never swims.
    vec2 q = abs(flatN.x) > .7 ? pos.zy : abs(flatN.y) > .7 ? vec2(pos.x + 3., pos.z * 2.3) : vec2(pos.x + pos.z * .37, pos.y + pos.z * .29);
    light *= min(1., 1.5 / max(.01, dot(light, vec3(.3, .5, .2))));
    vec2 g = vec2(0.);
    float low = 1. - smoothstep(0., 1.3, pos.y), fine = texture2D(uMicro, q * 1.6).a, age = stainField(q * 1.2);
    if (kind == K_lockPlate) {
      // Alternating copper and iron sheets of the insulated heat-lock reveal.
      vec2 plate = vec2(q.x / .52, q.y / .60), id = floor(plate);
      bool copper = mod(id.x + id.y, 2.) < .5;
      c = copper ? vec3(.46, .215, .105) : vec3(.105, .098, .088); metal = copper ? .93 : .55; rough = .38;
      bronze(c, metal, rough, g, q * .9, .35 * low + .15);
      float rim = max(abs(fract(plate.x) - .5), abs(fract(plate.y) - .5)), line = smoothstep(.480, .496, rim);
      c *= 1. - .7 * line; g += line * .3;
      damp = .5 * low;
    } else if (kind == K_verdigris) {
      c = vec3(.50, .235, .115); metal = .94; rough = .34;
      bronze(c, metal, rough, g, q * 1.15, .95 + .35 * smoothstep(-.2, .9, flatN.y));
      c = mix(c, vec3(.120, .245, .190) * (.6 + .7 * fine), .45); metal *= .55;
      // Chalk-white scale beads under the joints, where they weep.
      float scale = smoothstep(.60, .72, age + .12 * smoothstep(.2, -.9, flatN.y));
      c = mix(c, vec3(.42, .47, .40), scale * .7); metal *= 1. - scale; rough = mix(rough, .7, scale);
      damp = .4;
    } else if (kind == K_castIron) {
      c = vec3(.070, .064, .058); metal = .42; rough = .47;
      vec3 rust = mix(pow(texture2D(uRust, q * .9).rgb, vec3(2.2)), vec3(.120, .064, .034) * (.5 + 1.1 * fine), .75);
      float eaten = .8 * smoothstep(.52, .68, age + .12 * (fine - .5) + .10 * low);
      c = mix(c, rust, eaten); metal *= 1. - eaten; rough = mix(rough, .80, eaten);
      g += (texture2D(uMicro, q * 2.1).rg - .5) * (.10 + .20 * eaten);
      damp = .5 * low;
    } else if (kind == K_iron) {
      c = base * .9; metal = .90; rough = .40;
      bronze(c, metal, rough, g, q, .40 * low + .22);
      g += (texture2D(uMicro, q * .72).rg - .5) * .16;
    } else if (kind == K_brass) {
      c = vec3(.62, .40, .165); metal = .96; rough = .27;
      bronze(c, metal, rough, g, q * 1.4, .22);
    } else if (kind == K_limestone) {
      float grit = texture2D(uCement, q * .8).r - .755, pit = smoothstep(.62, .80, fine * .5 + texture2D(uMicro, q * .9).g * .5);
      c = mix(vec3(.215, .180, .130), vec3(.420, .370, .285), age) * (1. + grit * 2.4) * (1. - .5 * pit);
      damp = max(1. - smoothstep(.0, .5, pos.y - .3 * age), smoothstep(.52, .70, age) * .6);
      c = mix(c, vec3(.44, .41, .33), efflorescence(q, .02, 0.) * .7);
      c = mix(c, vec3(.060, .082, .036), damp * smoothstep(.44, .64, age) * .55);
      rough = mix(.70, .20, damp); gloss = mix(.5, 1., damp);
      if (pos.y < .11 && ad < 3.8) { damp = 1.; rough = .13 + .14 * fine; gloss = 1.5; c *= .66; }
      c *= mix(1., .58, damp);
      g += vec2(grit, fine - .5) * .40 + pit * .10;
      ao *= 1. - .45 * exp(-max(0., pos.y) * 8.);
    } else if (kind == K_limeCrust) {
      // Flowstone: wet, waxy, ringed like a candle.
      c = mix(vec3(.38, .30, .195), vec3(.60, .54, .42), fine);
      g += vec2(sin(pos.y * 210. + 5. * age), cos(pos.y * 90.)) * .07;
      rough = .30; light *= 1.12;
    } else if (kind == K_gauge) {
      vec2 d = (st - .5) * 2.;
      float r = length(d), a = atan(d.y, d.x), aa = fwidth(r) * 1.2 + .004;
      c = vec3(.62, .57, .46) * (.80 + .3 * age);
      float tick = smoothstep(.09, .03, abs(fract(a * 3.8197 + .5) - .5)) * smoothstep(.62 - aa, .62 + aa, r) * (1. - smoothstep(.80 - aa, .80 + aa, r));
      c = mix(c, vec3(.03), tick);
      float redline = smoothstep(.64, .66, r) * (1. - smoothstep(.79, .81, r)) * step(-1.05, a) * step(a, .62);
      c = mix(c, vec3(.50, .030, .018), redline);
      float ang = .30 + .07 * sin(uTime * 1.9 + pos.z) + .03 * sin(uTime * 13.);
      vec2 e = vec2(cos(ang), sin(ang));
      float hand = (1. - smoothstep(.020, .020 + aa * 1.5, abs(d.x * e.y - d.y * e.x))) * step(-.18, dot(d, e)) * step(dot(d, e), .74);
      c = mix(c, vec3(.035, .012, .010), max(hand, 1. - smoothstep(.09, .09 + aa, r)));
      c *= 1. - smoothstep(.90, 1., r) * .8;
      rough = .10;
    } else if (kind == K_stream) {
      // A thread of clear water: mostly what it bends and mirrors.
      c = vec3(.72, .80, .76); metal = .55; rough = .09;
      vec2 fall = pos.xz - vec2(33.7, 62.98);
      float r = length(fall);
      g = flatN.y > .7 ? sin(r * 46. - uTime * 11.) * exp(-r * 2.6) * .20 * fall.yx / max(r, .02)
        : vec2(sin(pos.y * 38. + uTime * 21.), sin(pos.y * 61. + uTime * 27.)) * .22;
      light *= .8;
    }
    vec3 t1 = normalize(cross(flatN, abs(flatN.y) > .8 ? vec3(1., 0., 0.) : vec3(0., 1., 0.)));
    n = normalize(n + (t1 * g.x + cross(flatN, t1) * g.y) * .75);
  }
  vec3 dn = fwidth(n);
  rough = sqrt(clamp(rough * rough + .30 * dot(dn, dn), 0., 1.));

  Quad q4 = lampQuad(pos + flatN * .02);
  vec3 spec = vec3(0.);
  if (uPlanar > .5) {
    // Relief: rake for the lamps, a soft key from the glowing floor and water for everything above.
    if (isBaked) light *= rake(q4, n, flatN, light);
    vec3 key = normalize(vec3(33.7 - pos.x, .35 - pos.y, 0.) + vec3(0., 0., .001));
    light *= clamp(1. + 1.15 * dot(n - flatN, key), .45, 1.7);
    if (ad < 4.9 && pos.y > .5 && pos.z > 42.) {
      float reach = sat(1. - length(vec2(max(0., ad - 3.3), pos.y)) * .13) * sat(.55 - .75 * flatN.y - .25 * abs(flatN.z));
      light *= 1. + (waterNet(pos) - .16) * .85 * reach;
    }
    spec = lampSpec(q4, n, v, rough);
    // Trodden brick is a thousand tiny facets under one film: a broad amber lobe around the glint.
    if (kind == K_brickPaver) spec += lampSpec(q4, normalize(mix(flatN, n, .6)), v, .44) * 2.2 * (1. - .5 * m_joint);
  }
  // Moonlight from the gallery reaches a metre into the air lock when the leaves stand open.
  vec3 moon = vec3(0.);
  if (pos.z < 39.5 && uDoor3 > 0.) {
    vec3 hit, from = pos + flatN * .02;
    float facing = sat(dot(n, moonDir));
    if (facing > 0. && clearPath(from + moonDir * 3.4, from)) moon = moonCol * moonPane(from, hit) * .62;
    light += moon * facing;
  }
  if (uFlash > 0.) light += flashlight(pos, n);
  if (pos.z < 37.72) { vec3 L; vec3 e = heatLamp(pos, flatN, L); light += e * sat(dot(n, L)); spec += e * ggx(n, v, L, max(rough, .14)); }
  vec3 result = c * light * ao * (1. - metal * .70);

  if (uReflect > 0.) {
    vec3 dir = reflect(-v, n);
    vec3 env = pos.z < 37.7 && cameraPosition.z < 37.6 ? textureLod(uAbyssEnv, dir, rough * 7.).rgb : vaultEnv(dir, rough * 6.);
    float nv = sat(dot(n, v));
    vec3 f0 = mix(vec3(.042), c, metal);
    vec3 fr = f0 + (max(vec3(1. - rough), f0) - f0) * pow(1. - nv, 5.);
    float open = clamp(dot(indirect, vec3(.3, .5, .2)) * 5., .25, 1.);
    env *= mix(open, 1., .5 * (1. - rough));
    if (kind == K_brickPaver && uPlanar > 0. && pos.z > 38.) {
      vec4 h = uThermalVP * vec4(pos.x, -.20 - pos.y, pos.z, 1.);
      vec2 mv = h.xy / max(h.w, .0001) * .5 + .5 + vec2(n.x, -n.z) * mix(.12, .045, film);
      vec3 mirror = textureLod(uThermalMirror, clamp(mv, .002, .998), clamp(rough * 9.5, 0., 6.)).rgb;
      env = mix(env, mirror, 1. - smoothstep(.36, .70, rough));
    }
    result += fr * gloss * mix(ao, 1., film) * (env * mix(1., 1.6, metal) * (1. - rough * rough * .75) + spec + moon * ggx(n, v, moonDir, rough));
  }
  gl_FragColor = vec4(result, 1.);
}
`,zx=`// aRoot = birth point + phase. Plume: aWay = (seed, height, size, 0). Leak: aWay = (direction, 1).
attribute vec4 aRoot, aWay;
uniform float uTime, uBounceScale;
varying vec3 pos, tint;
varying vec2 q;
varying vec3 flow; // noise offset and stretch
varying float veil;
void main() {
  q = position.xy;
  vec3 c = aRoot.xyz;
  if (aWay.w > .5) {
    // Leak jet: a cone along its own axis, pulsing like a gland that needs repacking.
    float puff = .55 + .45 * sin(uTime * 1.3 + aRoot.w * 6.28) * sin(uTime * .37 + aRoot.w * 17.);
    float s = q.y * .5 + .5, len = .62;
    vec3 axis = normalize(aWay.xyz), mid = c + axis * len * .5;
    vec3 side = normalize(cross(axis, cameraPosition - mid));
    pos = c + axis * len * s + vec3(0., .16 * s * s, 0.) + side * q.x * mix(.012, .17, s);
    veil = puff * (1. - smoothstep(.35, 1., s)) * smoothstep(0., .06, s) * .95;
    flow = vec3(aRoot.w * 9., -uTime * .55, .35);
  } else {
    float life = fract(uTime * (.052 + .021 * fract(aRoot.w * 7.)) + aRoot.w), h = aWay.y * life;
    c.y += .10 + h;
    c.x += .28 * life * sin(aWay.x + uTime * .21) + .10 * sin(uTime * .5 + aWay.x * 3.);
    c.z += .34 * life * cos(aWay.x * 1.7 + uTime * .17);
    vec3 away = normalize(vec3(cameraPosition.x - c.x, 0., cameraPosition.z - c.z) + 1e-5);
    vec3 right = vec3(away.z, 0., -away.x);
    float size = aWay.z * mix(.42, 1.35, life);
    pos = c + right * q.x * size + vec3(0., q.y * size * 1.25, 0.);
    veil = smoothstep(0., .22, life) * (1. - smoothstep(.42, 1., life)) * .40;
    flow = vec3(aWay.x, -uTime * .035, .16);
  }
  // Lit by the two nearest cage lamps, by the emerald water below and by the vault's own bounce.
  float lz = 41.6 + 4. * clamp(floor((c.z - 41.6) * .25 + .5), 0., 4.);
  vec3 west = c - vec3(29.54, .86, lz), east = c - vec3(37.86, .86, lz);
  float lamps = 1. / (.5 + dot(west, west)) + 1. / (.5 + dot(east, east));
  tint = vec3(.92, .47, .17) * lamps * .62 + vec3(.012, .062, .038) * exp(-max(0., c.y) * 1.5) + vec3(.050, .026, .014) * uBounceScale + vec3(.012, .015, .018);
  gl_Position = projectionMatrix * viewMatrix * vec4(pos, 1.);
}
`,Lx=`uniform sampler2D uMicro, depth;
uniform vec2 uView; // size of the air buffer
varying vec3 pos, tint, flow;
varying vec2 q;
varying float veil;
float metres(float z) { return 7.7 / (220. - 219.93 * z) ; }
void main() {
  if (vaultHidden(pos) || beyond4(pos)) discard;
  float body = texture2D(uMicro, q * vec2(flow.z, flow.z * .7) + vec2(flow.x * .13, flow.y)).r * .62
    + texture2D(uMicro, q * flow.z * 2.3 + vec2(flow.x * .31, flow.y * 1.7)).g * .38;
  float a = veil * smoothstep(1., .12, length(q) + (body - .48) * 1.5);
  if (a < .002) discard;
  // Soft against everything solid, and gone before it can fog the lens.
  float scene = metres(texture2D(depth, gl_FragCoord.xy / uView).r), here = metres(gl_FragCoord.z);
  a *= clamp((scene - here) * 2.6, 0., 1.) * smoothstep(.35, 1.5, here);
  gl_FragColor = vec4(tint * a, 0.);
}
`;function Ix(n,e,t,i){const o=["spring-bed","spring-w","spring-e","spring-n","spring-s"].map(m=>{const p=n.thermal.surfaces.find(y=>y.name===m);return new ft(...p.rect).multiplyScalar(1/n.thermal.width)}),r={...e.uniforms,uLight:{value:ls(n.thermalSky,n.thermalBounce)},uGrid:{value:n.thermalGI.volume},uGridMin:{value:n.thermalGI.min},uSpan:{value:n.thermalGI.span},uDims:{value:n.thermalGI.dims},uFocus:t.uniforms.uFocus,uAbyssEnv:i.uniforms.uAbyssEnv,uThermalEnv:{value:null},uThermalVP:{value:new We},uThermalMirror:{value:null},uSpringRect:{value:o}},s=Dx.replace("// COMMON",cs("thermal")+us+Ur+Gi).replace("// PATINA",la),a=(m,p,y)=>[{},{SIGHT:1}].map(_=>new ht({uniforms:r,defines:{...Mo,...m,..._},vertexShader:p,fragmentShader:s,...y})),c=a({},Yo,{vertexColors:!0,side:Rt}),l=a({WATER:1},`varying vec3 pos,base,N,probe;varying vec2 chart,st;flat out int kind;
      void main(){pos=position;N=normal;base=probe=vec3(0.);chart=st=uv;kind=K_springBasin;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,{}),{pool:u}=Tt,f=new vt(new tn(u.x1-u.x0,u.z1-u.z0).rotateX(-Math.PI/2).translate(Tt.cx,u.water,(u.z0+u.z1)/2),l[0]);f.name="Geothermal spring surface";let d=!1;const h=new Map([[c[0],c[1]],[c[1],c[0]],[l[0],l[1]],[l[1],l[0]]]),v=[],g=m=>{if(m!==d){d=m;for(const p of v)p.traverse(y=>{const _=y,x=h.get(_.material);x&&(_.material=x)})}};return{thermal:c[0],spring:f,roots:v,clip:g,look:(m,p)=>g(p<bo||m>Go),steam:Fx(e)}}function Fx(n){const t=48+nf.length,i=new tn(2,2),o=new p0;o.index=i.index,o.setAttribute("position",i.getAttribute("position"));const r=new Float32Array(t*4),s=new Float32Array(t*4),a=kt(4112),{pool:c}=Tt;for(let d=0;d<48;d++){const h=d%4,v=Math.floor(d/4)/(48/4),g=h<2?Tt.cx+(h?1.55:-1.55)+(a()-.5)*1.1:c.x0+.5+a()*(c.x1-c.x0-1),m=c.z0+.6+(v+a()/12)*(c.z1-c.z0-1.6);r.set([g,c.water,m,a()],d*4),s.set([a()*40,1.3+a()*1.5,.75+a()*.6,0],d*4)}nf.forEach(({at:d,dir:h},v)=>{r.set([...d,a()],(48+v)*4),s.set([...h,1],(48+v)*4)}),o.setAttribute("aRoot",new jr(r,4)),o.setAttribute("aWay",new jr(s,4)),o.instanceCount=t;const l=new ht({uniforms:{uTime:n.uniforms.uTime,uMicro:n.uniforms.uMicro,uBounceScale:n.uniforms.uBounceScale,depth:{value:null},uView:{value:new ie}},vertexShader:zx,fragmentShader:Gi+Lx,depthTest:!1,depthWrite:!1,transparent:!0,side:Rt,blending:uc,blendSrc:Wi,blendDst:Wi,blendSrcAlpha:hc,blendDstAlpha:Wi}),u=new vt(o,l);u.frustumCulled=!1,u.name="Rising steam";const f=new Qf;return f.add(u),{scene:f,material:l,count:t}}const Nt={x0:40.4,x1:62.4,z0:50.4,z1:70.4,cz:60.4,nave:6.6,apse:{x:53.5,r:7.7},spring:8.2,rise:6,aisleTop:6.6,gallery:{lo:4},pool:{x0:45.4,x1:57.4,z0:55.4,z1:65.4,water:-.06},hole:{x:51.4,z:60.4,hx:3.25,hz:2.75},posts:[40.75,45.1,49.3,53.5],lampZ:[53.2,57.6,63.2,67.6],lampY:2.72,lampX:.3},of=(n,e=.9)=>[{c:n,half:1.05,sill:e,spring:2.55},{c:n,half:.46,sill:5,spring:5.62}],Nx={north:[43,47.2,51.4,55.6,59.8].flatMap(n=>of(n)),east:[-7.4,-3.5,0,3.5,7.4].flatMap(n=>of(+(Nt.cz+n).toFixed(4),n===0?.12:.9))},{nave:$o,apse:Nn,spring:bc,rise:U0,aisleTop:rf,cz:Ki}=Nt,k0=n=>Math.sqrt(Math.max(0,n)),Ux=n=>n<=Nn.x?$o:$o*k0(1-Math.min(1,(n-Nn.x)/Nn.r)**2),Qs=(n,e=0)=>[Nn.x+Nn.r*Math.cos(n),e,Ki+$o*Math.sin(n)],qn=[...Nt.posts.flatMap(n=>[-1,1].map(e=>[n,0,Ki+e*$o])),...[1,2,3,4,5,6].map(n=>Qs(-Math.PI/2+Math.PI*n/7))];function ea([n,,e]){if(n<=Nn.x+.01)return[n,0,e<Ki?Nt.z0:Nt.z1];const t=n-Nn.x,i=e-Ki,o=Math.min((Nt.x1-Nn.x)/t,10/Math.max(1e-4,Math.abs(i)));return[Nn.x+t*o,0,Ki+i*o]}const O0=n=>rf+(bc-rf)*k0(1-Math.min(1,Math.max(0,n))**2),Ar=(n,e)=>[n,bc+U0*Math.sin(e),Ki-$o*Math.cos(e)],Is=(n,e)=>[Nn.x+Nn.r*Math.cos(n)*Math.cos(e),bc+U0*Math.sin(e),Ki+$o*Math.sin(n)*Math.cos(e)];function Hu(n,e,t=0){const i=(o,r)=>[Nt.x0+(Nn.x-Nt.x0)*o/n,t,Ki+r*$o];return[...Array.from({length:n},(o,r)=>i(r,-1)),...Array.from({length:e+1},(o,r)=>Qs(-Math.PI/2+Math.PI*r/e,t)),...Array.from({length:n},(o,r)=>i(n-1-r,1))]}function kx(n,e,t=0){const i=Math.abs(e-Ki)+t,o=n+t<Nn.x+Nn.r?Ux(n+t):0;return i>o?Nt.gallery.lo-.05:bc-.2}function Ox(n,e){const{hole:t}=Nt,i=Math.max(Math.abs(n-t.x+1)-t.hx,Math.abs(e-t.z+1.4)-t.hz);return Math.min(1,Math.max(0,.5-i/1.6))}const Bx=`// Wing 5, the ruined conservatory. Sky, garden, lanterns and five bounces come from the path-traced
// atlas (masonry) or its probe grid (ironwork, stone, planting). At runtime: the bright rift through
// the fallen skylight, the dawn blade through door 5, lantern glints, rain and wet reflections.
uniform sampler2D uLight, uMicro, uStormMirror;
uniform highp sampler2DShadow uTorchDepth, uStormKeyDepth, uDawnKeyDepth;
uniform samplerCube uStormEnv;
uniform mat4 uStormVP, uTorchVP, uStormKeyVP, uDawnKeyVP;
uniform vec3 uEye, uRay, uHit, uTint, uHitN;
uniform float uTime, uBounceScale, uReflect, uFlash, uPlanar;
uniform vec4 uRainRect[5];
uniform vec4 uRipples[8];
varying vec3 pos, base, N, probe;
varying vec2 chart, st;
flat in int kind;
// COMMON

float sat(float x) { return clamp(x, 0., 1.); }
float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
// PATINA
vec3 decodeLight(vec3 x) {
  vec3 t = pow(x, vec3(2.2));
  return t / max(1. - t, vec3(.001));
}
vec3 irradiance(vec2 uv) {
  vec3 sky = decodeLight(texture2D(uLight, uv * vec2(1., .5)).rgb);
  vec3 bounce = decodeLight(texture2D(uLight, uv * vec2(1., .5) + vec2(0., .5)).rgb);
  return sky + uBounceScale * bounce;
}
float ggx(vec3 n, vec3 v, vec3 l, float rough) {
  float nv = sat(dot(n, v)), nl = sat(dot(n, l));
  vec3 h = normalize(v + l);
  float nh = sat(dot(n, h)), a2 = pow(max(.07, rough), 4.);
  float d = 1. - nh * nh * (1. - a2), k = pow(rough + 1., 2.) * .125;
  return min(36., nl * .25 * a2 / (3.141593 * d * d * max(.0001, mix(nv, 1., k) * mix(nl, 1., k))));
}

// Four lanterns on the brick wall as one vec4: no loop, no branch. Twin of stormLamps() in the baker.
const vec3 lampI = vec3(2.55, 1.28, .40);
const vec4 lampZ = vec4(53.2, 57.6, 63.2, 67.6);
struct Quad { vec4 z, inv, w; float x, y; };
Quad lampQuad(vec3 p) {
  Quad q;
  q.x = 40.70 - p.x; q.y = 2.72 - p.y; q.z = lampZ - p.z;
  vec4 r2 = q.x * q.x + q.y * q.y + q.z * q.z;
  q.inv = inversesqrt(max(r2, vec4(.0225)));
  vec4 lobe = smoothstep(vec4(-.35), vec4(.45), -q.x * q.inv) * (.35 + .65 * smoothstep(vec4(-.30), vec4(.35), q.y * q.inv)) + .10;
  q.w = lobe * (1. - smoothstep(vec4(55.), vec4(110.), r2));
  return q;
}
vec4 toward(Quad q, vec3 n) { return max((q.x * n.x + q.z * n.z + q.y * n.y) * q.inv, 0.); }
float rake(Quad q, vec3 n, vec3 flatN, vec3 light) {
  vec4 e = q.w * min(q.inv * q.inv, vec4(40.));
  float smoothE = dot(e, toward(q, flatN)), bumpy = dot(e, toward(q, n));
  return mix(1., clamp(bumpy / max(smoothE, .0004), .12, 2.6), sat(smoothE * lampI.x / max(light.x, .02)));
}
vec3 lampSpec(Quad q, vec3 n, vec3 v, float rough) {
  float r = max(rough, .13), a2 = r * r * r * r, k = (r + 1.) * (r + 1.) * .125;
  float nv = dot(n, v), gv = mix(sat(nv), 1., k);
  vec4 nl = toward(q, n), vl = (q.x * v.x + q.z * v.z + q.y * v.y) * q.inv;
  vec4 nh2 = (nl + nv) * (nl + nv) / max(2. + 2. * vl, .0001);
  vec4 d = 1. - min(nh2, 1.) * (1. - a2);
  vec4 spec = min(vec4(36.), nl * .0795775 * a2 / (d * d * max(vec4(.0001), gv * mix(nl, vec4(1.), k))));
  return lampI * dot(q.w / (.12 + .85 / (q.inv * q.inv)), spec);
}

float softKey(highp sampler2DShadow map, vec3 s, vec2 r) {
  return .2 * (texture(map, s) + texture(map, s + vec3(r.x, r.y * .4, 0.)) + texture(map, s + vec3(-r.x * .4, r.y, 0.)) +
    texture(map, s + vec3(-r.x, -r.y * .4, 0.)) + texture(map, s + vec3(r.x * .4, -r.y, 0.)));
}
// The rift in the cloud, softened like the wide source it is.
vec3 riftAt(vec3 p, vec3 n) {
  float m = holeMask(p);
  if (m <= 0.) return vec3(0.);
  vec3 s = (uStormKeyVP * vec4(p + n * .02, 1.)).xyz;
  s.z -= .0007;
  return stormKey * m * softKey(uStormKeyDepth, s, vec2(.0024));
}
// Low sun of the next room: enters only through door 5, past its two leaves, shadowed by its piers.
vec3 bladeAt(vec3 p, vec3 n) {
  if (uDoor5 <= 0. || p.z < 49. || p.z > 71.2) return vec3(0.);
  float reach = (72.7 - p.z) / dawnDir.z;
  vec3 a = p + n * .02, b = a + dawnDir * reach;
  if (abs(mix(a.x, b.x, (70.85 - p.z) / (72.7 - p.z)) - 51.4) > 1.4 || !clearPath(b, a)) return vec3(0.);
  vec3 s = (uDawnKeyVP * vec4(a, 1.)).xyz;
  s.z -= .0009;
  return dawnSun * softKey(uDawnKeyDepth, s, vec2(.0011, .0022));
}
vec3 stormEnv(vec3 dir, float lod) {
  vec3 lo = vec3(40.4, -.1, 50.4) - pos, hi = vec3(62.4, 13., 70.4) - pos;
  vec3 t = max(lo / dir, hi / dir);
  return textureLod(uStormEnv, pos + dir * max(0., min(t.x, min(t.y, t.z))) - vec3(51.4, 2.2, 60.4), lod).rgb;
}

// Rain on standing water. Three sheets of jittered cells; a ring never leaves its own cell, so each
// sheet costs one evaluation. Returns the slope and, in z, the white crown of a fresh impact.
vec3 rainSheet(vec2 q, float size, float t, float amount, float seed) {
  vec2 c = q / size + seed * 7.3, id = floor(c), f = c - id - .5;
  float h = hash(id + seed), beat = t / (.72 + .62 * h) + h * 9., turn = floor(beat), age = beat - turn;
  vec2 k = id + turn * vec2(.37, .73) + seed;
  float live = step(hash(k + 5.1), amount), big = .45 + .55 * hash(k + 2.2);
  vec2 d = f - (vec2(hash(k + 1.3), hash(k + 8.6)) - .5) * .46;
  float r = length(d), front = age * .27, wide = fwidth(q.x + q.y) / size;
  float band = exp(-225. * (r - front) * (r - front)) * (1. - age) * smoothstep(0., .06, age);
  float calm = 1. - smoothstep(.05, .26, wide);
  float crown = smoothstep(.045, .012, r) * exp(-age * 16.) + smoothstep(.020, .006, abs(r - .030 - age * .16)) * exp(-age * 13.) * .5;
  return live * big * vec3(d / max(r, .01) * cos((r - front) * 52.) * band * calm, crown * (1. - smoothstep(.10, .5, wide)));
}
vec3 rainRings(vec2 q, float t, float amount) {
  return rainSheet(q, .46, t, amount, .17) + rainSheet(q.yx + .31, .31, t * 1.07, amount, .61) * .8 + rainSheet(q + q.yx * vec2(.23, -.23), .64, t * .93, amount, .43);
}

#ifdef WATER
vec2 interactiveRipple(vec2 p, float t, out float crest) {
  vec2 s = vec2(0.);
  crest = 0.;
  for (int i = 0; i < 8; i++) {
    vec4 rp = uRipples[i];
    float age = t - rp.z;
    if (rp.w <= 0. || age < 0. || age > 4.6) continue;
    vec2 d = p - rp.xy;
    float r = length(d), waveR = age * 1.48;
    float env = exp(-3.61 * (r - waveR) * (r - waveR)) * exp(-age * .65) * rp.w;
    if (env < .002) continue;
    float ph = (r - waveR) * 16.5;
    s += (d / max(r, .03)) * cos(ph) * env * .30;
    crest += abs(sin(ph)) * env;
  }
  return s;
}
// Forty-five centimetres of rainwater over black basalt: almost all of what you see is above you.
vec3 rainMirror(vec3 p, vec3 v) {
  float crest = 0., rain = rainAt(p.xz);
  vec3 drops = rainRings(p.xz, uTime, .52 + .48 * rain);
  vec2 slope = .016 * (texture2D(uMicro, p.xz * .23 + vec2(.007, -.005) * uTime).rg - .5) + .010 * (texture2D(uMicro, p.zx * .81 - vec2(.013, .010) * uTime).rg - .5);
  slope += drops.xy * (.62 + .22 * rain) + interactiveRipple(p.xz, uTime, crest);
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y));
  vec3 r = refract(-v, n, 1. / 1.333);
  vec2 limits = sign(r.xz) * vec2(6., 5.) + vec2(51.4, 60.4) - p.xz;
  vec2 side = abs(limits) / max(abs(r.xz), vec2(.00001));
  float bottom = (-.51 - p.y) / min(-.001, r.y), d = min(bottom, min(side.x, side.y));
  vec3 q = p + d * r;
  vec2 local = (q.xz - vec2(45.4, 55.4)) / vec2(12., 10.), tex = local, coords = q.xz;
  int index = 0;
  vec3 normal = vec3(0., 1., 0.);
  if (d < bottom) {
    bool xFace = side.x < side.y;
    index = xFace ? (q.x < 51.4 ? 1 : 2) : (q.z < 60.4 ? 3 : 4);
    tex = vec2(xFace ? local.y : local.x, 1. + q.y / .51);
    coords = vec2(xFace ? q.z : q.x, q.y);
    normal = xFace ? vec3(q.x < 51.4 ? 1. : -1., 0., 0.) : vec3(0., 0., q.z < 60.4 ? 1. : -1.);
  }
  vec4 rect = uRainRect[index];
  vec3 gi = irradiance(rect.xy + clamp(tex, 0., 1.) * rect.zw);
  vec2 cell = coords / vec2(1.2, .8), w = clamp(fwidth(cell), .001, 1.);
  cell.x += mod(floor(cell.y), 2.) * .5;
  vec2 joint = 1. - smoothstep(vec2(.006), .010 + w, .5 - abs(fract(cell) - .5));
  float silt = stainField(coords * .8 + 2.), leaf = smoothstep(.66, .72, texture2D(uMicro, coords * 1.35).g);
  vec3 bed = mix(vec3(.026, .031, .029), vec3(.075, .078, .052), smoothstep(.40, .62, silt)) * (.72 + .5 * hash(floor(cell)));
  bed = mix(bed, vec3(.085, .058, .024), leaf * .6 * float(index == 0));
  bed *= 1. - .6 * max(joint.x, joint.y);
  vec3 key = riftAt(q, normal) * sat(dot(normal, stormDir)) * .45 + bladeAt(q, normal) * sat(dot(normal, dawnDir)) * .5;
  vec3 pool = bed * (gi + key);
  if (uFlash > 0.) pool += bed * flashlight(q, normal);
  vec3 absorb = exp(-vec3(1.55, 1.25, 1.50) * d);
  pool = pool * absorb + (gi + key) * vec3(.015, .018, .014) * (1. - absorb.r);
  float f = .0204 + .9796 * pow(1. - sat(dot(n, v)), 5.);
  vec4 h = uStormVP * vec4(p, 1.);
  float range = length(cameraPosition - p);
  vec2 uv = h.xy / max(h.w, .0001) * .5 + .5 + vec2(n.x, -n.z) * (.090 + .070 * sat(dot(n, v)));
  vec3 reflection = textureLod(uStormMirror, clamp(uv, .001, .999), .5 + 1.4 * smoothstep(3., 16., range) * (.4 + .6 * rain)).rgb;
  float edge = min(min(p.x - 45.4, 57.4 - p.x), min(p.z - 55.4, 65.4 - p.z));
  vec3 color = mix(pool, reflection, uReflect * uPlanar * min(.97, f + .028));
  if (uPlanar > .5) color += lampSpec(lampQuad(p), n, v, .13) * .5 * uReflect;
  color += bladeAt(p, n) * ggx(n, v, dawnDir, .12) * .06 * uReflect;
  color += (gi * .5 + key * .3 + vec3(.05)) * drops.z * 1.1 + vec3(.50, .58, .60) * crest * .012;
  return color * mix(.6, 1., smoothstep(0., .05, edge));
}
#endif

void main() {
  vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
  vec3 v = normalize(cameraPosition - pos);
  float range = length(cameraPosition - pos);
  #ifdef WATER
    gl_FragColor = vec4(rainMirror(pos, v), 1.);
    return;
  #endif
  if (kind == K_wallLamp) {
    float core = pow(sat(abs(dot(n, v))), 1.8), breath = 1. + .05 * sin(uTime * 6.1 + pos.z * 5.) * sin(uTime * 1.7 + pos.z);
    float rain = texture2D(uMicro, st * vec2(.9, .22) + vec2(0., .05) * uTime).a;
    gl_FragColor = vec4(mix(vec3(1.5, .52, .09), vec3(6.4, 3.3, 1.05), core) * breath * (.72 + .4 * rain), 1.);
    return;
  }
  bool isBaked = kind >= K_stormSlate && kind <= K_stormPool;
  vec3 c = base, flatN = n, light = isBaked ? irradiance(chart) : probe;
  float metal = 0., rough = .7, ao = 1., gloss = 1., film = 0., damp = .4, thin = 0.;
  float dz = pos.z - 60.4, ad = abs(dz);

  if (isBaked) {
    vec3 px = dFdx(pos), py = dFdy(pos);
    vec2 ux = dFdx(st), uy = dFdy(st);
    vec3 a = cross(py, n), b = cross(n, px);
    vec3 tx = normalize(a * ux.x + b * uy.x + 1e-9), ty = normalize(a * ux.y + b * uy.y + 1e-9);
    float fine = texture2D(uMicro, st * 1.6).a, age = stainField(st * .62 + 5.), moss = 0.;
    vec2 g = vec2(0.);
    if (kind == K_stormSlate) {
      float crack;
      Masonry m = slabs(st, vec2(1.28, .84), .0065, crack);
      float edge = max(abs(pos.x - 51.4) - 6., ad - 5.), rain = rainAt(pos.xz), wear = stainField(st * .47 + 1.);
      float wall = min(min(pos.x - 40.4, 62.4 - pos.x), 10. - ad);
      c = mix(vec3(.150, .156, .140), vec3(.285, .285, .250), wear * .7 + .55 * (m.seed - .3)) * (.70 + .55 * fine);
      c = mix(c, vec3(.150, .118, .072), smoothstep(.56, .72, age) * .30);
      // Slabs have settled: water stands where they dip, deepest under the hole and beside the basin.
      float level = wear + .20 * (m.seed - .5) + .10 * (fine - .5) - .10 * m.joint - .505 + .16 * rain + .10 * exp(-max(0., edge) * 1.5) - .06 * smoothstep(1.6, .2, wall);
      film = smoothstep(0., .030, level) * (1. - .5 * m.joint);
      damp = max(.80, smoothstep(-.16, .02, level));
      moss = mossField(st, -.115 + .20 * m.joint + .14 * crack + .10 * exp(-max(0., edge - .3) * 2.2) + .13 * exp(-wall * 1.5) + .10 * smoothstep(5.8, 6.9, ad) - .30 * film);
      c = mix(c, vec3(.022, .024, .017), max(m.joint * .85, crack * .8));
      rough = mix(.36, .15, damp) + .10 * fine + .22 * m.joint;
      g = m.grad * mix(.62, .03, film);
      vec3 drops = rainRings(pos.xz, uTime, .10 + .80 * rain) * film;
      g += drops.xy * .42;
      c += drops.z * vec3(.35, .38, .38);
      ao *= (1. - .45 * m.joint * (1. - film)) * (1. - .5 * exp(-max(0., wall) * 5.)) * (1. - .4 * exp(-max(0., edge) * 9.));
      gloss = 1.7 * (1. - .7 * m.joint * (1. - film));
      rough = mix(rough, .040, film);
      c *= mix(1., .55, damp);
    } else if (kind == K_stormBrick || kind == K_stormPlaster) {
      bool brick = kind == K_stormBrick;
      Masonry m = courses(st, vec2(.245, .078), .0050);
      // The gallery cuts every wall in two, except the brick between its two arms.
      bool tall = brick && ad < 6.6;
      float high = smoothstep(4.4, 6.6, pos.y), foot = tall || pos.y < 4.2 ? pos.y : pos.y - 4.4, under = tall ? 8.2 - pos.y : pos.y < 4. ? 4. - pos.y : 6.6 - pos.y;
      float lip = 0., bare = 1., run = runs(st * vec2(1.1, 1.), under, 3.0);
      if (!brick) bare = flaking(st, .045 * exp(-foot * 1.1) + .05 * run - .085, lip);
      else bare = 1. - .55 * (1. - flaking(st * .8 + 9., .05, lip)); // ghost of an old limewash
      vec3 wall = kiln(m.seed, fine, age) * vec3(.86, .92, .95);
      wall = mix(wall, vec3(.105, .098, .078) * (.6 + .7 * fine), m.joint);
      // Render: warm grey lime, ochre damp maps with darker tide lines, green where the gutters failed.
      float map = stainField(st * .43 + 2.), tide = smoothstep(.030, .004, abs(map - .505)) + .7 * smoothstep(.022, .003, abs(map - .565));
      vec3 lime = mix(vec3(.330, .315, .250), vec3(.610, .590, .490), map * .9 + .30 * (fine - .4));
      lime = mix(lime, vec3(.380, .300, .180), smoothstep(.50, .60, map) * .5);
      lime *= 1. - .38 * tide * (.4 + .6 * fine);
      c = mix(lime, wall, bare);
      g = m.grad * bare + (texture2D(uMicro, st * .71).rg - .5) * .20 * (1. - bare) + lip * (texture2D(uMicro, st * 1.3).rg - .32) * 1.1;
      float black = smoothstep(.46, .68, .55 * run + .45 * texture2D(uMicro, vec2(st.x * .9, st.y * .06)).r + .16 * high);
      c *= 1. - .52 * black;
      moss = mossField(st, -.175 + .24 * exp(-foot * 1.9) + .12 * run + .06 * m.joint * bare);
      damp = max(.35 + .5 * run, exp(-foot * 1.1));
      c *= mix(1., .72, damp);
      rough = mix(.86, .42, damp);
      ao *= (1. - .42 * m.joint * bare) * (1. - .45 * lip) * (1. - .5 * exp(-max(0., foot) * 5.));
      gloss = .35 + .75 * damp;
    } else if (kind == K_stormMonolith) {
      // One mute wall of flamed basalt, hairline joints, a skin of running water.
      vec2 cell = vec2(st.x / 2.2 + .5 * mod(floor(st.y / 1.65), 2.), st.y / 1.65), e = .5 - abs(fract(cell) - .5);
      vec2 w = fwidth(cell);
      float joint = max(smoothstep(.0020 + w.x, .0008, e.x), smoothstep(.0028 + w.y, .0010, e.y)), seed = hash(floor(cell) + 3.);
      float grain = texture2D(uMicro, st * 2.9).r * .5 + fine * .5, sheet = runs(st * vec2(.9, 1.), 6.6 - pos.y, 6.);
      c = vec3(.165, .172, .174) * (.62 + .8 * grain) * (.82 + .36 * seed);
      c = mix(c, vec3(.150, .150, .135), smoothstep(.62, .78, stainField(st * .8 + 3.)) * .30);
      c *= 1. - .8 * joint;
      g = (texture2D(uMicro, st * 1.7).rg - .5) * .30 + (texture2D(uMicro, st * .37).rg - .5) * .10;
      damp = max(.45, sheet);
      rough = mix(.34, .11, sheet); gloss = mix(1.35, 1.8, sheet);
      g *= mix(1., .25, sheet);
      moss = mossField(st, -.24 + .30 * exp(-pos.y * 2.6) + .16 * joint);
      ao *= 1. - .5 * exp(-pos.y * 5.);
    } else if (kind == K_stormGallery) {
      float crack;
      Masonry m = slabs(st, vec2(1.15, .92), .006, crack);
      bool below = flatN.y < -.5;
      c = mix(vec3(.235, .222, .178), vec3(.440, .425, .350), age * .8 + .3 * m.seed) * (.72 + .5 * fine);
      float rot = smoothstep(.48, .66, stainField(st * .7 + 6.));
      c *= 1. - .55 * rot;
      if (below) {
        // Shallow plaster coffers between the joists, stained rust-brown where the deck leaks.
        vec2 k = abs(fract(st / vec2(1.05, 1.13)) - .5);
        float rib = smoothstep(.455, .470, max(k.x, k.y));
        c = mix(c, vec3(.215, .120, .058), smoothstep(.52, .66, stainField(st * .9 + 1.)) * .6);
        g += rib * .25; ao *= 1. - .35 * smoothstep(.40, .47, max(k.x, k.y)) * (1. - rib);
        damp = .3; rough = .8;
      } else {
        damp = .75; rough = .34 + .2 * fine; g = m.grad * .6;
        c = mix(c, vec3(.030, .030, .022), m.joint * .8);
        moss = mossField(st, -.05 + .2 * m.joint + .1 * crack);
        c *= .62; gloss = 1.3;
      }
    } else if (kind == K_stormBeam) {
      // Cast fascia: sunk panels with a raised roundel each, moss sitting on the lower lip.
      vec2 k = vec2(fract(st.x / .66) - .5, (st.y - 4.2) / .4);
      float panel = max(abs(k.x) * 1.10, abs(k.y) * 1.18), rim = smoothstep(.40, .43, panel) - smoothstep(.47, .50, panel);
      float disc = length(vec2(k.x * .66, k.y * .4)), ring = smoothstep(.020, .006, abs(disc - .095)) + smoothstep(.034, .022, disc);
      c = vec3(.052, .082, .060);
      gardenIron(c, metal, rough, g, st, .25 + .3 * rim);
      g += vec2(k.x, k.y) * ring * 1.6 + rim * .35;
      ao *= 1. - .35 * smoothstep(.30, .42, panel) * (1. - rim);
      moss = mossField(st, -.09 + .16 * smoothstep(.1, -.5, k.y) + .12 * smoothstep(.2, .5, k.y));
      damp = .6;
    } else {
      c = vec3(.030, .036, .032) * (.6 + .8 * fine); rough = .16; damp = 1.;
      moss = mossField(st, .06);
    }
    vec3 pile = mossTone(st);
    c = mix(c, pile, moss * .92);
    rough = mix(rough, .82, moss * (1. - film)); gloss *= 1. - .7 * moss * (1. - film);
    g = mix(g, (texture2D(uMicro, st * 3.3).rg - .5) * 1.1, moss * .7 * (1. - film));
    ao *= mix(1., .72 + .5 * texture2D(uMicro, st * 4.3).r, moss);
    n = normalize(n + tx * g.x + ty * g.y);
  } else {
    vec2 q = abs(flatN.x) > .7 ? pos.zy : abs(flatN.y) > .7 ? pos.xz * vec2(1., 1.7) + 3. : vec2(pos.x + pos.z * .37, pos.y + pos.z * .29);
    vec2 g = vec2(0.);
    float fine = texture2D(uMicro, q * 1.6).a, age = stainField(q * 1.1);
    if (kind == K_wroughtIron) {
      c = base;
      float cap = smoothstep(.2, .9, flatN.y), low = 1. - smoothstep(0., .9, pos.y);
      gardenIron(c, metal, rough, g, q, .22 * low + .16 * cap);
      float m = mossField(q, -.16 + .16 * cap + .20 * low);
      c = mix(c, mossTone(q), m * .85); rough = mix(rough, .85, m); metal *= 1. - m;
      damp = .8; rough *= .86;
    } else if (kind == K_baluster || kind == K_basaltCurb) {
      bool curb = kind == K_basaltCurb;
      float pit = smoothstep(.60, .80, fine * .5 + texture2D(uMicro, q * .9).g * .5), cap = smoothstep(.1, .9, flatN.y);
      c = curb ? mix(vec3(.060, .062, .056), vec3(.150, .148, .125), age) : mix(vec3(.190, .180, .140), vec3(.420, .405, .330), age * .8 + .25 * fine);
      c *= (1. - .45 * pit) * (1. - .55 * smoothstep(.50, .68, stainField(q * vec2(2.1, .5) + 3.)));
      float m = mossField(q, (curb ? -.08 : -.13) + .15 * cap);
      damp = max(.55, cap); rough = mix(.62, curb ? .13 : .24, damp * (.4 + .6 * fine)); gloss = mix(.7, 1.6, damp);
      c = mix(c * mix(1., .60, damp), mossTone(q), m * .9); rough = mix(rough, .84, m); gloss *= 1. - .7 * m;
      g = (texture2D(uMicro, q * 1.9).rg - .5) * .34 + pit * .12;
      if (curb) { vec3 drops = rainRings(pos.xz, uTime, .2 + .8 * rainAt(pos.xz)) * cap; g += drops.xy * .25; c += drops.z * .3; }
    } else if (kind == K_mistPane) {
      // Small panes of the garden gate: breath on one face, rain on the other, and a glow through both.
      bool hot = dot(flatN, v) * flatN.x < 0.; // looking from the vault out, or from the garden in
      float mist = smoothstep(.30, .60, stainField(st * 3.1)), track = smoothstep(.62, .72, texture2D(uMicro, vec2(st.x * 2.9, .37)).a) * .6;
      vec3 back = v.x > 0. ? vec3(.50, .215, .065) : vec3(.22, .26, .29);
      float bead = smoothstep(.70, .76, texture2D(uMicro, st * 5.7).r);
      vec3 body = back * (.20 + .26 * mist - .10 * track) + probe * vec3(.16, .18, .18) * (.4 + .6 * mist) + bead * (probe * .22 + .02);
      vec3 env = stormEnv(reflect(-v, n), 3.) * (.05 + .55 * pow(1. - sat(abs(dot(n, v))), 4.));
      gl_FragColor = vec4(body + env * uReflect, 1.);
      return;
    } else if (kind == K_litter) {
      c = base * (.55 + .9 * fine); rough = .30; damp = 1.; gloss = 1.2;
      g = (texture2D(uMicro, q * 2.3).rg - .5) * .4;
    } else {
      // Leaves: waxy, wet, lit from both faces. \`st.y\` runs from the stem to the tip.
      thin = kind == K_stem ? 0. : .62;
      float rib = kind == K_ivy ? smoothstep(.10, .02, abs(st.x - .5)) + .5 * smoothstep(.06, .01, abs(abs(st.x - .5) - .55 * st.y * (1. - .5 * st.y))) : smoothstep(.16, .02, abs(st.x - .5));
      c = base * (.70 + .55 * fine) * (kind == K_fern ? mix(.62, 1.18, st.y) : 1.);
      c = mix(c, c * vec3(1.5, 1.45, 1.1) + vec3(.012, .016, .004), rib * .45);
      rough = .24 + .22 * fine; damp = 1.; gloss = 1.15;
      if (dot(n, v) < 0.) n = -n;
      flatN = n;
    }
    vec3 t1 = normalize(cross(flatN, abs(flatN.y) > .8 ? vec3(1., 0., 0.) : vec3(0., 1., 0.)));
    n = normalize(n + (t1 * g.x + cross(flatN, t1) * g.y) * .75);
  }
  vec3 dn = fwidth(n);
  rough = sqrt(clamp(rough * rough + .30 * dot(dn, dn), 0., 1.));

  vec3 indirect = light, spec = vec3(0.);
  if (uPlanar > .5) {
    Quad q4 = lampQuad(pos + flatN * .02);
    if (isBaked) light *= rake(q4, n, flatN, light);
    // Overcast light is a dome: relief that leans up the wall sees more of it.
    light *= clamp(1. + (n.y - flatN.y) * .75 + .25 * dot(n - flatN, vec3(51.4 - pos.x, 0., -dz) * .1), .5, 1.6);
    spec = lampSpec(q4, n, v, rough) * (pos.x < 41.2 && pos.z > 59. && pos.z < 61.8 ? .4 : 1.);
  }
  vec3 key = riftAt(pos, flatN), blade = bladeAt(pos, flatN);
  float kl = dot(n, stormDir), dl = dot(n, dawnDir);
  light += key * mix(sat(kl), .5 * abs(kl) + .3, thin) + blade * mix(sat(dl), .5 * abs(dl) + .35, thin);
  spec += key * ggx(n, v, stormDir, max(rough, .16)) + blade * ggx(n, v, dawnDir, max(rough, .12));
  if (uFlash > 0.) light += flashlight(pos, n) * (1. + thin * .4);
  vec3 result = c * light * ao * (1. - metal * .70);

  if (uReflect > 0.) {
    vec3 dir = reflect(-v, n);
    vec3 env = stormEnv(dir, rough * 6.);
    float nv = sat(dot(n, v));
    vec3 f0 = mix(vec3(.042), c, metal), fr = f0 + (max(vec3(1. - rough), f0) - f0) * pow(1. - nv, 5.);
    // Under the galleries the cube still shows the bright roof: scale it by what really arrives here.
    float open = clamp(dot(indirect, vec3(.3, .5, .2)) * 2.6, .10, 1.);
    // The south wall is a wet black mirror facing the pool: it really does see the lit half of the room.
    if (kind == K_stormMonolith) open = max(open, .62);
    env *= mix(open, 1., .35 * (1. - rough) * float(isBaked && flatN.y > .5));
    if (kind == K_stormSlate && uPlanar > 0.) {
      vec4 h = uStormVP * vec4(pos.x, -.12 - pos.y, pos.z, 1.);
      vec2 mv = h.xy / max(h.w, .0001) * .5 + .5 + vec2(n.x, -n.z) * mix(.12, .060, film);
      vec3 mirror = textureLod(uStormMirror, clamp(mv, .002, .998), clamp(rough * 9.5, 0., 6.)).rgb;
      env = mix(env, mirror, 1. - smoothstep(.40, .72, rough));
    }
    result += fr * gloss * mix(ao, 1., film) * (env * (1. - rough * rough * .75) + spec);
  }
  gl_FragColor = vec4(result, 1.);
}
`,oc=`// The storm over Wing 5, shared by the dome, the glass and the fog. Twin of stormSky() in
// dimillian-studio/baker/storm_conservatory.h: same zenith, same garden, plus moving detail.
const vec3 stormDir = normalize(vec3(-.17, .95, .24));
const vec3 stormKey = vec3(1.90, 2.08, 2.22);
const vec4 stormHole = vec4(51.4, 60.4, 3.25, 2.75); // centre x, z and half sizes of the fallen skylight
// How much of the bright rift in the cloud reaches \`p\` through the hole, before the ironwork.
float holeMask(vec3 p) {
  vec3 q = p + stormDir * ((13.2 - p.y) / stormDir.y);
  vec2 m = 1. - smoothstep(stormHole.zw - .5, stormHole.zw + .7, abs(q.xz - stormHole.xy));
  return m.x * m.y;
}
// Rain drifts one metre west and 1.4 m north on its way down. 1 under the hole, 0 well outside.
float rainAt(vec2 p) {
  vec2 d = abs(p - stormHole.xy + vec2(1., 1.4)) - stormHole.zw;
  return clamp(.5 - max(d.x, d.y) / 1.6, 0., 1.);
}
vec3 stormCloud(vec3 r, float t) {
  float up = max(r.y, 0.);
  vec2 q = r.xz / (up + .22);
  float lod = 1. + 2.6 * exp(-up * 7.);
  vec2 bend = textureLod(uMicro, q * .021 + vec2(.0009, .0004) * t, 2.).rg - .5;
  float a = textureLod(uMicro, q * .040 + bend * .16 + vec2(.0034, .0016) * t, lod).r;
  float b = textureLod(uMicro, q * .098 - bend * .22 + vec2(.0061, .0024) * t, lod).g;
  float c = textureLod(uMicro, q * .27 + bend * .3 + vec2(.0092, .0040) * t, lod).r;
  float mass = a * .56 + b * .28 + c * .16;
  // Ragged undersides: slate-blue bellies, thin places that let the day through.
  float light = mix(.56, 1.46, smoothstep(.30, .66, mass));
  light = mix(light, 1., .55 * exp(-up * 5.));
  vec3 tint = mix(vec3(.90, .98, 1.08), vec3(1.05, 1.02, .96), smoothstep(.42, .70, mass));
  float rift = pow(max(0., dot(r, stormDir)), 22.);
  return vec3(1.14, 1.25, 1.30) * ((1. + 2. * up) / 3.) * light * tint * (1. + .55 * rift);
}
`,rc=`// Dawn over the cloud sea, shared by the dome, the haze and the materials of Wing 6. Twin of dawnSky()
// in dimillian-studio/baker/cliff_dawn.h: the same gradients, so the bake and the picture agree.
const vec3 dawnDir = normalize(vec3(.42, .14, .90));
const vec3 dawnSun = vec3(2.60, 1.48, .76);
vec3 dawnAir(vec3 r) {
  float up = r.y, mu = max(0., dot(r, dawnDir));
  vec3 c = mix(vec3(.70, .42, .29), vec3(.41, .325, .33), smoothstep(0., .24, up));
  c = mix(c, vec3(.195, .245, .350), smoothstep(.14, .80, up));
  float m2 = mu * mu, m8 = m2 * m2 * m2 * m2;
  return c + vec3(1.05, .50, .20) * (m8 * .42) + vec3(2.6, 1.45, .62) * (m8 * m8 * m8 * .30);
}
`,Vx=`// Cloud and soaked garden around Wing 5: a 94 m sphere that travels with the lens. It owns every ray
// that does not leave through door 5 (portalClip.glsl); the dawn owns the rest.
uniform float uTime;
uniform sampler2D uMicro;
varying vec3 pos;
// COMMON
void main() {
  if (stormHidden(pos)) discard;
  vec3 r = normalize(pos - cameraPosition);
  float flatLen = max(length(r.xz), .03), el = r.y / flatLen;
  vec3 c = stormCloud(r, uTime);
  vec3 mist = vec3(.47, .55, .56);
  c = mix(c, mist, .75 * (1. - smoothstep(.0, .62, el)));
  // Three belts of trees at true distances, each paler than the one before it.
  if (el < 1.1) {
    for (int i = 2; i >= 0; i--) {
      float k = float(i), D = 15. + 12. * k;
      vec3 p = cameraPosition + r * (D / flatLen);
      float az = atan(p.z - 60.4, p.x - 51.4) * .15915494, y = p.y;
      vec2 a = vec2(az * 3., .31 * k + .1);
      float crown = textureLod(uMicro, a, 1.).r * 9.5 + textureLod(uMicro, a * vec2(4., 1.) + .3, 1.).g * 4.6 + textureLod(uMicro, a * vec2(17., 1.) + .6, 1.).r * 1.7;
      float top = crown * (.62 + .30 * k) - 2.2 + .6 * k;
      vec2 leafy = vec2(az * (30. + 22. * k) - k * .3, y * .30);
      float leaf = texture2D(uMicro, leafy).g * .55 + texture2D(uMicro, leafy * vec2(3., 3.3) + .2).r * .45;
      float soft = .25 + .22 * k;
      float body = 1. - smoothstep(-soft, soft, y - top - (leaf - .5) * 3.4);
      float light = smoothstep(.34, .68, leaf) * (.55 + .45 * sat01((y + 1.) / 6.));
      vec3 green = mix(vec3(.010, .018, .008), mix(vec3(.105, .150, .062), vec3(.130, .165, .085), .5 * k), light);
      float haze = 1. - exp(-(D - 9.) * (.022 + .010 * k));
      c = mix(c, mix(green, mist * .82, haze), body);
    }
    // Trunks and undergrowth right behind the glass.
    vec2 b = vec2(atan(r.z, r.x) * .15915494 * 21., el * 3.1);
    float under = texture2D(uMicro, b).g * .5 + texture2D(uMicro, b * vec2(3., 2.7)).r * .5;
    float low = 1. - smoothstep(-.10, .10, el - (under - .5) * .55 + .06);
    c = mix(c, mix(vec3(.008, .014, .006), vec3(.080, .125, .045), smoothstep(.40, .66, under)), low * .85);
  }
  gl_FragColor = vec4(c, 1.);
}
`,Gx=`// Hand-cut roof panes, one quad each: milky with a century of dirt, algae on the lower laps, rain
// sheeting over them, some starred, some gone. Blended as light + transmission, so the cloud behind
// stays the real sky dome.
uniform float uTime, uReflect;
uniform sampler2D uMicro;
uniform samplerCube uStormEnv;
varying vec3 pos, N;
varying vec2 q;
flat in vec4 pane; // width, height (m), seed, state: 0 whole, 1 starred, 2 only its bars are left
float sat(float x) { return clamp(x, 0., 1.); }
float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
// COMMON
void main() {
  vec2 m = q * pane.xy, e = min(m, pane.xy - m), w = fwidth(m);
  vec3 n = normalize(N), v = normalize(cameraPosition - pos);
  if (dot(n, v) < 0.) n = -n;
  float bar = max(1. - smoothstep(.013 - w.x * .5, .013 + w.x, e.x), .8 * (1. - smoothstep(.004 - w.y * .5, .004 + w.y, e.y)));
  float hole = float(pane.w > 1.5), rim = 0.;
  if (pane.w > .5 && pane.w < 1.5) {
    // A jagged star around the point of impact: straight chords between random radii.
    vec2 o = m - pane.xy * (vec2(.25) + .5 * vec2(hash(pane.zz + 1.), hash(pane.zz + 2.)));
    float count = 7. + floor(5. * hash(pane.zz + 3.)), a = (atan(o.y, o.x) / 6.2831853 + .5) * count, i = floor(a), f = a - i;
    float size = pane.x * (.30 + .75 * hash(pane.zz + 4.));
    float r0 = size * (.35 + .9 * hash(vec2(i, pane.z * 91.))), r1 = size * (.35 + .9 * hash(vec2(mod(i + 1., count), pane.z * 91.)));
    float ang = 6.2831853 / count, edge = r0 * r1 * sin(ang) / max(1e-4, r0 * sin(f * ang) + r1 * sin((1. - f) * ang)), d = length(o) - edge, s = fwidth(d);
    hole = 1. - smoothstep(-s, s, d);
    rim = (1. - smoothstep(.004, .010 + s, abs(d))) * .5 + .25 * (1. - smoothstep(.0, .006 + s, abs(f - .5) * ang * length(o))) * smoothstep(edge * 1.9, edge, length(o)) * (1. - hole);
  }
  vec2 g = m + pane.z * vec2(13., 29.);
  float dirt = texture2D(uMicro, g * .21).r * .6 + texture2D(uMicro, g * vec2(1.7, .33)).g * .4;
  float lap = exp(-e.y * 9.) * .55 + exp(-e.x * 26.) * .45;
  float algae = smoothstep(.42, .74, dirt * .72 + lap * .62 + .16 * (hash(pane.zz + 6.) - .5));
  float old = hash(pane.zz + 7.);
  // Water runs down the pane in ropes that wander and catch the light.
  float lane = texture2D(uMicro, vec2(g.x * 1.6 + .06 * texture2D(uMicro, g * .9).r, g.y * .16 + uTime * .11)).a;
  float rope = smoothstep(.56, .80, lane);
  vec3 sky = vec3(1.14, 1.25, 1.30) * (1. + 2. * abs(n.y)) / 3.;
  float through = mix(.40, .24, old) * (1. - .66 * algae) * (1. - .28 * rope);
  vec3 milk = sky * mix(vec3(.170, .182, .184), vec3(.055, .070, .040), algae) * (.80 + .40 * old + .35 * rope);
  float fr = .03 + .75 * pow(1. - sat(abs(dot(n, v))), 5.);
  vec3 inside = textureLod(uStormEnv, reflect(-v, n), 2.5).rgb * fr * uReflect;
  vec3 light = milk + inside + rim * sky * .35;
  light *= 1. - hole; through = mix(through, 1., hole);
  vec3 iron = vec3(.026, .031, .026) * (1. + 1.2 * dirt);
  gl_FragColor = vec4(mix(light, iron, bar), through * (1. - bar));
}
`,Hx=`// 1,800 slanted streaks under the hole in the roof, then the crowns they knock out of the water and
// the slabs. All motion is a function of uTime, so a frozen clock gives one fixed picture.
attribute vec4 aDrop; // x and z in the hole (-1..1), phase, size
attribute float aSplash;
uniform float uTime;
uniform vec2 uView;
varying vec2 q;
varying vec3 tone;
flat out float splash;
const float top = 13.5;
float noise1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() {
  q = position.xy;
  splash = aSplash;
  vec3 dir = normalize(vec3(-1., -13.2, -1.4)), p, side;
  if (aSplash < .5) {
    float speed = 8.2 + 2.6 * aDrop.w, travel = fract(aDrop.z + uTime * speed / top) * top;
    float turn = floor(aDrop.z + uTime * speed / top);
    vec2 at = vec2(51.4, 60.4) + vec2(aDrop.x, aDrop.y) * vec2(3.15, 2.65) + (vec2(noise1(turn + aDrop.x * 7.), noise1(turn + aDrop.y * 9.)) - .5) * .5;
    p = vec3(at.x, top, at.y) + dir * (travel / -dir.y);
    float len = .20 + .34 * aDrop.w;
    p += dir * (position.y * len);
    p.y = max(p.y, -.05);
    vec3 eye = cameraPosition - p;
    side = normalize(cross(dir, eye));
    // Never thinner than a pixel: a far streak widens and fades by the same factor.
    float metre = length(eye) / (projectionMatrix[1][1] * .5 * uView.y), wide = max(.0016, metre * .62);
    p += side * (position.x * wide);
    float near = smoothstep(.5, 1.8, length(eye));
    tone = vec3(.62, .70, .76) * (.55 + .45 * aDrop.w) * min(1., .0016 / wide * 2.2) * near * smoothstep(top, top - 1.2, p.y);
  } else {
    float beat = uTime / (.24 + .22 * aDrop.w) + aDrop.z * 17., turn = floor(beat), age = beat - turn;
    vec2 j = vec2(noise1(turn + aDrop.x * 31.), noise1(turn * 1.3 + aDrop.y * 57.)) * 2. - 1.;
    p = vec3(50.4 + 3.6 * j.x, 0., 59.0 + 3.1 * j.y);
    bool wet = abs(p.x - 51.4) < 6. && abs(p.z - 60.4) < 5.;
    p.y = wet ? -.058 : .003;
    vec3 eye = cameraPosition - p;
    side = normalize(vec3(eye.z, 0., -eye.x));
    float size = (.020 + .035 * aDrop.w) * (.35 + .9 * age);
    p += side * (position.x * size) + vec3(0., (position.y * .5 + .5) * size * 1.7 * (1. - age * .5), 0.);
    q = vec2(position.x, position.y * .5 + .5);
    tone = vec3(.55, .62, .66) * (1. - age) * (1. - age) * smoothstep(0., .08, age);
  }
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}
`,qx=`varying vec2 q;
varying vec3 tone;
flat in float splash;
void main() {
  float a = splash < .5
    ? (1. - q.x * q.x) * smoothstep(1., .2, abs(q.y)) * .34
    // Crown: two leaning jets and a lip, hollow in the middle.
    : (smoothstep(.16, .04, abs(abs(q.x) - .25 - .55 * q.y)) * (1. - q.y) + smoothstep(.10, .02, q.y) * (1. - q.x * q.x)) * .42;
  if (a < .003) discard;
  gl_FragColor = vec4(tone * a, 0.);
}
`;function B0(n,e,t){const i=new vt(new ii(94,48,32),new ht({uniforms:t,fragmentShader:e,side:en,depthWrite:!1,vertexShader:"varying vec3 pos;void main(){pos=cameraPosition+position;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}"}));return i.renderOrder=5,i.frustumCulled=!1,i.name=n,i}function Wx(n,e,t){const i=["rain-bed","rain-w","rain-e","rain-n","rain-s"].map(g=>{const m=n.storm.surfaces.find(p=>p.name===g);return new ft(...m.rect).multiplyScalar(1/n.storm.width)}),o={...t.uniforms,uLight:{value:ls(n.stormSky,n.stormBounce)},uGrid:{value:n.stormGI.volume},uGridMin:{value:n.stormGI.min},uSpan:{value:n.stormGI.span},uDims:{value:n.stormGI.dims},uStormEnv:{value:null},uStormVP:{value:new We},uStormMirror:{value:null},uStormKeyVP:{value:e.storm.matrix},uStormKeyDepth:{value:e.storm.depth},uDawnKeyVP:{value:e.dawn.matrix},uDawnKeyDepth:{value:e.dawn.depth},uRainRect:{value:i}},r=Bx.replace("// COMMON",cs("storm")+us+oc+rc.replace(/vec3 dawnAir[\s\S]*/,"")).replace("// PATINA",la),s=(g,m=Yo,p={})=>new ht({uniforms:o,defines:{...Mo,...g},vertexShader:m,fragmentShader:r,vertexColors:!0,side:Rt,...p}),a=s({}),c=s({FOLIAGE:1}),{pool:l}=Nt,u=new vt(new tn(l.x1-l.x0,l.z1-l.z0).rotateX(-Math.PI/2).translate((l.x0+l.x1)/2,l.water,(l.z0+l.z1)/2),s({WATER:1},`varying vec3 pos,base,N,probe;varying vec2 chart,st;flat out int kind;
        void main(){pos=position;N=normal;base=probe=vec3(0.);chart=st=uv;kind=K_stormPool;
        gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,{vertexColors:!1,side:ji}));u.name="Rain mirror surface";const f={uTime:t.uniforms.uTime,uMicro:t.uniforms.uMicro,uReflect:t.uniforms.uReflect,uStormEnv:o.uStormEnv},d=oc+Gi+`float sat01(float x){return clamp(x,0.,1.);}
`,h=B0("Storm sky",Vx.replace("// COMMON",d),f),v=new ht({uniforms:f,vertexShader:`attribute vec4 aPane;varying vec3 pos,N;varying vec2 q;flat out vec4 pane;
      void main(){pos=position;N=normal;q=uv;pane=aPane;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:Gx.replace("// COMMON",""),side:Rt,transparent:!0,depthWrite:!1,blending:uc,blendSrc:Wi,blendDst:Za,blendSrcAlpha:hc,blendDstAlpha:Wi});return{masonry:a,foliage:c,mirror:u,dome:h,glass:v,rain:Xx(t)}}function Xx(n){const o=new tn(2,2),r=new p0,s=kt(5150);r.index=o.index,r.setAttribute("position",o.getAttribute("position"));const a=new Float32Array(2140*4),c=new Float32Array(2140);for(let u=0;u<2140;u++){const d=(u%40+s())/40,h=(Math.floor(u/40)%45+s())/45;a.set([d*2-1,h*2-1,s(),s()],u*4),c[u]=+(u>=1800)}r.setAttribute("aDrop",new jr(a,4)),r.setAttribute("aSplash",new jr(c,1)),r.instanceCount=2140;const l=new vt(r,new ht({uniforms:{uTime:n.uniforms.uTime,uView:{value:new ie(1920,1080)}},vertexShader:Hx,fragmentShader:qx,transparent:!0,depthWrite:!1,side:Rt,blending:uc,blendSrc:Wi,blendDst:Wi,blendSrcAlpha:hc,blendDstAlpha:Wi}));return l.frustumCulled=!1,l.renderOrder=7,l.name="Slanted rain",l.onBeforeRender=u=>{const f=u.getRenderTarget(),d=l.material.uniforms.uView.value;f?d.set(f.width,f.height):u.getDrawingBufferSize(d)},l}const Kt={x0:39.4,x1:63.4,z0:71.3,z1:95.3,cx:51.4,eave:{z:81.5,y:8.6,top:9.2},stoneTop:4.3,pool:{x0:40.2,x1:62.6,z0:77.8,z1:94.7,water:-.04},jetty:{half:2,end:91.5},piers:[40.8,46.2,56.6,62],pierHalf:.8,pierZ:[78.1,79.7],pilasterZ:72.1,arch:{rise:3,side:1.9},beams:{drop:.55}},sf=n=>Math.sqrt(Math.max(0,n));function Kx(n,e,t=0){const{piers:i,pierHalf:o,pierZ:r,pilasterZ:s,stoneTop:a,arch:c,eave:l,beams:u}=Kt;if(e>l.z+t)return 40;if(e>r[0]-t&&e<r[1]+t)for(let f=0;f<3;f++){const d=i[f]+o,h=i[f+1]-o,v=(d+h)/2,g=(h-d)/2;if(n>d&&n<h)return a+(f===1?c.rise:c.side)*sf(1-Math.min(1,(Math.abs(n-v)+t)/g)**2)}if(i.some(f=>Math.abs(n-f)<o+t)){const f=(s+r[0])/2,d=(r[0]-s)/2;return a+c.rise*sf(1-Math.min(1,(Math.abs(e-f)+t)/d)**2)}return l.y-u.drop}const jx=`// Wing 6, the dawn pavilion. Sky, cloud light and five bounces come from the path-traced atlas or its
// probe grid; the low sun is a static 2048² shadow map, the water an exact planar mirror.
uniform sampler2D uLight, uMicro, uDawnMirror;
uniform highp sampler2DShadow uTorchDepth, uDawnKeyDepth;
uniform samplerCube uDawnEnv, uStormEnv;
uniform mat4 uDawnVP, uTorchVP, uDawnKeyVP;
uniform vec3 uEye, uRay, uHit, uTint, uHitN;
uniform float uTime, uBounceScale, uReflect, uFlash, uPlanar;
uniform vec4 uStillRect[3];
uniform vec4 uRipples[8];
varying vec3 pos, base, N, probe;
varying vec2 chart, st;
flat in int kind;
// COMMON

float sat(float x) { return clamp(x, 0., 1.); }
float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  a += dot(a, a.yzx + 33.33);
  return fract((a.x + a.y) * a.z);
}
// PATINA
vec3 decodeLight(vec3 x) {
  vec3 t = pow(x, vec3(2.2));
  return t / max(1. - t, vec3(.001));
}
vec3 irradiance(vec2 uv) {
  vec3 sky = decodeLight(texture2D(uLight, uv * vec2(1., .5)).rgb);
  vec3 bounce = decodeLight(texture2D(uLight, uv * vec2(1., .5) + vec2(0., .5)).rgb);
  return sky + uBounceScale * bounce;
}
float ggx(vec3 n, vec3 v, vec3 l, float rough) {
  float nv = sat(dot(n, v)), nl = sat(dot(n, l));
  vec3 h = normalize(v + l);
  float nh = sat(dot(n, h)), a2 = pow(max(.07, rough), 4.);
  float d = 1. - nh * nh * (1. - a2), k = pow(rough + 1., 2.) * .125;
  return min(36., nl * .25 * a2 / (3.141593 * d * d * max(.0001, mix(nv, 1., k) * mix(nl, 1., k))));
}
// Static shadow of the piers and the canopy. The map is 17 mm wide and 8 mm tall per texel.
float sunAt(vec3 p, vec3 n) {
  vec3 s = (uDawnKeyVP * vec4(p + n * .015, 1.)).xyz;
  if (any(greaterThan(abs(s - .5), vec3(.499)))) return 1.;
  s.z -= .00055;
  vec2 r = vec2(.00085, .0018);
  return .2 * (texture(uDawnKeyDepth, s) + texture(uDawnKeyDepth, s + vec3(r.x, r.y * .4, 0.)) + texture(uDawnKeyDepth, s + vec3(-r.x * .4, r.y, 0.)) +
    texture(uDawnKeyDepth, s + vec3(-r.x, -r.y * .4, 0.)) + texture(uDawnKeyDepth, s + vec3(r.x * .4, -r.y, 0.)));
}
bool overWater(vec2 p) {
  return p.x > 40.2 && p.x < 62.6 && p.y > 77.8 && p.y < 94.7 && !(abs(p.x - 51.4) < 2. && p.y < 91.5);
}
// The sun again, thrown up off the sheet of water: a slow net of light on everything that faces it.
vec3 glitter(vec3 p, vec3 n) {
  vec3 m = vec3(dawnDir.x, -dawnDir.y, dawnDir.z);
  float facing = dot(n, m);
  if (facing <= 0. || p.y > 3.2 || p.z < 76.) return vec3(0.);
  vec3 q = p + m * ((p.y + .04) / dawnDir.y);
  if (!overWater(q.xz)) return vec3(0.);
  float a = texture2D(uMicro, q.xz * vec2(.62, .085) + vec2(.013, .010) * uTime).r, b = texture2D(uMicro, q.xz * vec2(1.37, .19) - vec2(.017, .012) * uTime).g;
  float net = pow(sat(1. - abs(a + b - 1.) * 5.5), 3.) * 1.7 + .30;
  return dawnSun * .36 * facing * net * sunAt(vec3(q.x, 0., q.z), vec3(0., 1., 0.)) * exp(-p.y * .35);
}
vec3 dawnEnv(vec3 dir, float lod) {
  vec3 d = dir, e = pos - vec3(51.4, 2.2, 82.6);
  float t = 1e3;
  if (dir.z < 0.) t = min(t, (71.3 - pos.z) / dir.z);
  if (dir.y > 0. && pos.z < 81.4) { float s = (8.6 - pos.y) / dir.y; if (pos.z + dir.z * s < 81.5) t = min(t, s); }
  if (t < 60.) d = e + dir * t;
  return textureLod(uDawnEnv, d, lod).rgb;
}

#ifdef WATER
vec2 interactiveRipple(vec2 p, float t, out float crest) {
  vec2 s = vec2(0.);
  crest = 0.;
  for (int i = 0; i < 8; i++) {
    vec4 rp = uRipples[i];
    float age = t - rp.z;
    if (rp.w <= 0. || age < 0. || age > 4.6) continue;
    vec2 d = p - rp.xy;
    float r = length(d), waveR = age * 1.48;
    float env = exp(-3.61 * (r - waveR) * (r - waveR)) * exp(-age * .65) * rp.w;
    if (env < .002) continue;
    float ph = (r - waveR) * 13.;
    s += (d / max(r, .03)) * cos(ph) * env * .16;
    crest += abs(sin(ph)) * env;
  }
  return s;
}
// Twenty-four centimetres of still water over greenish stone, level with the black lip.
vec3 stillWater(vec3 p, vec3 v) {
  float crest = 0., range = length(cameraPosition - p);
  // Breath of wind: patches of fine ruffle drifting over glass-calm water.
  float paw = smoothstep(.44, .66, texture2D(uMicro, p.xz * .021 + vec2(.0021, .0013) * uTime).r);
  vec2 slope = .0052 * vec2(sin(p.x * 1.9 + p.z * 3.1 - uTime * 1.3), sin(p.z * 2.4 - p.x * 1.2 - uTime * 1.1));
  slope += (.012 + .030 * paw) * (texture2D(uMicro, p.xz * vec2(.31, .46) + vec2(.007, -.009) * uTime).rg - .5);
  slope += (.004 + .018 * paw) * (texture2D(uMicro, p.zx * 1.17 - vec2(.015, .011) * uTime).rg - .5);
  slope += interactiveRipple(p.xz, uTime, crest);
  vec3 n = normalize(vec3(-slope.x, 1., -slope.y)), r = refract(-v, n, 1. / 1.333);
  float d = (-.28 - p.y) / min(-.02, r.y);
  vec3 q = p + d * r;
  bool jetty = abs(q.x - 51.4) < 2. && q.z < 91.5;
  int index = q.z > 91.5 && abs(q.x - 51.4) < 2. ? 2 : q.x < 51.4 ? 0 : 1;
  vec2 o = index == 0 ? vec2(40.2, 77.8) : index == 1 ? vec2(53.4, 77.8) : vec2(49.4, 91.5), s = index == 2 ? vec2(4., 3.2) : vec2(9.2, 16.9);
  vec4 rect = uStillRect[index];
  vec3 gi = irradiance(rect.xy + clamp((q.xz - o) / s, .003, .997) * rect.zw);
  float crack;
  Masonry m = slabs(q.xz, vec2(2.3, 1.45), .005, crack);
  float age = stainField(q.xz * .55 + 3.), fine = texture2D(uMicro, q.xz * 1.1).a;
  vec3 bed = mix(vec3(.092, .087, .064), vec3(.142, .132, .096), age * .55 + .40 * m.seed) * (.90 + .16 * fine);
  bed = mix(bed, vec3(.082, .086, .058), smoothstep(.36, .74, stainField(q.xz * .21 + 7.)) * .35);
  bed *= 1. - .62 * m.joint;
  if (jetty) bed = vec3(.12, .10, .07);
  // Sun slips in under the surface almost level: long soft bars and a caustic weave.
  vec3 under = -refract(-dawnDir, vec3(0., 1., 0.), 1. / 1.333);
  vec3 entry = q + under * ((p.y - q.y) / under.y);
  float web = texture2D(uMicro, q.xz * .22 + slope * 2. + vec2(.006, .004) * uTime, 3.6).r, web2 = texture2D(uMicro, q.zx * .17 - slope * 2. - vec2(.004, .006) * uTime, 3.6).g, net = pow(sat(1. - abs(web + web2 - 1.) * 5.), 2.) * .55;
  vec3 sun = dawnSun * .36 * sunAt(vec3(entry.x, .0, entry.z), vec3(0., 1., 0.)) * (.55 + 1.1 * net);
  vec3 pool = bed * (gi + sun);
  if (uFlash > 0.) pool += bed * flashlight(q, vec3(0., 1., 0.));
  vec3 absorb = exp(-vec3(1.55, .78, .92) * d);
  pool = pool * absorb + (gi + sun) * vec3(.018, .040, .032) * (1. - absorb.r);
  float f = .0204 + .9796 * pow(1. - sat(dot(n, v)), 5.);
  vec4 h = uDawnVP * vec4(p, 1.);
  vec2 uv = h.xy / max(h.w, .0001) * .5 + .5 + vec2(n.x, -n.z) * (.085 + .070 * sat(dot(n, v)));
  vec3 reflection = textureLod(uDawnMirror, clamp(uv, .001, .999), .25 + 1.1 * paw * smoothstep(2., 14., range)).rgb;
  vec3 color = mix(pool, reflection, uReflect * uPlanar * min(.98, f + .025));
  color += dawnSun * sunAt(p, vec3(0., 1., 0.)) * ggx(n, v, dawnDir, .085) * .10 * uReflect;
  return color + vec3(.60, .46, .36) * crest * .010;
}
#endif

void main() {
  #ifdef SIGHT
    if (beyond5(pos)) discard;
  #endif
  vec3 n = normalize(N) * (gl_FrontFacing ? 1. : -1.);
  vec3 v = normalize(cameraPosition - pos);
  #ifdef WATER
    gl_FragColor = vec4(stillWater(pos, v), 1.);
    return;
  #endif
  bool isBaked = kind >= K_dawnStone && kind <= K_dawnWeir;
  vec3 c = base, flatN = n, light = isBaked ? irradiance(chart) : probe;
  float metal = 0., rough = .6, ao = 1., gloss = 1., film = 0., thin = 0.;
  if (isBaked) {
    vec3 px = dFdx(pos), py = dFdy(pos);
    vec2 ux = dFdx(st), uy = dFdy(st), g = vec2(0.);
    vec3 a = cross(py, n), b = cross(n, px);
    vec3 tx = normalize(a * ux.x + b * uy.x + 1e-9), ty = normalize(a * ux.y + b * uy.y + 1e-9);
    float fine = texture2D(uMicro, st * 1.6).a, up = flatN.y;
    if (kind == K_dawnStone) {
      bool deck = up > .5;
      float crack, pore, veil = 0.;
      Masonry m = slabs(deck ? st.yx : st, deck ? vec2(1.62, .81) : vec2(1.44, .86), .0032, crack);
      c = travertine(deck ? st.yx * vec2(1., .55) + m.seed * 3. : st + m.seed * 3., m.seed, pore);
      c = mix(c, vec3(dot(c, vec3(.30, .59, .11))) * vec3(1.10, 1.0, .86), .55);
      if (!deck) c = mix(c, vec3(.415, .372, .305), .42);
      // Treads are sawn along the bed: clouds instead of stripes.
      if (deck) c = mix(c, mix(vec3(.410, .342, .260), vec3(.585, .512, .415), stainField(st * 1.3 + m.seed * 9.) * .8 + .3 * (fine - .4)), .62) * (.90 + .16 * m.seed);
      g = m.grad * .22 + (texture2D(uMicro, st * 1.9).rg - .5) * .05 + pore * (texture2D(uMicro, st * 3.7).rg - .5) * .8;
      rough = mix(.46, .72, pore) + .10 * (fine - .5);
      if (deck) {
        // Honed treads: dew lies in shallow sheets, and splashes darken the edges of the jetty.
        float rim = pos.z > 77.8 ? 2. - abs(pos.x - 51.4) : 77.8 - pos.z, wet = stainField(st * .52 + 6.) + .10 * exp(-max(0., rim) * 3.2) - .05 * m.joint;
        film = smoothstep(.525, .600, wet) * (1. - .6 * m.joint);
        veil = smoothstep(.40, .60, wet);
        c *= mix(1., .72, max(film, veil * .6));
        rough = mix(rough * .72, .055, film);
        g *= 1. - .93 * film;
        gloss = 1.25;
        ao *= 1. - .35 * exp(-max(0., pos.z - 71.3) * 6.);
      } else {
        // Rust-gold tears below the concrete, a dark tide line above the water.
        float tear = runs(st * vec2(1.4, 1.) + 3.1, 4.3 - pos.y, 3.4);
        c = mix(c, vec3(.300, .165, .070), tear * .62);
        float foot = pos.z > 77.9 ? pos.y + .04 : pos.y, tide = exp(-max(0., foot) * 5.5);
        c *= 1. - .50 * tide * (.5 + .5 * fine);
        c = mix(c, vec3(.062, .070, .030), smoothstep(.42, .60, stainField(st * 1.3)) * exp(-max(0., foot) * 9.) * .7);
        rough = mix(rough, .24, tide);
        ao *= 1. - .30 * exp(-max(0., foot) * 6.);
      }
      c *= 1. - .62 * m.joint; ao *= 1. - .3 * m.joint;
    } else if (kind == K_dawnConcrete) {
      Board w = boardMarked(st, .152);
      c = w.tone;
      g = w.grad;
      float high = 8.6 - pos.y, tear = runs(st * vec2(1.2, 1.) + 8., up < -.5 ? .4 : high, 2.6), bolt = w.hole;
      float soot = smoothstep(.50, .70, stainField(st * .42 + 2.));
      c *= (1. - .38 * soot) * (1. - .34 * tear) * (1. - .07 * w.fin);
      c = mix(c, vec3(.250, .150, .075), tear * soot * .35);
      c = mix(c, vec3(.060, .054, .046), bolt * .8);
      // Honeycombing where the vibrator never reached.
      float comb = smoothstep(.70, .78, texture2D(uMicro, st * 1.9).g) * smoothstep(.56, .64, stainField(st * .8 + 9.));
      c *= 1. - .45 * comb; g += comb * (texture2D(uMicro, st * 4.1).rg - .5);
      rough = .74 + .12 * fine; gloss = .55;
      ao *= (1. - .07 * w.fin) * (1. - .5 * bolt);
      if (pos.z < 81.4 && abs(up) < .5) ao *= 1. - .22 * exp(-max(0., high) * 3.);
    } else if (kind == K_dawnPortal) {
      vec2 cell = vec2(st.x / 2.2, st.y / 1.433), e = .5 - abs(fract(cell) - .5), w = fwidth(cell);
      float joint = up > .5 ? 0. : smoothstep(.0028 + w.y, .0010, e.y), grain = texture2D(uMicro, st * 2.9).r * .5 + fine * .5;
      c = vec3(.050, .051, .054) * (.62 + .8 * grain);
      c = mix(c, vec3(.120, .112, .098), smoothstep(.56, .74, stainField(st * .8 + 3.)) * .35) * (1. - .75 * joint);
      g = (texture2D(uMicro, st * 1.7).rg - .5) * .20;
      rough = .40 + .15 * grain; gloss = 1.1;
      ao *= 1. - .35 * exp(-max(0., pos.y) * 5.);
    } else if (kind == K_dawnWeir) {
      // The lip runs with a film of water a few millimetres thick: a black mirror to the last inch.
      c = vec3(.020, .021, .022) * (.7 + .6 * fine);
      g = (texture2D(uMicro, pos.xz * 1.3 + vec2(.02, .03) * uTime).rg - .5) * .020;
      rough = .060; film = 1.; gloss = 1.3;
    } else c = vec3(.07, .07, .045) * (.7 + .6 * fine);
    n = normalize(n + tx * g.x + ty * g.y);
  } else {
    vec2 q = abs(flatN.x) > .7 ? pos.zy : abs(flatN.y) > .7 ? pos.xz : vec2(pos.x + pos.z * .37, pos.y + pos.z * .29), g = vec2(0.);
    float fine = texture2D(uMicro, q * 1.6).a;
    if (kind == K_pivotSlab) {
      // Flamed basalt, \`st\` in metres on the leaf itself so the grain turns with it.
      float grain = texture2D(uMicro, st * 2.9).r * .55 + texture2D(uMicro, st * 1.6).a * .45;
      c = vec3(.058, .060, .064) * (.60 + .85 * grain);
      c = mix(c, vec3(.100, .098, .092), smoothstep(.50, .80, stainField(st * .9)) * .25);
      g = (texture2D(uMicro, st * 1.9).rg - .5) * .30;
      rough = .44 + .14 * grain; gloss = 1.1;
    } else if (kind == K_brushedBronze) {
      float brush = texture2D(uMicro, vec2(st.x * .23, st.y * 9.)).g, worn = stainField(st * 1.7 + 4.);
      c = mix(vec3(.330, .200, .095), vec3(.620, .405, .190), smoothstep(.36, .60, worn)) * (.82 + .30 * brush);
      metal = .94; rough = .26 + .16 * brush + .10 * (1. - worn); g = vec2(0., (brush - .5) * .16);
      float green = smoothstep(.62, .76, stainField(st * 2.3 + 9.));
      c = mix(c, vec3(.13, .21, .165), green * .6); metal *= 1. - .8 * green; rough = mix(rough, .7, green);
    } else if (kind == K_crag) {
      // Karst: vertical flutes, grey-white faces, ochre weeps, heath in every ledge.
      vec2 w = vec2(pos.x * .8 + pos.z * .6, pos.y);
      float flute = texture2D(uMicro, w * vec2(.16, .035)).r * .6 + texture2D(uMicro, w * vec2(.55, .11)).g * .4, ledge = smoothstep(.25, .75, flatN.y + (texture2D(uMicro, pos.xz * .17).r - .5) * .7);
      float seam = texture2D(uMicro, w * vec2(1.3, .19) + .3).g, bed = texture2D(uMicro, vec2(w.x * .05, w.y * .42)).r;
      c = mix(vec3(.058, .054, .050), vec3(.270, .246, .212), smoothstep(.36, .62, flute)) * (.40 + 1.0 * seam) * (1. - .42 * smoothstep(.56, .66, bed));
      c = mix(c, vec3(.300, .200, .110), smoothstep(.54, .70, texture2D(uMicro, w * vec2(.09, .02) + .4).g) * .5);
      c = mix(c, vec3(.060, .072, .026) * (.6 + 1.1 * texture2D(uMicro, pos.xz * .9).r), ledge * .85);
      g = (texture2D(uMicro, w * vec2(.4, .12)).rg - .5) * 1.5 + (texture2D(uMicro, w * 1.1).rg - .5) * .8;
      // Outside the probe grid: a plain hemisphere of the same sky.
      light = mix(vec3(.46, .33, .27), vec3(.31, .30, .36), .5 + .5 * n.y) * (.55 + .45 * n.y * n.y + .2 * n.z) * smoothstep(-9., -1., pos.y + 2.);
      light = mix(vec3(.38, .275, .235), light, smoothstep(-8., -1.5, pos.y));
      rough = .86; gloss = .4;
    } else if (kind == K_shrub || kind == K_ivy || kind == K_fern) {
      c = base * (.7 + .6 * fine); thin = .6; rough = .5;
      light = mix(vec3(.38, .285, .235), vec3(.29, .285, .335), .5 + .5 * n.y) * .8;
      if (dot(n, v) < 0.) n = -n;
      flatN = n;
    }
    vec3 t1 = normalize(cross(flatN, abs(flatN.y) > .8 ? vec3(1., 0., 0.) : vec3(0., 1., 0.)));
    n = normalize(n + (t1 * g.x + cross(flatN, t1) * g.y) * .75);
  }
  // The storm-side face of a shut leaf belongs to the other room: its light, and its reflections.
  float cold = isBaked ? 0. : smoothstep(.1, .8, -flatN.z) * (1. - smoothstep(71.22, 71.6, pos.z));
  light = mix(light, vec3(.200, .228, .235) * (.6 + .4 * uBounceScale), cold);
  vec3 dn = fwidth(n);
  rough = sqrt(clamp(rough * rough + .30 * dot(dn, dn), 0., 1.));
  float dl = dot(n, dawnDir), flat_ = dot(flatN, dawnDir), lit = 0.;
  if (flat_ > 0. || thin > 0.) lit = sunAt(pos, flatN);
  vec3 indirect = light, spec = dawnSun * lit * ggx(n, v, dawnDir, max(rough, .09));
  // Bounce from the lit terrace and the clouds below: relief that leans down catches it.
  if (uPlanar > .5) light *= clamp(1. + dot(n - flatN, vec3(.15, -.55, .75)) * .8, .55, 1.6);
  light += dawnSun * lit * mix(sat(dl), .45 * abs(dl) + .25, thin) + glitter(pos, n);
  if (uFlash > 0.) light += flashlight(pos, n);
  vec3 result = c * light * ao * (1. - metal * .70);
  if (uReflect > 0.) {
    vec3 dir = reflect(-v, n), env = dawnEnv(dir, rough * 7.);
    if (cold > 0.) env = mix(env, textureLod(uStormEnv, dir, rough * 6.).rgb * (.75 + .5 * metal), cold);
    float nv = sat(dot(n, v));
    vec3 f0 = mix(vec3(.042), c, metal), fr = f0 + (max(vec3(1. - rough), f0) - f0) * pow(1. - nv, 5.);
    float open = clamp(dot(indirect, vec3(.3, .5, .2)) * 2.2, .15, 1.);
    env *= mix(open, 1., .6 * (1. - rough));
    if (uPlanar > 0. && flatN.y > .5 && (kind == K_dawnStone || kind == K_dawnWeir)) {
      vec4 h = uDawnVP * vec4(pos.x, -.08 - pos.y, pos.z, 1.);
      vec2 mv = h.xy / max(h.w, .0001) * .5 + .5 + vec2(n.x, -n.z) * mix(.10, .060, film);
      vec3 mirror = textureLod(uDawnMirror, clamp(mv, .002, .998), clamp(rough * 9., 0., 6.)).rgb;
      env = mix(env, mirror, 1. - smoothstep(.36, .62, rough));
    }
    result += fr * gloss * mix(ao, 1., film) * (env * mix(1., 1.35, metal) * (1. - rough * rough * .75) + spec);
  }
  if (kind == K_crag || kind == K_shrub) {
    // Morning mist climbs the rock.
    float far = length(cameraPosition - pos), veil = 1. - exp(-far * .006 - 1.1 * smoothstep(-1.5, -9., pos.y));
    result = mix(result, mix(vec3(.48, .345, .285), dawnAir(normalize(vec3(-v.x, .03, -v.z))), .5), veil);
  }
  gl_FragColor = vec4(result, 1.);
}
`,Yx=`// The view from the cliff: a 94 m sphere around the lens carrying the dawn, four ranges of hills and
// an endless sea of cloud below the platform. It owns exactly the rays the storm does not.
uniform float uTime, uPlanar;
uniform sampler2D uMicro;
varying vec3 pos;
// COMMON
// Skyline of one range: broad shoulders, folded ridges, a little broken rock. Coarse mips keep it smooth.
float ground(float az, float seed, float f) {
  float a = textureLod(uMicro, vec2(az * f, seed), 6.).r, b = textureLod(uMicro, vec2(az * f * 2., seed + .37), 6.).g, c = textureLod(uMicro, vec2(az * f * 7., seed + .71), 4.).r;
  float fold = 1. - smoothstep(.0, .62, abs(2. * b - 1.));
  return smoothstep(.28, .74, a) * .66 + fold * .22 + c * .10 + textureLod(uMicro, vec2(az * f * 31., seed + .11), 3.5).g * .018;
}
// Cloud tops as a height field one unit below the eye. \`wide\` is the footprint of a pixel on that
// plane; every octave picks its own mip from it, so far cloud melts instead of shimmering.
float mip(float wide, float f) { return max(0., log2(wide * f * 2048.)); }
float billow(vec2 q, float wide) {
  vec2 drift = vec2(.0016, .0007) * uTime;
  vec2 warp = textureLod(uMicro, q * .016 + drift * .6, max(5., mip(wide, .016) + 1.)).rg - .5;
  float a = textureLod(uMicro, q * .021 + warp * .10 + drift, max(4.6, mip(wide, .021) + 1.)).r;
  float b = textureLod(uMicro, q * .047 - warp * .16 + drift * 1.7, max(4.6, mip(wide, .047) + 1.)).g;
  float c = textureLod(uMicro, q * .118 + warp * .30 + drift * 2.6, max(4.4, mip(wide, .118) + 1.)).g;
  float puff = 1. - pow(abs(2. * b - 1.), 1.5) * 2.2, curl = 1. - pow(abs(2. * c - 1.), 1.5) * 2.2;
  return clamp(smoothstep(.34, .64, a) * .60 + puff * .31 + curl * .075, 0., 1.);
}
void main() {
  if (dawnHidden(pos)) discard;
  vec3 r = normalize(pos - cameraPosition);
  float mu = max(0., dot(r, dawnDir)), flatLen = max(length(r.xz), .02), el = r.y / flatLen;
  vec3 air = dawnAir(vec3(r.x, max(r.y, .0), r.z)), c = air;
  vec3 level = dawnAir(normalize(vec3(r.x, .02, r.z)));
  float az = atan(r.z, r.x) * .15915494;
  // Sun: a flattened, hazy disc just clear of the cloud, with its glare.
  c += vec3(1.8, .95, .42) * pow(mu, 260.) + vec3(26., 14., 6.0) * smoothstep(.99982, .99994, mu);
  // High cirrus, combed by the wind and lit from below.
  if (r.y > 0.) {
    vec2 q = r.xz / (r.y + .16);
    float comb = textureLod(uMicro, q * vec2(.016, .055) + vec2(.0006, .0) * uTime, 1.).r * .6 + textureLod(uMicro, q * vec2(.05, .19) + .4, 1.).g * .4;
    float body = smoothstep(.50, .74, comb) * smoothstep(.02, .16, r.y) * (1. - smoothstep(.55, .95, r.y));
    c = mix(c, mix(vec3(.86, .62, .54), vec3(1.25, .80, .52), pow(mu, 3.)), body * .42);
  }
  // Hills: far ones are only a change of colour in the haze, near ones keep their woods.
  for (int i = 3; i >= 0; i--) {
    float k = float(i);
    float ridge = ground(az + .13 * k, .19 * k + .05, i == 0 ? 2. : 3. + k);
    float top = ridge * (i == 0 ? .150 : .105 + .010 * k) - (i == 0 ? .060 : .034 - .010 * k);
    // The nearest range opens towards the sun, so the horizon under it stays empty.
    float gate = i == 0 ? smoothstep(.10, .34, abs(fract(az - .18 + .5) - .5)) : 1.;
    top = mix(-.08, top, gate);
    float soft = fwidth(el) * 1.2 + .0006;
    float body = 1. - smoothstep(-soft, soft, el - top);
    float woods = texture2D(uMicro, vec2(az * 23., el * 3.7) + k).g * .6 + texture2D(uMicro, vec2(az * 71., el * 11.) + k).r * .4;
    vec3 shade = mix(vec3(.085, .076, .082), vec3(.330, .270, .285), k / 3.) * (.70 + .60 * woods * (1. - k * .3));
    // Spurs: diagonal folds that catch the sun on one side.
    float spur = texture2D(uMicro, vec2(az * (9. + 3. * k) + el * .7, el * .5 + k), 1.5).r - texture2D(uMicro, vec2(az * (9. + 3. * k) + el * .7 + .02, el * .5 + k), 1.5).r;
    shade += vec3(.42, .25, .13) * clamp(spur * 1.5, -.25, .8) * (1. - k * .25);
    float haze = (1. - exp(-(.16 + .52 * k))) * .86;
    vec3 tint = mix(level, vec3(.46, .335, .305), .45);
    // Mist pools at the foot of every range.
    float bank = textureLod(uMicro, vec2(az * 5. + .3 * k, .21 * k), 5.).r;
    float foot = 1. - smoothstep(-.014, .018 + .060 * bank + .008 * k, el);
    c = mix(c, mix(shade, tint, max(haze, foot * .95)), body);
  }
  // Sea of cloud.
  if (el < .006) {
    const float unit = 3.1;
    float down = max(-r.y, .0012), px = fwidth(el) + 1e-5, wide = unit * px / down * inversesqrt(max(down, .02)) * .9;
    int steps = uPlanar > .5 ? 24 : 6;
    vec2 dir = r.xz / down;
    float thick = .50, h = 0., dh = thick / float(steps), at = 1. - thick, last = at, gap = 1., was = 1.;
    vec2 q = vec2(0.);
    for (int j = 0; j < steps; j++) {
      q = dir * at * unit + cameraPosition.xz * .012;
      h = billow(q, wide);
      gap = 1. - at - h * thick; // height of the ray above the cloud under it
      if (gap < 0.) break;
      was = gap;
      last = at;
      at += dh;
    }
    // Two secant steps between the last two samples hide the terraces of the march.
    for (int j = 0; j < 3; j++) {
      float mid = mix(last, at, clamp(was / max(was - gap, 1e-4), 0., 1.));
      q = dir * mid * unit + cameraPosition.xz * .012;
      h = billow(q, wide);
      float here = 1. - mid - h * thick;
      if (here < 0.) { at = mid; gap = here; } else { last = mid; was = here; }
    }
    vec2 toSun = normalize(dawnDir.xz);
    float h1 = billow(q + toSun * .55, wide), h2 = billow(q + toSun * 1.7, wide * 1.6), hs = billow(q + vec2(-toSun.y, toSun.x) * .6, wide);
    float lean = clamp((h - h1) * 2.6 + .40, 0., 1.), open = clamp(1. - (h2 - h) * 1.9, .2, 1.);
    float glow = pow(max(0., dot(normalize(vec3(r.x, 0., r.z)), normalize(vec3(dawnDir.x, 0., dawnDir.z)))), 3.);
    vec3 lit = mix(vec3(.88, .59, .43), vec3(1.42, .84, .49), glow), shadow = mix(vec3(.205, .180, .205), vec3(.375, .255, .225), glow * .8);
    vec3 cloud = mix(shadow, lit, lean * open * (.40 + .60 * h));
    cloud = mix(cloud * vec3(.56, .55, .60), cloud, smoothstep(.02, .50, h)); // deep gaps between the towers
    cloud *= 1. + .24 * (hs - h);
    float away = exp(-down * 26.);
    cloud = mix(cloud, mix(level, vec3(.60, .40, .30), .35) * 1.02, away * .94);
    c = mix(c, cloud, smoothstep(.006, -.006, el));
  }
  gl_FragColor = vec4(c, 1.);
}
`;function $x(n,e,t,i){const o=["still-bed-w","still-bed-e","still-bed-s"].map(b=>{const S=n.dawn.surfaces.find(A=>A.name===b);return new ft(...S.rect).multiplyScalar(1/n.dawn.width)}),r={...t.uniforms,uLight:{value:ls(n.dawnSky,n.dawnBounce)},uGrid:{value:n.dawnGI.volume},uGridMin:{value:n.dawnGI.min},uSpan:{value:n.dawnGI.span},uDims:{value:n.dawnGI.dims},uDawnEnv:{value:null},uStormEnv:i.uniforms.uStormEnv,uDawnVP:{value:new We},uDawnMirror:{value:null},uDawnKeyVP:{value:e.dawn.matrix},uDawnKeyDepth:{value:e.dawn.depth},uStillRect:{value:o}},s=jx.replace("// COMMON",cs("dawn")+us+Gi+rc).replace("// PATINA",la),a=(b,S,A)=>[{},{SIGHT:1}].map(w=>new ht({uniforms:r,defines:{...Mo,...b,...w},vertexShader:S,fragmentShader:s,...A})),c=a({},Yo,{vertexColors:!0,side:Rt}),l=a({FOLIAGE:1},Yo,{vertexColors:!0,side:Rt}),u=a({WATER:1},`varying vec3 pos,base,N,probe;varying vec2 chart,st;flat out int kind;
      void main(){pos=position;N=normal;base=probe=vec3(0.);chart=st=uv;kind=K_dawnBed;
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,{}),{pool:f,jetty:d,cx:h}=Kt,v=[[f.x0,f.z0],[h-d.half,f.z0],[h-d.half,d.end],[h+d.half,d.end],[h+d.half,f.z0],[f.x1,f.z0],[f.x1,f.z1],[f.x0,f.z1]],g=new ca(new Ji(v.map(([b,S])=>new ie(b,-S)))).rotateX(-Math.PI/2).translate(0,f.water,0),m=new vt(g,u[0]);m.name="Infinity water surface";const p=B0("Dawn sky",Yx.replace("// COMMON",rc+Gi),{uTime:t.uniforms.uTime,uMicro:t.uniforms.uMicro,uPlanar:t.uniforms.uPlanar});let y=!1;const _=new Map([c,l,u].flatMap(([b,S])=>[[b,S],[S,b]])),x=[],T=b=>{if(b!==y){y=b;for(const S of x)S.traverse(A=>{const w=A,M=_.get(w.material);M&&(w.material=M)})}};return{masonry:c[0],foliage:l[0],still:m,dome:p,roots:x,clip:T,look:b=>T(b<Vi)}}const Lt=["stone",15655884],mu=["tile",16118509],kr=["stone",12299149],sn=["brass",14066003],rl=["chrome",15329767],af=["navy",1527914],cf=["paint",2180425],pn=["iron",7230262],Ho=Math.PI,Pn=[-1,1],lf=n=>{const e=Math.min(1,Math.abs(n)/7);return 7.72+4*Math.sqrt((1-e)*(1+.8*e))},sc=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n));function Zx(n){for(let e=0;e<=5;e++){const t=9.6+4.8*e;for(const o of Pn){const r=o*6.765;n.box([r,.29,t],[.57,.58,.62],Lt,void 0,.032),n.box([r,.615,t],[.61,.077,.67],kr,void 0,.012);for(let s=-1;s<=1;s++){const a=r-(s?0:.15)*o,c=t+s*.19,l=s?.117:.164;n.rod([a,.63,c],[a,7.22,c],l,Lt,14,l*.9);for(const[u,f,d,h]of[[.68,.07,1.1,sn],[.735,.054,1.05,Lt],[1.36,.037,1.02,sn],[6.78,.069,1.06,sn],[6.86,.095,1.14,Lt],[7.13,.075,1.38,kr]])n.rod([a,u,c],[a,u+f,c],l*d,h,14)}n.rod([r,6.91,t],[r,7.39,t],.24,Lt,12,.412);for(let s=-2;s<=2;s++){const a=s*.59,c=-o*Math.cos(a),l=Math.sin(a),u=(f,d)=>[r+f*c,d,t+f*l];n.pipe([u(.21,6.93),u(.325,7.22),u(.46,7.31),u(.48,7.21)],.041,Lt,6),n.ball(u(.475,7.18),[.049,.061,.049],sn)}n.box([r,7.411,t],[.83,.092,.82],Lt,void 0,.021),n.box([r,7.472,t],[.81,.028,.81],sn),n.box([r,7.535,t],[.9,.09,.9],Lt,void 0,.021)}const i=(o,r,s,a)=>{n.pipe(sc(36,c=>{const l=-6.84*Math.cos(Ho*c);return[l,lf(l)-r,t+o]}),s,a,9)};i(0,.148,.172,Lt);for(const o of Pn)i(o*.165,.053,.085,kr),i(o*.137,.19,.052,mu),i(o*.08,.293,.019,sn);n.ball([0,11.362,t],[.26,.14,.24],sn);for(const o of Pn)n.pipe([[o*6.75,7.23,t],[o*6.69,7.71,t],[o*6.48,8.46,t],[o*5.94,9.36,t]],.18,Lt,10);if(e!==5){for(const o of Pn){const r=sc(42,s=>{const a=-6.68*Math.cos(s*Ho);return[a,lf(a)-.13,t+2.4+o*a*2.4/6.68]});n.pipe(r,.092,Lt,7)}n.ball([0,11.54,t+2.4],[.19,.134,.19],sn)}}for(const e of Pn)for(const[t,i,o,r]of[[7.63,6.87,.082,Lt],[7.51,6.88,.031,sn],[.128,6.94,.046,Lt],[.198,6.965,.016,sn],[5.09,6.962,.027,Lt]])(e>0||t>7.3||t<.6)&&n.rod([e*i,t,9.6],[e*i,t,33.6],o,r,8);n.flush("Limestone vault and bundled shafts").layers.enable(3)}function Jx(n){for(let t=0;t<5;t++){const i=12+4.8*t;for(const[o,r,s,a]of[[.035,.018,.042,pn],[.048,.093,.072,Lt],[.098,.155,.031,sn],[.052,.231,.086,Lt],[.018,.306,.031,kr]]){const c=-7+o,l=1.76+r;for(const u of Pn)n.rod([c,.58,i+u*l],[c,5.2,i+u*l],s,a,9);n.pipe(sc(36,u=>{const f=-Math.cos(Ho*u),d=Math.abs(f);return[c,5.2+(2.32+r*.68)*Math.sqrt((1-d)*(1+.45*d)),i+f*l]}),s,a,9)}for(const o of[.58,.66])n.box([-6.87,o,i],[.31,.075,4.1],Lt,void 0,.018);for(const o of[359,559,759,959]){const r=7.52-o/1024*6.84;n.rod([-6.973,r,i-1.76],[-6.973,r,i+1.76],.016,pn,7)}}const e=(t,i,o,r)=>{const a=new vc(0,4.55,t,t,0,Ho*2,!1,0).getSpacedPoints(112).slice(0,-1).map(c=>new D(c.x,c.y,i));n.add(new xc(new ku(a,!0),128,o,10,!0),r)};e(3.78,33.51,.063,pn),e(3.92,33.515,.115,Lt),e(4.02,33.441,.042,sn),e(4.14,33.55,.09,kr),e(4.3,33.5,.138,Lt),e(.94,33.551,.052,pn);for(let t=0;t<12;t++){const i=t*Ho/6,o=(r,s)=>[r*Math.cos(i)-s*Math.sin(i),4.55+r*Math.sin(i)+s*Math.cos(i),33.537];n.pipe([o(0,.92),o(-.32,1.43),o(-.682,2.5),o(-.5,2.99),o(0,3.17),o(.5,2.99),o(.682,2.5),o(.32,1.43),o(0,.92)],.038,pn,8),n.ball(o(0,3.32),[.065,.065,.05],sn)}for(const t of Pn){const i=t*4.79;n.box([i,.36,33.4],[.6,.72,.42],Lt,void 0,.016),n.rod([i,.68,33.46],[i,8.14,33.46],.2,Lt,16,.16);for(const o of[.78,1.28,7.68,7.91])n.rod([i,o,33.46],[i,o+.081,33.46],.227,sn,16)}n.flush("Tracery and rose perimeter").layers.enable(3)}function Qx(n){for(const e of Pn){n.box([e*4.445,.018,21.65],[.25,.061,18.36],mu,void 0,.019),n.box([0,.018,21.65+e*9.197],[8.65,.061,.253],mu,void 0,.019),n.box([e*4.305,-.061,21.65],[.043,.092,18.18],af);const t=e>0?14.9:28.3;for(const i of Pn){const o=t+i*.295,r=(s,a)=>[e*s,a,o];n.pipe([r(4.646,.055),r(4.646,.784),r(4.605,.92),r(4.48,.99),r(4.31,.99),r(4.16,.92),r(4.093,.78),r(4.093,-.7)],.034,rl,14),n.rod(r(4.646,.004),r(4.646,.066),.09,rl,18,.07),n.rod(r(4.646,.057),r(4.646,.085),.056,pn,18)}for(const i of[-.057,-.36,-.66])n.box([e*4.093,i,t],[.112,.045,.605],rl,void 0,.008),n.box([e*4.09,i+.025,t],[.079,.01,.53],af)}n.flush("Coping and stainless steel ladders").layers.enable(3)}function e3(n){for(const t of[8.953,9.649])for(const[i,o,r]of[[0,pn,.047],[.083,Lt,.069],[.17,kr,.042]]){for(const s of Pn)n.rod([s*(1.1+i),0,t],[s*(1.1+i),Ft.spring,t],r,o,8);n.pipe(sc(32,s=>[(1.1+i)*Math.cos(Ho*s),Ft.spring+(.86+i)*Math.sin(Ho*s),t]),r,o,8)}for(const t of Pn)for(const i of[.2,1.15,2.07])n.rod([t*1.058,i-.089,Ft.hinge],[t*1.058,i+.089,Ft.hinge],.047,pn,10);n.box([0,2.295,9.47],[2.2,.054,.12],pn);for(let t=-3;t<=3;t++){const i=t*.34;n.rod([0,2.295,9.462],[1.095*Math.sin(i),2.28+.86*Math.cos(i),9.462],.015,pn,6)}n.rod([0,3.52,9],[0,3.52,8.64],.041,pn),n.rod([0,3.52,8.64],[0,3.17,8.64],.024,pn),n.rod([0,3.12,8.64],[0,3.24,8.64],.223,pn,24,.086),n.ball([0,3.088,8.64],[.084,.103,.084],["lamp",16762232]),n.flush("Arched iron fanlight and old lamp",!1);const e=Pn.map(t=>{const i=-t*.523;n.box([i,1.135,0],[1.066,2.232,.09],cf,void 0,.012);for(const r of Pn){for(const s of[.124,.94,1.24,2.17])n.box([i,s,.052*r],[1.04,.082,.023],pn,void 0,.006);for(const s of[-t*.075,-t*.969]){n.box([s,1.126,.051*r],[.091,2.206,.025],pn);for(let a=0;a<9;a++)n.ball([s,.13+.255*a,.069*r],[.017,.017,.013],sn)}for(const s of[.53,1.714]){n.box([i,s,.05*r],[.742,.601,.028],cf,void 0,.019);for(const a of Pn)n.box([i,s+a*.311,.065*r],[.783,.023,.016],sn)}for(const s of[-t*.19,-t*.875])n.rod([s,1.076,.042*r],[s,1.076,.132*r],.032,pn);n.rod([-t*.19,1.076,.132*r],[-t*.875,1.076,.132*r],.029,sn,12)}const o=n.flush("Patinated gate "+t,!1);return o.position.set(t*1.06,0,Ft.hinge),o});return(t,i)=>{const o=w0(t,i);for(const[r,s]of e.entries())s.rotation.y=Pn[r]*o,s.updateMatrixWorld();n.mat.uniforms.uDoor.value=o}}function t3(n){return Zx(n),Jx(n),Qx(n),e3(n)}const sl=["castIron",3814446],uf=["verdigris",7047794],Rr=["brass",13146704],mn=["iron",6047279],ei=Math.PI,Cr=[-1,1],{centre:Ht,half:qo,spring:mo,rise:Pr,lo:_i,hi:Ss,leaf:ao}=bt,gr=bt.house,n3=(n,e,t=32)=>Array.from({length:t+1},(i,o)=>{const r=ei*o/t;return[Ht-(qo+n)*Math.cos(r),mo+(Pr+n)*Math.sin(r),e]});function ta(n,e,t,i,o){for(const r of Cr)n.pipe([0,.75,1.5,mo].map(s=>[Ht+r*(qo+e),s,t]),i,o,10);n.pipe(n3(e,t),i,o,10)}function qu(n,[e,t,i],o=1){const r=.05*o,s=.17*o;n.add(new Bi(r,r*.94,s,24,1,!0),["cageLamp",16753226],[e,t,i]),n.add(new ii(r*.94,24,10,0,ei*2,ei/2,ei/2),["cageLamp",16753226],[e,t-s/2,i]),n.rod([e,t+s*.5,i],[e,t+s*.5+.055*o,i],.078*o,mn,24,.03*o);const a=.074*o;for(const[c,l]of[[-.42,1],[.05,1.03],[.46,1]])n.add(new nn(a*l,.0055*o,6,28).rotateX(ei/2),mn,[e,t+s*c,i]);for(let c=0;c<6;c++){const l=c*ei/3+.3,u=a*Math.cos(l),f=a*Math.sin(l);n.pipe([[e+u,t+s*.52,i+f],[e+u*1.04,t,i+f*1.04],[e+u*.8,t-s*.62,i+f*.8],[e,t-s*.86,i]],.0048*o,mn,5)}}function vu(n,e,t,i=.1){const o=r=>[e[0]+r[0]*Math.cos(t)+r[2]*Math.sin(t),e[1]+r[1],e[2]-r[0]*Math.sin(t)+r[2]*Math.cos(t)];n.rod(o([0,0,-.045]),o([0,0,.012]),i,mn,32),n.add(new nn(i*.98,i*.11,10,40),Rr,o([0,0,.014]),[0,t,0]),n.add(new ts(i*.94,40),["gauge",15260864],o([0,0,.0145]),[0,t,0])}function i3(n){const e=_i-.012,t=["iron",6047279];ta(n,.022,e-.02,.042,t),ta(n,.074,e-.012,.022,["brass",13934672]);for(const i of Cr){n.box([Ht+i*(gr.half-.045),gr.top/2,e-.012],[.085,gr.top-.02,.03],t,void 0,.008);for(let o=0;o<14;o++)n.ball([Ht+i*(gr.half-.045),.16+o*.215,e-.03],[.017,.017,.011],t)}for(let i=1;i<12;i++){const o=ei*i/12,r=mo+(Pr+.048)*Math.sin(o);n.ball([Ht-(qo+.048)*Math.cos(o),r,e-.034],[.011,.011,.009],["brass",13934672])}n.box([Ht,gr.top-.012,e-.004],[gr.half*2+.03,.026,.05],t,void 0,.006),n.box([Ht,.012,_i-.03],[qo*2+.2,.024,.09],t,void 0,.008),n.flush("Heat lock housing",!1)}function o3(n){const[e,t,i]=pu;n.pipe([[e,t+.2,_i],[e,t+.24,i+.1],[e,t+.2,i],[e,t+.12,i]],.016,mn,8),n.rod([e,t+.2,_i-.012],[e,t+.2,_i+.001],.045,mn,20),qu(n,[e,t,i],1.05),vu(n,[Ht-1.17,2.86,_i-.075],ei,.115),n.pipe([[Ht-1.17,2.76,_i-.05],[Ht-1.2,2.5,_i-.04],[Ht-1.24,2.2,_i-.035],[Ht-1.24,.1,_i-.035]],.013,uf,8),ta(n,-.018,ao.hinge-.1,.03,mn);for(const r of Cr)for(const s of[.3,1.2,2.1])n.rod([Ht+r*ao.offset,s-.1,ao.hinge],[Ht+r*ao.offset,s+.1,ao.hinge],.05,Rr,14);n.flush("Heat lock fittings",!1,!1);const o=Cr.map(r=>{const s=f=>r*(f-ao.offset),a=[[.003,.012],[1.056,.012]];for(let f=0;f<=26;f++){const d=ei/2*(f/26),h=(qo-.016)*Math.cos(d);h<=1.056&&h>.003&&a.push([h,mo+(Pr-.012)*Math.sin(d)])}a.push([.003,mo+Pr-.0125]);const c=new Ji(a.map(([f,d])=>new ie(s(f),d)));n.add(new ns(c,{depth:.088,bevelThickness:.008,bevelSize:.006,bevelSegments:1,curveSegments:1}).translate(0,0,-.044),sl);const l=(f,d)=>d<mo||Math.hypot(f/qo,(d-mo)/Pr)<.93;for(const f of Cr){const d=.053*f;for(const[g,m]of[[.12,.98],[1.14,2.14]])n.box([s(.53),(g+m)/2,d],[.9,m-g,.014],uf,void 0,.006);for(const g of[.075,1.06,2.22]){n.box([s(.53),g,d+.006*f],[1.03,.095,.02],sl,void 0,.005);for(let m=0;m<9;m++)n.ball([s(.07+m*.115),g,d+.018*f],[.014,.014,.009],mn)}for(const g of[.05,1.01]){n.box([s(g),1.15,d+.005*f],[.075,2.2,.018],sl,void 0,.005);for(let m=0;m<12;m++)n.ball([s(g),.17+m*.18,d+.016*f],[.012,.012,.008],mn)}for(const g of[.35,.8,1.22]){const m=[.94*qo*Math.cos(g)*.98,mo+.93*Pr*Math.sin(g)];l(...m)&&n.rod([s(.06),2.26,d+.004*f],[s(m[0]),m[1],d+.004*f],.014,mn,8)}const h=(g,m,p,y,_,x)=>n.add(new nn(y,_,12,44),x,[s(m),g,d+p*f]);h(1.7,.53,.014,.142,.024,Rr),h(1.7,.53,.024,.115,.009,mn);for(let g=0;g<8;g++){const m=(g+.5)*ei/4,p=s(.53)+.142*Math.cos(m),y=1.7+.142*Math.sin(m);n.rod([p,y,d+.012*f],[p,y,d+.044*f],.011,mn,6)}const v=new ts(.128,40);f<0&&v.rotateY(ei),n.add(v,["heatPort",11563056],[s(.53),1.7,d+.012*f]),n.rod([s(.2),1.27,d],[s(.2),1.27,d+.075*f],.022,mn,12),h(1.27,.2,.078,.125,.013,Rr);for(let g=0;g<3;g++){const m=g*ei/3,p=.125*Math.cos(m),y=.125*Math.sin(m);n.rod([s(.2)-p,1.27-y,d+.078*f],[s(.2)+p,1.27+y,d+.078*f],.009,Rr,8)}for(const g of[.3,1.2,2.1])n.box([s(.9),g,d+.016*f],[.32,.07,.016],mn,void 0,.005)}const u=n.flush("Heat lock leaf "+r,!1);return u.position.set(Ht+r*ao.offset,0,ao.hinge),u});return(r,s)=>{const a=E0(r,s);o.forEach((c,l)=>{c.rotation.y=Cr[l]*a,c.updateMatrixWorld()}),n.mat.uniforms.uDoor3.value=a}}function r3(n){ta(n,.03,Ss+.03,.04,mn),ta(n,.085,Ss+.018,.018,Rr);const e=[Ht,3.4,Ss+.17];n.pipe([[Ht,3.6,Ss],[Ht,3.63,Ss+.09],[Ht,3.59,e[2]],[Ht,3.5,e[2]]],.014,mn,8),qu(n,e,1)}const hf=15,xr=[[0,.02,.02,.03,-.1],[.012,.3,.1,.24,-.1],[.04,.58,.2,.52,-.08],[.1,.86,.36,.86,-.04],[.18,1.05,.55,1.12,0],[.27,1.14,.76,1.2,0],[.38,1.13,.88,1.13,0],[.5,1,.88,.96,0],[.62,.77,.77,.7,.02],[.73,.52,.62,.48,.05],[.83,.3,.44,.34,.08],[.91,.16,.3,.25,.1],[.965,.1,.16,.15,.1],[1,.03,.04,.04,.1]];function s3(n){let e=1;for(;e<xr.length-1&&xr[e][0]<n;)e++;const t=(s,a)=>xr[Math.min(xr.length-1,Math.max(0,s))][a],i=xr[e-1][0],o=xr[e][0],r=Math.min(1,Math.max(0,(n-i)/(o-i)));return[1,2,3,4].map(s=>{const a=g=>(t(g+1,s)-t(g-1,s))/Math.max(1e-4,t(g+1,0)-t(g-1,0)),c=o-i,l=a(e-1)*c,u=a(e)*c,f=t(e-1,s),d=t(e,s),h=r*r,v=h*r;return(2*v-3*h+1)*f+(v-2*h+r)*l+(3*h-2*v)*d+(v-h)*u})}function a3(n){const e=[],t=[],i=[],o=[],r=(d,h,v,g,m)=>(e.push(d,h,v),t.push(g),i.push(m),e.length/3-1),s=d=>hf*(.5-d);for(let d=0;d<=96;d++){const h=(d/96)**1.12,[v,g,m,p]=s3(h);for(let y=0;y<=48;y++){const _=y/48*Math.PI*2,x=Math.cos(_),T=Math.sin(_),b=1-.1*Math.exp(-(((h-.08)/.1)**2))*T**2;let S=p+(T>0?g*T*b:m*T);T>0&&h<.2&&(S+=.07*Math.exp(-((x*7)**2))*Math.sin(Math.min(1,h/.2)*Math.PI)),r(s(h),S,v*Math.sign(x)*Math.abs(x)**.92,h,0)}}for(let d=0;d<96;d++)for(let h=0;h<48;h++){const v=d*49+h,g=v+48+1;o.push(v,g,v+1,v+1,g,g+1)}const l=(d,h,v,g)=>{const m=e.length/3,p=14;for(let y=0;y<=d;y++){const _=h(y/d);for(let x=0;x<=p;x++){const T=x/p*Math.PI*2,b=.5-.5*Math.cos(T),S=Math.sign(Math.sin(T))*v*_.chord*2.6*(Math.sqrt(b)-b)*.9;r(_.x-b*_.chord,_.y+(g==="y"?S:0),_.z+(g==="z"?S:0),_.s+b*_.chord/hf,1)}}for(let y=0;y<d;y++)for(let _=0;_<p;_++){const x=m+y*(p+1)+_,T=x+p+1;o.push(x,T,x+1,x+1,T,T+1)}};for(const d of[-1,1])l(16,h=>({x:s(.27)-1.15*h**1.25,y:-.42-.62*h,z:d*(.86+1.75*h),chord:.72*Math.sqrt(Math.max(4e-4,1-h**2.2))*(1-.35*h),s:.27+.05*h}),.13,"y"),l(20,h=>({x:s(.955)-1*h**1.45,y:.1+.05*h,z:d*2*h,chord:(.98-.3*Math.exp(-((h*9)**2)))*Math.sqrt(Math.max(4e-4,1-h**1.7)),s:.955}),.09,"y");l(8,d=>({x:s(.735)-.34*d,y:.54+.34*d,z:0,chord:.56*Math.sqrt(1.001-d),s:.735}),.1,"z");const u=new rt;u.setAttribute("position",new ge(e,3)),u.setAttribute("aSpine",new ge(t,1)),u.setAttribute("aPart",new ge(i,1)),u.setIndex(o),u.computeVertexNormals();const f=new vt(u,n);return f.name="Blue whale",f.frustumCulled=!1,f.userData.route=F0,f}const ki=["gunmetal",2502970],Gt=["iron",6047279],an=["brass",13934672],Bs=["stone",1976368],c3=["amberLamp",16755268],l3=["lamp",4577520],cn=Math.PI,ti=[-1,1],ke=Ae.z,Mr=7.7,ui=35.7,dn=6.5,An=1.05,V0=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n));function u3(n){for(let i=0;i<=7;i++){const o=Mr+4*i;for(const s of ti){const a=ke+s*(dn-.16);n.box([o,.54,a],[.42,1.08,.4],Bs,void 0,.025),n.box([o,1.08,a],[.48,.09,.46],ki,void 0,.012),n.box([o,1.15,a],[.42,.03,.4],an);for(const c of[-.15,.15])for(const l of[-.14,.14])n.rod([o+c,1.12,a+l],[o+c,1.19,a+l],.018,an,8)}const r=(s,a=0)=>V0(38,c=>{const l=cn*c;return[o+a,An+s*Math.sin(l),ke-s*Math.cos(l)]});n.pipe(r(dn-.14,0),.145,ki,10);for(const s of ti)n.pipe(r(dn-.06,s*.115),.055,Gt,8),n.pipe(r(dn-.255,s*.065),.022,an,7);for(let s=1;s<12;s++){const a=cn*s/12,c=An+(dn-.22)*Math.sin(a),l=ke-(dn-.22)*Math.cos(a);n.ball([o,c,l],[.16,.055,.055],Gt)}}for(const i of[20,46,72,108,134,160]){const o=i*cn/180,r=An+(dn-.09)*Math.sin(o),s=ke-(dn-.09)*Math.cos(o);n.rod([Mr,r,s],[ui,r,s],.068,ki,10),n.rod([Mr,r-.055,s],[ui,r-.055,s],.018,an,7)}for(const i of[-3.6,0,3.6]){const o=An+Math.sqrt(dn*dn-i*i)-.1;n.rod([ui-.08,An,ke+i],[ui-.08,o,ke+i],.095,ki,10),n.rod([ui-.16,An,ke+i],[ui-.16,o,ke+i],.022,an,8)}const e=Math.sqrt(dn*dn-(3.6-An)**2);n.rod([ui-.09,3.6,ke-e],[ui-.09,3.6,ke+e],.065,ki,10);const t=[bt.centre-bt.house.half,bt.centre+bt.house.half];for(const i of ti){const o=ke+i*(dn-.14);for(const[r,s]of i<0?[[Mr,ui]]:[[Mr,t[0]],[t[1],ui]])n.box([(r+s)*.5,An+.02,o],[s-r,.08,.32],Bs,void 0,.015)}n.box([ui-.14,An+.02,ke],[.32,.08,dn*2],Bs,void 0,.015),n.flush("Underwater ribbed steel vault")}function h3(n){for(let e=0;e<7;e++){const t=Mr+2+4*e;for(const i of ti){if(e===6&&i>0)continue;const o=ke+i*(dn-.03),r=-i,s=a=>o+r*a;n.box([t,.48,s(.02)],[.6,.27,.04],Gt,void 0,.012),n.box([t,.585,s(.085)],[.54,.03,.15],Gt,void 0,.01),n.box([t,.385,s(.065)],[.54,.028,.1],Gt,void 0,.01);for(const a of ti)n.box([t+a*.255,.485,s(.07)],[.03,.2,.11],Gt,void 0,.008);n.box([t,.482,s(.05)],[.47,.15,.03],c3);for(const a of[.45,.515])n.rod([t-.25,a,s(.118)],[t+.25,a,s(.118)],.0065,Gt,8);for(const a of ti)for(const c of[.375,.585])n.ball([t+a*.278,c,s(.042)],[.01,.01,.007],an)}}for(const e of ti)n.box([21.7,.022,ke+e*3.43],[21.52,.065,.28],Bs,void 0,.018),n.box([21.7,.056,ke+e*3.3],[21.08,.012,.025],an),n.box([21.7,-.22,ke+e*3.24],[20.4,.04,.03],l3);for(const e of[11.07,32.33])n.box([e,.022,ke],[.28,.065,6.62],Bs,void 0,.018),n.box([e+(e<20?.13:-.13),.056,ke],[.025,.012,6.62],an);for(const e of[-4.6,-2.3,0,2.3,4.6]){const t=ke+e;n.rod([34.7,0,t],[34.7,.92,t],.036,ki,10),n.rod([34.7,.9,t],[34.7,.96,t],.044,an,10)}n.rod([34.7,.92,ke-4.6],[34.7,.92,ke+4.6],.028,an,10),n.flush("Amber foot lights and deep pool coping")}function f3(n){for(const t of[6.955,7.745]){for(const[i,o,r]of[[0,Gt,.068],[.105,ki,.088],[.21,an,.032]]){for(const s of ti)n.rod([t,0,ke+s*(Ae.halfZ+i)],[t,Ae.spring,ke+s*(Ae.halfZ+i)],r,o,10);n.pipe(V0(32,s=>[t,Ae.spring+(Ae.rise+i)*Math.sin(cn*s),ke+(Ae.halfZ+i)*Math.cos(cn*s)]),r,o,10)}for(let i=0;i<=10;i++){const o=cn*i/10,r=Ae.spring+(Ae.rise+.11)*Math.sin(o),s=ke+(Ae.halfZ+.11)*Math.cos(o);n.ball([t+(t<7.3?-.075:.075),r,s],[.02,.032,.032],Gt)}}n.box([7.55,Ae.spring+.02,ke],[.14,.07,Ae.halfZ*2],Gt);for(let t=-3;t<=3;t++){const i=t*.35;n.rod([7.55,Ae.spring+.02,ke],[7.55,Ae.spring+Ae.rise*Math.cos(i),ke+Ae.halfZ*Math.sin(i)],.018,an,8)}for(const[t,i]of[[6.68,7],[8.06,7.7]]){n.rod([i,3.64,ke],[t,3.64,ke],.03,Gt,12),n.rod([t,3.65,ke],[t,3.4,ke],.022,Gt,12),n.rod([t,3.36,ke],[t,3.46,ke],.19,Gt,28,.07),n.ball([t,3.31,ke],[.06,.08,.06],["lamp",16757852]);for(let o=0;o<6;o++){const r=o*cn/3,s=.092*Math.cos(r),a=.092*Math.sin(r);n.pipe([[t+s,3.37,ke+a],[t+s*1.05,3.28,ke+a*1.05],[t,3.2,ke]],.0055,Gt,6)}}for(const t of ti)for(const i of[.28,1.18,2.12])n.rod([Ae.hinge,i-.11,ke+t*1.11],[Ae.hinge,i+.11,ke+t*1.11],.056,an,10);n.flush("Watertight bronze bulkhead frame",!1);const e=ti.map(t=>{const i=-t*.55;n.box([0,1.175,i],[.11,2.31,1.1],Gt,void 0,.018);for(const r of ti){const s=.062*r;for(const l of[.14,.96,1.38,2.22])n.box([s,l,i],[.028,.09,1.04],ki,void 0,.008);for(const l of[-t*.08,-t*1.01]){n.box([s,1.17,l],[.028,2.24,.09],ki);for(let u=0;u<8;u++)n.rod([s+.012*r,.18+.28*u,l],[s+.018*r,.18+.28*u,l],.026,Gt,16),n.ball([s+.017*r,.18+.28*u,l],[.011,.018,.018],Gt)}const a=(l,u,f,d,h,v)=>n.add(new nn(d,h,14,56).rotateY(cn/2),v,[f,l,u]);a(1.68,i,s+.012*r,.252,.034,an),a(1.68,i,s+.026*r,.214,.011,Gt);for(let l=0;l<8;l++){const u=(l+.5)*cn/4;n.rod([s+.01*r,1.68+.252*Math.sin(u),i+.252*Math.cos(u)],[s+.054*r,1.68+.252*Math.sin(u),i+.252*Math.cos(u)],.017,Gt,6)}n.rod([s-.004*r,1.68,i],[s+.014*r,1.68,i],.232,["porthole",1465976],40);const c=-t*.86;n.rod([s,1.12,c],[s+.09*r,1.12,c],.028,Gt,10),a(1.12,c,s+.095*r,.16,.0165,an),n.ball([s+.1*r,1.12,c],[.024,.036,.036],an);for(let l=0;l<3;l++){const u=l*cn/3;n.rod([s+.095*r,1.12-.16*Math.sin(u),c-.16*Math.cos(u)],[s+.095*r,1.12+.16*Math.sin(u),c+.16*Math.cos(u)],.0115,an,12)}}const o=n.flush("Watertight bronze leaf "+t,!1);return o.position.set(Ae.hinge,0,ke+t*1.11),o});return(t,i)=>{const o=S0(t,i);for(const[r,s]of e.entries())s.rotation.y=-ti[r]*o,s.updateMatrixWorld();n.mat.uniforms.uDoor2.value=o}}function d3(n,e){const t=new Qn;t.name="Underwater glass dome and ocean medium";function i(s,a,c,l,u=!1){const f=[],d=[],h=[],g=u?-.35*cn:0,m=u?1.35*cn:cn;for(let x=0;x<=20;x++){const T=a+(c-a)*x/20;for(let b=0;b<=l;b++){const S=g+(m-g)*b/l,A=Math.sin(S),w=-Math.cos(S);f.push(T,An+s*A,ke+s*w),d.push(0,A,w)}}const p=l+1;for(let x=0;x<20;x++)for(let T=0;T<l;T++){const b=x*p+T,S=b+1,A=b+p,w=A+1;h.push(b,S,w,b,w,A)}const y=f.length/3;f.push(c,An,ke),d.push(1,0,0);for(let x=0;x<=l;x++){const T=g+(m-g)*x/l;f.push(c,An+s*Math.sin(T),ke-s*Math.cos(T)),d.push(1,0,0)}for(let x=0;x<l;x++)h.push(y,y+1+x,y+1+x+1);if(u){const x=dn+.02,T=f.length/3;for(let M=0;M<=l;M++){const C=g+(m-g)*M/l,L=Math.sin(C),z=-Math.cos(C);f.push(a,An+x*L,ke+x*z),f.push(a,An+s*L,ke+s*z),d.push(-1,0,0,-1,0,0)}for(let M=0;M<l;M++){const C=T+M*2;h.push(C,C+3,C+1,C,C+2,C+3)}const b=f.length/3,S=An+s*Math.sin(g),A=ke-s*Math.cos(g),w=ke-s*Math.cos(m);f.push(a,S,A,c,S,A,c,S,w,a,S,w),d.push(0,-1,0,0,-1,0,0,-1,0,0,-1,0),h.push(b,b+1,b+2,b,b+2,b+3)}const _=new rt;return _.setAttribute("position",new ge(f,3)),_.setAttribute("normal",new ge(d,3)),_.setIndex(h),_}const o=new vt(i(15.5,7.66,45,64,!0),n);o.name="Deep ocean exterior",o.renderOrder=2,t.add(o);const r=new vt(i(6.46,7.72,35.68,48,!1),e);return r.name="Curved glass vault",r.renderOrder=3,t.add(r),t}function p3(n){const e=new Qn;e.name="Bioluminescent jellyfish";const t=[{pos:[14.5,4.4,22.8],scale:.72,phase:.3},{pos:[19.8,5.8,39.2],scale:.85,phase:1.7},{pos:[24.2,6.2,23],scale:.92,phase:2.8},{pos:[29.4,4.7,39.4],scale:.78,phase:4.1},{pos:[38.2,4.8,28.4],scale:1.05,phase:.9},{pos:[39.6,3.6,33.8],scale:.88,phase:3.4},{pos:[37.4,6.4,31.4],scale:.76,phase:5.2},{pos:[16.8,7.8,35.6],scale:.68,phase:2.1}],i=new ii(.46,48,20,0,cn*2,0,cn*.58),o=i.getAttribute("position"),r=o.count,s=new Float32Array(r).fill(0);i.setAttribute("aTentacle",new yn(s,1));const a=Array.from(o.array),c=Array.from(i.getAttribute("normal").array),l=Array.from(s),u=Array.from(i.getIndex().array);for(let f=0;f<22;f++){const d=f>=18,h=d?(f-18)*cn/2+.4:f*cn*2/18,v=d?.1:.4,g=Math.cos(h)*v,m=Math.sin(h)*v,p=22,y=d?1.15+f%2*.2:1.5+f*7%5*.17,_=a.length/3;for(let x=0;x<=p;x++){const T=x/p,b=-.02-T*y,S=d?.062*(1-T*.8)*(1+.45*Math.sin(T*40+f)):.0065*(1-T*.6),A=g*(1-T*.35),w=m*(1-T*.35);a.push(A-Math.sin(h)*S,b,w+Math.cos(h)*S),a.push(A+Math.sin(h)*S,b,w-Math.cos(h)*S),c.push(Math.cos(h),0,Math.sin(h),Math.cos(h),0,Math.sin(h)),l.push(d?2:1,d?2:1)}for(let x=0;x<p;x++){const T=_+x*2;u.push(T,T+1,T+3,T,T+3,T+2)}}for(const f of t){const d=new rt;d.setAttribute("position",new ge(a,3)),d.setAttribute("normal",new ge(c,3)),d.setAttribute("aTentacle",new ge(l,1)),d.setAttribute("aPhase",new ge(new Float32Array(a.length/3).fill(f.phase),1)),d.setIndex(u);const h=new vt(d,n);h.position.set(...f.pos),h.scale.setScalar(f.scale),h.renderOrder=2,e.add(h)}return e}function m3(n,e,t,i,o){u3(n),h3(n);const r=f3(n);i3(n);const s=d3(e,t),a=p3(i);return n.scene.add(s,a3(o),a),r}const Jn=["verdigris",7047794],Rn=["castIron",3814446],Wo=["iron",6047279],al=["brass",13146704],gu=n=>["limestone",new Ge(11774094).multiplyScalar(.8+n()*.4)],ff=["limeCrust",13616036],Qt=Math.PI,Zo=[-1,1],{cx:lt,z0:Tn,z1:Or,pool:co,pier:Sr,rib:cl,spring:v3,strips:xu,lamp:Ts,bowl:ll,niche:wn,door4:df}=Tt,Dr=(n,e)=>{const t=Math.max(2,Math.ceil(Math.hypot(e[0]-n[0],e[1]-n[1],e[2]-n[2])/1.6));return Array.from({length:t+1},(i,o)=>n.map((r,s)=>r+(e[s]-r)*o/t))};function Ua(n,e,t,i,o=Jn){const r=s=>t==="z"?[e[0],e[1],e[2]+s]:[e[0],e[1]+s,e[2]];for(const s of Zo)n.rod(r(s*.004),r(s*.026),i*1.55,o,24);for(let s=0;s<6;s++){const a=s*Qt/3+.26,c=i*1.28*Math.cos(a),l=i*1.28*Math.sin(a),u=f=>t==="z"?[e[0]+c,e[1]+l,e[2]+f]:[e[0]+c,e[1]+f,e[2]+l];n.rod(u(-.04),u(.04),.0095,Wo,6)}}function g3(n){const e=Or-.72;for(const t of Zo){const i=lt+t*(Sr.inner-.17);n.pipe(Dr([i,2.34,Tn+.36],[i,2.34,e]),.082,Jn,14),n.pipe(Dr([i+t*.05,2.12,Tn+.36],[i+t*.05,2.12,e]),.036,Jn,10);for(const s of[Tn+.36,e])n.ball([i,2.34,s],[.086,.086,.086],Jn),n.rod([i,2.34,s],[lt+t*Sr.inner,2.34,s],.082,Jn,14);for(const[s,a]of xu){for(const l of[Math.max(s,Tn+.5)+.06,Math.min(a,e)-.06])Ua(n,[i,2.34,l],"z",.082);const c=Math.min((s+a)/2,e-.1);n.box([lt+t*(Sr.inner-.09),2.235,c],[.2,.05,.07],Rn,void 0,.006),n.add(new nn(.09,.011,8,28),Rn,[i,2.34,c])}const o=lt+t*5.87,r=t>0?df.z-df.half-.4:Or-.3;for(const[s,a]of[[1.06,.055],[1.27,.032]]){n.pipe(Dr([o,s,Tn+.3],[o,s,r]),a,Jn,12);for(const c of[Tn+.3,r])n.ball([o,s,c],[a*1.05,a*1.05,a*1.05],Jn),n.rod([o,s,c],[lt+t*6,s,c],a,Jn,12)}for(let s=Tn+1.4;s<r;s+=2)Ua(n,[o,1.06,s+.9],"z",.055),n.box([o+t*.05,1.16,s],[.17,.34,.045],Rn,void 0,.006);n.pipe([[i,2.34,Tn+.62],[i,2.9,Tn+.62],[i,3.5,Tn+.62],[i+t*-.02,4,Tn+.62],[lt+t*3.98,4.6,Tn+.62],[lt+t*3.7,5.2,Tn+.62]],.055,Jn,12),Ua(n,[i,2.72,Tn+.62],"y",.055)}for(const[t,{side:i,z:o}]of N0.entries()){const r=lt+i*(Sr.inner-.13),s=lt+i*Sr.inner;n.pipe(Dr([r,2.3,o],[r,.62,o]),.036,Jn,12),n.pipe([[r,.62,o],[r,.54,o],[r+i*.05,.5,o],[s+i*.02,.49,o]],.036,Jn,12);for(const l of[2.18,rn+.17,rn-.17,.72])Ua(n,[r,l,o],"y",.036);n.ball([r,rn,o],[.068,.095,.068],Wo),n.rod([r,rn,o],[r-i*.15,rn,o],.026,Wo,14,.018),n.rod([r-i*.15,rn,o],[r-i*.21,rn,o],.01,Wo,8);const a=r-i*.205;n.add(new nn(.108,.0125,10,40).rotateY(Qt/2),al,[a,rn,o]);for(let l=0;l<4;l++){const u=l*Qt/4+.2,f=.108*Math.cos(u),d=.108*Math.sin(u);n.rod([a,rn-f,o-d],[a,rn+f,o+d],.0075,al,6)}n.ball([a,rn,o],[.018,.024,.024],al);const c=t%2?.17:-.17;o<41.5?(n.pipe([[r,rn+.27,o],[r,rn+.29,o+.1],[r,rn+.29,o+.2]],.011,Jn,8),vu(n,[r-i*.02,rn+.31,o+.24],-i*Qt/2,.092)):vu(n,[r-i*.055,rn+.46,o],-i*Qt/2,.075+0*c)}n.flush("Steam mains and valves")}function x3(n){for(let e=0;e<Ts.count;e++)for(const t of Zo){const i=Ts.first+Ts.pitch*e,o=lt+t*Ts.reach,r=lt+t*Sr.inner;n.box([r-t*.012,.93,i],[.024,.3,.13],Wo,void 0,.008),n.pipe([[r,1.04,i],[r-t*.06,1.055,i],[o,1.045,i],[o,.98,i]],.0125,Wo,8),qu(n,[o,Ts.y,i],1.08),n.pipe(Dr([r-t*.014,1.08,i],[r-t*.014,2.68,i]),.0095,Rn,7);for(const s of[1.35,1.85])n.box([r-t*.012,s,i],[.026,.02,.045],Rn)}n.flush("Ten cage lamps",!1)}function y3(n){for(const{x:e,z:t,face:i}of Ax){const o=i==="z"?-1:e<lt?1:-1,r=(c,l,u)=>i==="z"?[e+c,l,t-u]:[e+o*u,l,t+c],s=(c,l,u)=>i==="z"?[c,l,u]:[u,l,c],a=new tn(.56,.42);i==="z"?a.rotateY(Qt):a.rotateY(o*Qt/2),n.add(a,["ember",16738848],r(0,.5,.022));for(const c of[-.3,.3])n.box(r(c,.47,.06),s(.07,.46,.12),Rn,void 0,.01);n.box(r(0,.255,.07),s(.72,.06,.17),Rn,void 0,.01),n.pipe(Array.from({length:9},(c,l)=>r(-.3*Math.cos(Qt*l/8),.66+.11*Math.sin(Qt*l/8),.065)),.036,Rn,8);for(let c=0;c<9;c++){const l=-.232+c*.058;n.rod(r(l,.27,.095),r(l,.68+.085*Math.sqrt(1-(l/.3)**2),.095),.0105,Rn,7)}n.box(r(0,.5,.102),s(.54,.022,.012),Rn)}for(const{side:e,z:t}of Rx){const i=o=>lt+e*(6-o);n.add(new tn(1.24,.46).rotateY(-e*Qt/2),["coldVent",13625074],[i(.012),4.3,t]);for(const o of[4.04,4.56])n.box([i(.05),o,t],[.1,.055,1.38],Rn,void 0,.008);for(const o of[-.66,0,.66])n.box([i(.05),4.3,t+o],[.1,.52,.05],Rn,void 0,.008);for(let o=0;o<6;o++)n.box([i(.055),4.115+o*.077,t],[.1,.009,1.28],Rn,[0,0,e*.72])}n.flush("Furnace mouths and cold vents",!1)}function _3(n){const e=kt(604),t=(o,r,s)=>{const a=Math.round((r-o)/.92),c=(r-o)/a;for(let l=0;l<a;l++)s(o+(l+.5)*c,c-.007)};for(const o of Zo){const r=o<0?co.x0-.145:co.x1+.145;t(co.z0-.3,co.z1+.3,(a,c)=>n.box([r,.012+e()*.004,a],[.34,.075,c],gu(e),[0,(e()-.5)*.006,o*e()*.012],.016));const s=o<0?co.z0-.145:co.z1+.145;t(co.x0+.028,co.x1-.028,(a,c)=>n.box([a,.012+e()*.004,s],[c,.075,.34],gu(e),[-o*e()*.012,0,0],.016))}n.flush("Pool coping");const i=(Tt.drain.x0+Tt.drain.x1)/2;for(const o of Zo){for(const r of[-.082,.082])n.pipe(Dr([lt+o*i+r,-.004,42.2],[lt+o*i+r,-.004,60.9]),.0095,Rn,6);for(let r=42.23;r<60.9;r+=.046)n.box([lt+o*i,-.004,r],[.16,.014,.017],Rn)}n.flush("Gutter covers",!1,!1)}function b3(n){const e=kt(98),t=gu(()=>.6),i=(d,h,v,g=56)=>n.add(new Vo(d.map(([m,p])=>new ie(m,p)),g),h,v),o=[lt,0,ll.z];i([[.98,0],[.98,.1],[.95,.13],[.8,.13],[.8,.24],[.77,.27],[.64,.27],[.62,.31],[.62,.4],[.58,.43],[.36,.45],[.29,.5],[.27,.58],[.31,.66],[.4,.71]],t,o);const r=new Vo([[.4,.71],[.56,.735],[.72,.79],[.84,.86],[.9,.92],[.915,.95],[.955,.955],[.97,.98],[.955,1.005],[.9,1.01],[.862,.995],[.85,.96],[.8,.9],[.6,.85],[0,.83]].map(([d,h])=>new ie(d,h)),96),s=r.getAttribute("position");for(let d=0;d<s.count;d++){const h=s.getX(d),v=s.getZ(d),g=s.getY(d),m=Math.hypot(h,v);if(g<.93&&m>.42&&g<.6+.4*m){const p=1+.022*Math.abs(Math.cos(Math.atan2(v,h)*12));s.setXYZ(d,h*p,g,v*p)}}r.computeVertexNormals(),n.add(r,t,o),n.add(new ts(.856,56).rotateX(-Qt/2),["stream",10469552],[lt,.968,ll.z]);const a=Or+wn.depth;n.add(new Vo([[.3,0],[.3,.028],[.288,.044],[.268,.05],[.248,.044],[.236,.03],[.165,.03],[.155,.046],[.138,.052],[.122,.046],[.114,.036],[.095,.064],[.062,.088],[0,.098]].map(([d,h])=>new ie(d,h)),64).rotateX(-Qt/2),t,[lt,1.8,a-.012]),n.pipe([[lt,1.8,a-.06],[lt,1.8,a-.24],[lt,1.77,a-.36],[lt,1.72,a-.4]],.026,Wo,12);const c=Array.from({length:9},(d,h)=>{const v=h/8;return[lt+.004*Math.sin(h*1.9),1.73-.76*v*v-0*v,a-.4-.22*v]});n.pipe(c,.0125,["stream",12572876],10);for(const d of[-.62,-.21,.13,.55]){const h=lt+.972*Math.sin(d),v=ll.z-.972*Math.cos(d);n.pipe([[h,.985,v],[h*1,.93,v-.004],[h,.6,v],[h,.03,v]],.0042+e()*.003,["stream",12572876],6)}const l=Or-.14;for(const d of Zo){const h=lt+d*(wn.half+.23);n.box([h,.14,l+.03],[.56,.28,.26],t,void 0,.016),n.box([h,.31,l+.04],[.51,.05,.22],t,void 0,.014),n.box([h,wn.spring-.1,l+.045],[.52,.07,.2],t,void 0,.012),n.box([h,wn.spring-.01,l+.03],[.6,.12,.26],t,void 0,.016),n.box([h,1.65,l-.006],[.27,1.9,.03],t,void 0,.008)}const u=(d,h,v)=>n.pipe(Array.from({length:25},(g,m)=>[lt-d*Math.cos(Qt*m/24),wn.spring+d*Math.sin(Qt*m/24),h]),v,t,10);u(wn.half+.4,l-.005,.042),u(wn.half+.2,l-.002,.02),u(wn.half+.03,l-.004,.026);const f=new Ji([[-.1,0],[.1,0],[.15,.6],[-.15,.6]].map(([d,h])=>new ie(d,h)));n.add(new ns(f,{depth:.22,bevelThickness:.012,bevelSize:.012,bevelSegments:2}),t,[lt,wn.spring+wn.half-.07,l-.1]),n.box([lt,wn.spring+wn.half+.57,l+.01],[.4,.07,.28],t,void 0,.014);for(let d=1;d<12;d++){const h=Qt*d/12;n.pipe(Array.from({length:9},(v,g)=>{const m=.1+1.4*g/8,p=wn.half-.012;return[lt-p*Math.cos(h)*Math.cos(m),wn.spring+p*Math.sin(m),Or+(wn.depth-.012)*Math.sin(h)*Math.cos(m)]}),.017,t,7)}n.flush("Fountain niche")}function w3(n){const e=kt(7712),t=(o,r,s,a,c)=>{const l=new Ou(c,a,7,3),u=l.getAttribute("position"),f=(e()-.5)*.12;for(let d=0;d<u.count;d++){const h=.5-u.getY(d)/a,v=1-.45*Math.sin(Math.min(1,h)*Qt)+.16*Math.sin(h*19+o*40);u.setXYZ(d,u.getX(d)*v+f*a*h*h,u.getY(d),u.getZ(d)*v)}l.rotateX(Qt),l.computeVertexNormals(),n.add(l,ff,[o,r-a/2+.006,s])},i=(o,r,s,a,c=!0)=>{for(let l=0;l<r;l++){const u=(e()+e()-1)*s,[f,d,h]=o(u),v=1-Math.abs(u/s),g=a*(.2+.8*v*e());t(f,d,h,g,.009+g*.05),c&&l%2===0&&n.ball([f,d-.002,h],[.05+.09*e()*v,.018,.04+.07*e()*v],ff)}};for(const[o,[r,s]]of xu.entries())for(const a of[r,s])if(!(a<=Tn||a>=Or))for(let c=0;c<3;c++){const l=Qt*(.5+(c-1)*(.13+.1*e())+.05*(e()-.5)),u=a===r?a+.02:a-.02;i(f=>{const d=l+f/cl.a;return[lt-cl.a*Math.cos(d),v3+cl.b*Math.sin(d),u+(e()-.5)*.03]},13+Math.floor(e()*9),.55,.26+.42*e()*(o%2?1:.7))}for(const[o,[r,s]]of xu.entries())for(const a of Zo)for(const c of[r-.06,s+.06])o===0&&c<r||o===5&&c>s||i(l=>[lt+a*(4.7+l*.9),2.835,c],5,.45,.1,!1);n.flush("Lime stalactites",!1,!1)}function M3(n,e){n.batched(e,t=>/^(pier|plinth|neck|cap)-/.test(t)?{name:"thermal-piers",order:0}:t.startsWith("thermal-deck")?{name:"thermal-deck",order:1}:/^lock-(sill|jamb|soffit|north)/.test(t)?{name:"thermal-lock-wall",order:2,shadow:!1}:t.startsWith("spring-")?{name:"thermal-basin",order:4}:{name:"thermal-shell",order:3}),r3(n),x3(n),g3(n),y3(n),_3(n),b3(n),w3(n)}const Es=new D;function Zn(n,e,t,i,o,r){const s=2*Math.PI*o/4,a=Math.max(r-2*o,0),c=Math.PI/4;Es.copy(e),Es[i]=0,Es.normalize();const l=.5*s/(s+a),u=1-Es.angleTo(n)/c;return Math.sign(Es[t])===1?u*l:a/(s+a)+l+l*(1-u)}class yu extends So{constructor(e=1,t=1,i=1,o=2,r=.1){if(o=o*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),o===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const a=new D,c=new D,l=new D(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,h=u.length/6,v=new D,g=.5/o;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(a.fromArray(u,m),c.copy(a),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=l.x*Math.sign(a.x)+c.x*r,u[m+1]=l.y*Math.sign(a.y)+c.y*r,u[m+2]=l.z*Math.sign(a.z)+c.z*r,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/h)){case 0:v.set(1,0,0),d[p+0]=Zn(v,c,"z","y",r,i),d[p+1]=1-Zn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[p+0]=1-Zn(v,c,"z","y",r,i),d[p+1]=1-Zn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[p+0]=1-Zn(v,c,"x","z",r,e),d[p+1]=Zn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[p+0]=1-Zn(v,c,"x","z",r,e),d[p+1]=1-Zn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[p+0]=1-Zn(v,c,"x","y",r,e),d[p+1]=1-Zn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[p+0]=Zn(v,c,"x","y",r,e),d[p+1]=1-Zn(v,c,"y","x",r,t);break}}}function S3(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),o=new Set(Object.keys(n[0].morphAttributes)),r={},s={},a=n[0].morphTargetsRelative,c=new rt;let l=0;for(let u=0;u<n.length;++u){const f=n[u];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in f.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0;const f=[];for(let d=0;d<n.length;++d){const h=n[d].index;for(let v=0;v<h.count;++v)f.push(h.getX(v)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(const u in r){const f=pf(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in s){const f=s[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){const h=[];for(let g=0;g<s[u].length;++g)h.push(s[u][g][d]);const v=pf(h);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(v)}}return c}function pf(n){let e,t,i,o=-1,r=0;for(let l=0;l<n.length;++l){const u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=u.gpuType),o!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const s=new e(r),a=new yn(s,t,i);let c=0;for(let l=0;l<n.length;++l){const u=n[l];if(u.isInterleavedBufferAttribute){const f=c/t;for(let d=0,h=u.count;d<h;d++)for(let v=0;v<t;v++){const g=u.getComponent(d,v);a.setComponent(d+f,v,g)}}else s.set(u.array,c);c+=u.count*t}return o!==void 0&&(a.gpuType=o),a}const wt=["iron",7825491],Xn=["rubber",2696742],vi=["brass",11429956],Ot=["iron",5787201],ac=["paint",14734775],Un=["iron",9015947],Wn=["plaster",12169371],ka=["tile",9092786],Oa={poolFloor:10604737,poolWall:10407360,deck:13286819,west:13024681,east:12175536,end:13287595,ceiling:12036241,balcony:12170918,door:6649718,corridorFloor:8489092,corridorWall:10462368,corridorCeiling:8947848,ramp:12179913,portal:11248534,whiteWall:15789280,lancets:15722454,rose:16050903,vault:15919836,porcelain:16051940,basin:8184814,abyssPortal:7034428,basaltWall:2503226,basaltDeck:2240054,abyssBasin:1460824,amberLamp:16754242,gunmetal:2765627,brickWall:10246722,brickVault:10246722,brickPaver:6176820,springBasin:4090454,ashlar:11774094,lockPlate:8018492,stormSlate:3817277,stormBrick:8145464,stormPlaster:9210488,stormMonolith:2435115,stormGallery:7828842,stormBeam:2896685,stormPool:1185558,dawnStone:13218451,dawnConcrete:10129540,dawnPortal:2829359,dawnBed:3816752,dawnWeir:1513755},T3=new D(0,1,0),As=n=>new D(...n);class yi{constructor(e,t){se(this,"pieces",[]);se(this,"colliders",[]);this.scene=e,this.mat=t}add(e,t,i,o){e.getAttribute("normal")||e.computeVertexNormals(),o&&e.applyQuaternion(o instanceof kn?o:new kn().setFromEuler(new zn(...o))),i&&e.translate(...i);const r=e.getAttribute("position").count,s=new Ge(t[1]),a=new Float32Array(r*3);for(let c=0;c<r;c++)s.toArray(a,c*3);e.setAttribute("color",new yn(a,3)),e.setAttribute("surface",new yn(new Float32Array(r).fill(Js[t[0]]),1));for(const c of["uv","uv2"])e.getAttribute(c)||e.setAttribute(c,new yn(new Float32Array(r*2),2));e.index||e.setIndex(Array.from({length:r},(c,l)=>l)),this.pieces.push(e)}box(e,t,i,o,r=0){const s=r?new yu(...t,1,r):new So(...t);this.add(s,i,e,o)}rod(e,t,i,o,r=9,s=i){const a=As(t).sub(As(e)),c=As(e).lerp(As(t),.5).toArray();this.add(new Bi(s,i,a.length(),r),o,c,new kn().setFromUnitVectors(T3,a.normalize()))}pipe(e,t,i,o=9){const r=new ku(e.map(As));this.add(new xc(r,Math.max(8,e.length*4),t,o),i)}ball(e,t,i){this.add(new ii(1,14,10).scale(...t),i,e)}face(e,t){const i=new rt;i.setAttribute("position",new ge(e.flat(),3)),i.setIndex(e.length===4?[0,1,2,0,2,3]:[0,1,2]),this.add(i,t)}flush(e,t=!0,i=!0,o=this.mat){if(!this.pieces.length)throw Error("Empty batch "+e);const r=new vt(S3(this.pieces),o);return r.name=e,t&&r.layers.enable(1),i&&this.colliders.push(r),r.geometry.computeBoundingSphere(),this.scene.add(r),this.pieces=[],r}batched(e,t){const i=new Map;for(const o of e.surfaces){if(!(o.kind in Oa))throw Error("未绑定光照表面 "+o.kind);const{name:r,order:s,shadow:a=!0}=t(o.name),c=i.get(r)??{order:s,shadow:a,charts:[]};c.charts.push(o),i.set(r,c)}for(const[o,{shadow:r,charts:s}]of[...i].sort((a,c)=>a[1].order-c[1].order)){for(const a of s){const[c,l,u,f]=a.rect,[d,h,v,g]=a.span,m=a.uv.map((y,_)=>_%2?h+(y*e.width-l)/f*(g-h):d+(y*e.width-c)/u*(v-d)),p=new rt;p.setAttribute("position",new ge(a.positions,3)),p.setAttribute("uv",new ge(m,2)),p.setAttribute("uv2",new ge(a.uv,2)),p.setIndex(a.indices),this.add(p,[a.kind,Oa[a.kind]])}this.flush(o,r)}}architecture(e,t=!1){const i=r=>+(r.kind==="poolFloor"||r.kind==="corridorFloor");for(const r of[...e.surfaces].sort((s,a)=>i(a)-i(s))){if(!(r.kind in Oa))throw Error("未绑定光照表面 "+r.kind);const s=new rt;if(s.setAttribute("position",new ge(r.positions,3)),s.setAttribute("uv2",new ge(r.uv,2)),s.setIndex(r.indices),r.name==="south"&&this.pieces.length&&this.flush("Baked shell"),this.add(s,[r.kind,Oa[r.kind]]),r.name==="south"||t){const a=r.name==="south"||r.name==="return"||r.kind==="portal"||r.name==="porcelain"||r.name==="abyss-west"||r.kind==="abyssPortal",c=this.flush(r.name,!a);t&&r.kind!=="lancets"&&c.layers.enable(3)}(r.kind==="poolFloor"||r.kind==="corridorFloor")&&this.flush(r.kind)}if(t)return;this.pieces.length&&this.flush("Baked shell");const o=kt(1984);for(const r of e.props){const s=r.kind==="wood",[a,c,l]=r.size,u=r.center[1]<0?-.07677:0;if(s){const m=new yu(a,c,l,1,.007),p=m.getAttribute("position");for(let y=0;y<p.count;y++){const _=p.getX(y),x=p.getY(y),T=p.getZ(y);p.setXYZ(y,_+Math.sign(_)*(.28*T+.47*x),x+.009*Math.sin(_*12),T)}m.computeVertexNormals(),this.add(m,["wood",5456176],r.center,[u,r.yaw,.032]);continue}const f=[[-.48,-.32],[-.16,-.49],[.41,-.4],[.49,.04],[.21,.49],[-.31,.39],[-.5,.18]],d=new Ji(f.map(([m,p])=>new ie(a*m*(.58+o()*.47),l*p*(.53+o()*.52)))),h=new ns(d,{depth:c*.66,bevelThickness:.008,bevelSize:.008,bevelSegments:1});h.rotateX(-Math.PI/2).translate(0,-c*.47,0);const v=new Ge(o()>.5?8213569:8616296).multiplyScalar(.58+o()*.48);this.add(h,["stone",v],r.center,[u,r.yaw,(o()-.5)*.28]);for(let m=0;m<4;m++){const p=r.yaw+o()*5,y=c*(.1+o()*.43),_=Math.cos(p)*a*.47,x=Math.sin(p)*l*.68,T=[r.center[0]+_,r.center[1]-c*.5+y*.18-u*x,r.center[2]+x];this.add(new aa(1).scale(y*1.55,y*.74,y),["stone",m%2?8877410:7688508],T,[o(),p,o()])}const g=new js(1,1).scale(a*.91,.016,l*.92);this.add(g,["mud",3681571],[r.center[0],r.center[1]-c*.5-.009,r.center[2]],[u,r.yaw,0])}this.flush("Rubble")}}class wc{constructor(e){se(this,"pos",[]);se(this,"nor",[]);se(this,"uv",[]);se(this,"sway",[]);se(this,"col",[]);se(this,"idx",[]);se(this,"kind",[]);this.surface=e}get size(){return this.pos.length/3}vertex(e,t,i,o,r,s=1,a=this.surface){return this.pos.push(e.x,e.y,e.z),this.nor.push(t.x,t.y,t.z),this.uv.push(i,o),this.sway.push(r,0),this.col.push(s,s,s),this.kind.push(Js[a]),this.size-1}tri(e,t,i){this.idx.push(e,t,i)}done(){const e=new rt;return e.setAttribute("position",new ge(this.pos,3)),e.setAttribute("normal",new ge(this.nor,3)),e.setAttribute("uv",new ge(this.uv,2)),e.setAttribute("uv2",new ge(this.sway,2)),e.setAttribute("color",new ge(this.col,3)),e.setAttribute("surface",new ge(this.kind,1)),e.setIndex(this.idx),e}}const Dn=(n,e,t)=>new D(n,e,t);function G0(n,e=7){const t=new wc("ivy"),i=[[0,0],[.4,.1],[.52,.42],[.27,.5],[0,1],[-.27,.5],[-.52,.42],[-.4,.1]];for(let o=0;o<e;o++){const r=.036+.034*n(),s=(n()-.5)*1.5,a=.25+.75*n(),c=(n()-.5)*1.3,l=Dn((n()-.5)*.18,-.17*(o/e)+(n()-.5)*.05,.015+.05*n()),u=new kn().setFromEuler(new zn(-a,c,s,"YXZ")),f=Dn(0,0,1).applyQuaternion(u),d=Dn(0,-.36*r,-.1*r).applyQuaternion(u).add(l),h=.72+.56*n(),v=t.vertex(d,f,.5,.36,.7,h),g=i.map(([m,p])=>{const y=Dn(m*r*1.12,-p*r,-Math.abs(m)*.22*r+(p>.8?-.12*r:0)).applyQuaternion(u).add(l);return t.vertex(y,f.clone().add(Dn(m*.55,0,0).applyQuaternion(u)).normalize(),.5+m,p,.4+.6*p,h*.94)});g.forEach((m,p)=>t.tri(v,m,g[(p+1)%g.length]))}return t.done()}function E3(n,e=13,t=13){const i=new wc("fern");for(let o=0;o<e;o++){const r=o/e*Math.PI*2+(n()-.5)*.5,s=.42+.26*n(),a=.3+.26*n(),c=.3+.32*n(),l=Dn(Math.cos(r),0,Math.sin(r)),u=Dn(-Math.sin(r),0,Math.cos(r)),f=.78+.45*n(),d=(n()-.5)*.5,h=m=>l.clone().multiplyScalar(s*(.1+.9*m)).setY(a*Math.sin(m*1.9)-c*m*m*m).addScaledVector(u,d*s*m*m),v=m=>{const p=h(Math.min(1,m+.02)).sub(h(m)).normalize();return{d:p,n:new D().crossVectors(u,p).normalize().multiplyScalar(-1)}};let g=null;for(let m=0;m<=t;m++){const p=m/t,y=h(p),{d:_,n:x}=v(Math.min(.97,p));x.y<0&&p<.4&&x.negate();const T=.0045*(1-.8*p),b=i.vertex(y.clone().addScaledVector(u,-T),x,.5,p,p,f*.7),S=i.vertex(y.clone().addScaledVector(u,T),x,.5,p,p,f*.7);if(g&&(i.tri(g[0],g[1],S),i.tri(g[0],S,b)),g=[b,S],m<2)continue;const A=s*.27*Math.sin(Math.PI*Math.min(1,.16+.86*p))**.8,w=s/t*.62;for(const M of[-1,1]){const C=u.clone().multiplyScalar(M).addScaledVector(_,.42).normalize(),L=x.clone().addScaledVector(u,M*.35).normalize(),z=y.clone(),I=z.clone().addScaledVector(C,A*(.9+.2*n())).add(Dn(0,-.16*A,0)),V=z.clone().lerp(I,.42).add(Dn(0,.05*A,0)),k=i.vertex(z,L,.5,.25,p,f*.8),Y=i.vertex(V.clone().addScaledVector(_,w),L,.95,.6,p,f),G=i.vertex(I,L,.5,1,p,f*1.06),oe=i.vertex(V.clone().addScaledVector(_,-w),L,.05,.6,p,f);i.tri(k,Y,G),i.tri(k,G,oe)}}}return i.done()}function A3(n,e=11){const t=new wc("fern");for(let i=0;i<e;i++){const o=n()*Math.PI*2,r=.09+.13*n(),s=.03+.11*n(),a=.0042+.003*n(),c=Dn(Math.cos(o),0,Math.sin(o)),l=Dn(-Math.sin(o),0,Math.cos(o)),u=c.clone().multiplyScalar(.6).setY(.8).normalize(),f=.8+.5*n(),d=(v,g)=>c.clone().multiplyScalar(.012+s*v*v).setY(r*v*(1-.18*v)).addScaledVector(l,g*a*(1-v*.85));let h=null;for(let v=0;v<=3;v++){const g=v/3,m=t.vertex(d(g,-1),u,.2,g,g,f*(.6+.4*g)),p=t.vertex(d(g,1),u,.8,g,g,f*(.6+.4*g));h&&(t.tri(h[0],h[1],p),t.tri(h[0],p,m)),h=[m,p]}}return t.done()}function R3(){const n=new wc("litter"),e=Dn(0,1,0),t=n.vertex(Dn(0,.003,0),e,.5,.5,0),i=[[0,-1],[.42,-.45],[.5,.1],[.28,.62],[0,1],[-.3,.6],[-.52,.05],[-.4,-.5]].map(([o,r])=>n.vertex(Dn(o*.03,.003+.01*Math.abs(o)+.004*r*r,r*.045),Dn(o*.4,1,0).normalize(),.5+o,.5+r/2,0));return i.forEach((o,r)=>n.tri(t,i[(r+1)%i.length],o)),n.done()}function et(n,e,t,i,o,r,s=0){const a=e.map(m=>new D(...m)),c=a.length;let l=null;const u=a.map((m,p)=>{const y=a[Math.min(c-1,p+1)].clone().sub(a[Math.max(0,p-1)]).normalize(),_=new D(...typeof t=="function"?t(p):t);_.addScaledVector(y,-_.dot(y)).normalize();const x=new D().crossVectors(y,_).normalize();(l?x.dot(l)<0:x.y<-1e-4)&&(x.negate(),_.negate()),l=x;const T=(b,S)=>m.clone().addScaledVector(_,b*i/2).addScaledVector(x,s+S*o/2);return{s:_,u:x,corner:[T(-1,-1),T(1,-1),T(1,1),T(-1,1)]}}),f=[],d=[],h=[],v=[[0,1,m=>m.u.clone().negate()],[1,2,m=>m.s],[2,3,m=>m.u],[3,0,m=>m.s.clone().negate()]];for(const[m,p,y]of v){const _=f.length/3;for(const x of u){const T=y(x);f.push(...x.corner[m].toArray(),...x.corner[p].toArray()),d.push(...T.toArray(),...T.toArray())}for(let x=0;x+1<c;x++){const T=_+x*2;h.push(T,T+1,T+3,T,T+3,T+2)}}for(const[m,p]of[[u[0],-1],[u[c-1],1]]){const y=f.length/3,_=new D().crossVectors(m.s,m.u).multiplyScalar(p);for(const x of m.corner)f.push(...x.toArray()),d.push(..._.toArray());h.push(y,y+1,y+2,y,y+2,y+3)}const g=new rt;g.setAttribute("position",new ge(f,3)),g.setAttribute("normal",new ge(d,3)),g.setIndex(h),n.add(g,r)}const zr=(n,e,t)=>n.map((i,o)=>i+(e[o]-i)*t);function Wu(n,e,t=.7){const i=[];return n.forEach(([o,r],s)=>{i.push(new ie(o,r));const a=n[s+1];if(!a)return;const c=Math.floor(Math.abs(a[1]-r)/t);for(let l=1;l<=c;l++)i.push(new ie(o+(a[0]-o)*l/(c+1),r+(a[1]-r)*l/(c+1)))}),new Vo(i,e)}function Lr(n,e,t,i,o,r=!0){const s=new e0(t,i,o.length),a=new We,c=new D;return o.forEach(({at:l,turn:u,scale:f,tint:d},h)=>{typeof f=="number"?c.setScalar(f):c.set(...f),s.setMatrixAt(h,a.compose(new D(...l),u,c)),s.setColorAt(h,d)}),s.name=e,s.computeBoundingSphere(),r&&s.layers.enable(1),n.scene.add(s),s}const ct=["wroughtIron",7176818],In=["wroughtIron",8229508],Tr=["baluster",12038298],Ue=Math.PI,na=[-1,1],{x0:jt,x1:ia,z0:vo,z1:Vs,cz:mt,nave:Mi,apse:Cn,spring:ho,rise:fo,aisleTop:mf,gallery:ul,pool:lo,hole:go}=Nt,C3=qn.filter(n=>n[2]<mt&&n[0]<=Cn.x),P3=qn.filter(n=>n[2]>mt&&n[0]<=Cn.x),Gs=[...C3,...qn.slice(Nt.posts.length*2),...P3.slice().reverse()],$r=([n,,e])=>{const t=new D(Math.min(n,Cn.x)-n,0,mt-e).normalize();return[t.x,0,t.z]};function H0(n,e){const t=s=>Math.atan2((s[2]-mt)/Mi,(s[0]-Cn.x)/Cn.r),i=n[0]>Cn.x+.01||e[0]>Cn.x+.01,o=t(n),r=t(e);return(s,a)=>i?Qs(o+(r-o)*s,a):[n[0]+(e[0]-n[0])*s,a,n[2]+(e[2]-n[2])*s]}const cc=(n,e,t=0)=>Math.abs(n-go.x)<go.hx+t&&Math.abs(e-go.z)<go.hz+t;function D3(n){const e=Wu([[.27,.16],[.27,.22],[.23,.26],[.215,.4],[.19,.47],[.19,.52],[.15,.57],[.152,.66],[.132,2.92],[.17,2.97],[.17,3.03],[.138,3.07],[.142,3.22],[.17,3.36],[.235,3.45],[.245,3.52],[.13,3.55],[.13,4.36],[.17,4.4],[.17,5.3],[.125,5.36],[.125,5.46],[.112,6.86],[.15,6.9],[.15,6.95],[.115,6.99],[.105,7.1],[.15,7.22],[.205,7.3],[.21,7.36],[.115,7.4],[.115,8.12]],12);for(const t of qn){const i=Math.atan2($r(t)[0],$r(t)[2]);n.box([t[0],.08,t[2]],[.62,.16,.62],Tr,[0,i,0],.02),n.add(e.clone(),ct,t,[0,i+Ue/12,0]);for(const[o,r]of[[3.36,.17],[7.22,.145]])for(let s=0;s<8;s++){const a=i+s*Ue/4;n.add(new ii(1,6,5).scale(.035,.085,.022),In,[t[0]+r*Math.sin(a),o,t[2]+r*Math.cos(a)],[.38*Math.cos(a),0,-.38*Math.sin(a)])}}n.flush("Cast columns")}function vf(n,e,t,i,o,r,s,a){const l=.1/t,u=h=>i+(o-i)*Math.sqrt(Math.max(0,1-(2*h-1)**2)),f=Array.from({length:21},(h,v)=>l+(1-2*l)*(.5-.5*Math.cos(Ue*v/20))),d=h=>f.map(v=>e(v,u((v-l)/(1-2*l))+h));et(n,d(0),h=>a(f[h]),s,.045,ct),et(n,d(.085).slice(1,-1),h=>a(f[h+1]),s*.35,.018,In);for(const h of[0,1])for(const[v,g]of[.055,.135,.205,.262].entries()){const m=h?1-g:g,p=r-u(m)-.05,y=Math.min(.42*p,.16-.02*v);if(y<.018)continue;const _=e(m,r-.02-y-(v===0?.03:0)),x=a(m),T=Math.atan2(x[0],x[2]);if(n.add(new nn(y,.0105,5,18),In,_,[0,T,0]),y>.05){n.add(new nn(y*.5,.0085,5,14),In,_,[0,T,0]);const b=new D(x[2],0,-x[0]);for(let S=0;S<4;S++){const A=S*Ue/2+Ue/4,w=M=>[_[0]+b.x*M*y*Math.cos(A),_[1]+M*y*Math.sin(A),_[2]+b.z*M*y*Math.cos(A)];n.rod(w(.5),w(1),.007,In,5)}n.ball(_,[.022,.022,.022],In)}}}function z3(n){for(let i=0;i+1<Gs.length;i++){const o=Gs[i],r=Gs[i+1],s=H0(o,r),a=Math.hypot(o[0]-r[0],o[2]-r[2]),c=l=>$r(s(l,0));vf(n,s,a,3.1,3.86,ul.lo,.1,c),vf(n,s,a,7.3,7.98,8.1,.09,c)}n.flush("Arcade filigree",!0,!1);const e=Hu(18,44,8.13),t=e.map($r);et(n,e,i=>t[i],.22,.2,ct),et(n,e,i=>t[i],.32,.04,In,.12);for(const i of qn){const o=ea(i),r=Math.hypot(o[0]-i[0],o[2]-i[2]);if(r<.4)continue;const s=(c,l)=>[i[0]+(o[0]-i[0])*c,l,i[2]+(o[2]-i[2])*c],a=[(o[2]-i[2])/r,0,-(o[0]-i[0])/r];et(n,[0,.25,.5,.75,1].map(c=>s(c,ul.lo-.09)),a,.11,.17,ct);for(const c of[0,1])et(n,Array.from({length:9},(l,u)=>{const f=Ue/2*(u/8),d=Math.min(.8,r*.4),h=(.1+d*(1-Math.cos(f)))/r;return s(c?1-h+.1/r:h,ul.lo-.95+.78*Math.sin(f))}),a,.06,.035,In)}n.flush("Ring beam and joists")}function L3(n){const e=kt(1851),t=(s,a,c,l,u)=>Array.from({length:l+1},(f,d)=>{const h=a+(c-a)*d/l,v=Ar(s,h),g=[0,Math.sin(h)/fo,-Math.cos(h)/Mi],m=Math.hypot(g[1],g[2]);return[s,v[1]+g[1]/m*u,v[2]+g[2]/m*u]});for(const s of Nt.posts.map((a,c)=>c?a:40.62)){const a=t(s,0,Ue,40,-.05),c=t(s,0,Ue,40,-.43);et(n,a,[1,0,0],.13,.055,ct),et(n,c,[1,0,0],.13,.055,ct);for(let l=0;l<40;l++)et(n,l%2?[a[l],c[l+1]]:[c[l],a[l+1]],[1,0,0],.035,.022,In),l%2===0&&n.ball(c[l],[.045,.026,.026],In);for(let l=0;l<=40;l+=4)et(n,[a[l],c[l]],[1,0,0],.05,.03,ct)}for(const s of[42.9,47.2,51.4]){const a=t(s,0,Ue,44,-.08),c=a.filter(h=>!(cc(s,h[2])&&s>48));if(!(c.length<a.length)){et(n,a,[1,0,0],.07,.14,ct);continue}const u=c.filter(h=>h[2]<mt),f=c.filter(h=>h[2]>mt),d=(h,v)=>[0,1,2,3].map(g=>[h[0]+.05*g*g*.3,h[1]-.1*g-.07*g*g,h[2]+v*(.24*g-.03*g*g)]);et(n,[...u,...d(u[u.length-1],1).slice(1)],[1,0,0],.07,.12,ct),et(n,[...d(f[0],-1).slice(1).reverse(),...f],[1,0,0],.07,.12,ct)}for(const s of[18,36,54,72,90,108,126,144,162]){const a=s*Ue/180,c=26,l=[],u=()=>{l.length>1&&et(n,l.slice(),[0,Math.sin(a)/fo,-Math.cos(a)/Mi],.1,s===90?.16:.07,ct),l.length=0};for(let f=0;f<=c;f++){const d=Ar(jt+.1+(Cn.x-jt-.1)*f/c,a),h=[d[0],d[1]-.07,d[2]];cc(h[0],h[2],-.1)?u():l.push(h)}u()}const i=(s,a,c)=>{const l=Is(s,a),u=[Cn.x,ho,mt],f=1-c/Math.hypot(l[0]-u[0],l[1]-u[1],l[2]-u[2]);return zr(u,l,f)};for(let s=1;s<12;s++){const a=-Ue/2+Ue*s/12,c=s%2===0,l=[-Math.sin(a),0,Math.cos(a)],u=(h,v=1)=>Array.from({length:19},(g,m)=>i(a,Ue/2*.985*v*(m/18),h));if(et(n,u(.06),l,c?.11:.07,c?.055:.13,ct),!c)continue;const f=u(.06,.86),d=u(.38,.86);et(n,d,l,.1,.05,ct);for(let h=0;h<18;h++)et(n,h%2?[f[h],d[h+1]]:[d[h],f[h+1]],l,.03,.02,In)}for(const s of[18,36,54,70]){const a=s*Ue/180,c=Array.from({length:37},(l,u)=>i(-Ue/2+Ue*u/36,a,.08));et(n,c,l=>{const u=c[l];return[u[0]-Cn.x,u[1]-ho,u[2]-mt]},.1,.06,ct)}n.add(new nn(.42,.05,8,32).rotateX(Ue/2),ct,[Cn.x+.05,ho+fo-.12,mt]),n.add(Wu([[0,-.75],[.05,-.7],[.075,-.6],[.04,-.5],[.1,-.42],[.12,-.32],[.05,-.24],[.06,0]],12),In,[Cn.x+.05,ho+fo-.1,mt]);const o=(s,a,c,l)=>{const u=Math.hypot(a[0]-s[0],a[2]-s[2]);et(n,Array.from({length:9},(f,d)=>{const h=d/8,v=zr(s,a,h);return[v[0],O0(h)-.07,v[2]]}),[(a[2]-s[2])/u,0,-(a[0]-s[0])/u],c,l,ct)};for(const s of qn)o(s,ea(s),.08,.14);for(const s of[42.9,47.2,51.4])for(const a of na)o([s,0,mt+a*Mi],[s,0,a<0?vo:Vs],.05,.08);for(const[s,a]of Gs.entries()){const c=Gs[s+1];if(!c||a[0]<=Cn.x+.01&&c[0]<=Cn.x+.01)continue;const l=H0(a,c)(.5,0);o(l,ea(l),.05,.08)}for(const s of na)et(n,Array.from({length:15},(a,c)=>[jt+(ia-jt)*c/14,mf,mt+s*9.92]),[0,0,1],.18,.13,ct);et(n,Array.from({length:13},(s,a)=>[ia-.08,mf,vo+(Vs-vo)*a/12]),[1,0,0],.18,.13,ct);for(let s=0;s<26;s++){const a=Math.floor(e()*4),c=e()*2-1,l=go.x+(a<2?c:a===2?-1:1)*go.hx,u=go.z+(a<2?a?1:-1:c)*go.hz,f=ho+fo*Math.sqrt(Math.max(0,1-((u-mt)/Mi)**2))-.05,d=.25+.75*e(),h=[a===2?1:a===3?-1:(e()-.5)*.5,0,a===0?1:a===1?-1:(e()-.5)*.5];et(n,[0,.5,1].map(v=>[l+h[0]*d*v*.8,f-d*v*v*(.5+.7*e()),u+h[2]*d*v*.8]),[h[2],0,-h[0]],.022,.016,ct)}const r=(s,a=30)=>Array.from({length:a+1},(c,l)=>[jt+.06,ho+fo*s*Math.sin(Ue*l/a),mt-Mi*s*Math.cos(Ue*l/a)]);for(const s of[.36,.68])et(n,r(s),[1,0,0],.07,.06,ct);for(let s=0;s<=10;s++){const a=Ue*s/10;et(n,[.36,.52,.68,.84,1].map(c=>[jt+.06,ho+fo*c*Math.sin(a),mt-Mi*c*Math.cos(a)]),[1,0,0],.06,.05,ct)}n.flush("Roof girders",!0,!1)}function I3(n){for(const[e,t]of Object.entries(Nx)){const i=(r,s)=>e==="north"?[r,s,vo-.17]:[ia+.17,s,r],o=e==="north"?[0,0,1]:[1,0,0];for(const r of t){const s=r.half<.6,a=s?1:3,c=r.spring-r.sill,l=Array.from({length:19},(f,d)=>i(r.c-(r.half-.03)*Math.cos(Ue*d/18),r.spring+(r.half-.03)*Math.sin(Ue*d/18)));et(n,[i(r.c-r.half+.03,r.sill),i(r.c-r.half+.03,r.sill+c/2),...l,i(r.c+r.half-.03,r.sill+c/2),i(r.c+r.half-.03,r.sill)],o,.07,.05,ct);for(let f=1;f<=a;f++){const d=r.c-r.half+2*r.half*f/(a+1),h=r.spring+(s?r.half-.03:0);et(n,[r.sill,(r.sill+h)/2,h].map(v=>i(d,v)),o,.04,.026,ct)}for(let f=r.sill+.02;f<r.spring+.05;f+=c/(s?1:3))et(n,[-1,0,1].map(d=>i(r.c+d*(r.half-.03),f)),o,.045,.03,ct);if(s)continue;const u=r.half*.46;et(n,Array.from({length:13},(f,d)=>i(r.c-u*Math.cos(Ue*d/12),r.spring+u*Math.sin(Ue*d/12))),o,.04,.024,ct);for(const f of[.2,.4,.6,.8]){const d=Math.cos(Ue*f),h=Math.sin(Ue*f);et(n,[u,(u+r.half)/2,r.half-.03].map(v=>i(r.c-v*d,r.spring+v*h)),o,.034,.022,ct)}}}n.flush("Window tracery",!0,!1)}function F3(n){const e=kt(77),t=[],i=[],o=[],r=[],s=[],a=(m,p,y,_,x=.1)=>{const T=zr(zr(m,p,.5),zr(_,y,.5),.5),b=new D(...m);if(cc(T[0],T[2],-.12)&&T[1]>11)return;const S=T[1]>11&&cc(T[0],T[2],.75),A=e(),w=S?A<.45?1:A<.7?2:0:A<x?1:A<x*1.35?2:0,M=Math.max(b.distanceTo(new D(...p)),new D(...y).distanceTo(new D(..._))),C=b.distanceTo(new D(..._)),L=new D(...p).sub(b).cross(new D(..._).sub(b)).normalize();L.y<0&&L.negate();const z=t.length/3,I=e();for(const[V,k,Y]of[[m,0,0],[p,1,0],[y,1,1],[_,0,1]])t.push(...V),i.push(L.x,L.y,L.z),o.push(k,Y),r.push(M,C,I,w);s.push(z,z+1,z+2,z,z+2,z+3)},c=24,l=11,u=m=>jt+.05+(Cn.x-jt-.05)*m/c;for(let m=0;m<c;m++)for(let p=0;p<l;p++)for(const y of na){const _=x=>y<0?Ue/2*(x/l):Ue-Ue/2*(x/l);a(Ar(u(m),_(p)),Ar(u(m+1),_(p)),Ar(u(m+1),_(p+1)),Ar(u(m),_(p+1)))}const f=36;for(let m=0;m<f;m++)for(let p=0;p<9;p++){const y=p<6?1:3;if(m%y)continue;const _=T=>-Ue/2+Ue*T/f,x=T=>Ue/2*(T/9);a(Is(_(m),x(p)),Is(_(m+y),x(p)),Is(_(m+y),x(p+1)),Is(_(m),x(p+1)))}const d=(m,p)=>{const y=ea(m),_=ea(p),x=(T,b,S)=>{const A=zr(T,b,S);return[A[0],O0(S),A[2]]};for(let T=0;T<4;T++)a(x(m,y,1-T/4),x(p,_,1-T/4),x(p,_,1-(T+1)/4),x(m,y,1-(T+1)/4),.16)};for(let m=0;m<c;m++)for(const p of na)d([u(m),0,mt+p*Mi],[u(m+1),0,mt+p*Mi]);for(let m=0;m<40;m++)d(Qs(-Ue/2+Ue*m/40),Qs(-Ue/2+Ue*(m+1)/40));const h=(m,p)=>[jt+.03,ho+fo*m*Math.sin(p),mt-Mi*m*Math.cos(p)];for(let m=0;m<20;m++)for(const[p,y]of[[.02,.36],[.36,.68],[.68,1]]){const _=Ue*m/20,x=Ue*(m+1)/20;a(h(p,_),h(p,x),h(y,x),h(y,_))}const v=new rt;v.setAttribute("position",new ge(t,3)),v.setAttribute("normal",new ge(i,3)),v.setAttribute("uv",new ge(o,2)),v.setAttribute("aPane",new ge(r,4)),v.setIndex(s);const g=new vt(v,n);return g.name="Roof panes",g.renderOrder=6,g}function N3(n,e){const t=kt(311),i=Hu(66,118),o=i.map($r),r=h=>h[0]>46.3&&h[0]<48&&h[2]<mt||h[0]>56.6&&h[0]<58.6&&h[2]>mt,s=Wu([[.055,0],[.055,.035],[.034,.05],[.03,.085],[.052,.15],[.066,.21],[.062,.27],[.036,.38],[.028,.44],[.032,.5],[.05,.53],[.05,.565]],9,1),a=new yi(n.scene,e);a.add(s,Tr);const c=a.flush("mould",!1,!1);n.scene.remove(c),c.geometry.getAttribute("uv").array.fill(0);const l=[];let u=[];const f=()=>{if(u.length>1){const h=g=>u.map(m=>[i[m][0],g,i[m][2]]),v=g=>o[u[g]];et(n,h(5.2),v,.25,.09,Tr),et(n,h(5.265),v,.2,.05,Tr),et(n,h(5.13),v,.15,.05,Tr)}u=[]},d=i.map(h=>[h[0],4.45,h[2]]);et(n,d,h=>o[h],.24,.1,Tr),i.forEach((h,v)=>{if(r(h)?f():u.push(v),qn.some(y=>Math.hypot(y[0]-h[0],y[2]-h[2])<.2))return;const g=r(h),m=t();if(g&&m<.62||!g&&m<.035)return;const p=g?(t()-.5)*.5:(t()-.5)*.02;l.push({at:[h[0],4.5,h[2]],turn:new kn().setFromEuler(new zn(p,t()*6,p*.6)),scale:g?[1,.45+.5*t(),1]:1,tint:new Ge().setScalar(.78+.4*t())})}),f();for(let h=0;h<9;h++){const[v,g]=h<5?[46.2+t()*1.9,mt-5.6+t()*.45]:[57.8+t()*1.1,mt+4.9-t()*1.2];l.push({at:[v,.05,g],turn:new kn().setFromEuler(new zn(Ue/2,t()*6,0,"YXZ")),scale:[1,.5+.5*t(),1],tint:new Ge().setScalar(.62+.3*t())})}n.flush("Gallery rails"),Lr(n,"Balusters",c.geometry,e,l).layers.enable(4)}function U3(n){const e=kt(909),t=(o,r,s)=>{const a=Math.round((r-o)/1.15),c=(r-o)/a;for(let l=0;l<a;l++)s(o+(l+.5)*c,c-.009)},i=()=>["basaltCurb",new Ge(4868935).multiplyScalar(.8+.45*e())];for(const o of na){const r=o<0?lo.x0-.15:lo.x1+.15,s=o<0?lo.z0-.15:lo.z1+.15;t(lo.z0-.34,lo.z1+.34,(a,c)=>n.box([r,.055+e()*.006,a],[.38,.17,c],i(),[0,(e()-.5)*.008,o*e()*.014],.018)),t(lo.x0+.045,lo.x1-.045,(a,c)=>n.box([a,.055+e()*.006,s],[c,.17,.38],i(),[-o*e()*.014,(e()-.5)*.008,0],.018))}n.flush("Rain mirror kerb");for(let o=0;o<46;o++){const r=o<26,s=r?46.2+e()*2.4:56.9+e()*2.2,a=r?mt-5.9-e()*.9:mt+5.9+e()*1.3,c=.03+.11*e()**2;n.add(new aa(1,0).scale(c*1.4,c*.8,c),["baluster",new Ge(9407096).multiplyScalar(.6+.5*e())],[s,c*.45,a],[e()*3,e()*6,e()*3])}for(let o=0;o<12;o++){const r=44+e()*.8+o%2*14.1,s=55.2+e()*10,a=e()*Ue,c=.4+.9*e();et(n,[0,.5,1].map(l=>[r+Math.cos(a)*c*(l-.5),.014+.05*Math.sin(l*Ue)*e(),s+Math.sin(a)*c*(l-.5)]),[0,1,0],.02,.014,ct)}n.flush("Fallen stone and bars")}function k3(n){for(const e of Nt.lampZ){const t=jt+Nt.lampX,i=Nt.lampY;n.box([jt+.018,i+.12,e],[.036,.42,.15],ct,void 0,.01),n.pipe([[jt+.03,i+.02,e],[jt+.13,i+.05,e],[jt+.24,i+.18,e],[t,i+.3,e],[t,i+.24,e]],.012,ct,7),n.add(new nn(.055,.008,6,20),In,[jt+.13,i+.13,e]),n.add(new Bi(.082,.058,.2,6,1,!0),["wallLamp",16756832],[t,i,e]),n.add(new Bi(.055,.055,.004,6),["wallLamp",16756832],[t,i-.1,e]),n.add(new Bi(.022,.128,.085,6),ct,[t,i+.145,e]),n.add(new ii(.024,10,8),In,[t,i+.2,e]),n.add(new Bi(.066,.03,.03,6),ct,[t,i-.115,e]);for(let o=0;o<6;o++){const r=o*Ue/3+Ue/6,s=Math.sin(r),a=Math.cos(r);n.rod([t+.061*s,i-.1,e+.061*a],[t+.086*s,i+.1,e+.086*a],.0055,ct,5)}}n.flush("Four wall lanterns",!1,!1)}function O3(n,e){const t=kt(1837),i=(b,S,A)=>new kn().setFromEuler(new zn(b,S,A,"YXZ")),o=[5469487,4153126,6720058,3693098,7771210,4877872].map(b=>new Ge(b)),r=(b=1)=>o[Math.floor(t()*o.length)].clone().multiplyScalar(b*(.72+.6*t())),s=[],a=(b,S,A=1,w=1)=>s.push({at:b,turn:i((t()-.65)*.5,S+(t()-.5)*.9,(t()-.5)*.8),scale:w*(.75+.75*t()),tint:r(A)});for(const[b,S,A]of[[2,620,5.6],[3,560,5.2],[6,300,4.7],[7,420,5.2],[8,190,4.2],[11,260,4.6],[13,380,4.9],[4,170,3.4],[5,150,3.2]]){const[w,,M]=qn[b];for(let C=0;C<S;C++){const L=A*t()**.8,z=t()*Ue*2,I=.15+.17*t()*(1.25-L/A)+(L>3.2&&L<3.6?.1:0);a([w+I*Math.sin(z),L+.05,M+I*Math.cos(z)],z,.95)}}const c=Hu(400,700),l=b=>Math.max(...[2,3,6,7,11,13].map(S=>Math.exp(-(((qn[S][0]-b[0])**2+(qn[S][2]-b[2])**2)/1.7))));for(let b=0;b<330;b++){const S=c[Math.floor(t()*c.length)],A=l(S),w=$r(S),M=Math.atan2(w[0],w[2]);if(t()>.16+A)continue;const C=.25+(.5+2.3*A)*t();for(let L=5.3;L>4.35-C;L-=.085+.05*t()){const z=L>4.4?.16:.13,I=.08*Math.sin(L*5+b);a([S[0]+w[0]*z+w[2]*I,L,S[2]+w[2]*z-w[0]*I],M,.95)}}const u=(b,S,A,w,M,C,L)=>{for(let z=0;z<L;z++){const I=C*t()**1.3,V=M*(1-.55*(I/C))*(.8+.3*Math.sin(I*4+A*3));a(b(A+(t()+t()-1)*V,w+I),S,.8)}},f=(b,S)=>[b,S,vo+.03],d=(b,S)=>[ia-.03,S,b],h=(b,S)=>[b,S,Vs-.03],v=(b,S)=>[jt+.03,S,b];for(const[b,S,A,w]of[[45.1,.9,3.2,170],[49.3,.7,2.3,110],[53.6,1,3.6,200],[57.7,.8,2.6,120],[61.6,.8,3.8,170],[41.3,.6,2.4,90]])u(f,0,b,0,S,A,w);for(const[b,S,A,w]of[[51.2,.8,3.6,150],[54.9,.7,2.6,110],[58.6,.6,2,80],[62.3,.6,2.2,90],[66,.8,3,130],[69.6,.7,3.7,150]])u(d,-Ue/2,b,0,S,A,w);for(const[b,S,A,w]of[[41.2,.8,3.7,190],[44.3,.8,2,110],[60.6,1.1,3.6,240],[57,.7,1.7,90]])u(h,Ue,b,0,S,A,w);for(const[b,S,A,w]of[[51.2,.8,3.6,180],[55.3,.5,1.7,70],[65.5,.6,2.2,90],[69.7,.7,3.4,150]])u(v,Ue/2,b,0,S,A,w);for(const[b,S]of[[44,1.4],[50,1.8],[56.5,1.5],[60.8,1]])for(const[A,w]of[[f,0],[h,Ue]])u(A,w,b+(w?1.3:0),4.42,S,1.7,90);const g=(b,S,A,w)=>{for(let M=0;M<w;M++){const C=t()*Ue*2,L=A*Math.sqrt(t()),z=b+L*Math.cos(C),I=S+L*Math.sin(C)*.8;z<jt+.1||z>ia-.1||I<vo+.1||I>Vs-.1||Math.abs(z-51.4)<6.02&&Math.abs(I-mt)<5.02||s.push({at:[z,.05+.1*t()*(1-L/A),I],turn:i(-Ue/2+(t()-.5)*.7,t()*6.3,0),scale:.7+.7*t(),tint:r(.85)})}};for(const b of[0,1,2,3,6,7,8,11,13])g(qn[b][0]+(t()-.5)*.3,qn[b][2],.75+.35*t(),120);for(const[b,S,A,w]of[[43.2,51.1,1.2,130],[47.4,51,1.3,140],[52,51,1.5,160],[57,51.3,1.5,170],[61,52.2,1.4,190],[61.3,56.5,.9,90],[61.5,64.2,.8,90],[60.6,68.9,1.4,190],[56.4,69.6,1,110],[42,69.4,1.4,170],[45.8,69.6,.9,90],[58.4,54.4,.8,90],[44.7,55,.6,60],[58,66.2,.8,90]])g(b,S,A,w);Lr(n,"Ivy",G0(kt(41)),e,s).layers.enable(4);const m=[],p=(b,S,A,w=1)=>m.push({at:[b,0,S],turn:i((t()-.5)*.2,t()*6.3,(t()-.5)*.2),scale:[A,A*(.8+.4*t()),A],tint:r(w)}),y=(b,S,A,w,M,C)=>{for(let L=0;L<M;L++)p(b+(t()*2-1)*A,S+(t()*2-1)*w,C*(.6+.7*t()))};y(43.4,51.3,1.6,.6,13,.95),y(47.3,51.2,1.5,.5,12,.9),y(52.2,51.3,2,.6,16,1.05),y(57.4,51.6,2,.8,19,1.2),y(60.9,52.6,1,1.4,17,1.35),y(61.5,57,.5,1.2,8,.95),y(61.5,64,.5,1.4,9,.95),y(60.9,68.2,1,1.3,16,1.3),y(56.6,69.6,1.2,.4,8,.95),y(42.2,69,1.2,.8,13,1.1),y(46.4,69.8,1,.3,6,.8),y(42,52.4,.8,1,9,1.05),y(43.9,54.6,.7,.5,6,1.35),y(43.6,66.6,.8,.5,6,1.3),y(58.9,54.6,.6,.6,5,1.25),y(59,66.4,.5,.6,5,1.15);for(let b=0;b<34;b++){const S=t()<.5?-1:1,A=t()*2-1;t()<.62?p(51.4+A*6.2,mt+S*(5.42+.35*t()),.35+.45*t()):p(51.4+S*(6.42+.3*t()),mt+A*5.2,.3+.35*t())}for(const[b,S,A]of[[44.75,54.75,1],[45.2,54.5,.7],[44.7,58,.55],[58.05,54.7,1.15],[57.4,54.45,.8],[58.3,57.2,.7],[58.1,66,1.1],[57.2,66.3,.75],[44.8,66.1,.85],[58.25,63.6,.6],[51.2,54.55,.6],[48.4,54.5,.5]])p(b,S,A,1.05);Lr(n,"Ferns",E3(kt(1066)),e,m).layers.enable(4);const _=[];for(let b=0;b<760;b++){const S=t(),A=t()*2-1,w=.33+.5*t()**2.2,M=t()<.5?-1:1;let C=51.4+M*(6+w),L=mt+A*5.6;S<.45&&(C=51.4+A*6.6,L=mt+M*(5+w)),S>.82&&(C=jt+.3+t()*21.4,L=M<0?vo+.06+.5*t()**2:Vs-.06-.5*t()**2),!(Math.abs(C-mi.centre)<1.7&&L>69.4)&&_.push({at:[C,0,L],turn:i(0,t()*6.3,0),scale:.6+.9*t(),tint:r(1.15)})}Lr(n,"Joint grass",A3(kt(5)),e,_,!1);const x=[],T=[7031330,4862488,8217649,3747868,5921322].map(b=>new Ge(b));for(let b=0;b<900;b++){const S=jt+.3+t()*21.4,A=vo+.3+t()*19.4;Math.abs(S-51.4)<6.4&&Math.abs(A-mt)<5.4||Math.abs(A-xn.centre)<1.2&&S<42.6||x.push({at:[S,.003,A],turn:i((t()-.5)*.3,t()*6.3,(t()-.5)*.3),scale:.7+.8*t(),tint:T[Math.floor(t()*T.length)].clone().multiplyScalar(.6+.8*t())})}Lr(n,"Fallen leaves",R3(),e,x,!1)}function B3(n,e,t){n.batched(e,i=>/^(storm-west|d4-)/.test(i)?{name:"storm-gate-wall",order:2,shadow:!1}:/^(storm-south|d5-)/.test(i)?{name:"storm-basalt-wall",order:2,shadow:!1}:i.startsWith("storm-deck")?{name:"storm-deck",order:1}:i.startsWith("rain-")?{name:"storm-basin",order:5}:i.startsWith("gallery-")?{name:"storm-gallery",order:3}:{name:"storm-walls",order:4}),D3(n),z3(n),L3(n),I3(n),N3(n,t.masonry),U3(n),k3(n),O3(n,t.foliage),n.scene.add(F3(t.glass))}const Lo=["wroughtIron",5927520],xi=["wroughtIron",7637370],V3=["wroughtIron",7178834],yr=Math.PI,{centre:Rs,half:_r,spring:hl,rise:fl,lo:dl,hi:Ba,leaf:Io}=xn;function G3(n){const e=(i,o,r,s,a)=>et(n,[...[0,.6,1.2,1.8].map(c=>[i,c,Rs-_r-o]),...Array.from({length:29},(c,l)=>[i,hl+(fl+o)*Math.sin(yr*l/28),Rs-(_r+o)*Math.cos(yr*l/28)]),...[1.8,1.2,.6,0].map(c=>[i,c,Rs+_r+o])],[1,0,0],r,s,a);e(dl-.02,.035,.05,.075,Lo),e(Ba+.02,.035,.05,.075,Lo),e(Ba+.035,.1,.03,.03,xi),e(Io.hinge-.085,-.02,.04,.05,Lo),n.box([(dl+Ba)/2,.006,Rs],[Ba-dl+.06,.02,_r*2],Lo),n.flush("Garden gate frame",!1,!1);const t=[-1,1].map(i=>{const o=p=>i*(p-Io.offset),r=(p,y,_=0)=>[_,y,o(p)],s=p=>hl+(fl-.03)*Math.sqrt(Math.max(0,1-(p/(_r-.025))**2)),a=Io.offset-.015,c=[1,0,0],l=(p,y,_,x=Lo)=>et(n,p,c,y,_,x);l([.02,.8,1.6,2.4,s(.03)].map(p=>r(.03,p)),.064,.055),l([.02,.8,1.6,s(a-.01)].map(p=>r(a-.02,p)),.064,.055),l(Array.from({length:15},(p,y)=>{const _=.03+(a-.05)*(y/14);return r(_,s(_))}),.064,.05);for(const p of[.05,.86,1.02,2.36])l([.03,.4,.75,a-.02].map(y=>r(y,p)),.058,p===.05?.09:.045);const u=4,f=.06,d=a-.05;for(let p=1;p<u;p++){const y=f+(d-f)*p/u;l([1.02,1.7,2.36,s(y)].map(_=>r(y,_)),.03,.018,xi)}for(let p=1.29;p<2.3;p+=.268)l([f,(f+d)/2,d].map(y=>r(y,p)),.03,.018,xi);for(const p of[2.62,2.88]){const y=Math.min(d,(_r-.03)*Math.sqrt(Math.max(0,1-((p-hl)/(fl-.03))**2)));y>f+.1&&l([f,(f+y)/2,y].map(_=>r(_,p)),.03,.018,xi)}const h=new Ji([[f-.03,.84],[d+.03,.84],...Array.from({length:16},(p,y)=>{const _=d+.03-(d-f+.06)*(y/15);return[_,s(_)]})].map(([p,y])=>new ie(o(p),y))),v=new ca(h,1).rotateY(-yr/2);v.setAttribute("uv",new ge(Array.from({length:v.getAttribute("position").count},(p,y)=>[v.getAttribute("position").getZ(y),v.getAttribute("position").getY(y)]).flat(),2)),n.add(v,["mistPane",12108991]),n.box(r((f+d)/2,.455),[.022,.77,d-f+.05],Lo);const g=r((f+d)/2,.455);for(const p of[-1,1]){for(const[_,x]of[[.27,.014],[.17,.01],[.06,.012]])n.add(new nn(_,x,6,32).rotateY(yr/2),xi,[.012*p,g[1],g[2]]);for(let _=0;_<8;_++){const x=_*yr/4;n.add(new ii(1,8,6).scale(.01,.05,.02),xi,[.014*p,g[1]+.115*Math.cos(x),g[2]+.115*Math.sin(x)],[x,0,0])}const y=Array.from({length:15},(_,x)=>{const T=x/14;return r(a-.1-.62*T-.13*Math.sin(T*9+p),.1+2.62*T*(1-.05*T),.034*p)});n.pipe(y,.0085,Lo,6);for(let _=1;_<14;_++){const[,x,T]=y[_],b=_%2?1:-1,S=Array.from({length:8},(A,w)=>{const M=w/7*4.4,C=.085*(1-w/9);return[.034*p,x+.05+C*Math.sin(M)+.02*w*.3,T+b*(.09-C*Math.cos(M))]});Math.abs(S[5][2]-o(.55))<.55&&n.pipe(S,.0055,xi,5),n.add(new ii(1,6,5).scale(.006,.04,.026),V3,[.036*p,x+.03,T-b*.045],[b*.9,0,0])}n.add(new nn(.045,.008,8,24).rotateY(yr/2),xi,r(.075,1,.052*p)),n.box(r(.05,1.06,.034*p),[.016,.2,.055],xi,void 0,.004)}for(const p of[.35,1.25,2.1])n.rod(r(Io.offset,p-.08),r(Io.offset,p+.08),.03,xi,10);const m=n.flush("Garden gate leaf "+i,!1);return m.position.set(Io.hinge,0,Rs+i*Io.offset),m});return(i,o)=>{const r=P0(i,o);t.forEach((s,a)=>{s.rotation.y=a?-r:r,s.updateMatrixWorld()}),n.mat.uniforms.uDoor4.value=r}}const q0=["pivotSlab",3026738],Fo=["brushedBronze",10119990],H3=["crag",9406586],q3=Math.PI;function Cs(n){const e=new So(...n),t=e.getAttribute("position"),i=e.getAttribute("normal"),o=e.getAttribute("uv");for(let r=0;r<t.count;r++){const s=Math.abs(i.getX(r)),a=Math.abs(i.getY(r));o.setXY(r,s>.5?t.getZ(r)+2.3:t.getX(r),a>.5?t.getZ(r):t.getY(r))}return e}function W3(n){const{centre:e,half:t,spring:i,rise:o,leaf:r}=mi,s=r.shift,a=r.tail;n.add(Cs([t*2+.2,.012,.22]),Fo,[e,.002,r.hinge+s]);for(const l of[-1,1])for(const u of[.02,i+.1])n.rod([e+l*r.offset,u-.012,r.hinge],[e+l*r.offset,u+.012,r.hinge],.055,Fo,20);n.flush("Pivot door sill",!1,!1);const c=[-1,1].map(l=>{const u=m=>l*(m-r.offset),f=m=>i+o*Math.sqrt(Math.max(0,1-Math.min(1,m/t)**2))-.012,d=r.offset+a,h=.05,v=(m,p,y,_,x,T,b)=>{const A=[[m,y],[p,y]];for(let z=0;z<=14;z++){const I=p+(m-p)*z/14;A.push([I,f(Math.min(I,t-.001))-_])}const w=new ns(new Ji(A.map(([z,I])=>new ie(u(z),I))),{depth:T-.004,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:1}).translate(0,0,s+x+.002),M=w.getAttribute("position"),C=w.getAttribute("normal"),L=w.getAttribute("uv");for(let z=0;z<M.count;z++)L.setXY(z,Math.abs(C.getX(z))>.5?M.getZ(z)+1.7:M.getX(z)+l,Math.abs(C.getY(z))>.5?M.getZ(z):M.getY(z));n.add(w,b)};v(.004,d,.012,0,-r.skin,r.skin*2,q0);for(const m of[-1,1]){const p=m>0?r.skin-.006:-r.skin-.002,y=.008,_=(x,T,b,S)=>n.add(Cs([Math.abs(T-x),S-b,y]),Fo,[u((x+T)/2),(b+S)/2,s+p+y/2]);_(.004,.004+h,.012,i),_(d-h,d,.012,i),_(.004,d,.012,.012+h*1.6),_(.004,d,1.02,1.045),v(.004,d,i,0,p,y,Fo),n.add(Cs([.012,1.15,.02]),Fo,[u(.13),1.42,s+m*(r.skin+.034)]);for(const x of[.92,1.92])n.add(Cs([.02,.03,.05]),Fo,[u(.13),x,s+m*(r.skin+.016)])}n.add(Cs([.006,i,r.skin*2+.004]),Fo,[u(.004),i/2+.012,s]);const g=n.flush("Pivot door leaf "+l,!1);return g.position.set(e+l*r.offset,0,r.hinge),g});return(l,u)=>{const f=du(l,u);c.forEach((d,h)=>{d.rotation.y=h?f:-f,d.updateMatrixWorld()}),n.mat.uniforms.uDoor5.value=f}}function X3(n,e){const t=kt(888),i=[],o=(r,s,a)=>Math.sin(r*1.7+1.3*Math.sin(a*1.1))*.5+Math.sin(a*2.3+r*.7+s*.35)*.32+Math.sin(r*4.9-a*3.7+s*.9)*.18;for(const[r,s,a,c,l,u]of[[72,-9.5,80.5,5.4,13.4,5],[77.5,-11,86.5,5.6,11.6,5],[67.6,-9.4,75.6,3,10.6,3],[86,-15,97,7.5,13.2,6.5],[30.6,-10.5,79,5.6,14,5.2],[25.5,-13,87,6.2,13,5.6],[35.4,-9.6,74.6,2.6,10.2,2.6]]){const f=new aa(1,24),d=f.getAttribute("position"),h=new D;for(let v=0;v<d.count;v++){h.fromBufferAttribute(d,v).normalize();const g=1/Math.max(.78,Math.max(Math.abs(h.x),Math.abs(h.z))+.35*Math.min(Math.abs(h.x),Math.abs(h.z))),m=Math.max(0,h.y),p=h.x*c*(.62+.38*g),y=h.y*l,_=h.z*u*(.62+.38*g),x=o((r+p)*.62,y*.5,(a+_)*.62),T=o((r+p)*2.1,y*1.3,(a+_)*2.1),b=Math.atan2(h.z,h.x),S=1-Math.abs(Math.sin(b*5+1.7*x+r))*1.3,A=1-Math.abs(Math.sin(b*13+2.6*x+y*.25))*1.4,w=1+.13*x+.05*T+(.11*S+.05*A)*(1-.55*m*m);d.setXYZ(v,r+p*w,s+y*(1+.05*x*m)+.16*Math.sin(y*5.1+2*x)+.3*T*m,a+_*w)}f.deleteAttribute("uv"),f.computeVertexNormals(),n.add(f,H3);for(let v=0;v<150;v++){const g=Math.floor(t()*d.count);if(h.fromBufferAttribute(f.getAttribute("normal"),g),!(h.y<.38||d.getY(g)<-6))for(let m=0;m<9;m++)i.push({at:[d.getX(g)+(t()-.5)*.7,d.getY(g)+.22*t(),d.getZ(g)+(t()-.5)*.7],turn:new kn().setFromEuler(new zn(t()*6,t()*6,t()*6)),scale:1+1.3*t(),tint:new Ge(4871720).multiplyScalar(.6+.8*t())})}}n.flush("Limestone stacks",!1,!1),Lr(n,"Cliff heath",G0(kt(14),5),e,i,!1)}function K3(n,e,t){n.batched(e,o=>/^(d5-|north-)/.test(o)?{name:"dawn-north-wall",order:2,shadow:!1}:/^(dawn-deck|weir-[wes]$)/.test(o)?{name:"dawn-deck",order:1}:/^(still-|weir-in|jetty|terrace)/.test(o)?{name:"dawn-basin",order:4}:/^(pier|pilaster)-/.test(o)?{name:"dawn-piers",order:0}:{name:"dawn-canopy",order:3});const i=new tn(Kt.x1-Kt.x0,Kt.eave.z-Kt.z0).rotateX(-q3/2).translate(Kt.cx,Kt.eave.top,(Kt.eave.z+Kt.z0)/2);n.add(i,q0),n.flush("Canopy top",!0,!1),X3(n,t)}const gf={hall_to_glass_pool:[7031344,9271906],glass_to_underwater:[9271906,862774]};function j3(n){const e=oi.filter(t=>gf[t.id]).map(t=>{const i=new Ji;i.moveTo(-t.half,0).lineTo(t.half,0).lineTo(t.half,t.spring);for(let r=1;r<=24;r++)i.lineTo(t.half*Math.cos(Math.PI*r/24),t.spring+t.rise*Math.sin(Math.PI*r/24));const o=new vt(new ca(i),new pc({side:Rt}));return t.axis==="x"&&(o.rotation.y=Math.PI/2),o.visible=!1,o.name="Transom card "+t.id,n.add(o),{s:t,mesh:o}});return{hide(){for(const{mesh:t}of e)t.visible=!1},show({active:t}){for(const{s:i,mesh:o}of e){const r=t.has(i.rooms[0]),s=t.has(i.rooms[1]);if(o.visible=r!==s&&!(t.size===1&&t.has("old")),!o.visible)continue;const a=s,c=a?i.lo-.03:i.hi+.03;i.axis==="x"?o.position.set(c,0,i.centre):o.position.set(i.centre,0,c),o.material.color.setHex(gf[i.id][a?0:1])}}}}const hi=Math.PI,Ps=-Math.PI/2,vn=[{t:0,x:-3.85,z:-4.2,yaw:-2.72,pitch:-.05},{t:2.7,x:-3.45,z:.3,yaw:-2.7,pitch:-.02},{t:4.3,x:-3.45,z:3.6,yaw:-2.68,pitch:0},{t:5.8,x:-3.45,z:6.8,yaw:-2.52,pitch:.03},{t:6.5,x:-3,z:7.75,yaw:-2.55,pitch:.03},{t:7.8,x:-1,z:7.95,yaw:-2.8,pitch:.05},{t:9.2,x:0,z:9.3,yaw:-hi,pitch:.07},{t:11,x:.4,z:11.2,yaw:-hi,pitch:.1},{t:13.4,x:4.4,z:11.7,yaw:-hi-.5,pitch:.06,ripple:[.8,17.8]},{t:16.4,x:5.5,z:15.8,yaw:-hi-.52,pitch:.06},{t:21.6,x:5.5,z:26.4,yaw:-hi-.28,pitch:.14},{t:24,x:5.75,z:30.9,yaw:-2,pitch:.08},{t:25.2,x:7.35,z:31.2,yaw:Ps,pitch:.08},{t:27.4,x:10.2,z:31.5,yaw:Ps,pitch:.18,ripple:[18.5,31.2]},{t:29.6,x:11.3,z:35.3,yaw:-1.2,pitch:.24},{t:35.4,x:23.4,z:35.75,yaw:-1.05,pitch:.24},{t:40,x:32.6,z:35.6,yaw:-2.2,pitch:.14},{t:41.2,x:33.7,z:36.5,yaw:-hi,pitch:.07},{t:42.1,x:33.7,z:38.2,yaw:-hi,pitch:.07},{t:43.9,x:33.7,z:41.7,yaw:-hi,pitch:.1},{t:46.2,x:30.05,z:43.2,yaw:-2.85,pitch:.02,ripple:[33.7,51.5]},{t:47.7,x:29.93,z:46,yaw:-2.72,pitch:0},{t:53,x:29.93,z:57.4,yaw:-2.5,pitch:.06},{t:54.2,x:30,z:59.6,yaw:-2.2,pitch:.06},{t:55.3,x:31.8,z:60.2,yaw:-1.85,pitch:.06},{t:58,x:37.6,z:60.4,yaw:Ps,pitch:.06},{t:59.1,x:40.05,z:60.4,yaw:Ps,pitch:.12},{t:61,x:43.2,z:60.2,yaw:Ps,pitch:.44,ripple:[51.4,60.4]},{t:62.7,x:43.4,z:58,yaw:-1.7,pitch:.4},{t:65.5,x:43.4,z:52.6,yaw:-2.3,pitch:.12},{t:70.3,x:54.6,z:52.3,yaw:-3.55,pitch:.1},{t:72.4,x:58.25,z:55.3,yaw:-3.95,pitch:.12},{t:74.5,x:59.3,z:60.4,yaw:-4.6,pitch:.16},{t:76.6,x:58.3,z:65.3,yaw:-4.7,pitch:.1},{t:78.3,x:55.4,z:68.2,yaw:-4.2,pitch:.06},{t:79.9,x:51.6,z:69,yaw:-hi,pitch:.04},{t:80.9,x:51.4,z:70.85,yaw:-hi,pitch:.04},{t:82.9,x:51.4,z:74.4,yaw:-hi,pitch:.03},{t:87.5,x:51.5,z:83.6,yaw:-2.9,pitch:.01,ripple:[54.8,89.4]},{t:91,x:51.6,z:90.3,yaw:-2.72,pitch:.03},{t:92.2,x:51.6,z:90.5,yaw:-2.55,pitch:.03},{t:96,x:51.5,z:90.5,yaw:-.32,pitch:.05}],_u=vn[vn.length-1].t,Va=n=>{const e=vn.slice(1).map((t,i)=>(t[n]-vn[i][n])/(t.t-vn[i].t));return vn.map((t,i)=>{const o=e[i-1]??0,r=e[i]??0;if(o*r<=0)return 0;const s=vn[i].t-vn[i-1].t,a=vn[i+1].t-vn[i].t,c=2*a+s,l=a+2*s;return(c+l)/(c/o+l/r)})},xf={x:Va("x"),z:Va("z"),yaw:Va("yaw"),pitch:Va("pitch")},W0=n=>{let e=0;for(;e<vn.length-2&&vn[e+1].t<n;)e++;return e};function Y3(n){const e=Us.clamp(n,0,_u),t=W0(e),i=vn[t],o=vn[t+1],r=o.t-i.t,s=(e-i.t)/r,a=1-s,c=l=>a*a*(1+2*s)*i[l]+s*a*a*r*xf[l][t]+s*s*(3-2*s)*o[l]-s*s*a*r*xf[l][t+1];return{x:c("x"),y:1.65+Math.sin(e*2.2)*.012,z:c("z"),yaw:c("yaw"),pitch:c("pitch")}}function $3(n){const{api:e,applyTourPose:t,triggerRipple:i,unlockAudio:o,toggleDirectorPanel:r}=n,s=document.createElement("style");s.textContent=`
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
      padding:7px 11px;border-radius:999px;cursor:pointer;font:inherit;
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
  `,document.head.appendChild(s);const a=document.createElement("div");a.id="exhibition-tour-bar";const c=(z,I="")=>{const V=document.createElement("button");return V.type="button",V.textContent=z,I&&(V.className=I),V},l=()=>{const z=document.createElement("div");return z.className="sep",z},u=c("1 夕阳老池","warm"),f=c("2 彩绘花窗","warm"),d=c("3 月夜水下"),h=c("4 红砖地热","warm"),v=c("5 暴雨温室"),g=c("6 悬崖黎明","warm"),m=c("反弹光 G"),p=c("手电筒 F","warm"),y=c("自动电影巡游","tour"),_=c("选景");a.append(u,f,d,h,v,g,l(),m,p,l(),y,_);const x=document.createElement("div");x.id="exhibition-hint",x.textContent="点击水面激起涟漪 · WASD 漫步 · 拖拽环视 · 空格跳跃 · H 隐藏界面",document.body.append(a,x);let T=!1,b=0,S=-1,A=!0;const w=()=>{T&&(T=!1,L())},M=()=>{o(),T=!0,b=0,S=-1,L()},C=[[u,"iron_gate"],[f,"glass_pool"],[d,"underwater_corridor"],[h,"geothermal_vault"],[v,"conservatory_atrium"],[g,"cliff_dawn_opening"]];for(const[z,I]of C)z.onclick=()=>{w(),o(),e.teleport(I)};m.onclick=()=>{const z=e.getToggles().bouncedLight;e.setToggle("bouncedLight",!z),L()},p.onclick=()=>{const z=e.getToggles().flashlight;e.setToggle("flashlight",!z),L()},y.onclick=()=>{T?w():M()},_.onclick=()=>r(),window.addEventListener("keydown",z=>{z.metaKey||z.ctrlKey||z.altKey||z.repeat||z.target instanceof Element&&z.target.matches("input, select, textarea")||(/^[1-6]$/.test(z.key)?C[Number(z.key)-1][0].click():(z.key==="Escape"&&T||["KeyW","KeyA","KeyS","KeyD","Space"].includes(z.code)&&T)&&w())});const L=()=>{if(!A)return;const{room:z}=e.getTelemetry(),I=e.getToggles();u.classList.toggle("active",z==="pool_hall"||z==="filter_corridor"),f.classList.toggle("active",z==="glass_pool"),d.classList.toggle("active",z==="underwater_gallery"),h.classList.toggle("active",z==="geothermal_vault"),v.classList.toggle("active",z==="storm_conservatory"),g.classList.toggle("active",z==="cliff_dawn_pavilion"),m.classList.toggle("active",!!I.bouncedLight),m.textContent=I.bouncedLight?"● 反弹光 G":"○ 反弹光 G",p.classList.toggle("active",!!I.flashlight),p.textContent=I.flashlight?"● 手电筒 F":"○ 手电筒 F",y.classList.toggle("active",T),y.textContent=T?"■ 停止电影巡游":"▶ 自动电影巡游"};return window.setInterval(L,350),{isTouring:()=>T,stopTour:w,setVisible(z){A=z,a.style.display=z?"flex":"none",x.style.display=z?"block":"none",z&&L()},isVisible:()=>A,updateTour(z){if(!T)return;b+=z,b>=_u&&(b=_u,T=!1,L());const I=W0(b),V=vn[I],k=vn[I+1];k.ripple&&I>S&&(b-V.t)/(k.t-V.t)>.35&&(S=I,i(k.ripple[0],k.ripple[1],1.15)),t(Y3(b))}}}const X0=["old","glass","abyss","thermal","storm","dawn"],Z3=n=>{const e=X0.indexOf(n);return e===0?null:e%2?"A":"B"},J3=n=>1<<X0.indexOf(n),yf={old:(n,e)=>e<=10.65,glass:(n,e)=>e>=8.6&&n<=8.85,abyss:(n,e)=>e>=24&&n>=6.6&&e<=39.2,thermal:(n,e)=>n>20&&n<=41.8&&e>=36.9&&e<=63,storm:(n,e)=>n>=39.2&&e>=50&&e<=72.6,dawn:(n,e)=>n>38&&e>=69.9};function Xu(n,e){if(n>38&&e>=Zi(oi[4]))return"dawn";let t="old";for(const i of oi){if((i.axis==="z"?e:n)<Zi(i))break;t=i.rooms[1]}return t}function Q3(n){if(n.uniform==="uDoor")return new Jt(new D(-1.3,-.3,8.6),new D(1.3,3.6,10.65));if(n.uniform==="uDoor2")return new Jt(new D(6.6,-.3,n.centre-1.5),new D(8.85,3.7,n.centre+1.5));const e=new D,t=new D,i=n.axis,o=n.axis==="z"?"x":"z";return e[i]=n.lo-.4,t[i]=n.leaf.hinge+n.leaf.length+.1,e[o]=n.centre-n.half-.2,t[o]=n.centre+n.half+.2,e.y=-.3,t.y=n.spring+n.rise+.35,new Jt(e,t)}class ey{constructor(){se(this,"boxes",oi.map(Q3));se(this,"active",new Set);se(this,"sight",{current:"old",active:this.active,dropped:null})}update(e,t,i){const{active:o,sight:r}=this;o.clear(),r.dropped=null;const s=r.current=Xu(e.x,e.z);o.add(s);let a=null,c=1/0;return oi.forEach((l,u)=>{if(!l.rooms.includes(s))return;const f=l.rooms[0]===s?l.rooms[1]:l.rooms[0],d=this.boxes[u],h=yf[f](e.x,e.z)&&yf[s](e.x,e.z);if(!h&&!t(d)||l.opaque&&i[u]<=0)return;const g=(h?-1:Math.hypot(Math.max(d.min.x-e.x,0,e.x-d.max.x),Math.max(d.min.z-e.z,0,e.z-d.max.z)))+(i[u]>0?0:100);g<c?(a&&(r.dropped=a),a=f,c=g):r.dropped=f}),a&&o.add(a),r}}function ty(n,e=[]){const t=new Map;for(const[r,s]of Object.entries(n))s.traverse(a=>t.set(a,[r]));for(const[r,s]of e)r.traverse(a=>t.set(a,s));let i=null;const o=r=>{var s;return!i||(s=t.get(r.object))!=null&&s.includes(i)?0:1};return{enter(r){i=r==="old"?null:r},sort:(r,s)=>o(r)-o(s)||r.groupOrder-s.groupOrder||r.renderOrder-s.renderOrder||r.material.id-s.material.id||r.z-s.z||r.id-s.id}}const ny={bouncedLight:!0,flashlight:!1,sdfOcclusion:!0,landingLight:!0,holdFlashlight:!1,gateOpen:!1,reflections:!0,haze:!0,grain:!0,cameraMotion:!0,aa:!0,nativeResolution:!0};function pl(n=2){return new Promise(e=>{let t=Math.max(1,n);const i=()=>{t-=1,t<=0?e():requestAnimationFrame(i)};requestAnimationFrame(i)})}function iy(n){const e=new Uint8Array(n);let t="";const i=32768;for(let o=0;o<e.length;o+=i)t+=String.fromCharCode(...e.subarray(o,o+i));return btoa(t)}function oy(n,e){if(typeof document>"u")return null;const t=document.createElement("div");t.id="dimillian-director-hud",t.style.cssText=["position:fixed","top:12px","right:12px","z-index:99999","width:min(280px,calc(100vw - 60px));max-height:calc(100vh - 60px);overflow:auto","padding:16px","border-radius:10px","background:rgba(14,29,30,0.92)","backdrop-filter:blur(8px)","color:#eef2f7","font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace","box-shadow:0 8px 24px rgba(0,0,0,0.45)","border:1px solid rgba(255,255,255,0.12)","user-select:none"].join(";");const i=document.createElement("div");i.style.cssText="font:600 11px system-ui;color:#e1bd83;letter-spacing:.16em;margin-bottom:10px",i.textContent="余晖   /   选景";const o=document.createElement("div");o.style.cssText="margin-bottom:8px;white-space:pre-line;color:#bad5cf;";const r=document.createElement("select");r.style.cssText="width:100%;margin:4px 0 10px;padding:7px;border-radius:5px;background:#1a3436;color:#fff;border:1px solid #353f52;",r.setAttribute("aria-label","切换机位");const s={opening:"池畔夕照",underfoot:"水洼倒影",reverse_bounce:"背光廊下",doorway_approach:"维护门",filter_corridor:"过滤走廊",crt_monitors:"监控台",entrance:"旧池入口",iron_gate:"铁门前",crossing:"穿门进二号池",glass_pool:"彩绘花窗新池",waterlight:"水边倒影",iris:"花窗蓝鲸",reflected_wall:"彩光映墙",bulkhead_door:"水密青铜门",underwater_crossing:"推门入水下长廊",underwater_corridor:"月夜水下长廊",whale_dome:"深海穹顶蓝鲸",abyss_apse:"水下尽头回望",heat_lock_door:"铜铁热闸门",geothermal_crossing:"推门入红砖拱窟",geothermal_vault:"红砖地热拱窟",geothermal_underfoot:"湿砖映灯",geothermal_lookback:"拱窟回望",geothermal_niche:"石龛出水口",geothermal_aisle:"侧廊炉火",garden_gate_door:"锈铁花园门",conservatory_crossing:"推门入暴雨温室",conservatory_atrium:"暴雨玻璃温室",conservatory_dome:"仰望破穹顶",conservatory_underfoot:"雨打青石",conservatory_lookback:"温室回望",conservatory_basalt_door:"玄武岩石门",cliff_crossing:"推石门上悬崖",cliff_dawn_opening:"悬崖黎明云海",cliff_infinity_edge:"无边水镜",cliff_underfoot:"水镜近看",cliff_lookback:"水镜殿回望",cliff_colonnade:"晨光柱廊"},a={filter_corridor:"过滤走廊",glass_pool:"彩绘花窗新池",underwater_gallery:"月夜水下长廊",geothermal_vault:"红砖地热拱窟",storm_conservatory:"暴雨玻璃温室",cliff_dawn_pavilion:"悬崖黎明水镜殿"};for(const x of e){const T=document.createElement("option");T.value=x.name,T.textContent=s[x.name]??x.name,r.appendChild(T)}r.addEventListener("change",()=>{n.teleport(r.value)});const c=document.createElement("div");c.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;";const l=new Map;for(const[x,T]of[["bouncedLight","墙面映光   G"],["flashlight","手电筒   F"],["reflections","水面倒影"],["haze","薄雾"],["aa","柔化锯齿"],["grain","胶片颗粒"],["cameraMotion","随身镜头"],["nativeResolution","原始清晰度"]]){const b=document.createElement("button");b.type="button",b.style.cssText="padding:7px 9px;border-radius:5px;border:1px solid rgba(255,255,255,0.16);cursor:pointer;font:12px system-ui;text-align:left;",b.addEventListener("click",()=>{const S=n.getToggles()[x];n.setToggle(x,!S),y()}),b.dataset.label=T,l.set(x,b),c.appendChild(b)}const u=document.createElement("div");u.style.cssText="display:flex;align-items:center;gap:6px;margin-bottom:8px;";const f=document.createElement("span");f.textContent="亮度 +0.00";const d=document.createElement("input");d.type="range",d.min="-1.5",d.max="1.5",d.step="0.05",d.value="0",d.style.cssText="accent-color:#e3c189;min-width:0;flex:1",d.setAttribute("aria-label","曝光补偿"),d.addEventListener("input",()=>{const x=Number(d.value);n.setExposureBias(x),f.textContent=`亮度 ${x>=0?"+":""}${x.toFixed(2)}`}),u.append(f,d);const h=document.createElement("button");h.type="button",h.textContent="拍摄 4K 并复制机位    P",h.style.cssText="width:100%;padding:9px;border-radius:5px;border:none;background:#e5c18c;color:#142525;cursor:pointer;font:600 13px system-ui;",h.addEventListener("click",()=>{n.captureCleanPhoto({download:!0,copyPose:!0})});const v=document.createElement("div");v.textContent="WASD 移动 · 空格跳跃 · 拖拽环视 · H 隐藏面板",v.style.cssText="margin-top:6px;font-size:10px;color:#8e9ab0;";const g=document.createElement("div");g.style.cssText="position:fixed;bottom:16px;right:16px;z-index:100000;padding:7px 11px;border-radius:8px;background:rgba(15,20,28,0.9);color:#b7f0c8;font:12px ui-monospace,monospace;display:none;",t.append(i,o,r,c,u,h,v),document.body.append(t,g);let m=!0,p=null;const y=()=>{if(!m)return;const x=n.getTelemetry(),T=n.getToggles(),b=n.getExposureBias();d.value=String(b),f.textContent=`亮度 ${b>=0?"+":""}${b.toFixed(2)}`;const S=a[x.room]??"残破夕阳老池";o.textContent=`${S}  ·  ${x.renderWidth} × ${x.renderHeight}  ·  ${x.footstepCount} 步`;for(const[A,w]of l){const M=!!T[A];w.textContent=`${M?"●":"○"} ${w.dataset.label}`,w.setAttribute("aria-pressed",String(M)),w.style.background=M?"rgba(93,178,155,0.22)":"rgba(255,255,255,0.06)",w.style.color=M?"#d5ffe3":"#9aa4b5"}},_=window.setInterval(y,400);return t.addEventListener("remove",()=>window.clearInterval(_)),y(),{setVisible(x){m=x,t.style.display=x?"block":"none",x&&y()},select:x=>{r.value=x},isVisible:()=>m,flashToast(x){g.textContent=x,g.style.display="block",p!==null&&window.clearTimeout(p),p=window.setTimeout(()=>{g.style.display="none"},2200)},refresh:y}}function ry(n){var u;const e=new Map;for(const f of n.views)e.set(f.name,f);const t={...ny},{hooks:i}=n;let o=0,r=null,s=null;const a=(f,d)=>(t[f]=!!d,i.onToggle(f,t[f]),i.renderNow(),s==null||s.refresh(),t[f]),c={version:"2.0.0",listViews:()=>n.views.map(f=>f.name),getViewSpecs:()=>n.views.map(f=>({...f,pose:{...f.pose}})),async teleport(f){const d=e.get(f);if(!d)throw new Error(`[dimillian-probe] Unknown view: "${f}". Available: ${[...e.keys()].join(", ")}`);i.applyPose(d.pose,d.fov),s==null||s.select(d.name),i.renderNow(),await pl(2),s==null||s.refresh()},async setPose(f){i.applyPose(f,f.fov??65),i.renderNow(),await pl(2)},listThresholds:()=>n.thresholds.map(f=>({...f})),setToggle:a,getToggles:()=>({...t}),setFixedExposure(f){i.onFixedExposure(f),i.renderNow()},setExposureBias(f){var d;o=Number(f)||0,(d=i.onExposureBias)==null||d.call(i,o),i.renderNow()},getExposureBias:()=>o,freezeDeterministic(f){var d;f?(r??(r={grain:t.grain,cameraMotion:t.cameraMotion}),t.grain=t.cameraMotion=!1):r&&(Object.assign(t,r),r=null),i.onToggle("grain",t.grain),i.onToggle("cameraMotion",t.cameraMotion),i.onDeterministic(f),f&&(s==null||s.setVisible(!1),(d=i.onHudVisible)==null||d.call(i,!1)),i.renderNow()},setHudVisible(f){var d;s==null||s.setVisible(f),(d=i.onHudVisible)==null||d.call(i,f)},triggerRipple:i.triggerRipple,stepFilm:i.stepFilm,async captureCleanPhoto({download:f=!1,copyPose:d=!1,prefix:h="dimillian"}={}){var S,A,w,M,C,L,z,I,V;const v=(s==null?void 0:s.isVisible())??!1,g=((S=i.isHudVisible)==null?void 0:S.call(i))??!1;s==null||s.setVisible(!1),(A=i.onHudVisible)==null||A.call(i,!1);const m=((w=i.getCanvas)==null?void 0:w.call(i))??(typeof document<"u"?document.querySelector("canvas"):null);if(!m)throw v&&(s==null||s.setVisible(!0)),g&&((M=i.onHudVisible)==null||M.call(i,!0)),new Error("[dimillian-probe] captureCleanPhoto: 未找到渲染 canvas");let p,y;try{(C=i.photoSize)==null||C.call(i,!0),i.renderNow(),p=m.toDataURL("image/png"),y=c.getTelemetry()}finally{(L=i.photoSize)==null||L.call(i,!1),i.renderNow(),v&&(s==null||s.setVisible(!0)),g&&((z=i.onHudVisible)==null||z.call(i,!0))}const _=((I=i.readCamera)==null?void 0:I.call(i))??y.pose,x=`${h}_${y.room}_${y.renderWidth}x${y.renderHeight}.png`,T={filename:x,width:y.renderWidth,height:y.renderHeight,room:y.room,pose:_,toggles:{...t},exposureBias:o,dataUrl:p};if(f&&typeof document<"u"){const k=document.createElement("a");k.href=p,k.download=x,k.click()}let b=!1;if(d&&typeof navigator<"u"&&((V=navigator.clipboard)!=null&&V.writeText)){const k=JSON.stringify({room:y.room,pose:_,exposureBias:o,toggles:t});try{await navigator.clipboard.writeText(k),b=!0}catch(Y){console.warn("Clipboard unavailable",Y)}}return f&&(s==null||s.flashToast(`已导出 ${x}${b?" · 机位已复制":""}`)),T},async recordAudio(f=6e3){var p;const d=await((p=i.getAudioStream)==null?void 0:p.call(i));if(!d)throw new Error("[dimillian-probe] hooks.getAudioStream 未提供 Web Audio MediaStream");if(typeof MediaRecorder>"u")throw new Error("[dimillian-probe] 当前浏览器不支持 MediaRecorder");const h=MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?"audio/webm;codecs=opus":"audio/webm",v=[],g=new MediaRecorder(d,{mimeType:h}),m=new Promise((y,_)=>{g.ondataavailable=x=>{x.data&&x.data.size>0&&v.push(x.data)},g.onerror=x=>_(x),g.onstop=async()=>{const T=await new Blob(v,{type:h}).arrayBuffer();y({mimeType:h,durationMs:f,base64:iy(T)})}});return g.start(),await new Promise(y=>setTimeout(y,f)),g.stop(),m},isReady:()=>{var f;return((f=i.isReady)==null?void 0:f.call(i))??!0},async waitReady(f=15e3){const d=performance.now();for(;performance.now()-d<f;){if(!i.isReady||i.isReady())return await pl(2),!0;await new Promise(h=>setTimeout(h,50))}return!1},getTelemetry(){const{room:f,pose:d}=i.readPose(),h=i.readRendererStats();return{room:f,pose:d,renderWidth:h.renderWidth,renderHeight:h.renderHeight,dpr:h.dpr,drawCalls:h.drawCalls,triangles:h.triangles,geometries:h.geometries,textures:h.textures,workerQueue:h.workerQueue,workerDiscards:h.workerDiscards,footstepCount:h.footstepCount??0,grounded:h.grounded??!0}}},l=globalThis;if(l.__DIMILLIAN__=c,n.enableHud!==!1&&(s=oy(c,n.views),s==null||s.setVisible(!1)),(u=l.location)!=null&&u.search){const f=new URLSearchParams(l.location.search),d=f.get("start");d&&e.has(d)&&c.teleport(d),f.get("deterministic")==="1"&&c.freezeDeterministic(!0),f.get("hud")==="1"&&f.get("deterministic")!=="1"&&(s==null||s.setVisible(!0))}return n.bindHotkeys!==!1&&l.addEventListener&&l.addEventListener("keydown",f=>{var v;const d=f;if(d.repeat||d.metaKey||d.ctrlKey||d.altKey)return;const h=d.key.toLowerCase();h==="g"?a("bouncedLight",!t.bouncedLight):h==="f"?a("flashlight",!t.flashlight):h==="h"?i.onHudVisible?(i.onHudVisible(!(((v=i.isHudVisible)==null?void 0:v.call(i))??(s==null?void 0:s.isVisible())??!1)),s==null||s.setVisible(!1)):s&&s.setVisible(!s.isVisible()):h==="p"&&c.captureCleanPhoto({download:!0,copyPose:!0})}),c}const _t=.22,_f=2.05,K0=1.65,bu=K0+.06,Ii=.2,sy=3.5,bf=10,wf=.09,ml=.98,Hs=5.7,Mf=.15/2,Oo=(n,e,t)=>Math.max(e,Math.min(t,n)),j0=(n,e)=>n>38&&e>=Vi,Y0=(n,e)=>n>=Go&&e>46&&e<Vi;function $0(n,e=0){return j0(n,e)?"cliff_dawn_pavilion":Y0(n,e)?"storm_conservatory":e>=bo&&n>=nc?"geothermal_vault":e>=Vu?n>=nc?"underwater_gallery":"glass_pool":n<Hs?"pool_hall":"filter_corridor"}function ay(n){if(n<=Hs-1.35/2)return 0;if(n>=Hs+1.35/2)return 1;const t=(n-Hs)/1.35,i=1.26,o=1.5*(1-1/i),r=(.5-Math.abs(t))/o;if(r>=1)return .5+i*t;const s=i*o*r*r*(1-r/3);return t<0?s:1-s}function Ku(n,e){return Math.abs(n)>3.2||Math.abs(e)>6.5?0:n<=-1.8&&e>=4.1?(-1.45+4.1/13)*(6.5-e)/2.4:-1.45+e/13}function cy(n,e){return((n+.25)/2.42)**2+((e-3.15)/1.7)**2<1||((n-1.05)/1.8)**2+((e+4.35)/1.42)**2<1||((n-10.5)/3.95)**2+(e/.72)**2<1}function vl(n,e){if(j0(n,e))return"travertine";if(Y0(n,e))return"wet_slate";if(e>=bo&&n>=Ae.x0){const t=Math.abs(n-Tt.cx),{drain:i}=Tt;return e>Tt.z0&&t>i.x0-.03&&t<i.x1+.03?"grate":"wet_brick"}return e>=Ft.z0&&n>=Ae.x0?"basalt":e>=Ft.z0?"porcelain":Math.abs(e)<=.74&&(n>=6.05&&n<=6.5||n>=13.3&&n<=13.8)?"grate":cy(n,e)?"water":Ku(n,e)<0?"tile":n<Hs?"gravel":"concrete"}const Z0=[[-3.2,3.2,-6.5,-6.5],[-1.8,3.2,6.5,6.5],[-3.2,-3.2,-6.5,6.5],[3.2,3.2,-6.5,6.5]],un=[[-7,-Ft.x,Ft.z0,Ft.z1],[Ft.x,15.4,Ft.z0,Ft.z1],[-7,-7,Ft.z1,33.6],[Ae.x0,Ae.x1,Ft.z1,Ae.z-Ae.halfZ],[Ae.x0,Ae.x1,Ae.z+Ae.halfZ,37.7],[Ae.x1,35.7,24.7,24.7],[Ae.x1,bt.centre-bt.house.half,37.7,37.7],[bt.centre+bt.house.half,35.7,37.7,37.7],[35.7,35.7,24.7,37.7],[11.2,32.2,27.9,34.5],[-4.35,4.35,12.55,30.75],[4.35,4.69,14.53,15.27],[-4.69,-4.35,27.93,28.67],[4.49,5.09,33.19,33.61],[-5.09,-4.49,33.19,33.61],[-1.8-Mf,-1.8+Mf,4.1,6.5],[5.5,5.9,-9,-.7],[5.5,5.9,.7,9],[5.9,7.2,.74,.82],[5.9,15.4,-1.7,-1],[5.9,15.4,1,1.7],[4.315,5.5,-7.965,-5.235],[4.315,5.5,5.235,7.965]];for(const n of[-4.7,-4.02])un.push([n-.265,n+.265,1.072,1.488]);for(const n of[-8,-5,-1.4,1.4,5,8])un.push([3.34,3.66,n-.16,n+.16]);for(const n of[-3.25,3.25])un.push([5.3,5.5,n-1.25,n+1.25]);for(const n of[-2.4,-1.2,0,1.2,2.4])un.push([n-.24,n+.24,-7.15,-6.57]);for(const[n,e]of[[-3.2,-4.6],[3.2,-4.6],[3.2,4.6]])un.push([n-.2,n+.2,e-.28,e+.28]);for(const n of[7.6,9.9,12.2])for(const e of[-1,1]){const t=1.24*e;un.push([n,n,t,t,.45]),un.push([n+.49,n+.83,e*.75,e*.75])}for(const n of[-1,1]){for(let e=0;e<=5;e++){const t=9.6+4.8*e;un.push([6.73*n,6.73*n,t,t,.36])}for(let e=0;e<=7;e++){const t=Ae.x1+4*e;un.push([t,t,Ae.z+n*6.32,Ae.z+n*6.32,.25])}}{const{centre:n,half:e,lo:t,hi:i}=bt,o=bt.house.half,{lock:r,x0:s,x1:a,z0:c,z1:l,cx:u,pier:f,pool:d,niche:h,bowl:v}=Tt;un.push([n-o,n-e,t,i],[n+e,n+o,t,i],[r.x0,r.x0,r.z0,r.z1],[r.x1,r.x1,r.z0,r.z1],[s,r.x0,c,c],[r.x1,a,c,c],[s,s,c,l],[s,a,l,l],[a,a,c,xn.centre-xn.half],[a,a,xn.centre+xn.half,l],[d.x0,d.x1,d.z0,d.z1],[u,u,v.z,v.z,v.r+.1],[u-h.half-.6,u+h.half+.6,l-.2,l]);for(const[g,m]of Tt.strips)for(const p of[-1,1]){const y=u+p*(f.inner-.05),_=u+p*(f.outer+.05);un.push([Math.min(y,_),Math.max(y,_),g-.05,m+.05])}}{const{lo:n,hi:e,centre:t,half:i}=xn,{x0:o,x1:r,z0:s,z1:a,pool:c}=Nt,l=.34;un.push([n,e,s,t-i],[n,e,t+i,a],[o,r,s,s],[r,r,s,a],[c.x0-l,c.x1+l,c.z0-l,c.z1+l]);for(const[u,,f]of qn)un.push([u,u,f,f,.33])}{const{lo:n,hi:e,centre:t,half:i}=mi,{x0:o,x1:r,z1:s,cx:a,pool:c,jetty:l,piers:u,pierHalf:f,pierZ:d,pilasterZ:h}=Kt;un.push([o-1,t-i,n,e],[t+i,r+1,n,e],[o-1,o,e,s],[r,r+1,e,s],[o-1,a-l.half,c.z0,s],[a+l.half,r+1,c.z0,s],[a-l.half,a+l.half,l.end,s]);for(const v of u)un.push([v-f,v+f,...d],[v-f,v+f,e,h])}const ly=[...Z0,...un];function gl({x:n,y:e,z:t}){return e>=bu&&Z0.some(([i,o,r,s])=>Math.hypot(n-Oo(n,i,o),t-Oo(t,r,s))<_t)?bu:K0+Ku(n,t)}const Ds=(n,e)=>n.spring+n.rise*Math.sqrt(1-Math.min(1,(Math.abs(e-n.centre)+_t)/n.half)**2)-Ii;function uy(n,e){if(n>38&&e>mi.lo-_t)return e<=mi.hi+_t?Ds(mi,n):Kx(n,e,_t)-Ii;if(n>xn.lo-_t&&e>46)return n<=xn.hi+_t?Ds(xn,e):kx(n,e,_t)-Ii;if(e>bt.lo-_t&&n>Ae.x1+_t&&(e>bt.house.back||Math.abs(n-bt.centre)<bt.house.half))return e<=bt.hi+_t?Ds(bt,n):Cx(n,e,_t)-Ii;if(e>Ft.z0-_t){if(e<=Ft.z1+_t)return Ds(oi[0],n);if(n>=Ae.x0-_t&&n<=Ae.x1+_t)return Ds(oi[1],e);if(n>Ae.x1+_t){const t=Math.min(6.5,Math.abs(e-Ae.z)+_t);return 1.05+Math.sqrt(Math.max(0,6.5*6.5-t*t))-Ii}return 7.72-Ii}return n>=5.9?2.33-Ii:n>=5.46-_t&&Math.abs(e)<=.81+_t?2.35-Ii:(n>=3.235-_t?2.65:6.2-1.6*(n/5.5)**2)-Ii}function hy(n,e,t){const i=n.y>=bu?un:ly,o=n.z>=Vu,r=o&&n.x>=nc,s=r&&n.z>=bt.lo&&(n.z>bo||Math.abs(n.x-bt.centre)<bt.half),a=s&&(n.x>Go||Math.abs(n.z-xn.centre)<xn.half||n.z>Tt.z1);let c=Oo(n.x+e,(o?-7:-5.5)+_t,(a?Kt.x1:s?Tt.x1:o?35.7:14.25)-_t),l=Oo(n.z+t,-9+_t,(a?Kt.z1:s?Tt.z1:r?37.7:33.6)-_t);for(let f=0;f<3;f++){let d=!1;for(const[h,v,g,m,p=0]of i){const y=c-Oo(c,h,v),_=l-Oo(l,g,m),x=y*y+_*_,T=_t+p;if(x>=T*T||x===0)continue;const b=T/Math.sqrt(x)-1;c+=y*b,l+=_*b,d=!0}for(const h of oi){const{axis:v,centre:g,leaf:m,touch:p}=h,y=v==="z"?l:c,_=(v==="z"?c:l)-g;if(y<=p.from||y>=p.to||Math.abs(_)>=p.aside)continue;const x=os(h,c,l),T=_t+m.skin;for(const b of[-1,1]){const S=-b*Math.cos(x),A=Math.sin(x),w=(v==="z"?c:l)-g-m.offset*b,M=(v==="z"?l:c)-m.hinge,C=Oo(w*S+M*A,0,m.length),L=w-S*C,z=M-A*C,I=Math.hypot(L,z);if(I>0&&I<T){const V=T/I-1;c+=(v==="z"?L:z)*V,l+=(v==="z"?z:L)*V,d=!0}}}if(!d)break}const u=Math.hypot(c-n.x,l-n.z);return u<1e-5?0:(n.x=c,n.z=l,u)}class fy{constructor(e){se(this,"pose");se(this,"footstepCount",0);se(this,"grounded",!0);se(this,"vy",0);se(this,"jumpBuffer",0);se(this,"coyote",0);se(this,"landingSpeed",0);se(this,"landingAge",0);se(this,"stride",0);se(this,"gait",0);se(this,"impact",0);this.pose={...e}}setPose(e){this.pose={...e},this.grounded=!0,this.vy=this.jumpBuffer=this.coyote=0,this.landingSpeed=this.landingAge=0,this.stride=this.gait=this.impact=0}freeze(){this.grounded||(this.pose.y=gl(this.pose)),this.setPose(this.pose)}requestJump(){this.jumpBuffer=wf}update(e,t,i){if(e<=0)return;const o=Number(t.has("KeyW"))-Number(t.has("KeyS")),r=Number(t.has("KeyD"))-Number(t.has("KeyA")),s=Math.hypot(o,r),{yaw:a}=this.pose,c=Math.sin(a),l=Math.cos(a),u=Math.ceil(e*120),f=e/u,d=s?_f*f/s:0,h=(r*l-o*c)*d,v=(-o*l-r*c)*d;for(let g=0;g<u;g++){this.landingAge+=f,this.jumpBuffer>0&&(this.grounded||this.coyote>0)&&(this.vy=sy,this.grounded=!1,this.jumpBuffer=this.coyote=this.landingSpeed=0),this.jumpBuffer=Math.max(0,this.jumpBuffer-f);const m=s?hy(this.pose,h,v):0;if(this.grounded&&m){const p=gl(this.pose);this.pose.y-p>.07?(this.grounded=!1,this.coyote=wf):this.pose.y=p}this.grounded?this.walk(f,m,i):(this.stride=this.gait=this.impact=0,this.airborne(f,i))}}airborne(e,t){const i=this.pose,o=gl(i),r=uy(i.x,i.z);this.coyote=Math.max(0,this.coyote-e),i.y+=(this.vy-bf*e*.5)*e,this.vy-=bf*e,i.y>=r&&(i.y=r,this.vy=Math.min(this.vy,0)),i.y<=o&&(i.y=o,this.grounded=!0,this.landingSpeed=Math.max(0,-this.vy),this.landingAge=this.vy=this.coyote=0,this.footstepCount++,t.landing(vl(i.x,i.z),this.landingSpeed))}walk(e,t,i){this.impact*=Math.exp(-21*e),this.stride+=t,this.stride>=ml&&(this.stride-=ml,this.footstepCount++,this.impact=1,i.footstep(vl(this.pose.x,this.pose.z),this.footstepCount%2?-1:1));const o=Math.min(1,t/(_f*e)),r=this.gait;this.gait+=(o-this.gait)*(1-Math.exp(-14*e)),r>=.18&&this.gait<.18&&i.scuff(vl(this.pose.x,this.pose.z),this.footstepCount%2?1:-1)}cameraPose(e,t){const i=this.pose;if(!t||!this.grounded)return{...i};const o=this.landingSpeed*.019*Math.sin(24*this.landingAge)*Math.exp(-12*this.landingAge),r=Math.PI*(this.footstepCount%2+this.stride/ml),s=this.gait*Math.cos(r),a=-this.gait*Math.cos(r*2),c=Math.sin(e*1.55)*(1-this.gait);return{x:i.x+.016*Math.cos(i.yaw)*s,z:i.z-.016*Math.sin(i.yaw)*s,y:i.y+.016*a-.006*this.impact+.003*c-o,yaw:i.yaw+.0018*s,pitch:i.pitch+.0024*a-.0018*this.impact+6e-4*c-.24*o}}}function dy(n,e,t){const i=n.sampleRate,o=n.createBuffer(2,Math.ceil(e*i),i);for(let r=0;r<2;r++){const s=o.getChannelData(r),a=Math.floor(t[1]*i/1e3);let c=0,l=0;for(let f=a;f<s.length;f++){const d=f/s.length,h=Math.random()*2-1;c+=(h-c)*(.35-.28*d);const v=Math.min(1,(f-a)/a)*Math.exp(-6.908*d);s[f]=(c+h*.17*(1-d))*v,l+=s[f]*s[f]}const u=.85/Math.sqrt(l);for(let f=a;f<s.length;f++)s[f]*=u;t.forEach((f,d)=>{const h=(d+r)%2,v=Math.round((f+h*.52)*i/1e3);s[v]+=(h?.29:.4)*Math.exp(-.28*d)})}return o}function py(n,e){const t=n.context,i=t.createConvolver();i.normalize=!1,i.buffer=e;const o=t.createGain();return o.gain.value=0,i.connect(o).connect(n),{input:i,gain:o.gain,wet:o}}function my(n){const e=n.createBuffer(1,Math.round(n.sampleRate*4.73),n.sampleRate),t=e.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;return e}function Ir(n,e,t,i){const o=e.createOscillator(),r=e.createGain();o.frequency.value=t,r.gain.value=i,o.connect(r).connect(n),o.start()}function yt(n,e,t,i,o,r){const s=n.context,a=s.createBufferSource();a.buffer=e,a.loop=!0;const c=s.createBiquadFilter();c.type="bandpass",c.frequency.value=t,c.Q.value=i;const l=s.createGain();l.gain.value=o,Ir(c.frequency,s,r,t*.12),Ir(l.gain,s,r*1.69,o*.17),a.connect(c).connect(l).connect(n),a.start(0,Math.random()*e.duration)}function Mn(n,e,t,i,o){const r=n.context,s=r.createBiquadFilter();s.frequency.value=o;const a=r.createStereoPanner();a.pan.value=t;const c=r.createGain();c.gain.value=i,s.connect(a).connect(c).connect(n);const l=r.currentTime+.004;return(u,f,d,h,v,g)=>{const m=l+u,p=r.createGain();p.connect(s),p.gain.setValueAtTime(0,m),p.gain.linearRampToValueAtTime(h,m+(g?.003:.0015)),p.gain.exponentialRampToValueAtTime(h*.001,m+v);let y;if(g){const _=r.createBufferSource();_.buffer=e;const x=r.createBiquadFilter();x.type="bandpass",x.Q.value=g,_.connect(x).connect(p),_.start(m,Math.random()*(e.duration-v)),_.stop(m+v),y=x.frequency}else{const _=r.createOscillator();_.connect(p),_.start(m),_.stop(m+v),y=_.frequency}y.setValueAtTime(f,m),y.exponentialRampToValueAtTime(d,m+v*.48)}}const xl=[{name:"hall",rt60:2.55,taps:[17,29,42,58,81,113],level:.49,glide:.035,near:(n,e)=>e<14&&n<9},{name:"corridor",rt60:.65,taps:[4,7,11,16,22,31],level:.28,glide:.035,narrow:!0,near:(n,e)=>e<5.4&&n>-2.3},{name:"vault",rt60:4.24,taps:[23,39,53,74,105,139,177],level:.59,glide:.065,near:(n,e)=>e>5.4&&n<15.4},{name:"abyss",rt60:5.2,taps:[31,47,67,93,127,169,211],level:.64,glide:.075,near:(n,e)=>e>22&&n>2.5&&e<45.6},{name:"thermal",rt60:3.4,taps:[9,15,22,33,47,64,88],level:.56,glide:.07,near:(n,e)=>n>25.7&&n<48.1&&e>29.6&&e<68.4},{name:"storm",rt60:3.9,taps:[19,31,44,61,83,109,143],level:.55,glide:.07,near:(n,e)=>n>32&&e>50.4&&e<78.9},{name:"dawn",rt60:1.15,taps:[7,13,21,29,38],level:.3,glide:.06,near:(n,e)=>n>38&&e>62.8}],Sf=1e-4,vy=1.5,Tf=2;class gy{constructor(e,t,i){se(this,"live",new Map);se(this,"responses",new Map);se(this,"sends",{});this.ctx=e,this.dry=t,this.output=i}get running(){return[...this.live.keys()]}input(e){var t;return(t=this.live.get(e))==null?void 0:t.verb.input}feed(e,t){var i;((i=this.sends)[e]??(i[e]=[])).push(t)}start(...e){for(const t of e)this.plug(xl.find(i=>i.name===t))}plug(e){const{name:t}=e;let i=this.responses.get(t);i||this.responses.set(t,i=dy(this.ctx,e.rt60,e.taps));const o=py(this.output(e),i);for(const r of[this.dry,...this.sends[t]??[]])r.connect(o.input);this.live.set(t,{verb:o,heard:this.ctx.currentTime})}unplug(e){var i,o,r,s,a;const{verb:t}=this.live.get(e);this.live.delete(e);for(const c of[this.dry,...this.sends[e]??[]])(i=c.disconnect)==null||i.call(c,t.input);(r=(o=t.input).disconnect)==null||r.call(o),(a=(s=t.wet).disconnect)==null||a.call(s)}update(e,t,i){var s;const o=this.ctx.currentTime,r=xl.filter(a=>e[a.name]>=Sf||a.near(t,i)).sort((a,c)=>e[c.name]-e[a.name]).slice(0,Tf);for(const[a,c]of this.live)e[a]>=Sf?c.heard=o:o-c.heard>vy&&!r.some(l=>l.name===a)&&this.unplug(a);for(const a of r)if(!this.live.has(a.name)){if(this.live.size>=Tf){const c=this.running.filter(l=>!r.some(u=>u.name===l));this.unplug(c.sort((l,u)=>e[l]-e[u])[0])}this.plug(a)}for(const a of xl)(s=this.live.get(a.name))==null||s.verb.gain.setTargetAtTime(a.level*Math.sqrt(e[a.name]),o,a.glide)}}function zt(n,e,t){return(e*Math.cos(n.yaw)-t*Math.sin(n.yaw))/Math.hypot(1,e,t)}function fi(n){const e=n.context,t=e.createBiquadFilter(),i=e.createGain(),o=e.createStereoPanner();return i.gain.value=0,t.connect(i).connect(o).connect(n),{input:t,position(r,s,a){const c=e.currentTime;o.pan.setTargetAtTime(r,c,.025),i.gain.setTargetAtTime(s,c,.04),t.frequency.setTargetAtTime(a,c,.04)}}}class xy{constructor(){se(this,"ctx",new AudioContext);se(this,"capture",this.ctx.createMediaStreamDestination());se(this,"noise",my(this.ctx));se(this,"bus",this.ctx.createGain());se(this,"steps",this.ctx.createGain());se(this,"drops",this.ctx.createGain());se(this,"dry",this.ctx.createBiquadFilter());se(this,"master",this.ctx.createGain());se(this,"chamber",this.ctx.createBiquadFilter());se(this,"rooms",new gy(this.ctx,this.bus,e=>e.narrow?this.chamber:this.master));se(this,"motor",fi(this.bus));se(this,"pipes",fi(this.bus));se(this,"wind",fi(this.bus));se(this,"bank");se(this,"deepHull");se(this,"glassHull");se(this,"boiler");se(this,"valves");se(this,"roofRain");se(this,"poolRain");se(this,"highWind");se(this,"door4",0);se(this,"door5",0);se(this,"nextEave",0);se(this,"nextThunder",5.5);se(this,"nextLap",0);se(this,"nextWave",0);se(this,"nextBubble",0);se(this,"nextLeak",2.2);se(this,"nextWhale",1.8);se(this,"door",0);se(this,"door2",0);se(this,"door3",0);se(this,"nextDrop",.92);se(this,"nextSnap",4.1);se(this,"lastStep",-1/0);const{ctx:e,master:t,bus:i,motor:o,noise:r}=this;this.steps.gain.value=.58,this.steps.connect(i),this.dry.type="highshelf",this.dry.frequency.value=3500,i.connect(this.dry).connect(t),this.chamber.type="peaking",this.chamber.frequency.value=245,this.chamber.Q.value=3,this.chamber.gain.value=4,this.chamber.connect(t);const s=e.createGain();s.gain.value=1.8,this.drops.connect(this.dry),this.drops.connect(s),this.rooms.feed("hall",s),this.rooms.start("hall","corridor"),t.connect(e.destination),t.connect(this.capture);const a=e.createGain();Ir(a.gain,e,.72,.062),a.connect(o.input);const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=240,c.connect(a);const l=e.createGain();l.gain.value=4.5;const u=e.createOscillator();u.frequency.value=.26,u.connect(l),u.start();for(const[f,d]of[[39,.046],[52,.084],[104,.044],[156,.028],[208,.012]]){const h=e.createOscillator(),v=f===104||f===156;h.type=v?"triangle":"sine",h.frequency.value=f,l.connect(h.detune);const g=e.createGain();g.gain.value=d,h.connect(g).connect(v?c:a),h.start()}yt(o.input,r,263,5.1,.56,.34),yt(this.pipes.input,r,210,4.2,.42,.11),yt(this.pipes.input,r,480,.92,.29,.23),yt(this.pipes.input,r,1840,.88,.038,.61),yt(this.wind.input,r,315,.65,.11,.093),yt(this.wind.input,r,1240,.83,.028,.17)}get convolvers(){return this.rooms.running}update(e){const{x:t,z:i,yaw:o}=e,r=this.ctx.currentTime,s=b0(i),a=M0(t),c=T0(t,i),l=R0(t,i),u=C0(t,i),f=c*(1-l),d=l*(1-u),h=s*a*(1-c),v=s*(1-a),g=ay(t)*(1-s),m=Math.max(0,1-g-s);if(this.rooms.update({hall:m,corridor:g,vault:v,abyss:h,thermal:f,storm:d,dawn:u},t,i),!this.bank&&i>5.4&&(this.bank=fi(this.bus),yt(this.bank.input,this.noise,590,1.24,.088,.31),yt(this.bank.input,this.noise,1420,1.82,.057,.54),yt(this.bank.input,this.noise,2680,2.15,.023,.29)),!this.deepHull&&i>22&&t>2.5){this.deepHull=fi(this.bus),this.glassHull=fi(this.bus);for(const[x,T]of[[34,.048],[68,.028],[102,.012]]){const b=this.ctx.createOscillator();b.type="sine",b.frequency.value=x;const S=this.ctx.createGain();S.gain.value=T,Ir(S.gain,this.ctx,T,T*.22),b.connect(S).connect(this.deepHull.input),b.start()}yt(this.deepHull.input,this.noise,118,1.9,.14,.08),yt(this.deepHull.input,this.noise,225,2.4,.068,.13),yt(this.glassHull.input,this.noise,430,5.5,.026,.07),yt(this.glassHull.input,this.noise,680,7.2,.014,.05)}if(this.bank){const x=w0(t,i)/Math.PI*2,T=Math.hypot(t,i-9.3),b=v+(1-s)*(.025+.3*x)/(1+.27*T*T);if(this.bank.position(.27*zt(e,-t,21.65-i),b,560+6200*b),r>=this.nextWave&&b>.04){this.nextWave=r+.54+Math.random()*1.31;const S=Math.random()<.5?4.3:-4.3,A=zt(e,S-t,Math.max(12.6,Math.min(i,30.7))-i),w=Mn(this.bus,this.noise,A*.68,b*(.57+.37*Math.random()),7200);w(0,360,630,.087,.43,.92),w(.12,1200,560,.061,.62,1.15);for(let M=0;M<7;M++){const C=590+Math.random()*1100;w(.025+Math.random()*.31,C,C*1.42,.012+Math.random()*.015,.096)}}if(this.door<=.18&&x>.18){const S=Mn(this.bus,this.noise,zt(e,-t,9.3-i)*.43,.65,4100);S(0,195,65,.16,.24),S(.03,810,370,.13,.44,2.7),S(.09,465,351,.019,.39)}this.door=x}if(this.deepHull&&this.glassHull){const x=S0(t,i)/Math.PI*2,T=Math.hypot(t-7.35,i-Ae.z),b=h+v*(.04+.34*x)/(1+.28*T*T),S=.22*zt(e,21.7-t,Ae.z-i);if(this.deepHull.position(S,.85*b,180+360*b),this.glassHull.position(-S,.72*h,1100+1800*h),this.door2<=.18&&x>.18){const A=Mn(this.bus,this.noise,zt(e,7.35-t,Ae.z-i)*.45,.72,2600);A(0,145,58,.22,.32),A(.04,1650,720,.095,.48,1.8),A(.11,290,210,.085,.42)}this.door2=x,h>.15&&r>=this.nextWhale&&(this.nextWhale=r+6.5+Math.random()*5.5,this.whaleSong(h,zt(e,23-t,Ae.z+(Math.random()-.5)*6-i)))}this.furnaceRoom(e,h,f),this.rainGarden(e,f,d,u),this.cliff(e,d,u),this.dry.gain.setTargetAtTime(-2.2*g-1.4*h-1.8*f-.8*d+.6*u,r,.035);const p=m/(1+.44*Math.hypot(t-5.7,i))+g,y=zt(e,5.7+g*4.2-t,-1.24*g-i),_=zt(e,5.7+g*6.5-t,1.24*g-i);if(this.motor.position(.52*y,.84*p,135+1410*p**2),this.pipes.position(.7*_,.9*p**1.3,310+2090*p**2),this.wind.position(.47*zt(e,-5.5-t,-i),.88*m,3200),r>=this.nextDrop&&(this.nextDrop=r+1.6+Math.random()*3.8,m>0)){const[x,T]=Math.random()<.58?[-.25,3.15]:[1.05,-4.35],b=x-t,S=T-i,A=m/(1+.11*Math.hypot(b,S)),w=Mn(this.drops,this.noise,zt(e,b,S),A,8600),M=790+390*Math.random();w(0,3700,1800,.04,.031,3.5),w(.003,M*.46,M*.71,.07,.064),w(.007,M,M*2.15,.22,.113),w(.075,M*1.55,M*2.1,.032,.057)}if(m>0&&r>=this.nextSnap&&r-this.lastStep>.25){this.nextSnap=r+7+Math.random()*9;const x=o+(Math.random()>.5?1:-1)*Math.PI/6,T=zt(e,2*Math.sin(x),2*Math.cos(x)),b=Mn(this.bus,this.noise,T,m,3350),S=1350+750*Math.random();b(0,3560,1940,.23,.027,1.1),b(0,S,S*.996,.042,.15),b(0,S*1.57,S*1.56,.036,.116),b(.049,S*1.25,S*1.21,.022,.09)}}furnaceRoom(e,t,i){const{x:o,z:r}=e,s=this.ctx.currentTime;if(!this.boiler&&o>25.7&&r>29.6&&(this.boiler=fi(this.bus),this.valves=fi(this.bus),yt(this.boiler.input,this.noise,62,1.6,.21,.11),yt(this.boiler.input,this.noise,128,3.4,.15,.37),yt(this.boiler.input,this.noise,214,4.6,.085,.52),yt(this.valves.input,this.noise,2450,6.5,.03,.23),yt(this.valves.input,this.noise,3700,8,.024,.41),yt(this.valves.input,this.noise,5600,6,.013,.68)),!this.boiler||!this.valves)return;const a=E0(o,r)/Math.PI*2,c=Math.hypot(o-bt.centre,r-bo),l=i+t*(.05+.38*a)/(1+.24*c*c),u=Math.max(45,Math.min(r+3,58)),f=zt(e,bt.centre-o,(i>.5?u:bo)-r);this.boiler.position(.42*f,.92*l,240+520*l);const d=o<bt.centre?28.1:39.3;if(this.valves.position(.55*zt(e,d-o,49.6-r),.62*l**1.25,1500+6400*l),s>=this.nextBubble&&l>.03){this.nextBubble=s+.05+Math.random()**2*.42;const h=(Math.random()-.5)*5.6,v=44.6+Math.random()*14,g=bt.centre+h-o,m=v-r,p=l/(1+.085*Math.hypot(g,m)),y=Mn(this.bus,this.noise,.7*zt(e,g,m),p*(.45+.55*Math.random()),1500),_=85+155*Math.random();y(0,_,_*(1.18+.4*Math.random()),.12,.075+.07*Math.random()),Math.random()<.35&&y(.05,_*2.6,_*4.1,.026,.05)}if(s>=this.nextLeak&&i>.2){this.nextLeak=s+3.4+Math.random()*6.5;const h=Math.random()<.5?28:39.4,v=43.6+4*Math.floor(Math.random()*4),g=h-o,m=v-r,p=Mn(this.bus,this.noise,.75*zt(e,g,m),i/(1+.16*Math.hypot(g,m)),7600),y=2400+3400*Math.random();p(0,y*.8,y,.05,.9+Math.random()*.8,7),p(.02,y*1.4,y*1.25,.022,.6,9)}if(this.door3<=.18&&a>.18){const h=Mn(this.bus,this.noise,zt(e,bt.centre-o,bo-r)*.45,.8,5200);h(0,4300,1500,.2,.95,.85),h(.03,6100,3900,.05,.5,2.6),h(.16,104,47,.24,.42),h(.21,312,228,.07,.72,5.5),h(.3,455,498,.016,.5),h(.62,176,82,.13,.3),h(.63,1240,640,.09,.12,1.4)}this.door3=a}rainGarden(e,t,i,o){const{x:r,z:s}=e,a=this.ctx.currentTime;if(!this.roofRain&&r>32&&s>50.4&&(this.roofRain=fi(this.bus),this.poolRain=fi(this.bus),yt(this.roofRain.input,this.noise,340,.9,.085,.13),yt(this.roofRain.input,this.noise,1150,.7,.11,.21),yt(this.roofRain.input,this.noise,2900,.8,.095,.37),yt(this.roofRain.input,this.noise,6100,.9,.05,.55),yt(this.poolRain.input,this.noise,720,1.3,.1,.33),yt(this.poolRain.input,this.noise,1680,1.6,.07,.47)),!this.roofRain||!this.poolRain)return;const c=P0(r,s)/Math.PI*2,l=du(r,s)/Math.PI*2,u=Math.hypot(r-Go,s-xn.centre),f=Math.hypot(r-mi.centre,s-Vi),d=i+t*(.09+.42*c)/(1+.16*u*u)+o*(.004+.16*l)/(1+.5*f*f),{hole:h}=Nt,v=t>.5?[Go-r,xn.centre-s]:o>.5?[mi.centre-r,Vi-s]:[h.x-r,h.z-s],g=zt(e,v[0],v[1]);this.roofRain.position(.22*g,.8*d,700+8200*d**1.4);const m=i/(1+.045*Math.max(0,Math.hypot(r-h.x,s-h.z)-5)**2);if(this.poolRain.position(.6*g,.62*m*(.8+.5*Ox(r,s)),900+3600*m),i>.05&&a>=this.nextEave){this.nextEave=a+.1+Math.random()**2*.9;const p=Math.random()<.5?-1:1,y=41+Math.random()*15-r,_=Nt.cz+p*Nt.nave-s,x=Mn(this.bus,this.noise,.8*zt(e,y,_),i/(1+.14*Math.hypot(y,_)),8200),T=1150+1500*Math.random();if(Math.random()<.38){for(const[b,S]of[[1,.05],[2.71,.026],[4.13,.012]])x(0,T*b,T*b*.996,S,.22);x(0,5200,3100,.05,.014,2.2)}else x(0,3600,1900,.1,.022,2.6),x(.004,T*.7,T*1.25,.085,.05)}if(i>.12&&a>=this.nextThunder&&(this.nextThunder=a+13+Math.random()*17,this.thunder(i,(Math.random()-.5)*1.1)),this.door4<=.18&&c>.18){const p=Mn(this.bus,this.noise,zt(e,Go-r,xn.centre-s)*.45,.78,5600);p(0,1850,900,.16,.05,2.2),p(.01,610,540,.05,.12);for(let y=0;y<9;y++){const _=.1+y*(.085+.02*Math.random()),x=540+46*y+60*Math.random();p(_,x,x*1.18,.05-.003*y,.1),p(_+.004,x*2.52,x*2.9,.03,.07,9)}p(.96,148,70,.12,.26),p(.97,2300,1300,.05,.16,3)}this.door4=c}thunder(e,t){const{ctx:i}=this,o=i.currentTime+.03,r=3.6+Math.random()*1.6,s=i.createBufferSource(),a=i.createBiquadFilter(),c=i.createGain(),l=i.createStereoPanner();s.buffer=this.noise,s.loop=!0,a.type="lowpass",a.Q.value=.9,a.frequency.setValueAtTime(150,o),a.frequency.exponentialRampToValueAtTime(52,o+r),l.pan.value=t*.5,c.gain.setValueAtTime(1e-4,o);let u=o+.28,f=.62*e;for(c.gain.exponentialRampToValueAtTime(Math.max(2e-4,f),u);u<o+r-.9;){const d=u+.28+Math.random()*.5;c.gain.exponentialRampToValueAtTime(Math.max(2e-4,f*.42),(u+d)/2),f*=.62+.36*Math.random(),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,f),d),u=d}c.gain.exponentialRampToValueAtTime(1e-4,o+r+.4),s.connect(a).connect(c).connect(l).connect(this.bus),s.start(o,Math.random()*1.5),s.stop(o+r+.5)}cliff(e,t,i){const{x:o,z:r}=e,s=this.ctx.currentTime;if(!this.highWind&&o>38&&r>62.8){this.highWind=fi(this.bus);const f=this.ctx.createGain();Ir(f.gain,this.ctx,.083,.34),Ir(f.gain,this.ctx,.057,.22),f.connect(this.highWind.input),yt(f,this.noise,260,1.5,.12,.071),yt(f,this.noise,620,2.2,.048,.113)}if(!this.highWind)return;const a=du(o,r)/Math.PI*2,c=Math.hypot(o-mi.centre,r-Vi),l=i+t*.16*a/(1+.5*c*c),u=Math.min(1,Math.max(0,(r-74)/10));if(this.highWind.position(.3*zt(e,.42*20,.9*20),l*(.55+.45*u),500+1500*l),i>.1&&s>=this.nextLap){this.nextLap=s+.7+Math.random()*1.9;const f=Math.random()<.5?-1:1,d=Math.min(Kt.jetty.end,Math.max(Kt.pool.z0,r+(Math.random()-.5)*6)),h=Kt.cx+f*(Kt.jetty.half+Math.random()*3)-o,v=d-r,g=Mn(this.bus,this.noise,.75*zt(e,h,v),i*(.35+.4*Math.random())/(1+.12*Math.hypot(h,v)),3600),m=420+480*Math.random();g(0,m,m*1.5,.05,.11),g(.05,900,520,.03,.26,1.4),Math.random()<.5&&g(.13,m*1.4,m*1.9,.022,.07)}if(this.door5<=.12&&a>.12){const f=Mn(this.bus,this.noise,zt(e,mi.centre-o,Vi-r)*.4,.9,900);f(0,74,52,.2,.5),f(.02,118,74,.34,1.35,1.6),f(.1,260,150,.12,1.1,2.4);for(let d=0;d<6;d++)f(.15+d*.16+.05*Math.random(),420+240*Math.random(),260,.045,.07,3);f(1.3,61,40,.17,.42)}this.door5=a}contact(e,t,i=0){this.lastStep=this.ctx.currentTime;const o=1+.05*t+(Math.random()-.5)*.14,r=Math.min(1,i/7),s=i?.6+.5*r:.85+Math.random()*.15,a=Mn(this.steps,this.noise,t*.18,s,7800);if(i?(a(0,115*o,42,.11+.14*r,.17),a(.005,310*o,92,.38,.14,.85),a(.024,580*o,190,.23,.09,1.1)):(a(0,132*o,54,.075,.055),a(.004,255*o,135,.25,.065,.9),a(.058,410*o,180,.14,.075,.84)),e==="basalt")a(.002,1180,520,.24,.072,1.5),a(.012,620*o,580*o,.045,.15),a(.058,2240,1480,.052,.068,1.4);else if(e==="wet_brick"){a(.002,960,420,.27,.085,1.2),a(.01,505*o,448*o,.034,.1),a(.052,2700,1450,.074+.05*r,.078,1.5);for(let c=0;c<4;c++){const l=1700+1900*Math.random();a(.012+Math.random()*.085,l,l*.8,.075,.018,2.6)}}else if(e==="wet_slate"){a(.001,2050,980,.3,.05,1.5),a(.007,905*o,846*o,.04,.13),a(.056,3300,1900,.07+.05*r,.06,1.6);for(let c=0;c<6;c++){const l=.03+.034*c+.02*Math.random(),u=1500+1700*Math.random();a(l,u,u*1.35,(.06+.05*r)*(1-c*.12),.03),c%2&&a(l,5200,3600,.04*(1-c*.12),.02,2.2)}}else if(e==="travertine")a(.002,1380,760,.19,.06,1.5),a(.008,640*o,612*o,.036,.11),a(.064,1950,1250,.05,.055,1.5);else if(e==="porcelain")a(.004,1620,850,.18,.074,1.8),a(.014,888*o,848*o,.033,.14),a(.071,3080,1920,.062,.082,1.16);else if(e==="water"){a(.003,2200,3800,.55+.12*r,.028+.05*r,2.4);for(let c=0;c<12;c++){const l=(c+Math.random())/12,u=750+Math.random()*1100;a(.03+l*.29,u,u*(1.24+Math.random()*.27),.066-l*.04,.048)}}else if(e==="tile"||e==="gravel"){e==="tile"?(a(0,1900,860,.39,.079,1.17),a(.006,820*o,760*o,.048,.126),a(.093,1350,2540,.17,.086,2.51)):a(.013,1760,640,.34,.11,.83);const c=12+Math.floor(Math.random()*5);for(let l=0;l<c;l++){const u=.008+.087*(l+Math.random())/c,f=1600+3600*Math.random();a(u,f,Math.max(1600,f*.92),.14+.14*Math.random(),.008+.009*Math.random(),4)}}else if(e==="grate"){a(0,2480,1160,.36,.068,1.3);for(const c of[363,625,1430])a(.004,c,c*.998,.051,.38)}else{a(.013,1070,640,.34,.19,.83);for(let c=0;c<3;c++){const l=1050+1700*Math.random();a(.02+Math.random()*.107,l,l*.65,.19,.032,1.72)}}}scuff(e,t){Mn(this.steps,this.noise,t*.18,.199526231496888,4800)(0,e==="water"?2450:1650,780,.34,.09,1.1)}whaleSong(e,t){const i=this.ctx.currentTime+.05,o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=680;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.052*e,i+.95),r.gain.exponentialRampToValueAtTime(.034*e,i+2.3),r.gain.exponentialRampToValueAtTime(1e-4,i+3.8);const s=this.ctx.createStereoPanner();s.pan.value=Math.max(-.7,Math.min(.7,t*.55)),o.connect(r).connect(s).connect(this.rooms.input("abyss")??this.bus);for(const[a,c]of[[1,1],[1.5,.38],[2,.18]]){const l=this.ctx.createOscillator();l.type="sine",l.frequency.setValueAtTime(148*a,i),l.frequency.exponentialRampToValueAtTime(228*a,i+1.35),l.frequency.exponentialRampToValueAtTime(112*a,i+3.6);const u=this.ctx.createGain();u.gain.value=c,l.connect(u).connect(o),l.start(i),l.stop(i+3.9)}}ripple(e){const t=Mn(this.bus,this.noise,Math.max(-.8,Math.min(.8,e)),.72,6400);t(0,680,1480,.14,.085),t(.018,1280,2160,.085,.12),t(.05,920,620,.062,.24,1.4)}}class yy{constructor(){se(this,"mix");se(this,"listener")}get convolvers(){var e;return((e=this.mix)==null?void 0:e.convolvers)??[]}get stream(){var e;return((e=this.mix)==null?void 0:e.capture.stream)??null}async start(){const e=this.mix??(this.mix=new xy);return this.listener&&e.update(this.listener),await e.ctx.resume(),e.capture.stream}update(e){var t;this.listener=e,(t=this.mix)==null||t.update(e)}footstep(e,t){var i;(i=this.mix)==null||i.contact(e,t)}landing(e,t){var i;(i=this.mix)==null||i.contact(e,0,t)}scuff(e,t){var i;(i=this.mix)==null||i.scuff(e,t)}ripple(e=0){var t;(t=this.mix)==null||t.ripple(e)}}async function _y(n,e){const t=new Worker(new URL(""+new URL("scatter.worker-CEtWBLZP.js",import.meta.url).href,import.meta.url),{type:"module"}),i=await new Promise((g,m)=>{t.onmessage=({data:p})=>{Trial.step(46+p.done*16e-5,"收集碎瓷、砂砾与漆片",p.done.toLocaleString()+" / 100,000"),p.data&&g(p.data)},t.onerror=p=>m(Error(p.message)),Trial.signal.addEventListener("abort",()=>m(Trial.signal.reason),{once:!0})}).finally(()=>t.terminate()),o=new rt,r=[-1,0,-.38,.48,0,-.91,.85,0,.66,-.37,0,.72,.19,1,-.03];o.setAttribute("position",new ge(r,3)),o.setIndex([0,4,1,1,4,2,2,4,3,3,4,0,0,1,2,0,2,3]),o.computeVertexNormals(),o.setAttribute("surface",new ge(Array(5).fill(Js.shard),1)),o.setAttribute("color",new ge(Array(15).fill(1),3));for(const g of["uv","uv2"])o.setAttribute(g,new ge(Array(10).fill(0),2));const s=new rt,a=[[-1,-.24],[.3,-.93],[.82,-.24],[.49,.77],[-.29,.62]],c=a.flatMap(([g,m])=>[g,1,m]).concat(a.flatMap(([g,m])=>[g*.95,0,m*.9])),l=[0,2,1,0,3,2,0,4,3];for(let g=0;g<5;g++){const m=(g+1)%5;l.push(g,m,g+5,g+5,m,m+5)}s.setAttribute("position",new ge(c,3)),s.setIndex(l);const u=s.toNonIndexed();u.computeVertexNormals(),u.setAttribute("surface",new ge(Array(l.length).fill(Js.shard),1)),u.setAttribute("color",new ge(Array(l.length*3).fill(1),3)),u.setAttribute("uv",new ge(l.flatMap((g,m)=>[u.getAttribute("normal").getY(m)>.9?1:.5,g>=5?.26:1]),2)),u.setAttribute("uv2",new ge(Array(l.length*2).fill(0),2));const f=[3156001,6379587,2368285,5851189,9734001,6850684,7427142,12103316,8746855,13814709].map(g=>new Ge(g)),d=new qt,h=[];let v=performance.now()+3;for(const g of i){const m=new e0(g[5]<4?o:u,e,g.length/8);m.name="Shards",m.layers.set(2);for(let p=0;p<g.length;p+=8){const y=g[p],_=g[p+2],x=g[p+3],T=g[p+1]<0?y<-1.8&&_>4.1?-Math.atan((1.45-4.1/13)/2.4):-Math.atan(1/13):0,b=g[p+7],S=g[p+5]<4?2e-4:.95*x*Math.sin(b)/Math.cos(T);d.position.set(y,g[p+1]+S,_),d.rotation.set(T,g[p+6],b),d.scale.set(x,g[p+4],x*(.52+.44*Math.sin(p*3.44)**2)),d.updateMatrix(),m.setMatrixAt(p/8,d.matrix),m.setColorAt(p/8,f[g[p+5]])}m.computeBoundingSphere(),n.add(m),h.push(m),performance.now()>v&&(Trial.step(62+12*h.length/i.length,"铺开池边细石",h.length+" / "+i.length),await Trial.paint(),v=performance.now()+3)}return g=>{for(const m of h)m.visible=g.distanceToSquared(m.boundingSphere.center)<9.5**2}}function by(n,e){const t=kt(8207),i=[];for(let a=0;a<5200;a++)i.push(t()*20-5.3,t()*4.5-.1,t()*16-8);const o=new rt;o.setAttribute("position",new ge(i,3));const r=new ht({uniforms:e,transparent:!0,blending:Ko,depthWrite:!1,vertexShader:`uniform float uTime,uFlash;uniform vec3 uRay,uEye;uniform mat4 uSunVP;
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
    }`}),s=new Bp(o,r);return n.add(s),s}const oa=new D(-.86,.31,-.39).normalize();function $a(n,e,t=1){const i=new mc(n,n,$i);i.compareFunction=zu,i.magFilter=i.minFilter=Fn;const o=new It(n,n,{depthTexture:i,format:dc});e.shadow.mapSize.setScalar(n);const r=new pc({side:Rt,colorWrite:!1});return{depth:i,matrix:e.shadow.matrix,draw(s,a){e.updateMatrixWorld(),e.target.updateMatrixWorld(),e.shadow.updateMatrices(e),e.shadow.camera.layers.set(t),a.overrideMaterial=r,s.setRenderTarget(o),s.render(a,e.shadow.camera),s.setRenderTarget(null),a.overrideMaterial=null}}}const wy=new D(-.17,.95,.24).normalize(),My=new D(.42,.14,.9).normalize();function Ef(n,e,t,i,o){const r=new uu;return r.target.position.set(...e),r.position.copy(r.target.position).addScaledVector(n,i),Object.assign(r.shadow.camera,{left:-t[0],right:t[0],top:t[1],bottom:-t[1],near:.5,far:i*2}),r.shadow.camera.updateProjectionMatrix(),$a(2048,r,o)}function Sy(){const n=new uu(16766106,6.6);n.position.copy(oa).multiplyScalar(29),Object.assign(n.shadow.camera,{left:-12,right:12,top:9,bottom:-9,near:.2,far:52}),n.shadow.camera.updateProjectionMatrix();const e=new uu;e.target.position.set(0,4.5,21.6),e.position.copy(e.target.position).addScaledVector(oa,35),Object.assign(e.shadow.camera,{left:-15,right:15,top:10,bottom:-10,near:1,far:61}),e.shadow.camera.updateProjectionMatrix();const t=$a(3072,e,3),i=new wm(16774884,32,18,.44,.72);i.shadow.camera.near=.05;const o=$a(4096,n),r=$a(1024,i),s=new m0,a=new D,c=new Ge,l=new D,u=new D;return{solar:o,gallery:t,storm:Ef(wy,[51.4,5,60.4],[12.5,12.5],24,4),dawn:Ef(My,[51.4,3.4,83.3],[17.5,8.5],34,5),torch:r,hit:a,tint:c,normal:l,forward:u,origin:i.position,aim(f,d,h,v){h.getWorldDirection(u),i.position.copy(h.position),i.target.position.copy(i.position).add(u),r.draw(f,d),s.set(i.position,u),s.far=i.distance;const g=s.intersectObjects(v,!1)[0];if(c.setScalar(0),g!=null&&g.face){l.copy(g.face.normal).transformDirection(g.object.matrixWorld),l.dot(u)>0&&l.negate(),a.copy(g.point).addScaledVector(l,.025);const m=g.object.geometry.getAttribute("color");c.fromBufferAttribute(m,g.face.a).multiplyScalar(Math.max(0,-l.dot(u))*3/(1+g.distance**2*.36))}}}}function Ty(n){const e=new It(2048,2048,{wrapS:wo,wrapT:wo,generateMipmaps:!0,minFilter:Si,depthBuffer:!1}),t=new ht({vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0,1);}",fragmentShader:`varying vec2 v;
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
      }`}),i=new vt(new tn(2,2),t);return i.frustumCulled=!1,n.setRenderTarget(e),n.render(i,new sa),n.setRenderTarget(null),i.geometry.dispose(),t.dispose(),e.texture}const Af=[[-2.67,-2.57,.39,.78],[-1.65,1.82,.57,.4],[-.66,4.71,.66,.35],[1.22,4.46,.58,.41],[1.93,2.48,.32,.64],[.66,1.47,.6,.27],[2.52,-3.18,.38,.55],[-.39,-4.41,.52,.36],[.83,-5.64,.67,.46]],Ey=`uniform sampler2D uCement,uCeramic,uRust,uArt,uLight,uMicro,uVideo;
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
// The hall behind the iron gate spills its glass colours over the threshold as the leaves part.
// Zero with the gate shut, so the drained pool on its own is untouched.
vec3 gateSpill(vec3 p,vec3 n){
  float open=smoothstep(.45,1.,sin(uDoor));
  if(open<=0.||p.z>9.03||p.z<3.)return vec3(0.);
  vec3 d=vec3(clamp(p.x*.5,-.8*open,.8*open),1.55,9.42)-p;
  float r2=dot(d,d),a=p.x/max(.35,9.75-p.z);
  vec3 dye=vec3(1.,.66,.40)+vec3(.42,.30,.42)*cos(6.2831853*(a*.62+vec3(.02,.36,.68)));
  return dye*open*(1.-smoothstep(.45,1.5,abs(a)))*sat(dot(n,d)*inversesqrt(r2))*1.9/(.7+r2*.62)*(1.-smoothstep(14.,36.,r2));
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
  if(pos.z>3. && !exterior)illumination+=pilot(pos,m.normal,uTime)+gateSpill(pos,m.normal);
  vec3 result=m.albedo*illumination*(1.-m.metal*.55)*m.ao;
  if(uReflect>0.&&m.spec>.01)result+=specular(m,v,lit)*m.ao;
  float alpha=kind==K_glass?.079+smoothstep(.48,.81,stain(pos.xy+pos.zy))*.18:1.;
  if(uReflect>0.&&pos.x>5.5) result+=plantBlend*filament(m,v)*2.2;
  if(abs(pos.x-14.34)<.11&&abs(pos.y-.857)<.14)result+=indicatorSpill(pos);
  if(exterior)result=mix(result,vec3(.81,.78,.71),.085*smoothstep(7.,38.,dist));
  gl_FragColor=vec4(result,alpha);
}
`,Ay=`float sat(float x){return clamp(x,0.,1.);}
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
`;function Ry(n,e,t,i){const o={uImpacts:Af.map(s=>new ft(...s)),uSun:oa,uSunDepth:t.solar.depth,uSunVP:t.solar.matrix,uTorchDepth:t.torch.depth,uTorchVP:t.torch.matrix,uEye:t.origin,uHit:t.hit,uTint:t.tint,uHitN:t.normal,uRay:t.forward,uLight:ls(e.sky,e.bounce),uMicro:Ty(n),uGridMin:e.gi.min,uSpan:e.gi.span,uDims:e.gi.dims,uGrid:e.gi.volume,uCeramic:e.ceramic,uCement:e.concrete,uRust:e.rust,uArt:i,uBounceScale:1,uReflect:0,uFlash:0,uLamp:1,uOcclusion:1,uDoor:0,uDoor2:0,uDoor3:0,uDoor4:0,uDoor5:0,uRipples:Array.from({length:8},()=>new ft(0,0,-100,0)),uTime:0,uPlanar:0,uCourt:null,uShade:null,uPlant:null,uDeepMirror:null,uDeepVP:new We,uPoolMirror:null,uPlantMirror:null,uVideo:null,uPoolVP:new We,uPlantVP:new We},r=Object.fromEntries(Object.entries(o).map(([s,a])=>[s,{value:a}]));return new ht({uniforms:r,defines:{...Mo,IMPACT_COUNT:Af.length},vertexColors:!0,side:Rt,vertexShader:Yo,fragmentShader:Ey.replace("// FINISH",Ay).replace("// DYNAMIC",cs("old")+us)})}function Cy(){const n=new vt(new ii(58,32,16),new ht({side:en,depthWrite:!1,uniforms:{sun:{value:oa}},vertexShader:`varying vec3 ray;
      void main(){ ray=position-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec3 ray;
      uniform vec3 sun;
      void main(){
        vec3 r=normalize(ray);
        float h=max(0.,dot(r,sun));
        vec3 c=mix(vec3(4.1,3.5,2.75),vec3(1.3,2.,3.02),smoothstep(.04,.74,r.y));
        c+=vec3(1.,.64,.31)*(pow(h,16.)*3.6+pow(h,480.)*9.+pow(h,14500.)*72.);
        gl_FragColor=vec4(c,1.);
      }`}));return n.renderOrder=5,n}const wu={type:Ei,minFilter:Si,generateMipmaps:!0},Rf=new es;class Py{constructor(e=1280){se(this,"slots");this.slots={A:{target:Mu(e),owner:null},B:{target:Mu(e),owner:null}}}slot(e){const t=Z3(e);if(!t)throw Error(e+" keeps its own mirrors");return this.slots[t]}}const Mu=n=>new It(n,Math.floor(n*9/16),{...wu,samples:4});function Ga(n,e,t,i,o,r,s){const{target:a}=t,c=new gn,l=new We,u=new D,f=new Fi,d=new ft,h=new ft,v=new D(1/0,1/0,1/0),g=new kn;function m(p,y,_,x,T,b){if(!x.intersectsBox(e)||_.position.y<=n||(t.owner!==s&&(T=!0),!T&&b%9!==o&&v.distanceToSquared(_.position)<.003**2&&g.angleTo(_.quaternion)<8e-4)||!T&&s!=="old"&&b%2!==o%2&&v.distanceToSquared(_.position)<.09**2&&g.angleTo(_.quaternion)<.09)return;t.owner=s,v.copy(_.position),g.copy(_.quaternion),c.position.copy(_.position),c.position.y=2*n-_.position.y,_.getWorldDirection(u),u.y=-u.y,c.up.set(0,-1,0),c.lookAt(u.add(c.position)),c.updateMatrixWorld(),c.projectionMatrix.copy(_.projectionMatrix),f.normal.set(0,1,0),f.constant=-n,f.applyMatrix4(c.matrixWorldInverse),d.set(f.normal.x,f.normal.y,f.normal.z,f.constant);const S=c.projectionMatrix.elements;S[0]*=.94,S[5]*=.94,h.set(Math.sign(d.x)/S[0],Math.sign(d.y)/S[5],-1,(1+S[10])/S[14]),d.multiplyScalar(2/d.dot(h)),S[2]=d.x,S[6]=d.y,S[10]=d.z+1,S[14]=d.w,l.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),p.setRenderTarget(a);for(const C of i)C.visible=!1;const{groups:A,boxes:w}=r,M=Object.entries(A).map(([C,L])=>[C,L,L.visible]);Rf.setFromProjectionMatrix(l);for(const[C,L,z]of M){if(!z||C===s)continue;const I=oi.findIndex(V=>V.rooms.includes(s)&&V.rooms.includes(C));(I<0||!Rf.intersectsBox(w[I]))&&(L.visible=!1)}p.render(y,c);for(const[,C,L]of M)C.visible=L;for(const C of i)C.visible=!0;p.setRenderTarget(null)}return{target:a,vp:l,draw:m}}function Dy(n,e,t,i,o,r){const s=t.uniforms,a=new Py,c=w=>{const M=[];return e.traverse(C=>{w.some(L=>C.name.startsWith(L))&&M.push(C)}),M},l=o.map(w=>{const M=Ga(w.y,w.bounds,a.slot(w.room),[w.water,...c(w.decks)],w.parity,r,w.room);w.material.uniforms[w.vp].value=M.vp;const C=new su(w.envSize,wu),L=new ru(.05,w.far??75,C);return L.position.set(...w.eye),{...w,view:M,cube:C,eye:L}}),u=w=>({target:Mu(w),owner:null}),f=e.getObjectByName("poolFloor"),d=Ga(-1.208,new Jt(new D(-3.21,-1.46,0),new D(3.21,-.94,6.51)),u(1280),[f],1,r,"old"),h=Ga(-1.785,new Jt(new D(-3.21,-2,-6.51),new D(3.21,-1.44,0)),u(640),[f],3,r,"old");s.uDeepVP.value=h.vp;const v=Ga(.006,new Jt(new D(5.89,-.02,-1.71),new D(15.41,.02,1.71)),u(1280),[e.getObjectByName("corridorFloor")],2,r,"old");s.uPoolVP.value=d.vp,s.uPlantVP.value=v.vp;const m=[["uCourt",[-.8,1.23,1.1]],["uShade",[4.15,1.53,-1.65]],["uPlant",[10,1.55,0]]].map(([w,M])=>{const C=new su(192,wu),L=new ru(.05,100,C);return L.position.set(...M),{key:w,target:C,camera:L}}),p=new gn(68,1.6,.04,105),y=[[[-4.85,3.71,-8.4],[1.05,.18,4.5]],[[.3,4.24,1.4],[-3.5,0,-.5]],[[2.87,2.78,-.46],[-.96,.22,1.06]],[[2.61,2.99,-7.71],[-2.37,.13,1.9]],[[2.45,3.34,7.78],[-.95,.53,-1.96]],[[-4.45,3.15,7.2],[.4,.76,-3.73]]],_=new It(1440,600,{type:Ei});_.scissorTest=!0;let x=0;const T=new es,b=new We;function S(){s.uReflect.value=0,i.visible=!1;for(const I of l)I.material.uniforms[I.env].value=I.material.uniforms[I.map].value=null,I.water.visible=!1;const{groups:w,sky:M,leaves:C=[]}=r,L=Object.entries(w),z=new Set(l.filter(I=>I.sealed).map(I=>I.room));for(const I of l){M.visible=I.room==="glass";for(const[V,k]of L)k.visible=I.sealed?V===I.room:!z.has(V)&&(V!=="old"||I.room==="glass");for(const[V,k]of C)V.visible=k.includes(I.room);I.eye.update(n,e),I.material.uniforms[I.env].value=I.cube.texture}M.visible=!0;for(const[I,V]of L)V.visible=!z.has(I);for(const[I]of C)I.visible=!1;for(const I of l)I.water.visible=!0;for(const I of m)s[I.key].value=null;for(const I of m)I.camera.update(n,e);for(const I of m)s[I.key].value=I.target.texture;i.visible=!0}function A(w,M,C,L){var V,k,Y;T.setFromProjectionMatrix(b.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse)),s.uReflect.value=Number(M),s.uPlanar.value=0,s.uPoolMirror.value=s.uPlantMirror.value=s.uDeepMirror.value=null;for(const G of l)G.material.uniforms[G.map].value=null;if((V=i.parent)!=null&&V.visible&&(C||L%4===0&&T.intersectsObject(i))){i.visible=!1,s.uVideo.value=null;for(let G=0;G<(C?6:1);G++){const oe=C?G:x++%6,[le,xe]=y[oe];p.position.set(...le),p.lookAt(...xe),_.viewport.set(oe%3*480,Math.floor(oe/3)*300,480,300),_.scissor.copy(_.viewport),n.setRenderTarget(_),n.render(e,p)}n.setRenderTarget(null),s.uVideo.value=_.texture,i.visible=!0}if(!M)return;const z=C||s.uFlash.value>0;(k=i.parent)!=null&&k.visible&&(d.draw(n,e,w,T,z,L),h.draw(n,e,w,T,z,L),v.draw(n,e,w,T,z,L));const I=Xu(w.position.x,w.position.z);for(const G of l){if(!((Y=G.water.parent)!=null&&Y.visible))continue;const oe=oi.find(le=>le.rooms.includes(I)&&le.rooms.includes(G.room));(G.room===I||oe&&s[oe.uniform].value>0)&&G.view.draw(n,e,w,T,z,L),G.material.uniforms[G.map].value=G.view.target.texture}s.uDeepMirror.value=h.target.texture,s.uPoolMirror.value=d.target.texture,s.uPlantMirror.value=v.target.texture,s.uPlanar.value=1}return{capture:S,draw:A,pool:a}}const Cf=/void\s+main\s*\(\s*(?:void)?\s*\)/;function J0(n){return!Cf.test(n)||!n.includes("gl_FragColor")||n.includes("shadeSurface")?n:n.replace(Cf,"void shadeSurface()")+`
void main(){
  shadeSurface();
  uvec4 bits=floatBitsToUint(gl_FragColor)&0x7f800000u;
  if(any(equal(bits,uvec4(0x7f800000u))))gl_FragColor=vec4(0.,0.,0.,1.);
}`}function yl(n){n.traverse(e=>{for(const t of[e.material??[]].flat())t instanceof ht&&(t.fragmentShader=J0(t.fragmentShader))})}const zy=`varying vec2 v;
uniform sampler2D hdr,depth,air,glow,shade;
uniform vec2 texel;
uniform float ev,haze,weight,uHallMix;
uniform vec3 uBloomTint; // lens glow of the room the camera stands in, cross-faded on the CPU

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
    // Thin ribs can miss all four quarter-res rays. Fall back to plain bilinear haze there
    // instead of dropping it, which printed dark dashes along every diagonal member.
    if(uHallMix>0.)w+=(1.-abs(d.x))*(1.-abs(d.y))*.004*uHallMix;
    sum+=w*tap.rgb;total+=w;
  }
  return sum/max(total,.0001);
}
// Depth-aware 2x2 upsample of the half-resolution contact shade.
float contactShade(float z){
  vec2 size=vec2(textureSize(shade,0)),at=v*size-.5,base=floor(at);
  float near=0.,total=0.,guide=0.;
  vec4 taps[4];
  for(int k=0;k<4;k++){
    vec2 q=base+vec2(k&1,k>>1),d=abs(q-at);
    taps[k]=texture2D(shade,(q+.5)/size);
    taps[k].w=(1.-d.x)*(1.-d.y)+.002;
    guide=max(guide,taps[k].g);
  }
  // The pass stores 1/view depth; 1-depth is proportional to it up to a constant for this lens.
  float inv=z/.035+1./110.;
  for(int k=0;k<4;k++){
    float w=taps[k].w*exp2(-40.*abs(taps[k].g-inv)/max(inv,1.e-4));
    near+=w*taps[k].r;total+=w;
  }
  return total>1.e-4?near/total:1.;
}
vec3 aces(vec3 c){
  return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
void main(){
  float z=1.-texture2D(depth,v).r;
  vec3 c=texture2D(hdr,v).rgb*contact(z);
  if(uHallMix>0.){
    // Occlusion belongs to diffuse and ambient light: leave glass, lamps and sun patches alone.
    float y=dot(c,vec3(.25,.65,.10));
    float a=contactShade(z);
    c*=mix(1.,mix(a*a*(1.5-.5*a),1.,smoothstep(.55,2.4,y)),uHallMix);
  }
  if(haze>0.)c+=inscattering(z);
  c+=texture2D(glow,v).rgb*uBloomTint;
  c*=exp2(ev)*.92*(1.-.74*dot(v-.5,v-.5));
  c=aces(c);
  c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,.80);
  c+=vec3(.003,.005,.008)*exp(-c*15.);
  gl_FragColor=vec4(weight*pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
}
`,Ly=`varying vec2 v;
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
`,Iy=`varying vec2 v;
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
`,Fy=`varying vec2 v;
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
`,Ny=`varying vec2 v;
uniform highp sampler2DShadow sunDepth,torchDepth,galleryDepth;
uniform mat4 gallery;
uniform vec3 uEye;
uniform sampler2D depth;
uniform mat4 invProjection,world,solar,torch;
uniform float flash,time;
uniform vec3 beam,sun;
#ifdef ROOM_STORM
uniform highp sampler2DShadow stormKeyDepth;
uniform mat4 stormKeyVP;
#endif
#ifdef ROOM_DAWN
uniform highp sampler2DShadow dawnKeyDepth;
uniform mat4 dawnKeyVP;
#endif
uniform int uRoomMask; // bit k: room k+1 can appear in this frame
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
  vec3 industrial=vec3(0.), stained=vec3(0.), abyssMoon=vec3(0.), abyssAmber=vec3(0.), heat=vec3(0.), cold=vec3(0.);
  float gold=0.;
  // Stratify along each ray. Use a different offset per stratum to avoid sheets.
  float j=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  for(int i=0;i<40;i++){
    float d=(float(i)+fract(j+float(i)*.618034))*stride;
    vec3 q=eye+ray*d;
    #ifdef ROOM_OLD
    if((uRoomMask&1)!=0){
    if(abs(q.x)<5.5&&abs(q.z)<9.)
      shine+=texture(sunDepth,(solar*vec4(q,1.)).xyz);
    if(q.x>5.9&&q.x<15.4&&abs(q.z)<1.7&&q.y<2.944){
      float lamp=clamp(floor((q.x-7.3)/3.1+.5),0.,2.);
      vec3 r=q-vec3(7.3+lamp*3.1,2.944,0.);
      float intensity=smoothstep(.66,.96,-r.y/max(length(r),.001))/(1.+dot(r,r));
      vec3 hue=lamp==1.?vec3(1.,.59,.26):vec3(.45,.81,1.);
      industrial+=hue*intensity*(lamp==0.?.78:1.);
    }
    }
    #endif
    #ifdef ROOM_GLASS
    if((uRoomMask&2)!=0 && q.z>9.6 && q.z<33.6 && abs(q.x)<7. && q.y<7.52 && q.y>0.){
      vec3 dye=softShaft(q,sun,3.9,.03);
      if(dot(dye,vec3(1.))>.001){
        // Dust hangs in slow veils, so the beams breathe instead of filling the room evenly.
        float veil=textureLod(uMicro,q.zy*.034+q.x*.021+vec2(.0011,.0019)*time,3.).r;
        stained+=dye*texture(galleryDepth,(gallery*vec4(q,1.)).xyz)*smoothstep(.26,.72,veil)*1.45;
      }
    }
    #endif
    #ifdef ROOM_ABYSS
    if((uRoomMask&4)!=0 && q.x>7.7 && q.x<35.7 && abs(q.z-31.2)<6.5 && q.y>0. && q.y<7.55){
      vec3 hit;
      float pane=moonPane(q,hit);
      if(pane>.01)abyssMoon+=moonCol*pane*(.10+2.6*seaBeam(hit*1.9,time));
      float bayX=clamp(floor((q.x-7.7)/4.),0.,q.z<31.2?6.:5.)*4.+9.7;
      float sideZ=q.z<31.2?24.86:37.54;
      vec3 ad=q-vec3(bayX,.48,sideZ);
      abyssAmber+=vec3(1.,.45,.11)/(.34+dot(ad,ad)*2.2);
    }
    #endif
    #ifdef ROOM_THERMAL
    float dx=q.x-33.7,ad=abs(dx);
    if((uRoomMask&8)!=0 && q.z>38. && q.z<62.6 && q.y>-.1 && q.y<7.2 && ad<(q.z<40.6?1.4:6.)){
      // Steam hangs in slow banks: thick over the water, thinning towards the crown.
      float bank=textureLod(uMicro,vec2(q.x*.043+q.z*.031,q.y*.040-time*.0085)+q.z*.017,3.).r*.65
        +textureLod(uMicro,vec2(q.z*.071-time*.004,q.y*.09-time*.017+q.x*.05),2.).g*.35;
      float body=smoothstep(.34,.70,bank)*(.35+1.15*exp(-max(0.,q.y)*.62));
      // Nearest of the ten cage lamps; the piers keep it out of the aisles.
      vec3 r=q-vec3(33.7+(dx<0.?-4.16:4.16),.86,41.6+4.*clamp(floor((q.z-41.6)*.25+.5),0.,4.));
      float open=q.z<40.6?0.:1.-smoothstep(4.2,4.6,ad);
      heat+=vec3(1.,.43,.115)*(open*(.30+body)/(.20+dot(r,r)*1.35));
      // Cold daylight slides off three louvres under the side vaults, between the piers.
      float k=clamp(floor((q.z-45.6)*.25),0.,2.),side=k==1.?1.:-1.;
      vec3 s=vec3(6.-side*dx,4.30-q.y,q.z-47.6-4.*k);
      float along=dot(s.xy,vec2(.78,.626)),across=dot(s.xy,vec2(-.626,.78)),wide=.20+.105*along;
      heat+=vec3(.52,.74,1.)*(step(0.,along)*exp(-across*across/(wide*wide))*(1.-smoothstep(.45,.80+.10*along,abs(s.z)))*exp(-along*.20)*(.18+1.25*body)*.95);
      // A breath of green above the springs, and the grey of the steam itself.
      float pool=(1.-smoothstep(2.9,3.6,ad))*(1.-smoothstep(7.,7.8,abs(q.z-51.6)));
      heat+=body*(vec3(.020,.115,.066)*pool*exp(-max(0.,q.y)*2.1)+vec3(.055,.036,.026)*(q.z<40.6?.4:1.));
    }
    #endif
    #ifdef ROOM_STORM
    if((uRoomMask&16)!=0 && q.x>40.4 && q.x<62.4 && q.z>50.4 && q.z<70.4 && q.y>-.06 && q.y<14.2){
      // Rain hangs in the shaft like a curtain that keeps falling; drip mist crawls over the paving.
      float curtain=textureLod(uMicro,vec2(q.x*.13+q.z*.09,q.y*.021+time*.23),2.).r*.6+textureLod(uMicro,vec2(q.z*.31-q.x*.17,q.y*.034+time*.37),2.).g*.4;
      float bank=textureLod(uMicro,vec2(q.x*.041+time*.004,q.z*.037-time*.003)+q.y*.03,3.).r;
      float m=holeMask(q);
      if(m>0.)cold+=stormKey*m*texture(stormKeyDepth,(stormKeyVP*vec4(q,1.)).xyz)*(.30+1.25*smoothstep(.34,.66,curtain));
      float rain=rainAt(q.xz);
      cold+=vec3(.50,.58,.62)*(.10+.34*smoothstep(.36,.66,bank)*exp(-max(0.,q.y)*.55)+rain*.55*exp(-max(0.,q.y)*3.2)+.10*smoothstep(5.,12.,q.y));
      float k=q.z<55.4?53.2:q.z<60.4?57.6:q.z<65.4?63.2:67.6;
      vec3 r=q-vec3(40.70,2.72,k);
      cold+=vec3(1.,.50,.16)*1.55/(.16+dot(r,r)*1.9);
    }
    #ifdef ROOM_DAWN
    // The blade of the next room's sun, cut out by door 5 and its leaves.
    if(uDoor5>0. && q.z>50. && q.z<71.3 && q.x>40.4 && q.x<53. && q.y<3.5){
      float s=(72.7-q.z)/dawnDir.z;
      if(abs(q.x+dawnDir.x*(70.85-q.z)/dawnDir.z-51.4)<1.32 && q.y+dawnDir.y*(70.4-q.z)/dawnDir.z<3.42 && clearPath(q+dawnDir*s,q))
        gold+=2.1*texture(dawnKeyDepth,(dawnKeyVP*vec4(q,1.)).xyz);
    }
    #endif
    #endif
    #ifdef ROOM_DAWN
    if((uRoomMask&32)!=0 && q.z>71.3 && q.z<99. && abs(q.x-51.4)<17. && q.y>-2.5 && q.y<9.){
      float low=textureLod(uMicro,vec2(q.x*.031+time*.0050,q.z*.027-time*.0035)+q.y*.02,3.).r;
      gold+=texture(dawnKeyDepth,(dawnKeyVP*vec4(q,1.)).xyz)*(.16+.7*smoothstep(.36,.68,low)*exp(-max(0.,q.y)*1.5))*(1.-.80*smoothstep(80.,83.,q.z));
    }
    #endif
    if(flash>0.&&d<15.&&clearPath(uEye,q)){
      vec4 sp=torch*vec4(q,1.);
      if(sp.w>0. && all(lessThan(abs(sp.xy/sp.w-.5),vec2(.5))))
        cone+=texture(torchDepth,sp.xyz/sp.w)/(1.+dot(q-uEye,q-uEye));
    }
  }
  float forward=phaseHG(dot(sun,ray));
  vec3 light=vec3(1.,.682,.326)*shine*(.009+.126*forward/(1.+.55*forward));
  // Two-lobe dust: the forward peak plus a broad floor, so side-lit beams stay readable.
  light+=stained*vec3(1.12,1.,.94)*(.030+.150*forward/(1.+.33*forward));
  #ifdef ROOM_ABYSS
  light+=abyssMoon*(.0016+.0105*phaseHG(dot(moonDir,ray)))+abyssAmber*.0036;
  #endif
  light+=heat*.0115;
  #ifdef ROOM_STORM
  light+=cold*.0072;
  #endif
  #ifdef ROOM_DAWN
  light+=dawnSun*gold*(.0016+.0080*phaseHG(dot(dawnDir,ray)));
  #endif
  light+=vec3(1.,.94,.81)*cone*.023*smoothstep(.909,.99,dot(beam,ray));
  gl_FragColor=vec4(stride*(light+industrial*.028),1.-z);
}
`,Uy=`// Half-resolution horizon occlusion in metres, for the wings that have no hand-placed grime AO.
// Output: r = visibility, g = inverse depth (guide for the bilateral passes).
varying vec2 v;
uniform sampler2D depth,source;
uniform mat4 invProjection;
uniform vec4 projScale; // P00, P11, unused, blur axis (0 = gather, 1 = x, 2 = y)
vec3 viewPos(vec2 uv){
  // Half-res centres fall exactly between four depth texels. Snap first, or nearest-neighbour
  // rounding flips from column to column and prints stripes across flat distance.
  vec2 size=vec2(textureSize(depth,0));
  uv=(floor(uv*size+.01)+.5)/size;
  vec4 p=invProjection*vec4(uv*2.-1.,texture2D(depth,uv).r*2.-1.,1.);
  return p.xyz/p.w;
}
void main(){
  vec2 px=1./vec2(textureSize(depth,0));
  if(projScale.w>.5){
    vec2 axis=(projScale.w<1.5?vec2(1.,0.):vec2(0.,1.))/vec2(textureSize(source,0));
    vec2 mid=texture2D(source,v).rg;
    float sum=0.,total=0.;
    for(int i=-3;i<=3;i++){
      vec2 s=texture2D(source,v+axis*float(i)).rg;
      float w=exp(-.16*float(i*i))*exp2(-60.*abs(s.g-mid.g)/max(mid.g,1.e-5));
      sum+=s.r*w;total+=w;
    }
    gl_FragColor=vec4(sum/total,mid.g,0.,1.);
    return;
  }
  vec3 p=viewPos(v);
  float inv=-1./p.z;
  if(p.z<-34.){gl_FragColor=vec4(1.,inv,0.,1.);return;}
  vec3 l=viewPos(v-vec2(px.x*2.,0.)),r=viewPos(v+vec2(px.x*2.,0.));
  vec3 d=viewPos(v-vec2(0.,px.y*2.)),u=viewPos(v+vec2(0.,px.y*2.));
  vec3 dx=abs(r.z-p.z)<abs(p.z-l.z)?r-p:p-l;
  vec3 dy=abs(u.z-p.z)<abs(p.z-d.z)?u-p:p-d;
  vec3 n=normalize(cross(dx,dy));
  // 24-bit depth only resolves a few millimetres at this range: open the bias, then let go.
  float far=-p.z, bias=.10+.022*far, trust=1.-smoothstep(12.,27.,far);
  if(trust<=0.){gl_FragColor=vec4(1.,inv,0.,1.);return;}
  const float radius=.85;
  vec2 reach=min(vec2(.22),radius*.5*projScale.xy*inv);
  float spin=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.2831853;
  float occ=0.;
  for(int i=0;i<6;i++){
    float a=spin+float(i)*1.04719755;
    vec2 dir=vec2(cos(a),sin(a));
    float best=0.;
    for(int j=0;j<4;j++){
      float t=(float(j)+.35+.5*fract(spin*1.7+float(i)*.618))*.25;
      vec3 s=viewPos(v+dir*reach*t*t)-p;
      float len=length(s);
      float h=dot(n,s)/max(len,1.e-4)-bias;
      best=max(best,h*clamp(1.-len/radius,0.,1.));
    }
    occ+=best;
  }
  gl_FragColor=vec4(clamp(1.-occ*.31*trust,0.,1.),inv,0.,1.);
}
`,ky="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0,1);}",uo={type:Ei},Oy=[[0,0]],By=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]].map(([n,e])=>[n/16,e/16]),Pf={old:[.112,.068,.036],glass:[.112,.068,.036],abyss:[.076,.116,.138],thermal:[.118,.063,.029],storm:[.08,.1,.11],dawn:[.128,.08,.05]};function Vy(n,e){n.set(...Pf.old);for(const[t,i]of e){const o=Pf[t];n.set(n.x*(1-i)+o[0]*i,n.y*(1-i)+o[1]*i,n.z*(1-i)+o[2]*i)}return n}class Gy{constructor(e,t,i,o,r){se(this,"hdr",new It(1,1,{...uo,depthTexture:new mc(1,1,$i)}));se(this,"graded",new It(1,1,{depthBuffer:!1}));se(this,"accumulated",new It(1,1,{...uo,depthBuffer:!1}));se(this,"pyramid",Array.from({length:7},()=>({down:new It(1,1,{...uo,depthBuffer:!1}),up:new It(1,1,{...uo,depthBuffer:!1})})));se(this,"levels",0);se(this,"reduce");se(this,"expand");se(this,"mapColour");se(this,"air",new It(1,1,{...uo,depthBuffer:!1}));se(this,"calmAir",new It(1,1,{...uo,depthBuffer:!1}));se(this,"settle");se(this,"shade",[0,1].map(()=>new It(1,1,{...uo,depthBuffer:!1})));se(this,"occlude");se(this,"meter",new It(8,4,{depthBuffer:!1}));se(this,"quad",new vt(new tn(2,2),new ht));se(this,"camera",new sa);se(this,"scatter");se(this,"display");se(this,"down");se(this,"fogPass");se(this,"target",0);se(this,"exposure",0);se(this,"pending",!1);se(this,"tick",0);se(this,"steaming",!1);se(this,"fixed",null);se(this,"bias",0);se(this,"vapour",null);this.renderer=e;const s={hdr:{value:this.hdr.texture},depth:{value:this.hdr.depthTexture},air:{value:this.air.texture},graded:{value:this.graded.texture},source:{value:null},localGlow:{value:null},glow:{value:null},threshold:{value:0},texel:{value:new ie},invProjection:{value:t.projectionMatrixInverse},world:{value:t.matrixWorld},solar:{value:i.solar.matrix},sunDepth:{value:i.solar.depth},sun:{value:oa},uGlass:{value:o},uDoor:r.uniforms.uDoor,uDoor2:r.uniforms.uDoor2,uDoor3:r.uniforms.uDoor3,uDoor4:r.uniforms.uDoor4,uDoor5:r.uniforms.uDoor5,uOcclusion:r.uniforms.uOcclusion,uEye:r.uniforms.uEye,uBloomTint:{value:new D},uRoomMask:{value:7},uMicro:r.uniforms.uMicro,uHallMix:{value:0},shade:{value:this.shade[0].texture},projScale:{value:new ft},gallery:{value:i.gallery.matrix},galleryDepth:{value:i.gallery.depth},stormKeyVP:{value:i.storm.matrix},stormKeyDepth:{value:i.storm.depth},dawnKeyVP:{value:i.dawn.matrix},dawnKeyDepth:{value:i.dawn.depth},torchDepth:{value:i.torch.depth},torch:{value:i.torch.matrix},beam:{value:i.forward},flash:{value:0},haze:{value:1},weight:{value:1},ev:{value:0},aa:{value:1},grain:{value:1},time:{value:0}};this.quad.frustumCulled=!1;const a=l=>new ht({vertexShader:ky,fragmentShader:l,uniforms:s,depthTest:!1,depthWrite:!1}),c=(l,u,f)=>({rooms:l,pass:a(l.map(d=>`#define ROOM_${d.toUpperCase()}
`).join("")+J0(Gu(u)+`uniform sampler2D uMicro;
`+f+Ny))});this.scatter=[c(["old","glass","abyss"],[0,1,2],L0+Ur+ic),c(["abyss","thermal"],[2,3],Ur+ic),c(["storm","dawn"],[4,5],oc+rc),c(["thermal","storm"],[4],oc)],this.occlude=a(Uy),this.settle=a(`varying vec2 v;uniform sampler2D source;void main(){
      vec2 px=1./vec2(textureSize(source,0));
      vec4 mid=texture2D(source,v);
      vec3 sum=vec3(0.);float total=0.;
      for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
        vec4 s=texture2D(source,v+vec2(i,j)*px);
        float w=(abs(i)==2?.5:1.)*(abs(j)==2?.5:1.)*(exp2(-24.*abs(s.a-mid.a)/max(mid.a,.0004))+1.e-4);
        sum+=s.rgb*w;total+=w;
      }
      gl_FragColor=vec4(sum/total,mid.a);
    }`),this.reduce=a(Ly),this.expand=a(Iy),this.mapColour=a(zy),this.mapColour.transparent=!0,this.mapColour.blending=Ko,this.display=a(Fy),this.down=a(`uniform sampler2D hdr;varying vec2 v;void main(){
      vec3 c=texture2D(hdr,v).rgb;
      gl_FragColor=vec4(vec3(clamp((log2(.006+dot(c,vec3(.22,.69,.09)))+8.)/12.,0.,1.)),1.);
    }`)}warm(e){const t=new It(4,4,{...uo,depthBuffer:!1});for(const{pass:i}of this.scatter)this.draw(i,t);for(const i of[this.occlude,this.settle])this.draw(i,t);this.vapour&&(this.renderer.setRenderTarget(t),this.renderer.render(this.vapour.scene,e)),this.renderer.setRenderTarget(null),t.dispose()}resize(e,t){this.hdr.setSize(e,t),this.graded.setSize(e,t),this.accumulated.setSize(e,t),this.levels=Us.clamp(Math.round(Math.log2(e/42)),2,this.pyramid.length);for(let i=0;i<this.levels;i++){const o=2**(i+1);for(const r of Object.values(this.pyramid[i]))r.setSize(Math.ceil(e/o),Math.ceil(t/o))}this.air.setSize(Math.ceil(e/4),Math.ceil(t/4)),this.calmAir.setSize(Math.ceil(e/4),Math.ceil(t/4));for(const i of this.shade)i.setSize(Math.ceil(e/2),Math.ceil(t/2));this.display.uniforms.texel.value.set(1/e,1/t)}draw(e,t){this.renderer.setRenderTarget(t),this.quad.material=e,this.renderer.render(this.quad,this.camera)}async measure(){this.pending=!0;try{this.draw(this.down,this.meter);const e=new Uint8Array(128);await this.renderer.readRenderTargetPixelsAsync(this.meter,0,0,8,4,e);let t=0;for(let o=0;o<e.length;o+=4)t+=e[o];const i=t/8160*12-8;this.target=Us.clamp((-3.48-i)*.32,-.51,1.05)}finally{this.pending=!1}}render(e,t,i,o,r,s,a,c){const l=(a||r)&&s.aa?By:Oy,u=this.display.uniforms;u.uBloomTint.value.copy(c.bloom),u.uHallMix.value=c.hallMix,u.uRoomMask.value=c.rooms.has("old")?7:[...c.rooms].reduce((v,g)=>v|J3(g),0),this.fogPass=this.scatter.find(({rooms:v})=>[...c.rooms].every(g=>v.includes(g))).pass,this.steaming=!!this.vapour&&c.rooms.has(this.vapour.room),this.mapColour.blending=l.length>1?Ko:qi,u.weight.value=1/l.length,u.graded.value=(l.length===1?this.graded:this.accumulated).texture;const f=t.projectionMatrix.elements,d=f[8],h=f[9];try{for(const[v,g]of l.entries())f[8]=d+g[0]*2/this.hdr.width,f[9]=h+g[1]*2/this.hdr.height,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),this.sample(e,t,i,o,r,s,v)}finally{this.renderer.autoClear=!0,f[8]=d,f[9]=h,t.projectionMatrixInverse.copy(t.projectionMatrix).invert()}this.draw(this.display,null)}sample(e,t,i,o,r,s,a){this.renderer.setRenderTarget(this.hdr),this.renderer.render(e,t);const c=this.display.uniforms;if(this.fixed===null&&!r&&!a&&(!this.pending&&this.tick++%12===0&&this.measure(),this.exposure=Us.damp(this.exposure,this.target,this.exposure>this.target?6:1.1,i)),c.ev.value=(this.fixed??(r?0:this.exposure))+this.bias,c.flash.value=+s.flashlight,c.haze.value=+s.haze,c.aa.value=+s.aa,c.time.value=o,c.grain.value=Number(s.grain&&!r),s.haze&&this.draw(this.fogPass,this.air),s.haze&&this.vapour&&this.steaming){const{scene:l,material:u}=this.vapour;u.uniforms.depth.value=this.hdr.depthTexture,u.uniforms.uView.value.set(this.air.width,this.air.height),this.renderer.autoClear=!1,this.renderer.setRenderTarget(this.air),this.renderer.render(l,t),this.renderer.autoClear=!0}if(c.air.value=this.air.texture,s.haze&&c.uHallMix.value>0&&(c.source.value=this.air.texture,this.draw(this.settle,this.calmAir),c.air.value=this.calmAir.texture),c.uHallMix.value>0){const l=t.projectionMatrix.elements;for(const u of[0,1,2])c.projScale.value.set(l[0],l[5],0,u),c.source.value=this.shade[(u+1)%2].texture,this.draw(this.occlude,this.shade[u%2])}c.source.value=this.hdr.texture;for(let l=0;l<this.levels;l++)c.threshold.value=l===0?1.15:0,this.draw(this.reduce,this.pyramid[l].down),c.source.value=this.pyramid[l].down.texture;for(let l=this.levels-2;l>=0;l--)c.localGlow.value=this.pyramid[l].down.texture,this.draw(this.expand,this.pyramid[l].up),c.source.value=this.pyramid[l].up.texture;c.glow.value=c.source.value,this.renderer.autoClear=a===0,this.draw(this.mapColour,c.weight.value===1?this.graded:this.accumulated),this.renderer.autoClear=!0}}const _l=["stone",12037521],lc=["brick",10442557],br=["bark",6837569],Hy=Math.PI*2;function Df(n,e,t){const i=(h,v,g)=>e?[-g,v,h]:[h,v,-g],o=(h,v,g,m,p,y,_)=>n.box(i(h,v,g),e?[y,p,m]:[m,p,y],_),r=e?12.9:15.6,s=e?-15.6:-12.9,a=e?31:25,c=s+a*.5;o(c,.62,r,a,1.84,.31,lc),o(c,.01,r,a,.5,.36,["stone",7957333]),o(c,1.58,r,a,.12,.43,_l);for(let h=s;h<s+a;h+=3.35)o(h,.77,r,.41,2.04,.46,["brick",8668722]),o(h,1.83,r,.54,.1,.57,_l),o(h,1.94,r,.4,.13,.43,_l);const l=["stone",3686474],u=["stone",12760734],f=["iron",4606022],d=[9521462,10902595,8470583,11954761,9586228,7158064];for(let h=0;h<6;h++){const v=-25+9*h,g=(e?26:24)+t(),m=e&&h>0&&h<4?2:t()<.5?3:4,p=2.85*m+.4,y=p+1.85+.8*t(),_=["brick",d[e?h:5-h]];o(v,p/2-.25,g+3,9,p+.5,6,_),o(v,p-.08,g+2.89,9,.18,6.26,u),o(v,p,g-.26,9,.12,.18,f),o(v-4.26,p/2,g-.1,.094,p,.11,f);for(const b of[-1,1]){const S=v+b*4.5;n.face([i(S,p,g),i(S,y,g+3),i(S,p,g+6)],_);const A=g+3+b*3.29;n.face([i(v-4.5,p,A),i(v+4.5,p,A),i(v+4.5,y,g+3),i(v-4.5,y,g+3)],l)}o(v,y,g+3,9,.085,.145,f);const x=v+(h%2?-3.8:3.8);o(x,(y+p)/2,g+2.45,.72,y-p+.96,.81,_),o(x,y+.51,g+2.45,.81,.12,.91,u);for(const b of[-.18,.18])o(x+b,y+.79,g+2.45,.2,.46,.21,lc);const T=["wood",h%2?4809304:5068385];for(let b=0;b<m;b++){const S=b*2.85+1.71;b===1&&o(v,S-1.36,g-.054,9,.13,.18,u);for(let A=-1;A<=1;A++){const w=v+A*2.68,M=["paint",t()<.2?11114617:t()<.48?3425099:2107181];o(w,S,g-.028,1.18,1.88,.07,M),o(w,S,g-.105,.066,1.88,.069,u),o(w,S+.41,g-.106,1.18,.063,.067,u),o(w,S-1,g-.125,1.5,.15,.31,u),o(w,S+1,g-.09,1.43,.16,.22,u);const C=t()<.33;for(const L of[-1,1])o(w+L*.61,S,g-.073,.091,1.91,.17,u),C&&o(w+L*.935,S,g-.074,.52,1.89,.12,T)}}for(const b of h%2?[-2.68,0,2.68]:[-1.73,1.73]){const S=v+b;o(S,p+.7,g+1.14,1.08,1.19,1.81,l),o(S,p+.78,g+.2,.81,.94,.12,u),o(S,p+.78,g+.12,.66,.81,.053,["paint",2963002]),o(S,p+1.31,g+1.03,1.22,.105,2.01,f)}}}function qy(n){for(const i of[-9,6]){for(const o of[-.18,.18])n.rod([i+o,-.25,-13.9],[i+o,6.05,-13.9],.061,Ot,6);for(let o=0;o<9;o++){const r=o%2?.18:-.18;n.rod([i+r,o*.67,-13.9],[i-r,(o+1)*.67,-13.9],.024,wt,5)}}for(const[i,o]of[[6.05,-13.9-.2],[6.05,-13.9+.2],[6.05+.46,-13.9]])n.rod([-9.35,i,o],[6.35,i,o],.046,Un,7);for(let i=0;i<25;i++){const o=-9+i*.6;for(const r of[-.2,.2]){const s=[o,6.05+(i%2?.46:0),-13.9+(i%2?0:r)],a=[o+.6,6.05+(i%2?0:.46),-13.9+(i%2?r:0)];n.rod(s,a,.02,Un,5)}}for(const i of[-7.3,-4,1.2,4.3])n.rod([i,6.05,-13.9+.18],[i,6.05-.52,-13.9+.18],.035,wt),n.rod([i,6.05-.39,-13.9-.1],[i,6.05-.65,-13.9+.42],.13,Ot,10,.26),n.rod([i,6.05-.65,-13.9+.42],[i,6.05-.66,-13.9+.44],.21,["paint",12498584],10),n.box([i,6.05-.35,-13.9+.33],[.54,.028,.47],Ot);n.pipe([[-9,6.05,-13.9],[-4,5.02,-13.9],[1.2,4.8,-13.9],[6,6.05,-13.9]],.023,Xn,5)}function Wy(n,e){const t=[],i=[],o=[],r=[],s=(g,m,p)=>{const y=new D().subVectors(m,g).cross(new D(.67,.1,.73)).setLength(p);r.push(...g.clone().add(y).toArray(),...g.clone().sub(y).toArray(),...m.toArray())},a=[3753514,6778411,7832635,8550456,4347176,5334073,9544524].map(g=>new Ge(g)),c=[11431976,12097593,9916711].map(g=>new Ge(g)),l=[3493424,5794346,2374947].map(g=>new Ge(g)),u=(g,m,p,y,_,x=!1)=>{const T=Math.cos(p),b=Math.sin(p),S=m/Math.hypot(1,y),A=m*((x?.36:.19)+e()*.12),w=e()*1.3-.65,M=.09+e()*.29,C=.63+e()*.57,L=t.length/3,z=(V,k)=>{const Y=A*k;t.push(g.x+T*S*V-b*Y,g.y+y*S*V+w*Y-m*(M*V*V+.05*Math.abs(k)),g.z+b*S*V+T*Y);const G=C*(.58+.56*V+.18*k);i.push(_.r*G,_.g*G,_.b*G)},I=x?.12:.21+e()*.11;z(0,0),z(I,.9),z(.54+e()*.17,.82),z(1,0),z(.67+e()*.09,-.67),z(I+.09,-1),o.push(L,L+1,L+5,L+1,L+2,L+5,L+5,L+2,L+4,L+2,L+3,L+4)},f=[[-8.4,-10.6,4.9,1.76],[-10.5,-5.8,5.6,2.34],[-8.7,1.46,4.65,1.8],[-11.4,7.58,5.27,2.4],[-7.43,9.48,4.2,1.54],[-4.82,-12.5,4.32,1.86],[.84,-12.26,5.12,2.13],[5.3,-11.9,4.01,1.65],[-6.98,-6.37,3.06,.82],[-7.12,3.59,2.34,.99],[-6.83,7.48,2.73,.75],[-2.54,-10.48,2.62,.87]];for(const[g,m,p,y]of f){const _=p<3.5,x=_?.29:1,T=new D(g,-.31,m),b=new D(g+e()*.4-.2,p*.33,m+e()*.56-.28),S=new D(b.x+e()*.45-.225,p*.5,b.z-.2);n.rod(T.toArray(),b.toArray(),.19*x,br,8,.119*x),n.rod(b.toArray(),S.toArray(),.122*x,br,8,.093*x);for(let A=0;A<8;A+=_?2:1){const w=A*2.39996+e()*.4,M=new D(Math.sin(w),0,Math.cos(w)),C=b.clone().lerp(S,.41+A*.08),L=C.clone().addScaledVector(M,y*(.22+e()*.28));L.y+=p*(.1+A*.025),n.rod(C.toArray(),L.toArray(),.068*x,br,6,.039*x);for(let z=0;z<3;z+=_?2:1){const I=M.clone().applyAxisAngle(new D(0,1,0),(z-1)*.72),V=L.clone().addScaledVector(I,y*(.26+e()*.32));V.y+=p*(.09+e()*.16),n.rod(L.toArray(),V.toArray(),.039*x,br,5,.009*x);const k=e()<.15?c:a,Y=_?4:5+Math.floor(3*e());for(let G=0;G<Y;G++){const oe=V.clone().add(new D(e()-.5,e()-.5,e()-.5).multiplyScalar(y*.48)),le=Math.atan2(I.z,I.x)+(e()-.5)*2.4,xe=oe.clone().addScaledVector(new D(Math.cos(le),e()-.59,Math.sin(le)),.21+.21*e());s(V,oe,.009),s(oe,xe,.005);const Fe=k[Math.floor(e()*k.length)],Ce=6+Math.floor(3*e());for(let W=0;W<Ce;W++){const ae=W/(Ce-1),Me=oe.clone().lerp(xe,ae),he=(W%2?1:-1)*(1.5-1.09*ae+.4*e());u(Me,(.13+e()*.12)*(1-.27*ae),le+he,e()*1.56-.47,Fe)}}}}}const d=(g,m,p,y,_)=>{const x=e()*Hy,T=w=>g?new D(-w,p,m):new D(m,p,-w),b=g?5.5:9;let S=T(b);const A=l[Math.floor(e()*l.length)];for(let w=0;w<y;w++){p+=_*(.064+e()*.048),m+=.046*Math.sin(x+w*.43)+.077*(e()-.5);const M=T(b+.14+.084*Math.sin(x+.28*w));n.rod(S.toArray(),M.toArray(),.009,br,4,.007);const C=(g?0:Math.PI*.5)+(w%2?1:-1)*(1.24+.63*e()),L=M.clone().addScaledVector(new D(Math.cos(C),-.25,Math.sin(C)),.06+e()*.18);s(M,L,.004);for(let z=0;z<3;z++){const I=M.clone().lerp(L,z/2);u(I,.064+e()*.095,C+(z%2?.84:-.85),e()-.65,A,!0)}S=M}};for(const g of[-8.52,-4.94,1.42,5.06,8.44])d(!0,g,.23,17+Math.floor(22*e()),1);for(const g of[-7.82,-2.6,4.42,6.38])d(!0,g,4.48,7+Math.floor(10*e()),-1);d(!1,-4.49,.23,36,1),d(!1,.87,4.37,15,-1);const h=new rt;h.setAttribute("position",new ge(r,3)),n.add(h,br);const v=new rt;v.setAttribute("position",new ge(t,3)),v.setIndex(o),n.add(v,["leaf",16777215]),v.setAttribute("color",new ge(i,3))}function Xy(n){const e=kt(197904),t=["stone",9537141];n.box([-17,-.4,1],[23,.26,30],t),n.box([3,-.4,-17],[17,.26,16],t),n.box([-17,-.4,-19.5],[23,.26,11],t),n.box([-9.3,.62,15.4],[7.5,1.84,.31],lc),n.box([11.9,.62,-12.3],[.31,1.84,6.6],lc),Df(n,!0,e),Df(n,!1,e),qy(n),n.flush("Courtyard",!0,!1),Wy(n,e),n.flush("Plane trees and ivy",!0,!1)}function Ky(){const n=kt(1979),e=document.createElement("canvas");e.width=2048,e.height=2048;const t=e.getContext("2d");["BAIGNADE INTERDITE","PROFONDEUR 1m80","2m20","PISCINE MUNICIPALE — ARRÊTÉ 1984","FILTRE À SABLE  N°1","FILTRE À SABLE  N°2","LOCAL TECHNIQUE","BASSIN   1","1","2","3","4","5","RETOUR  •  4 BAR","V I D É O     /     1984","PRESSION"].forEach((r,s)=>{t.save(),t.translate(s%2*1024,Math.floor(s/2)*168),t.fillStyle=s===6?"#252f31":"#e0d3ad",t.fillRect(0,0,1024,168),t.strokeStyle=t.fillStyle=s===6?"#e4ce97":"#1d2733",t.lineWidth=6,t.beginPath(),t.roundRect(10,9,1004,150,15),t.stroke(),t.font=s===6?'bold 116px "Baskerville",Georgia,serif':'900 119px "Arial Narrow",Arial,sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(r,512,90,924);for(let a=0;a<800;a++){const c=n(),l=n();t.fillStyle=a%2?"#5b2c1488":"#82421f55",t.fillRect(c*1024,(a%3?Math.pow(l,4):l)*168,n()*6,n()*3)}for(const a of[24,1e3])for(const c of[23,145]){for(let l=0;l<44;l++)t.fillStyle=l%2?"#6b3417a6":"#bc773589",t.fillRect(a+(n()-.5)*28,c+(n()-.41)*27,n()*5,n()*5);t.beginPath(),t.arc(a,c,8,0,Math.PI*2),t.fillStyle="#483325",t.fill()}t.restore()}),t.save(),t.beginPath(),t.rect(0,1348,2048,700),t.clip(),t.translate(0,1344),t.lineCap="round",t.lineJoin="round";for(let r=0;r<6;r++){t.save(),t.translate(r*118+n()*86,222+n()*318),t.rotate((n()-.5)*.66),t.scale(.6+n(),.5+n()),t.strokeStyle=["#381d18","#a03a21","#1e2828","#814026","#304457"][r%5],t.shadowColor=t.strokeStyle,t.shadowBlur=10,t.globalAlpha=.32+n()*.44;for(let s=0;s<5;s++)t.lineWidth=4+n()*13,t.beginPath(),t.moveTo(s*50,50),t.bezierCurveTo(s*50-80,-130,s*50+147,-159,s*50+65,-27),t.lineTo(s*50-10,n()*129),t.lineTo(s*50+100,n()*120),t.stroke();t.beginPath(),t.moveTo(-24,152),t.quadraticCurveTo(170,95,348,120),t.stroke(),t.restore()}t.translate(1225,388),t.transform(1,-.15,-.21,1,0,0);for(let r=0;r<5;r++){const s=97+n()*38,a=130+n()*144;t.beginPath(),t.moveTo(-5,49),t.quadraticCurveTo(-74,-a,11,-a*.8),t.bezierCurveTo(s,-a*1.19,s+64,-44,s*.66,-35),t.bezierCurveTo(s+83,58,31,153,-5,49),t.closePath(),t.fillStyle="#8a98947d",t.fill(),t.strokeStyle="#262e32bd",t.lineWidth=16,t.stroke(),t.strokeStyle="#bcc3ad99",t.lineWidth=4,t.stroke(),t.translate(s*.87,n()*57-33)}t.restore();const o=new t0(e);return o.colorSpace=Hn,o.anisotropy=4,o}function Hi(n,e,t,i,o,r=-Math.PI/2){n.box(t,[i+.014,o+.014,.018],Ot,[0,r,0],.008);const s=new tn(i,o),a=s.getAttribute("uv");for(let c=0;c<4;c++)a.setXY(c,(e%2*1024+3+1018*a.getX(c))/2048,1-(Math.floor(e/2)*168+2+164*(1-a.getY(c)))/2048);n.add(s,["sign",16777215],[t[0]+Math.sin(r)*.011,t[1],t[2]+Math.cos(r)*.011],[0,r,0])}const Zr=Math.PI,Br=["iron",7820345],bl=["iron",4472630],jy=["railing",12290610],Yy=n=>6.2-1.6*(n/5.5)**2;function $y(n,e,t,i,o){const r=t?1.48:1.32,s=t?2.99:3.04,a=1.15,c=(d,h,v=0)=>t?[-5.5+v,h,e+d]:[e+d,h,-9+v],l=(d,h,v,g,m,p,y,_=.024)=>n.box(c((d+v)/2,(g+h)/2,_),t?[p,g-h+m,v-d+m]:[v-d+m,g-h+m,p],y),u=d=>s+Math.sqrt(Math.max(0,r*r-d*d)),f=r/3;if(i){const d=["glass",14738904];for(let h=-3;h<3;h++)for(let v=0;v<5;v++){const g=h*f,m=a+(s-a)*v/3,p=Math.min(m+(s-a)/3,u(g)),y=Math.min(m+(s-a)/3,u(g+f));if(Math.min(p,y)<m||o()<.13)continue;const _=c(g,m),x=c(g,p),T=c(g+f,y),b=c(g+f,m);o()<.09?n.face([_,x,c(g+f*.7,p-.14)],d):n.face([_,x,T,b],d)}return}for(let d=-3;d<=3;d++){const h=d*f;l(h,a,h,u(h),d%3===0?.056:.027,.061,bl)}for(let d=0;d<6;d++){const h=a+(s-a)*d/3,v=Math.sqrt(Math.max(0,r*r-Math.max(h-s,0)**2));l(-v,h,v,h,d%3===0?.058:.026,.069,bl)}for(const d of[-1,1]){const h=d*(r+.087);l(h,1.15,h,s,.17,.23,Wn),l(h,s,h,s,.235,.31,Wn),l(h,0,h,1.1,.137,.24,["wallTile",13156521])}l(-r-.21,a-.052,r+.21,a-.052,.098,.42,Wn,.09),l(-r,.98,r,.98,.045,.052,wt,.028);for(const[d,h,v]of[[r,.035,bl],[r+.098,.08,Wn],[r+.18,.024,Wn]]){const g=Array.from({length:21},(m,p)=>c(d*Math.cos(Zr*p/20),s+d*Math.sin(Zr*p/20),.065));n.pipe(g,h,v,7)}}function Zy(n){const e=kt(7913),t=d=>{for(const h of[!0,!1])for(const v of h?[-7.2,-3.6,0,3.6,7.2]:[-3.4,0,3.4])$y(n,v,h,d,e)};t(!1),n.box([-6.4,4.59,-.5],[1.8,.14,19],Wn);for(const d of[-3.4,0,3.4])n.box([d-1.43,2.7,-9.73],[.2,5.4,1.46],Wn);n.flush("Masonry, arched transoms");const i=(d,h,v)=>[d,Yy(d)-v,h];for(let d=0;d<=20;d++){const h=-5.5+.55*d,v=Math.abs(h)<1.11;if(Math.abs(Math.abs(h)-1.1)<1e-5){n.box([h,6.08,0],[.057,.16,18.02],Ot);continue}n.box(i(h,0,.056),[v?.057:.09,v?.075:.13,18.02],v?Ot:["wood",6572598])}for(let d=0;d<=5;d++){const h=d*3.6-9;for(let v=0;v<24;v++){const g=-5.5+11*v/24,m=g+11/24,p=y=>.38+.52*(y/5.5)**6;n.rod(i(g,h,.1),i(m,h,.1),.048,wt,6),n.rod(i(g,h,p(g)),i(m,h,p(m)),.038,wt,8),n.rod(i(g,h,p(g)),i(g,h,.1),.016,wt,6),n.rod(i(g,h,v%2?p(g):.1),i(m,h,v%2?.1:p(m)),.018,Br,6),v%4===0&&n.box(i(g,h,p(g)),[.092,.12,.072],wt)}for(const v of[-5.32,5.32])n.box([v,3.93,h],[.17,1.55,.17],Wn),n.box([v,3.69,h],[.34,.15,.32],Wn),n.rod([v,3.58,h],[v*.77,4.84,h],.05,Br)}for(let d=0;d<26;d++)n.box([0,6.105,d*.704-8.9],[2.2,.053,.032],Ot);n.flush("Riveted bow trusses and purlins");const o=[10043185,10389078,3428951,9148289,12166520];for(const d of[-5.65,4.92]){const h=v=>[v,3.73+.86*(v/5.5)**2,d+.18*Math.cos(.6*v)];n.pipe(Array.from({length:20},(v,g)=>h(-5.5+g*11/19)),.009,Xn,5);for(let v=0;v<25;v++){if(e()<.22)continue;const g=-5.28+v*.43,m=h(g+.16);m[1]-=.23+e()*.21,m[2]+=.23*(e()-.5),n.face([h(g),h(g+.32),m],["cloth",o[Math.floor(e()*5)]])}}n.flush("Faded pennants",!0,!1),t(!0);for(let d=0;d<25;d++)for(const h of[-.825,-.275,.275,.825])e()>.19&&n.box([h,6.16,d*.704-8.548],[.54,.007,.7],["glass",15920864]);const{defines:r,vertexShader:s,fragmentShader:a,uniforms:c,side:l,vertexColors:u}=n.mat,f=new ht({defines:r,vertexShader:s,fragmentShader:a,uniforms:c,side:l,vertexColors:u});f.transparent=!0,f.depthWrite=!1,f.forceSinglePass=!0,n.flush("Cloudy glazing",!1,!1,f)}function Jy(n){for(const e of[-8,-5,-1.4,1.4,5,8])n.box([3.5,1.475,e],[.32,2.95,.32],Wn,void 0,.015),n.box([3.5,.09,e],[.35,.18,.35],["wallTile",6920333]),n.box([3.5,2.8,e],[.53,.295,.5],Wn),n.box([4.41,2.84,e],[2.17,.205,.29],Wn),n.rod([3.4,3.2,e],[3.4,4.01,e],.032,wt);n.box([3.4,4.01,0],[.075,.07,18],["wood",5390645]);for(let e=-65;e<=65;e++)n.rod([3.4,3.2,e*.137],[3.4,3.99,e*.137],.012,Ot,6);for(const e of[-3.25,3.25]){for(const o of[.49,1.01])n.rod([5.391,o,e-1.19],[5.391,o,e+1.26],.044,Br);for(let o=-16;o<=16;o++){const r=e+o*.071;n.box([5.389,.755,r],[.17,.62,.054],ac,void 0,.023),n.rod([5.302,.492,r],[5.302,1.01,r],.019,ac,8);for(const s of[.49,1.01])n.rod([5.32,s,r-.029],[5.32,s,r+.029],.035,wt,8)}n.pipe([[5.392,.49,e+1.22],[5.39,.49,e+1.36],[5.39,.57,e+1.39],[5.39,1.16,e+1.39]],.023,vi);const t=["brass",11569742],i=e+1.39;n.rod([5.39,1.01,e+1.235],[5.39,1.01,i],.024,vi),n.rod([5.39,1.026,i],[5.39,1.13,i],.043,t,8),n.rod([5.39,1.128,i],[5.39,1.155,i],.03,t,6),n.rod([5.39,1.078,i],[5.265,1.078,i],.014,t,10),n.add(new nn(.074,.008,7,24),t,[5.277,1.078,i],[0,Zr/2,0]);for(let o=0;o<5;o++){const r=Zr*2*o/5;n.rod([5.27,1.078,i],[5.277,1.078+.071*Math.cos(r),i+.071*Math.sin(r)],.005,t,6)}n.rod([5.258,1.078,i],[5.287,1.078,i],.019,wt,6);for(const o of[-.86,.86])n.box([5.47,.84,e+o],[.06,.43,.06],Ot);Hi(n,0,[5.475,1.94,e-.57],.94,.238),Hi(n,1,[5.475,1.94,e+.61],.965,.238)}for(const e of[-.757,.757]){n.box([5.69,1.185,e],[.455,2.37,.108],["paint",4216402],void 0,.009);for(const t of[.22,1.17,2.11])n.rod([5.47,t,e],[5.47,t+.112,e],.024,vi),n.rod([5.44,t+.065,e],[5.51,t+.065,e],.012,wt)}n.box([5.69,2.4,0],[.46,.1,1.62],Ot),n.box([6.57,1.169,.785],[1.34,2.3,.058],["paint",3760989],void 0,.016);for(const e of[.1,1.14,2.24])n.box([6.58,e,.743],[1.29,.078,.029],wt);n.rod([7,1.02,.626],[7,1.02,.77],.031,wt),n.rod([6.82,1.02,.62],[7.01,1.02,.62],.023,Un),Hi(n,6,[5.46,2.575,0],1.14,.204),Hi(n,3,[5.469,1.92,6.66],1.93,.26);for(let e=0;e<3;e++)for(const t of[-6.6,6.6])n.box([5.3-e*.39,(3-e)*.167,t],[.38,(3-e)*.334,2.73],["wallTile",9548452]),n.box([5.29-e*.39,(3-e)*.334,t],[.405,.031,2.72],["wood",7690308]);n.flush("East arcade, radiators and open door")}function Qy(n){for(const t of[-1,1]){n.box([t*3.26,.025,0],[.154,.071,13.01],ka,void 0,.014);for(const i of[-4.6,4.6])if(!(t<0&&i>0)){for(const o of[i-.28,i+.28])n.pipe([[t*3.56,.015,o],[t*3.56,.436,o],[t*3.514,.58,o],[t*3.299,.666,o],[t*3.08,.562,o],[t*3.046,.158,o],[t*3.046,-.66,o],[t*3.061,-1.002,o],[t*3.19,-1.007,o]],.0205,jy,12),n.rod([t*3.56,.009,o],[t*3.56,.056,o],.069,Br);for(let o=0;o<5;o++)n.box([t*3.04,.14-o*.252,i],[.101,.04,.556],wt,void 0,.013)}for(let i=-2;i<=2;i++){const o=i*2.43,r=-.732+o*.027;n.rod([t*3.151,r,o],[t*3.2,r,o],.126,vi,28),n.rod([t*3.143,r,o],[t*3.156,r,o],.092,Xn,28);for(let s=-3;s<=3;s++){const a=s*.023,c=Math.sqrt(.09**2-a**2);n.rod([t*3.14,r-c,o+a],[t*3.14,r+c,o+a],.005,wt,5)}}Hi(n,2,[t*3.18,-.16,-5.6],.35,.155,-t*Zr/2)}n.box([0,.021,-6.56],[6.52,.071,.154],ka),n.box([.71,.021,6.56],[5.05,.071,.154],ka);for(let t=-2;t<=2;t++){const i=1.2*t;n.box([i,.044,-6.86],[.48,.083,.54],Wn),n.box([i,.277,-6.86],[.22,.405,.32],["paint",4685176],void 0,.027),n.box([i,.539,-6.811],[.495,.12,.589],ac,[.06,0,0],.013),Hi(n,10+t,[i,.271,-6.683],.162,.16,0),n.rod([i-.18,.417,-6.602],[i+.18,.417,-6.602],.014,Ot)}for(const[t,i,o,r]of[[.12,.12,.06,.003],[.15,.058,.149,.012]]){const s=new yu(t,i,2.4,2,r),a=(1.45-4.1/13)/2.4;s.applyMatrix4(new We().set(1,0,0,0,0,1,a,0,0,0,1,0,0,0,0,1)),n.add(s,t>.12?ka:["wallTile",8695715],[-1.8,o-1.2*a,5.3])}const e=kt(923);for(let t=0;t<34;t++){const i=-1.7+t*.1,o=-5.87+.17*Math.sin(4*i),r=-1.45+o/13,s=.017+.027*e(),a=new ii(1,10,6).scale(.064,s,.05);n.add(a,["paint",t%6<3?8996149:13220240],[i,r+s*.65,o],[-.077,.3*Math.cos(4*i),e()*.17]),t%5===0&&n.rod([i,r+.01,o],[i+.17,r+.017,o+.06*Math.cos(4*i)],.009,Xn,5)}for(const[t,i]of[-4.7,-4.02].entries()){n.pipe([[i-.23,.016,1.21],[i-.09,.048,1.14],[i+.13,.203-t*.09,1.18],[i+.2,.16,1.26],[i+.08,.048,1.35],[i+.17,.018,1.46]],.016,Br);for(let o=0;o<12;o++){const r=.039+e()*.092,s=new js(1).scale(.052+e()*.11,r,.082);n.add(s,["stone",o%3?9799282:7751476],[i+(e()-.5)*.45,r*.39,1.28+(e()-.5)*.32],[e(),e()*3,e()])}}for(const[t,i]of[[-.83,2.18],[2.18,-3.06],[-2.84,-2.4],[2.15,4.9]]){const o=-1.45+i/13;n.pipe([[t-.32,o-.01,i-.17],[t-.16,o+.039,i-.08],[t+.17,o+.044,i+.02],[t+.21,o+.082,i+.055],[t+.172,o+.095,i+.13],[t+.11,o+.015,i+.25]],.012,Br,7);for(let r=0;r<19;r++){const s=t+(e()-.5)*.48,a=i+(e()-.5)*.32,c=new js(1,1),l=c.getAttribute("position");for(let u=0;u<l.count;u++){const f=l.getX(u),d=l.getZ(u);l.setY(u,l.getY(u)*(.79+.16*Math.sin(f*10+d*9)+.19*Math.sin(d*8)))}c.scale(.029+e()*.102,.009+e()*.027,.04+e()*.059),c.computeVertexNormals(),n.add(c,["mud",3615778],[s,-1.45+a/13-.004,a],[-.07677,e()*Zr,0])}}n.flush("Enamel, ladders and starting blocks")}const ni=Math.PI,On=["iron",3949120],Vr=["paint",10367780],Xo=["brass",11962961],xo=["rubber",1513753],Q0=["paint",5856851],ed=["bulb",4692313],td=["bulb",11760427],e_=["bulb",10299416];function t_(n,e,t,i){const o=t>0?-ni*.75:-ni*.25,r=Math.cos(o),s=Math.sin(o),a=(f,d,h=0)=>[e+s*f+r*h,d,t*1.24+r*f-s*h];n.box(a(.424,1.13),[.418,.093,.063],On,[0,o,0]),Hi(n,t===1?5:4,a(.459,1.13),.432,.08,o);const c=1.49+.043*t+.047*Math.sin(i*2.4),l=.108*.58;n.pipe([a(.413,c-.157),a(.486,c-.157),a(.502,c-.122),a(.502,c-.044)],.008,vi),n.rod(a(.502,c-.082),a(.502,c-.05),.016,Xo,6),n.rod(a(.473,c),a(.527,c),l,On,24),n.rod(a(.524,c),a(.539,c),l,Xo,32),n.add(new nn(.056,.0065,8,32),Xo,a(.54,c),[0,o,0]),n.add(new ts(.054,40),["dial",14076842],a(.54,c),[0,o,0]);for(let f=0;f<=24;f++){const d=ni*(f/18-.6666666666666666),h=f%4===0?.036:.043,v=(g,m)=>a(.5406,c+g*Math.cos(d)-m*Math.sin(d),g*Math.sin(d)+m*Math.cos(d));n.face([v(.048,-.0011),v(.048,.0011),v(h,75e-5),v(h,-75e-5)],f>19?Vr:Xn)}const u=-.46+.44*i+t*.27;n.rod(a(.542,c),a(.542,c+.041*Math.cos(u),.041*Math.sin(u)),.00145,Vr,5),n.rod(a(.541,c),a(.545,c),.005,Ot,9),n.rod(a(.428,c-.156),a(.466,c-.156),.018,Un,6)}function n_(n,e,t,i){const o=1.24*t,r=["iron",[5860195,6648951,8088148][(i+(t>0?1:0))%3]],s=[[0,.12],[.23,.12],[.36,.19],[.424,.28],[.45,.42],[.45,1.77],[.43,1.87],[.38,1.97],[.29,2.06],[.15,2.115],[0,2.115]].map(([u,f])=>new ie(u,f));n.add(new Vo(s,24),r,[e,0,o]);for(const u of[-.25,.25])n.box([e+u,.127,o],[.11,.254,.53],On),n.box([e+u,.03,o],[.18,.06,.61],wt);for(const u of[.42,1.76]){n.rod([e,u-.023,o],[e,u+.023,o],.463,Ot,24),n.rod([e,u-.005,o],[e,u+.005,o],.47,On,24);for(let f=-4;f<=4;f++){const d=e+.457*Math.sin(f*ni/9),h=o-t*.457*Math.cos(f*ni/9);n.rod([d,u-.032,h],[d,u+.034,h],.011,Un,6)}}n.rod([e,2.087,o],[e,2.15,o],.175,Ot,16),n.rod([e,2.15,o],[e,2.55,o],.07,vi,12),n.rod([e,2.27,o],[e,2.323,o],.112,wt,14),t_(n,e,t,i);const a=e+.66;n.rod([a,.24,o],[a,2.54,o],.065,vi,12),n.rod([e+.39,.64,o],[a,.64,o],.075,r,10),n.rod([a,.88,o],[a,1.21,o],.114,r,12);for(const u of[.89,1.2,2.18]){n.rod([a,u-.036,o],[a,u+.036,o],.129,Ot,14),n.rod([a,u-.006,o],[a,u+.006,o],.132,Xn,14);for(const f of[-.077,0,.077]){const d=t*Math.sqrt(.011024999999999998-f**2);n.rod([a+f,u+.036,o-d],[a+f,u+.05,o-d],.013,Xo,6)}}const c=.788*t,l=1.04;n.rod([a,l,o],[a,l,.992*t],.096,r,12,.055),n.rod([a,l,t],[a,l,c],.022,Xo,9),n.add(new nn(.155,.016,6,20),Vr,[a,l,c]);for(let u=0;u<3;u++){const f=u*ni/3+i*.19;n.box([a,l,c],[.306,.019,.016],Vr,[0,0,f])}n.rod([a,l,.815*t],[a,l,.763*t],.039,Vr,12),n.rod([a,l,.763*t],[a,l,.75*t],.023,Xo,6)}function i_(n,e){for(const[t,i,o,r]of[[.24,1.24,.098,On],[2.54,1.24,.103,vi],[2.75,1.46,.073,wt],[2.86,1.14,.042,Un],[2.84,.99,.033,vi]]){n.rod([5.91,t,i*e],[15.4,t,i*e],o,r,12);for(const s of[6.72,9.1,11.41,13.68])n.rod([s-.033,t,i*e],[s+.033,t,i*e],o*1.33,Ot,12)}for(const t of[6.72,9.1,11.41,13.68])n.box([t,2.368,e*1.24],[.06,.074,.92],On),n.rod([t,2.36,e*.81],[t,3.2,e*.81],.013,Un,6),n.box([t,2.37,e*1.675],[.14,.31,.044],wt),n.box([t,2.989,e*.575],[.051,.04,.345],Ot),n.rod([t,3,e*.56],[t,3.2,e*.56],.015,wt,6);for(const t of[.44,.695])n.box([10.56,3.026,t*e],[9.32,.09,.024],wt);if(e<0){n.pipe([[8.25,2.55,-1.24],[8.56,2.37,-1.06],[8.59,1.13,-.97],[8.8,.88,-.93],[9.1,.91,-1.13],[9.18,1.7,-1.24],[9.36,1.92,-1.26]],.032,vi);for(const t of[1.55,2.04])n.rod([8.59,t,-.96],[8.59,t+.04,-.96],.049,Xo,8)}for(let t=0;t<(e<0?3:4);t++){const i=[];for(let o=0;o<=16;o++){const r=5.95+.575*o,s=Math.sin(o*ni*.25+e*.14*t)**2*(e>0?.075+t*.033:.136+t*.074);i.push([r,3.033-s,(.479+t*.061)*e])}n.pipe(i,.019,t===1?vi:Xn,5)}n.pipe([[10.6,3,.57*e],[10.84,2.75,.59*e],[11.28,2.53,.72*e],[11.7,2.8,e],[11.86,3.17,1.24*e]],.016,Xn,6),n.rod([13.63,.05,1.49*e],[13.63,2.78,1.49*e],.088,wt,12),n.box([13.63,1.78,1.39*e],[.5,.073,.076],On),Hi(n,13,[13.63,1.78,1.346*e],.55,.097,e===1?ni:0)}function o_(n){for(const[e,t]of[[6.275,.45],[13.55,.5]]){n.box([e,.002,0],[t,.004,1.48],xo);for(const i of[-.72,-.36,0,.36,.72])n.box([e,.008,i],[t,.012,.022],Ot);for(let i=0;i<14;i++)n.box([e+(i-6.5)*t/14,.012,0],[.016,.016,1.48],wt)}for(const e of[7.3,10.4,13.5]){n.rod([e,3.088,0],[e,3.2,0],.033,wt,10),n.rod([e,3.035,0],[e,3.136,0],.156,On,16,.065),n.rod([e,3.013,0],[e,3.035,0],.175,Un,16),n.ball([e,2.944,0],[.087,.111,.087],["bulb",e===10.4?16760181:13233396]),n.rod([e,2.821,0],[e,2.845,0],.086,Ot,12);for(let t=0;t<8;t++){const i=Math.cos(t*ni/4),o=Math.sin(t*ni/4);n.rod([e+i*.08,2.83,o*.08],[e+i*.127,3.015,o*.127],.006,On,5)}n.add(new nn(.108,.005,5,16),On,[e,2.933,0],[ni/2,0,0])}}const nd=[1.286,1.891],Su=[-.69,0,.69];function r_(n,e,t,i){const o=i===2||i===3?Q0:["paint",i===4?4606279:3356469];n.box([14.755,e-.02,t],[.608,.572,.664],o,void 0,.022),n.box([14.44,e,t],[.067,.458,.614],On,void 0,.026),n.box([14.408,e,t],[.024,.426,.579],xo,void 0,.019),n.box([14.402,e+.237,t],[.113,.018,.62],o);for(const s of[-1,1])n.box([14.419,e,t+s*.315],[.079,.451,.014],o),n.rod([14.431,e-.266,t+s*.306],[14.451,e-.266,t+s*.306],.006,Un,6);const r=e-.261;for(let s=0;s<10;s++)n.box([14.448,r,t-.235+s*.012],[.011,.038,.005],xo);n.box([14.436,r,t-.058],[.029,.038,.066],xo),n.box([14.412,r,t-.058],[.02,.018,.047],Un),n.rod([14.429,r,t+.004],[14.45,r,t+.004],.008,i%3===0?td:ed,9);for(let s=0;s<3;s++){const a=t+.111+s*.064;n.rod([14.401,r,a],[14.454,r,a],.022,Xn,12),n.rod([14.399,r,a],[14.404,r,a],.017,wt,12),n.box([14.397,r,a],[.003,.025,.002],ac,[.47*(i-s),0,0])}}function s_(n){n.box([15.119,1.138,0],[.344,2.198,2.16],On);for(const e of[-1.085,1.085])n.box([14.854,1.138,e],[.847,2.198,.023],On);n.box([14.737,.07,0],[.97,.14,2.19],Xn);for(const e of[-1.061,-.345,.345,1.061]){n.box([14.418,1.144,e],[.095,2.218,.026],Ot);for(const t of[.205,.639,.978,1.574,2.164])n.rod([14.36,t,e],[14.375,t,e],.009,Un,6)}for(const e of[.146,.957,1.57,2.19])n.box([14.656,e,0],[.674,.026,2.181],wt);n.box([14.66,2.227,0],[.79,.038,2.204],Un);for(const[e,t]of nd.entries())for(const[i,o]of Su.entries())r_(n,t,o,e*3+i);for(const[e,t]of Su.entries()){const i=e===1?["paint",9932929]:Q0;n.box([14.422,.436,t],[.121,.535,.638],i),n.box([14.422,.824,t],[.142,.224,.638],On),n.box([14.349,.849,t-.113],[.02,.091,.326],xo),n.box([14.337,.854,t-.113],[.012,.06,.298],Xn),n.box([14.329,.848,t-.113],[.006,.01,.289],Ot);for(let o=0;o<6;o++)n.box([14.334,.767,t-.247+.044*o],[.042,.023,.036],o===4?Vr:Un),n.box([14.338,.857,t+.106+.026*o],[.033,.018,.011],(e+o)%4===0?td:ed);n.box([14.342,.79,t+.17],[.023,.038,.186],xo);for(let o=0;o<9;o++)n.box([14.356,.31+o*.032,t],[.017,.013,.454],Xn);for(const o of[-1,1]){const r=t+o*.276;n.rod([14.268,.319,r],[14.268,.559,r],.018,wt,8);for(const s of[.319,.559])n.rod([14.268,s,r],[14.37,s,r],.017,Un,8)}if(e===1)Hi(n,14,[14.344,.633,t],.385,.065);else for(let o=0;o<4;o++)n.rod([14.34,.632,t+.169-o*.055],[14.37,.632,t+.169-o*.055],.012,o===0?e_:xo,9)}for(const e of[-1,1]){for(let t=0;t<3;t++){const i=e*(.47+.063*t);n.pipe([[14.51,3.035,i],[14.914,3,i],[15.116,2.79,i],[14.94,2.24,i+.115*e]],.023,Xn,6)}n.pipe([[14.78,1.92,1.074*e],[14.61,1.67,1.22*e],[14.39,.66,1.27*e],[14.57,.411,1.17*e],[14.73,.61,1.076*e]],.022,xo,6)}}function a_(n){const e=[13170401,12251850,16762227,15251053,13500383,11657164];for(const[t,i]of nd.entries())for(const[o,r]of Su.entries()){const s=new tn(1,1,16,12),a=s.getAttribute("position");for(let c=0;c<a.count;c++){const l=a.getX(c)*2,u=a.getY(c)*2;a.setXYZ(c,.273*l*(1-.056*u**6),.198*u*(1-.077*l**6),.031*(1-.56*l*l-.44*u*u))}s.computeVertexNormals(),n.add(s,["screen",e[t*3+o]],[14.39,i,r],[0,-ni/2,0])}}function c_(n){for(const t of[-1,1]){for(const[i,o]of[7.6,9.9,12.2].entries())n_(n,o,t,i);i_(n,t),n.flush("Sand filters and pressure mains "+t)}return o_(n),n.flush("Grates and cage lamps"),s_(n),n.flush("Video switchboard and tube housings"),a_(n),n.flush("CRT screens",!1,!1)}const l_=[{name:"pool_to_filter_door",pos:[5.7,1.65,0],normal:[1,0,0],pitch:-.03,maxMae:2.5,maxDiffExclusive:45}],gi=-Math.PI/2;function Qe(n,e,t,i,o,r=!1,s=!1,a=65){return{name:n,fov:a,room:$0(e,t),pose:{x:e,y:Ku(e,t)+1.65,z:t,yaw:i,pitch:o},fixedExposure:0,compareBounce:r,compareToggles:s?["reflections"]:[]}}const u_=[Qe("opening",1.79,8.56,.364,-.127,!0,!0),Qe("underfoot",2.14,4.38,1.355,-.934,!1,!0,49),Qe("reverse_bounce",3.45,-2.16,gi+.029,-.083,!0,!1,75),Qe("doorway_approach",3.9,0,gi,-.02,!1,!1,70),Qe("filter_corridor",8.23,.052,gi+.038,-.096,!0),Qe("crt_monitors",12.77,.22,gi+.124,-.128)],h_={name:"hall_to_glass_pool",pos:[0,1.65,9.3],normal:[0,0,1],pitch:.065,maxMae:2.5,maxDiffExclusive:45},zf=[Qe("entrance",-4.09,-7.58,-2.88,-.073,!1,!1,68),Qe("iron_gate",-3.91,3.4,-2.55,.003,!1,!1,68),Qe("crossing",0,9.3,Math.PI,.085,!1,!1,66),Qe("glass_pool",2.97,11.24,2.94,.108,!0,!0,62),Qe("waterlight",4.97,19.12,2.13,-.29,!1,!0,58),Qe("iris",-5.44,32.1,1.38,.223,!1,!1,49),Qe("reflected_wall",5.18,29.38,-.445,.24,!0,!1,66)],f_={name:"glass_to_underwater",pos:[7.35,1.65,31.2],normal:[1,0,0],pitch:.06,maxMae:2.5,maxDiffExclusive:45},d_=[Qe("bulkhead_door",4.5,31.2,gi,.04,!1,!1,66),Qe("underwater_crossing",7.35,31.2,gi,.08,!1,!1,68),Qe("underwater_corridor",10.2,31.2,gi,.14,!0,!0,70),Qe("whale_dome",16.5,35.2,-1.78,.22,!1,!0,68),Qe("abyss_apse",33.4,31.2,Math.PI/2,.08,!0,!0,68)],p_={name:"underwater_to_geothermal",pos:[33.7,1.65,37.6],normal:[0,0,1],pitch:.05,maxMae:2.5,maxDiffExclusive:45},m_=[Qe("heat_lock_door",32.55,33.75,-2.86,.045,!1,!1,66),Qe("geothermal_crossing",33.7,37.6,Math.PI,.05,!1,!1,68),Qe("geothermal_vault",33.7,42.75,Math.PI,.035,!0,!0,72),Qe("geothermal_underfoot",37.16,46.3,3,-.4,!0,!0,60),Qe("geothermal_lookback",33.7,60.35,0,.09,!0,!1,72),Qe("geothermal_niche",34.75,59.4,2.86,.09,!1,!1,58),Qe("geothermal_aisle",39.05,57.2,.62,-.02,!0,!1,70)],v_={name:"geothermal_to_conservatory",pos:[40.05,1.65,60.4],normal:[1,0,0],pitch:.08,maxMae:2.5,maxDiffExclusive:45},g_=[Qe("garden_gate_door",37.95,59.75,gi-.24,.03,!1,!1,68),Qe("conservatory_crossing",40.05,60.4,gi,.1,!1,!1,70),Qe("conservatory_atrium",41.75,60.4,gi,.145,!0,!0,84),Qe("conservatory_dome",43.6,63.4,gi+.22,.6,!1,!1,80),Qe("conservatory_underfoot",44.1,56.6,-2.18,-.42,!1,!0,62),Qe("conservatory_lookback",60,60.9,Math.PI/2,.05,!0,!1,66),Qe("conservatory_basalt_door",52.3,66.05,2.94,.04,!1,!1,74)],x_={name:"conservatory_to_cliff",pos:[51.4,1.65,70.85],normal:[0,0,1],pitch:.06,maxMae:2.5,maxDiffExclusive:45},y_=[Qe("cliff_crossing",51.4,70.85,Math.PI,.04,!1,!1,68),Qe("cliff_dawn_opening",41.95,75.4,-1.86,.045,!0,!0,74),Qe("cliff_infinity_edge",51.4,86.4,-2.67,-.05,!1,!0,68),Qe("cliff_underfoot",50,83.2,-2.45,-.55,!1,!0,60),Qe("cliff_lookback",51.4,90.8,0,.11,!0,!1,72),Qe("cliff_colonnade",60,74.9,1.36,.06,!0,!1,70)];async function __(){const n=async(ne,ze)=>{Trial.signal.throwIfAborted(),Trial.step(ne,ze),await Trial.paint()},e=document.querySelector("canvas");await n(2,"检查画面能否正常显示");const t=e.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"});if(!t||!t.getExtension("EXT_color_buffer_float"))throw Error("画面无法显示，请打开硬件加速或升级浏览器。");const i=new ax({canvas:e,context:t});i.info.autoReset=!1;const o=new Qf,r=new gn(65,1,.035,110);r.rotation.order="YXZ",r.layers.enable(2);const s=new fy(zf[0].pose),a=new yy,c=Sy();await n(5,"读取六座光影展厅的贴图与光场");const l=await Px(),u=Ry(i,l,c,Ky()),f=u.uniforms,d=new Gy(i,r,c,l.glass,u),h=new yi(o,u),v=Cy();o.add(v);const g=new Qn,m=new Qn,p=new Qn;await n(34,"铺好残破夕阳老泳池"),h.architecture(l.atlas),Zy(h),await n(37,"装配挑廊、暖气管与池岸"),Jy(h),Qy(h),await n(39,"种植外院树木"),Xy(h),await n(41,"连接沙缸、管线与监控台");const y=c_(h);g.add(...o.children.slice(1)),o.add(g),await n(43,"嵌入玫瑰窗和五扇彩色花窗");const{hall:_,sheet:x,focus:T}=wx(l,c,u),b=new yi(o,_);b.architecture(l.hall,!0),await n(44,"砌好拱顶，注满彩绘花窗新池");const S=t3(b);o.add(x),m.add(...o.children.slice(2)),o.add(m),await n(45,"构筑水密青铜门与月夜水下玻璃长廊");const{abyss:A,poolSheet:w,oceanMat:M,glassVaultMat:C,jellyMat:L,whaleMat:z}=Ex(l,c,u,_),I=new yi(o,A);I.architecture(l.abyss,!0);const V=m3(I,M,C,L,z);o.add(w),p.add(...o.children.slice(3)),o.add(p),await n(46,"拧开铁皮热闸，砌起地下红砖蒸汽拱窟");const k=Ix(l,u,_,A),Y=new Qn,G=new yi(o,k.thermal),oe=o3(G);Y.add(...o.children.slice(4)),o.add(Y);const le=new Qn,xe=new yi(o,k.thermal);M3(xe,l.thermal),o.add(k.spring),le.add(...o.children.slice(5)),o.add(le),k.roots.push(Y,le),d.vapour={room:"thermal",...k.steam};const Fe=ne=>{const ze=new Qn;return ze.add(...o.children.slice(ne)),o.add(ze),ze};await Trial.paint();const Ce=Wx(l,c,u),W=$x(l,c,u,Ce.masonry),ae=new yi(o,Ce.masonry),Me=G3(ae),he=Fe(6),Pe=new yi(o,Ce.masonry);B3(Pe,l.storm,Ce),o.add(Ce.mirror,Ce.dome,Ce.rain);const Xe=Fe(7);await Trial.paint();const Le=new yi(o,W.masonry),tt=W3(Le),nt=Fe(8),Ze=new yi(o,W.masonry);K3(Ze,l.dawn,W.foliage),o.add(W.still,W.dome);const F=Fe(9);W.roots.push(nt,F);const St=(ne,ze,it)=>ne.traverse(Xt=>{Xt.isMesh&&!it.test(Xt.name)&&Xt.layers.enable(ze)});St(Xe,4,/^(storm-(gate|basalt)-wall|storm-deck|storm-basin|Rain mirror surface|Storm sky|Slanted rain|Roof panes|Joint grass|Fallen leaves|Four wall lanterns)$/),St(F,5,/^(dawn-north-wall|dawn-deck|dawn-basin|Infinity water surface|Dawn sky|Cliff heath)$/);const Q=j3(o),ee={old:g,glass:m,abyss:p,thermal:le,storm:Xe,dawn:F},$=ty(ee,[[Y,["abyss","thermal"]],[he,["thermal","storm"]],[nt,["storm","dawn"]]]);i.setOpaqueSort($.sort);const de=new ey,Z=[...h.colliders,...b.colliders,...I.colliders,...G.colliders,...xe.colliders,...ae.colliders,...Pe.colliders,...Le.colliders,...Ze.colliders],P=new es,E=new We,O=new D,X=new gn;await n(47,"拾起旧池畔的碎瓷和砂砾");const J=await _y(o,u),j=by(o,f),Se=Dy(i,o,u,y,[{room:"glass",material:_,water:x,y:-.105,bounds:new Jt(new D(-7,-.12,9.6),new D(7,.01,33.6)),decks:["deck-w","deck-e","deck-n","deck-s"],vp:"uGlassVP",map:"uGlassMirror",env:"uVault",eye:[0,2.1,21.65],envSize:512,parity:5},{room:"abyss",material:A,water:w,y:-.095,bounds:new Jt(new D(7.7,-.12,24.7),new D(35.7,.01,37.7)),decks:["abyss-deck"],vp:"uAbyssVP",map:"uAbyssMirror",env:"uAbyssEnv",eye:[21.7,2.35,31.2],envSize:512,parity:6},{room:"thermal",material:k.thermal,water:k.spring,y:-.1,bounds:new Jt(new D(27.7,-.12,38),new D(39.7,.01,62.6)),decks:["thermal-deck","Gutter covers"],vp:"uThermalVP",map:"uThermalMirror",env:"uThermalEnv",eye:[33.7,2.1,51.6],envSize:256,parity:7,sealed:!0},{room:"storm",material:Ce.masonry,water:Ce.mirror,y:-.06,bounds:new Jt(new D(40.4,-.12,50.4),new D(62.4,.2,70.4)),decks:["storm-deck"],vp:"uStormVP",map:"uStormMirror",env:"uStormEnv",eye:[51.4,2.2,60.4],envSize:256,parity:8,sealed:!0,far:110},{room:"dawn",material:W.masonry,water:W.still,y:-.04,bounds:new Jt(new D(39.4,-.12,71.3),new D(63.4,.1,95.3)),decks:["dawn-deck"],vp:"uDawnVP",map:"uDawnMirror",env:"uDawnEnv",eye:[51.4,2.2,82.6],envSize:512,parity:5,sealed:!0,far:110}],{groups:ee,sky:v,boxes:de.boxes,leaves:[[he,["thermal","storm"]],[nt,["storm","dawn"]]]}),ue=f.uRipples.value;let be=0;function Ke(ne,ze,it=1.25,Xt=0){const ri=pe?0:je;if(ue[be].set(ne,ze,ri-Xt,it),be=(be+1)%ue.length,!pe){const Pt=ne-s.pose.x,R=ze-s.pose.z,U=Pt*Math.cos(s.pose.yaw)-R*Math.sin(s.pose.yaw);a.ripple(U/Math.hypot(1,Pt,R))}}let re=null,pe=!1,Re=!1,De=!1,we=!0,je=0,He=0;const Je={nativeResolution:!0,reflections:!0,bouncedLight:!0,cameraMotion:!0,haze:!0,aa:!0,grain:!0,flashlight:!1,sdfOcclusion:!0,landingLight:!0,holdFlashlight:!1,gateOpen:!1};function N(){const ne=Je.nativeResolution?devicePixelRatio:Math.min(devicePixelRatio,1)*.72,ze=De?3840:Math.round(innerWidth*ne),it=De?2160:Math.round(innerHeight*ne);i.setSize(ze,it,!1),r.aspect=ze/it,r.updateProjectionMatrix(),d.resize(ze,it)}N(),addEventListener("resize",()=>{N(),Re&&pe&&fe()});function ve(){const ne=s.cameraPose(je,!pe&&Je.cameraMotion);r.position.set(ne.x,ne.y,ne.z),r.rotation.set(ne.pitch,ne.yaw,0,"YXZ"),r.updateMatrixWorld()}ve(),await n(75,"擦亮瓷砖釉面、深海穹顶与水面倒影");let K="";i.debug.onShaderError=(ne,ze,it,Xt)=>{K=[ne.getProgramInfoLog(ze),ne.getShaderInfoLog(it),ne.getShaderInfoLog(Xt)].join(" "),console.error(K)},yl(o),await i.compileAsync(o,r),k.clip(!0),W.clip(!0),yl(o),yl(k.steam.scene),await i.compileAsync(o,r),d.warm(r),await n(83,"计算拱窗、枝叶与廊柱投影"),c.solar.draw(i,o),c.gallery.draw(i,o),c.storm.draw(i,o),c.dawn.draw(i,o),c.aim(i,o,r,Z),await n(88,"让光落在六座展厅的拱顶与池水上");function te(){f.uFlash.value=0,j.visible=!1,Q.hide(),k.clip(!1),W.clip(!1),Y.visible=!0,oe(0,0),Me(0,0),tt(0,0),Se.capture(),we=!1}te();function ye(){const{x:ne,z:ze}=(re==null?void 0:re.lead)??s.pose,it=Je.gateOpen;S(it?0:ne,it?Vu:ze),V(it?nc:ne,it?Ae.z:ze),oe(it?bt.centre:ne,it?bo:ze),Me(it?Go:ne,it?xn.centre:ze),tt(it?mi.centre:ne,it?Vi:ze)}function fe(ne=0,ze=!0){i.info.reset(),ve(),J(r.position),f.uTime.value=pe?0:je,ye(),we&&(te(),ye()),k.look(r.position.x,r.position.z),W.look(r.position.z),P.setFromProjectionMatrix(E.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse));const it=oi.map(R=>f[R.uniform].value),Xt=de.update(r.position,R=>P.intersectsBox(R),it);for(const[R,U]of Object.entries(ee))U.visible=Xt.active.has(R);Y.visible=p.visible||le.visible,he.visible=le.visible||Xe.visible,nt.visible=Xe.visible||F.visible,Q.show(Xt),v.visible=g.visible,$.enter(Xt.current),(p.visible||le.visible||m.visible&&P.intersectsObject(x))&&T.update(i),j.visible=Je.haze&&(g.visible||p.visible),f.uFlash.value=+Je.flashlight,Je.flashlight&&c.aim(i,o,Je.holdFlashlight?X:r,Z),Se.draw(r,Je.reflections,ze,He);const{x:ri,z:Pt}=r.position;if(d.render(o,r,ne,f.uTime.value,pe,Je,De,{rooms:Xt.active,hallMix:cx(Pt),bloom:Vy(O,[["abyss",b0(Pt)*M0(ri)],["thermal",T0(ri,Pt)],["storm",R0(ri,Pt)],["dawn",C0(ri,Pt)]])}),K)throw Error(K)}const Oe=new Set,xt=()=>{a.start()};a.update(s.pose);const Wt=new m0,st=new ie,Ut=new D,{pool:_n}=Nt,{pool:Qi,jetty:hs}=Kt,fs=[{group:F,y:Qi.water,x:[Qi.x0,Qi.x1],z:[Qi.z0,Qi.z1],dry:(ne,ze)=>Math.abs(ne-Kt.cx)<hs.half&&ze<hs.end},{group:Xe,y:_n.water,x:[_n.x0,_n.x1],z:[_n.z0,_n.z1]},{group:le,y:-.1,x:[30.4,37],z:[44.2,59]},{group:p,y:-.095,x:[11.2,32.2],z:[27.9,34.5]},{group:m,y:-.105,x:[-4.35,4.35],z:[12.55,30.75]}].map(ne=>({...ne,plane:new Fi(new D(0,1,0),-ne.y)}));let ds=0,ps=0,Mt=null,To=!1;e.addEventListener("pointerdown",ne=>{ds=ne.clientX,ps=ne.clientY,e.setPointerCapture(ne.pointerId),xt()}),e.addEventListener("pointermove",ne=>{e.hasPointerCapture(ne.pointerId)&&(Math.hypot(ne.movementX,ne.movementY)>1&&(Mt==null||Mt.stopTour()),s.pose.yaw-=ne.movementX*.003,s.pose.pitch=Us.clamp(s.pose.pitch-ne.movementY*.003,-1.51,1.51),pe&&fe())}),e.addEventListener("pointerup",ne=>{var ri;if(Math.hypot(ne.clientX-ds,ne.clientY-ps)>6)return;const ze=e.getBoundingClientRect();st.set((ne.clientX-ze.left)/ze.width*2-1,-((ne.clientY-ze.top)/ze.height)*2+1),Wt.setFromCamera(st,r);const it=Xu(r.position.x,r.position.z),Xt=[le,Xe,F];for(const Pt of fs)if(!(!Pt.group.visible||(Xt.includes(Pt.group)||Xt.includes(ee[it]))&&Pt.group!==ee[it])&&Wt.ray.intersectPlane(Pt.plane,Ut)&&!(Ut.x<Pt.x[0]||Ut.x>Pt.x[1]||Ut.z<Pt.z[0]||Ut.z>Pt.z[1]||(ri=Pt.dry)!=null&&ri.call(Pt,Ut.x,Ut.z))){Ke(Ut.x,Ut.z,1.35),pe&&fe();break}}),window.addEventListener("keydown",ne=>{if(!(ne.metaKey||ne.ctrlKey||ne.altKey)&&!(ne.target instanceof Element&&ne.target.matches("input, select, textarea"))){if(ne.code==="Space"){if(ne.preventDefault(),ne.repeat||pe||!Re)return;a.stream||xt(),s.requestJump();return}!ne.repeat&&!a.stream&&xt(),Oe.add(ne.code)}}),window.addEventListener("keyup",ne=>Oe.delete(ne.code)),window.addEventListener("blur",()=>Oe.clear()),await n(96,"推开六房展馆大门");const Qo=ry({views:[...u_,...zf,...d_,...m_,...g_,...y_],thresholds:[...l_,h_,f_,p_,v_,x_],hooks:{applyPose(ne,ze=65){Mt==null||Mt.stopTour(),s.setPose(ne),a.update(ne),r.fov=ze,r.updateProjectionMatrix()},readPose:()=>({room:$0(s.pose.x,s.pose.z),pose:{...s.pose}}),renderNow:()=>fe(),onToggle(ne,ze){ne==="bouncedLight"&&Je[ne]!==ze&&(f.uBounceScale.value=+ze,we=!0),ne==="sdfOcclusion"&&(f.uOcclusion.value=+ze),ne==="landingLight"&&(f.uLamp.value=+ze),ne==="holdFlashlight"&&ze&&X.copy(r),Je[ne]=ze,ne==="nativeResolution"&&N()},onFixedExposure(ne){d.fixed=ne},onExposureBias(ne){d.bias=ne},onDeterministic(ne){pe=ne,ne&&(Mt==null||Mt.stopTour(),s.freeze()),we=!0},onHudVisible(ne){Mt==null||Mt.setVisible(ne),ne||(To=!1)},isHudVisible:()=>(Mt==null?void 0:Mt.isVisible())??!1,triggerRipple(ne,ze,it=1.35,Xt=0){Ke(ne,ze,it,Xt),fe()},stepFilm(ne,ze,it){re=ne,je=ze,d.fixed=ne.ev,s.setPose(ne),r.fov=ne.fov,r.updateProjectionMatrix(),fe(it),He++},getAudioStream:()=>a.start(),getCanvas:()=>e,readCamera:()=>({x:r.position.x,y:r.position.y,z:r.position.z,yaw:r.rotation.y,pitch:r.rotation.x,fov:r.fov}),photoSize(ne){De=ne,N()},isReady:()=>Re,readRendererStats:()=>({renderWidth:e.width,renderHeight:e.height,dpr:e.width/innerWidth,geometries:i.info.memory.geometries,textures:i.info.memory.textures,triangles:i.info.render.triangles,drawCalls:i.info.render.calls,workerQueue:0,workerDiscards:0,grounded:s.grounded,footstepCount:s.footstepCount})}});Mt=$3({api:Qo,applyTourPose(ne){s.setPose(ne),a.update(ne)},triggerRipple:(ne,ze,it)=>Ke(ne,ze,it),unlockAudio:xt,toggleDirectorPanel(){To=!To;const ne=document.getElementById("dimillian-director-hud");ne&&(ne.style.display=To?"block":"none")}}),(pe||new URLSearchParams(location.search).get("hud")==="0")&&Mt.setVisible(!1),fe(),Trial.signal.throwIfAborted(),await Trial.ready(),Re=document.getElementById("trial").hidden;let ms=performance.now();function vs(ne){const ze=Math.min(.12,(ne-ms)*.001);ms=ne,!pe&&!re&&(je+=ze,Mt!=null&&Mt.isTouring()?Mt.updateTour(ze):(s.update(ze,Oe,a),a.update(s.pose)),fe(ze,!1),He++),requestAnimationFrame(vs)}requestAnimationFrame(vs)}__().catch(n=>{Trial.fail(n),console.error(n)});
