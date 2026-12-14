var Sc=Object.defineProperty;var wc=(s,t,e)=>t in s?Sc(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var Wo=(s,t,e)=>wc(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fo="170",bc=0,Xo=1,Ec=2,Sh=1,wh=2,Pi=3,ji=0,Xe=1,Be=2,Le=0,dn=1,ti=2,qo=3,Yo=4,bh=5,fi=100,Tc=101,Ac=102,Cc=103,Rc=104,gs=200,Pc=201,Lc=202,Dc=203,yr=204,Sr=205,wr=206,Ic=207,br=208,Uc=209,Nc=210,Fc=211,Oc=212,kc=213,Bc=214,Er=0,Tr=1,Ar=2,jn=3,Cr=4,Rr=5,Pr=6,Lr=7,po=0,zc=1,Hc=2,Yi=0,Eh=1,Th=2,Ah=3,mo=4,Vc=5,Ch=6,Rh=7,Ph=300,Zn=301,Kn=302,fa=303,Dr=304,ya=306,Ni=1e3,Di=1001,Ir=1002,qe=1003,Gc=1004,As=1005,Ge=1006,Ia=1007,Xi=1008,xi=1009,Lh=1010,Dh=1011,Ms=1012,go=1013,fn=1014,Qe=1015,We=1016,vo=1017,_o=1018,pn=1020,Ih=35902,Uh=1021,Nh=1022,ai=1023,Fh=1024,Oh=1025,Yn=1026,mn=1027,xo=1028,Mo=1029,kh=1030,yo=1031,So=1033,ra=33776,oa=33777,la=33778,ha=33779,Ur=35840,Nr=35841,Fr=35842,Or=35843,kr=36196,Br=37492,zr=37496,Hr=37808,Vr=37809,Gr=37810,Wr=37811,Xr=37812,qr=37813,Yr=37814,$r=37815,jr=37816,Zr=37817,Kr=37818,Jr=37819,Qr=37820,to=37821,ca=36492,eo=36494,io=36495,Bh=36283,no=36284,so=36285,ao=36286,Wc=3200,zh=3201,Sa=0,Xc=1,Wi="",ke="srgb",vn="srgb-linear",wa="linear",ae="srgb",wn=7680,$o=519,qc=512,Yc=513,$c=514,Hh=515,jc=516,Zc=517,Kc=518,Jc=519,ro=35044,jo="300 es",Ii=2e3,pa=2001;class ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ua=Math.PI/180,oo=180/Math.PI;function $i(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function Qc(s,t){return(s%t+t)%t}function Na(s,t,e){return(1-e)*s+e*t}function vi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function le(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class vt{constructor(t=0,e=0){vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,i,n,a,r,o,l,h){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h)}set(t,e,i,n,a,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=a,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],c=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],x=n[1],y=n[4],_=n[7],L=n[2],T=n[5],P=n[8];return a[0]=r*v+o*x+l*L,a[3]=r*m+o*y+l*T,a[6]=r*p+o*_+l*P,a[1]=h*v+c*x+d*L,a[4]=h*m+c*y+d*T,a[7]=h*p+c*_+d*P,a[2]=u*v+f*x+g*L,a[5]=u*m+f*y+g*T,a[8]=u*p+f*_+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-i*a*c+i*o*l+n*a*h-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*r-o*h,u=o*l-c*a,f=h*a-r*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*r)*v,t[3]=u*v,t[4]=(c*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=f*v,t[7]=(i*l-h*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*r+h*o)+r+t,-n*h,n*l,-n*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fa=new Vt;function Vh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function td(){const s=ys("canvas");return s.style.display="block",s}const Zo={};function vs(s){s in Zo||(Zo[s]=!0,console.warn(s))}function ed(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function id(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function $n(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Ko=[.64,.33,.3,.6,.15,.06],Jo=[.2126,.7152,.0722],Qo=[.3127,.329],tl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[vn]:{primaries:Ko,whitePoint:Qo,transfer:wa,toXYZ:tl,fromXYZ:el,luminanceCoefficients:Jo,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Ko,whitePoint:Qo,transfer:ae,toXYZ:tl,fromXYZ:el,luminanceCoefficients:Jo,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});let bn;class sd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bn===void 0&&(bn=ys("canvas")),bn.width=t.width,bn.height=t.height;const i=bn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=bn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ys("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=Ui(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ad=0;class Gh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Oa(n[r].image)):a.push(Oa(n[r]))}else a=Oa(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Oa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rd=0;class De extends ts{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,i=Di,n=Di,a=Ge,r=Xi,o=ai,l=xi,h=De.DEFAULT_ANISOTROPY,c=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=$i(),this.name="",this.source=new Gh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Ir:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Ir:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Ph;De.DEFAULT_ANISOTROPY=1;class he{constructor(t=0,e=0,i=0,n=1){he.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,_=(f+1)/2,L=(p+1)/2,T=(c+u)/4,P=(d+v)/4,C=(g+m)/4;return y>_&&y>L?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=T/i,a=P/i):_>L?_<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),i=T/n,a=C/n):L<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(L),i=P/a,n=C/a),this.set(i,n,a,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-c)*(u-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-v)/x,this.z=(u-c)/x,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class od extends ts{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new De(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Gh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ei extends od{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Wh extends De{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ld extends De{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _n{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],h=i[n+1],c=i[n+2],d=i[n+3];const u=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||h!==f||c!==g){let m=1-o;const p=l*u+h*f+c*g+d*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),T=Math.atan2(L,p*x);m=Math.sin(m*T)/L,o=Math.sin(o*T)/L}const _=o*x;if(l=l*m+u*_,h=h*m+f*_,c=c*m+g*_,d=d*m+v*_,m===1-o){const L=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=L,h*=L,c*=L,d*=L}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],d=a[r],u=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+c*d+l*f-h*u,t[e+1]=l*g+c*u+h*d-o*f,t[e+2]=h*g+c*f+o*u-l*d,t[e+3]=c*g-o*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),d=o(a/2),u=l(i/2),f=l(n/2),g=l(a/2);switch(r){case"XYZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"YXZ":this._x=u*c*d+h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"ZXY":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d-u*f*g;break;case"ZYX":this._x=u*c*d-h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d+u*f*g;break;case"YZX":this._x=u*c*d+h*f*g,this._y=h*f*d+u*c*g,this._z=h*c*g-u*f*d,this._w=h*c*d-u*f*g;break;case"XZY":this._x=u*c*d-h*f*g,this._y=h*f*d-u*c*g,this._z=h*c*g+u*f*d,this._w=h*c*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(a-h)*f,this._z=(r-n)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+h)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(a-h)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+c)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(r-n)/f,this._x=(a+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+r*o+n*h-a*l,this._y=n*c+r*l+a*o-i*h,this._z=a*c+r*h+i*l-n*o,this._w=r*c-i*o-n*l-a*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),d=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=r*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=a*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,i=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(il.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*n-o*i),c=2*(o*e-a*n),d=2*(a*i-r*e);return this.x=e+l*h+r*d-o*c,this.y=i+l*c+o*h-a*d,this.z=n+l*d+a*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ka.copy(this).projectOnVector(t),this.sub(ka)}reflect(t){return this.sub(ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ka=new E,il=new _n;class xn{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,hi):hi.fromBufferAttribute(a,r),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(t.matrixWorld),this.union(Cs)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ss),Rs.subVectors(this.max,ss),En.subVectors(t.a,ss),Tn.subVectors(t.b,ss),An.subVectors(t.c,ss),ki.subVectors(Tn,En),Bi.subVectors(An,Tn),Ji.subVectors(En,An);let e=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-Ji.z,Ji.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,Ji.z,0,-Ji.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-Ji.y,Ji.x,0];return!Ba(e,En,Tn,An,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Ba(e,En,Tn,An,Rs))?!1:(Ps.crossVectors(ki,Bi),e=[Ps.x,Ps.y,Ps.z],Ba(e,En,Tn,An,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const wi=[new E,new E,new E,new E,new E,new E,new E,new E],hi=new E,Cs=new xn,En=new E,Tn=new E,An=new E,ki=new E,Bi=new E,Ji=new E,ss=new E,Rs=new E,Ps=new E,Qi=new E;function Ba(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){Qi.fromArray(s,a);const o=n.x*Math.abs(Qi.x)+n.y*Math.abs(Qi.y)+n.z*Math.abs(Qi.z),l=t.dot(Qi),h=e.dot(Qi),c=i.dot(Qi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const hd=new xn,as=new E,za=new E;class Mn{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):hd.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;as.subVectors(t,this.center);const e=as.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(as,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(as.copy(t.center).add(za)),this.expandByPoint(as.copy(t.center).sub(za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new E,Ha=new E,Ls=new E,zi=new E,Va=new E,Ds=new E,Ga=new E;class ba{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ha.copy(t).add(e).multiplyScalar(.5),Ls.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Ha);const a=t.distanceTo(e)*.5,r=-this.direction.dot(Ls),o=zi.dot(this.direction),l=-zi.dot(Ls),h=zi.lengthSq(),c=Math.abs(1-r*r);let d,u,f,g;if(c>0)if(d=r*l-o,u=r*o-l,g=a*c,d>=0)if(u>=-g)if(u<=g){const v=1/c;d*=v,u*=v,f=d*(d+r*u+2*o)+u*(r*d+u+2*l)+h}else u=a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;else u=-a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-r*a+o)),u=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-a,-l),a),f=u*(u+2*l)+h):(d=Math.max(0,-(r*a+o)),u=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+u*(u+2*l)+h);else u=r>0?-a:a,d=Math.max(0,-(r*u+o)),f=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Ha).addScaledVector(Ls,u),f}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const i=bi.dot(this.direction),n=bi.dot(bi)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,n=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,n=(t.min.x-u.x)*h),c>=0?(a=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c):(a=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,n,a){Va.subVectors(e,t),Ds.subVectors(i,t),Ga.crossVectors(Va,Ds);let r=this.direction.dot(Ga),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;zi.subVectors(this.origin,t);const l=o*this.direction.dot(Ds.crossVectors(zi,Ds));if(l<0)return null;const h=o*this.direction.dot(Va.cross(zi));if(h<0||l+h>r)return null;const c=-o*zi.dot(Ga);return c<0?null:this.at(c/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,i,n,a,r,o,l,h,c,d,u,f,g,v,m){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h,c,d,u,f,g,v,m)}set(t,e,i,n,a,r,o,l,h,c,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Cn.setFromMatrixColumn(t,0).length(),a=1/Cn.setFromMatrixColumn(t,1).length(),r=1/Cn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const u=r*c,f=r*d,g=o*c,v=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+g*h,e[5]=u-v*h,e[9]=-o*l,e[2]=v-u*h,e[6]=g+f*h,e[10]=r*l}else if(t.order==="YXZ"){const u=l*c,f=l*d,g=h*c,v=h*d;e[0]=u+v*o,e[4]=g*o-f,e[8]=r*h,e[1]=r*d,e[5]=r*c,e[9]=-o,e[2]=f*o-g,e[6]=v+u*o,e[10]=r*l}else if(t.order==="ZXY"){const u=l*c,f=l*d,g=h*c,v=h*d;e[0]=u-v*o,e[4]=-r*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*c,e[9]=v-u*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const u=r*c,f=r*d,g=o*c,v=o*d;e[0]=l*c,e[4]=g*h-f,e[8]=u*h+v,e[1]=l*d,e[5]=v*h+u,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*h,g=o*l,v=o*h;e[0]=l*c,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,f=r*h,g=o*l,v=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+v,e[5]=r*c,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*c,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,dd)}lookAt(t,e,i){const n=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Hi.crossVectors(i,Ze),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Hi.crossVectors(i,Ze)),Hi.normalize(),Is.crossVectors(Ze,Hi),n[0]=Hi.x,n[4]=Is.x,n[8]=Ze.x,n[1]=Hi.y,n[5]=Is.y,n[9]=Ze.y,n[2]=Hi.z,n[6]=Is.z,n[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],c=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],x=i[3],y=i[7],_=i[11],L=i[15],T=n[0],P=n[4],C=n[8],S=n[12],M=n[1],R=n[5],I=n[9],k=n[13],B=n[2],q=n[6],z=n[10],J=n[14],W=n[3],Q=n[7],nt=n[11],mt=n[15];return a[0]=r*T+o*M+l*B+h*W,a[4]=r*P+o*R+l*q+h*Q,a[8]=r*C+o*I+l*z+h*nt,a[12]=r*S+o*k+l*J+h*mt,a[1]=c*T+d*M+u*B+f*W,a[5]=c*P+d*R+u*q+f*Q,a[9]=c*C+d*I+u*z+f*nt,a[13]=c*S+d*k+u*J+f*mt,a[2]=g*T+v*M+m*B+p*W,a[6]=g*P+v*R+m*q+p*Q,a[10]=g*C+v*I+m*z+p*nt,a[14]=g*S+v*k+m*J+p*mt,a[3]=x*T+y*M+_*B+L*W,a[7]=x*P+y*R+_*q+L*Q,a[11]=x*C+y*I+_*z+L*nt,a[15]=x*S+y*k+_*J+L*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*d-n*h*d-a*o*u+i*h*u+n*o*f-i*l*f)+v*(+e*l*f-e*h*u+a*r*u-n*r*f+n*h*c-a*l*c)+m*(+e*h*d-e*o*f-a*r*d+i*r*f+a*o*c-i*h*c)+p*(-n*o*c-e*l*d+e*o*u+n*r*d-i*r*u+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=d*m*h-v*u*h+v*l*f-o*m*f-d*l*p+o*u*p,y=g*u*h-c*m*h-g*l*f+r*m*f+c*l*p-r*u*p,_=c*v*h-g*d*h+g*o*f-r*v*f-c*o*p+r*d*p,L=g*d*l-c*v*l-g*o*u+r*v*u+c*o*m-r*d*m,T=e*x+i*y+n*_+a*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/T;return t[0]=x*P,t[1]=(v*u*a-d*m*a-v*n*f+i*m*f+d*n*p-i*u*p)*P,t[2]=(o*m*a-v*l*a+v*n*h-i*m*h-o*n*p+i*l*p)*P,t[3]=(d*l*a-o*u*a-d*n*h+i*u*h+o*n*f-i*l*f)*P,t[4]=y*P,t[5]=(c*m*a-g*u*a+g*n*f-e*m*f-c*n*p+e*u*p)*P,t[6]=(g*l*a-r*m*a-g*n*h+e*m*h+r*n*p-e*l*p)*P,t[7]=(r*u*a-c*l*a+c*n*h-e*u*h-r*n*f+e*l*f)*P,t[8]=_*P,t[9]=(g*d*a-c*v*a-g*i*f+e*v*f+c*i*p-e*d*p)*P,t[10]=(r*v*a-g*o*a+g*i*h-e*v*h-r*i*p+e*o*p)*P,t[11]=(c*o*a-r*d*a-c*i*h+e*d*h+r*i*f-e*o*f)*P,t[12]=L*P,t[13]=(c*v*n-g*d*n+g*i*u-e*v*u-c*i*m+e*d*m)*P,t[14]=(g*o*n-r*v*n-g*i*l+e*v*l+r*i*m-e*o*m)*P,t[15]=(r*d*n-c*o*n+c*i*l-e*d*l-r*i*u+e*o*u)*P,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,h=a*r,c=a*o;return this.set(h*r+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*r,0,h*l-n*o,c*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,h=a+a,c=r+r,d=o+o,u=a*h,f=a*c,g=a*d,v=r*c,m=r*d,p=o*d,x=l*h,y=l*c,_=l*d,L=i.x,T=i.y,P=i.z;return n[0]=(1-(v+p))*L,n[1]=(f+_)*L,n[2]=(g-y)*L,n[3]=0,n[4]=(f-_)*T,n[5]=(1-(u+p))*T,n[6]=(m+x)*T,n[7]=0,n[8]=(g+y)*P,n[9]=(m-x)*P,n[10]=(1-(u+v))*P,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=Cn.set(n[0],n[1],n[2]).length();const r=Cn.set(n[4],n[5],n[6]).length(),o=Cn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],ci.copy(this);const h=1/a,c=1/r,d=1/o;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=Ii){const l=this.elements,h=2*a/(e-t),c=2*a/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(o===Ii)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===pa)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=Ii){const l=this.elements,h=1/(e-t),c=1/(i-n),d=1/(r-a),u=(e+t)*h,f=(i+n)*c;let g,v;if(o===Ii)g=(r+a)*d,v=-2*d;else if(o===pa)g=a*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Cn=new E,ci=new jt,cd=new E(0,0,0),dd=new E(1,1,1),Hi=new E,Is=new E,Ze=new E,nl=new jt,sl=new _n;class pi{constructor(t=0,e=0,i=0,n=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],h=n[5],c=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ve(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sl.setFromEuler(this),this.setFromQuaternion(sl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class wo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ud=0;const al=new E,Rn=new _n,Ei=new jt,Us=new E,rs=new E,fd=new E,pd=new _n,rl=new E(1,0,0),ol=new E(0,1,0),ll=new E(0,0,1),hl={type:"added"},md={type:"removed"},Pn={type:"childadded",child:null},Wa={type:"childremoved",child:null};class Se extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new E,e=new pi,i=new _n,n=new E(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Vt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.multiply(Rn),this}rotateOnWorldAxis(t,e){return Rn.setFromAxisAngle(t,e),this.quaternion.premultiply(Rn),this}rotateX(t){return this.rotateOnAxis(rl,t)}rotateY(t){return this.rotateOnAxis(ol,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return al.copy(t).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rl,t)}translateY(t){return this.translateOnAxis(ol,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Us.copy(t):Us.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(rs,Us,this.up):Ei.lookAt(Us,rs,this.up),this.quaternion.setFromRotationMatrix(Ei),n&&(Ei.extractRotation(n.matrixWorld),Rn.setFromRotationMatrix(Ei),this.quaternion.premultiply(Rn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hl),Pn.child=t,this.dispatchEvent(Pn),Pn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(md),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hl),Pn.child=t,this.dispatchEvent(Pn),Pn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rs,pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Se.DEFAULT_UP=new E(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new E,Ti=new E,Xa=new E,Ai=new E,Ln=new E,Dn=new E,cl=new E,qa=new E,Ya=new E,$a=new E,ja=new he,Za=new he,Ka=new he;class si{constructor(t=new E,e=new E,i=new E){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),di.subVectors(t,e),n.cross(di);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){di.subVectors(n,e),Ti.subVectors(i,e),Xa.subVectors(t,e);const r=di.dot(di),o=di.dot(Ti),l=di.dot(Xa),h=Ti.dot(Ti),c=Ti.dot(Xa),d=r*h-o*o;if(d===0)return a.set(0,0,0),null;const u=1/d,f=(h*l-o*c)*u,g=(r*c-o*l)*u;return a.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ai.x),l.addScaledVector(r,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return ja.setScalar(0),Za.setScalar(0),Ka.setScalar(0),ja.fromBufferAttribute(t,e),Za.fromBufferAttribute(t,i),Ka.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(ja,a.x),r.addScaledVector(Za,a.y),r.addScaledVector(Ka,a.z),r}static isFrontFacing(t,e,i,n){return di.subVectors(i,e),Ti.subVectors(t,e),di.cross(Ti).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),di.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return si.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Ln.subVectors(n,i),Dn.subVectors(a,i),qa.subVectors(t,i);const l=Ln.dot(qa),h=Dn.dot(qa);if(l<=0&&h<=0)return e.copy(i);Ya.subVectors(t,n);const c=Ln.dot(Ya),d=Dn.dot(Ya);if(c>=0&&d<=c)return e.copy(n);const u=l*d-c*h;if(u<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(Ln,r);$a.subVectors(t,a);const f=Ln.dot($a),g=Dn.dot($a);if(g>=0&&f<=g)return e.copy(a);const v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(Dn,o);const m=c*g-f*d;if(m<=0&&d-c>=0&&f-g>=0)return cl.subVectors(a,n),o=(d-c)/(d-c+(f-g)),e.copy(n).addScaledVector(cl,o);const p=1/(m+v+u);return r=v*p,o=u*p,e.copy(i).addScaledVector(Ln,r).addScaledVector(Dn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Ja(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class It{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=Qc(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=Ja(r,a,t+1/3),this.g=Ja(r,a,t),this.b=Ja(r,a,t-1/3)}return Zt.toWorkingColorSpace(this,n),this}setStyle(t,e=ke){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const i=Xh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Zt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ve(Oe.r*255,0,255))*65536+Math.round(Ve(Oe.g*255,0,255))*256+Math.round(Ve(Oe.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(Oe.copy(this),e);const i=Oe.r,n=Oe.g,a=Oe.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const d=r-o;switch(h=c<=.5?d/(r+o):d/(2-r-o),r){case i:l=(n-a)/d+(n<a?6:0);break;case n:l=(a-i)/d+2;break;case a:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ke){Zt.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,i=Oe.g,n=Oe.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Ns);const i=Na(Vi.h,Ns.h,e),n=Na(Vi.s,Ns.s,e),a=Na(Vi.l,Ns.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new It;It.NAMES=Xh;let gd=0;class Mi extends ts{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=$i(),this.name="",this.blending=dn,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yr,this.blendDst=Sr,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wn,this.stencilZFail=wn,this.stencilZPass=wn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==dn&&(i.blending=this.blending),this.side!==ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yr&&(i.blendSrc=this.blendSrc),this.blendDst!==Sr&&(i.blendDst=this.blendDst),this.blendEquation!==fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$o&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ce extends Mi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Li=vd();function vd(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,a[l]=h|c}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:r,offsetTable:o}}function _d(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ve(s,-65504,65504),Li.floatView[0]=s;const t=Li.uint32View[0],e=t>>23&511;return Li.baseTable[e]+((t&8388607)>>Li.shiftTable[e])}function xd(s){const t=s>>10;return Li.uint32View[0]=Li.mantissaTable[Li.offsetTable[t]+(s&1023)]+Li.exponentTable[t],Li.floatView[0]}const Fs={toHalfFloat:_d,fromHalfFloat:xd},we=new E,Os=new vt;class Ie{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ro,this.updateRanges=[],this.gpuType=Qe,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Os.fromBufferAttribute(this,e),Os.applyMatrix3(t),this.setXY(e,Os.x,Os.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vi(e,this.array)),e}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vi(e,this.array)),e}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vi(e,this.array)),e}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),a=le(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ro&&(t.usage=this.usage),t}}class qh extends Ie{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Yh extends Ie{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class re extends Ie{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Md=0;const ni=new jt,Qa=new Se,In=new E,Ke=new xn,os=new xn,Re=new E;class xe extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vh(t)?Yh:qh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Vt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return Qa.lookAt(t),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(In).negate(),this.translate(In.x,In.y,In.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(i,3))}else{for(let i=0,n=e.count;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Ke.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];os.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Ke.min,os.min),Ke.expandByPoint(Re),Re.addVectors(Ke.max,os.max),Ke.expandByPoint(Re)):(Ke.expandByPoint(os.min),Ke.expandByPoint(os.max))}Ke.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)Re.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Re));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Re.fromBufferAttribute(o,h),l&&(In.fromBufferAttribute(t,h),Re.add(In)),n=Math.max(n,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new E,l[C]=new E;const h=new E,c=new E,d=new E,u=new vt,f=new vt,g=new vt,v=new E,m=new E;function p(C,S,M){h.fromBufferAttribute(i,C),c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),u.fromBufferAttribute(a,C),f.fromBufferAttribute(a,S),g.fromBufferAttribute(a,M),c.sub(h),d.sub(h),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(R),o[C].add(v),o[S].add(v),o[M].add(v),l[C].add(m),l[S].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,S=x.length;C<S;++C){const M=x[C],R=M.start,I=M.count;for(let k=R,B=R+I;k<B;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new E,_=new E,L=new E,T=new E;function P(C){L.fromBufferAttribute(n,C),T.copy(L);const S=o[C];y.copy(S),y.sub(L.multiplyScalar(L.dot(S))).normalize(),_.crossVectors(T,S);const R=_.dot(l[C])<0?-1:1;r.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,S=x.length;C<S;++C){const M=x[C],R=M.start,I=M.count;for(let k=R,B=R+I;k<B;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new E,a=new E,r=new E,o=new E,l=new E,h=new E,c=new E,d=new E;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),c.subVectors(r,a),d.subVectors(n,a),c.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),a.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,a),d.subVectors(n,a),c.cross(d),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)u[g++]=h[f++]}return new Ie(u,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=t(l,i);e.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let c=0,d=h.length;c<d;c++){const u=h[c],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){const f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(e))}const a=t.morphAttributes;for(const h in a){const c=[],d=a[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const d=r[h];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dl=new jt,tn=new ba,ks=new Mn,ul=new E,Bs=new E,zs=new E,Hs=new E,tr=new E,Vs=new E,fl=new E,Gs=new E;class F extends Se{constructor(t=new xe,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){Vs.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const c=o[l],d=a[l];c!==0&&(tr.fromBufferAttribute(d,t),r?Vs.addScaledVector(tr,c):Vs.addScaledVector(tr.sub(e),c))}e.add(Vs)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere),ks.applyMatrix4(a),tn.copy(t.ray).recast(t.near),!(ks.containsPoint(tn.origin)===!1&&(tn.intersectSphere(ks,ul)===null||tn.origin.distanceToSquared(ul)>(t.far-t.near)**2))&&(dl.copy(a).invert(),tn.copy(t.ray).applyMatrix4(dl),!(i.boundingBox!==null&&tn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,tn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,d=a.attributes.normal,u=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,L=y;_<L;_+=3){const T=o.getX(_),P=o.getX(_+1),C=o.getX(_+2);n=Ws(this,p,t,i,h,c,d,T,P,C),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);n=Ws(this,r,t,i,h,c,d,x,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=x,L=y;_<L;_+=3){const T=_,P=_+1,C=_+2;n=Ws(this,p,t,i,h,c,d,T,P,C),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,y=m+1,_=m+2;n=Ws(this,r,t,i,h,c,d,x,y,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function yd(s,t,e,i,n,a,r,o){let l;if(t.side===Xe?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===ji,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Gs);return h<e.near||h>e.far?null:{distance:h,point:Gs.clone(),object:s}}function Ws(s,t,e,i,n,a,r,o,l,h){s.getVertexPosition(o,Bs),s.getVertexPosition(l,zs),s.getVertexPosition(h,Hs);const c=yd(s,t,e,i,Bs,zs,Hs,fl);if(c){const d=new E;si.getBarycoord(fl,Bs,zs,Hs,d),n&&(c.uv=si.getInterpolatedAttribute(n,o,l,h,d,new vt)),a&&(c.uv1=si.getInterpolatedAttribute(a,o,l,h,d,new vt)),r&&(c.normal=si.getInterpolatedAttribute(r,o,l,h,d,new E),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const u={a:o,b:l,c:h,normal:new E,materialIndex:0};si.getNormal(Bs,zs,Hs,u.normal),c.face=u,c.barycoord=d}return c}class ut extends xe{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],c=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,a,4),g("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new re(h,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(d,2));function g(v,m,p,x,y,_,L,T,P,C,S){const M=_/P,R=L/C,I=_/2,k=L/2,B=T/2,q=P+1,z=C+1;let J=0,W=0;const Q=new E;for(let nt=0;nt<z;nt++){const mt=nt*R-k;for(let Et=0;Et<q;Et++){const kt=Et*M-I;Q[v]=kt*x,Q[m]=mt*y,Q[p]=B,h.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=T>0?1:-1,c.push(Q.x,Q.y,Q.z),d.push(Et/P),d.push(1-nt/C),J+=1}}for(let nt=0;nt<C;nt++)for(let mt=0;mt<P;mt++){const Et=u+mt+q*nt,kt=u+mt+q*(nt+1),Y=u+(mt+1)+q*(nt+1),et=u+(mt+1)+q*nt;l.push(Et,kt,et),l.push(kt,Y,et),W+=6}o.addGroup(f,W,S),f+=W,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ut(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Jn(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function He(s){const t={};for(let e=0;e<s.length;e++){const i=Jn(s[e]);for(const n in i)t[n]=i[n]}return t}function Sd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function $h(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const _i={clone:Jn,merge:He};var wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends Mi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jn(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class jh extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new E,pl=new vt,ml=new vt;class Je extends jh{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oo*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,pl,ml),e.subVectors(ml,pl)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/h,n*=r.width/l,i*=r.height/h}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Un=-90,Nn=1;class Ed extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Je(Un,Nn,t,e);n.layers=this.layers,this.add(n);const a=new Je(Un,Nn,t,e);a.layers=this.layers,this.add(a);const r=new Je(Un,Nn,t,e);r.layers=this.layers,this.add(r);const o=new Je(Un,Nn,t,e);o.layers=this.layers,this.add(o);const l=new Je(Un,Nn,t,e);l.layers=this.layers,this.add(l);const h=new Je(Un,Nn,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const h of e)this.remove(h);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Zh extends De{constructor(t,e,i,n,a,r,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Zn,super(t,e,i,n,a,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Td extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Zh(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ut(5,5,5),a=new ye({name:"CubemapFromEquirect",uniforms:Jn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:Le});a.uniforms.tEquirect.value=e;const r=new F(n,a),o=e.minFilter;return e.minFilter===Xi&&(e.minFilter=Ge),new Ed(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const er=new E,Ad=new E,Cd=new Vt;class ln{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=er.subVectors(i,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(er),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Cd.getNormalMatrix(t),n=this.coplanarPoint(er).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const en=new Mn,Xs=new E;class bo{constructor(t=new ln,e=new ln,i=new ln,n=new ln,a=new ln,r=new ln){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],h=n[4],c=n[5],d=n[6],u=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],x=n[13],y=n[14],_=n[15];if(i[0].setComponents(l-a,u-h,m-f,_-p).normalize(),i[1].setComponents(l+a,u+h,m+f,_+p).normalize(),i[2].setComponents(l+r,u+c,m+g,_+x).normalize(),i[3].setComponents(l-r,u-c,m-g,_-x).normalize(),i[4].setComponents(l-o,u-d,m-v,_-y).normalize(),e===Ii)i[5].setComponents(l+o,u+d,m+v,_+y).normalize();else if(e===pa)i[5].setComponents(o,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),en.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),en.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(en)}intersectsSprite(t){return en.center.set(0,0,0),en.radius=.7071067811865476,en.applyMatrix4(t.matrixWorld),this.intersectsSphere(en)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Xs.x=n.normal.x>0?t.max.x:t.min.x,Xs.y=n.normal.y>0?t.max.y:t.min.y,Xs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Kh(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Rd(s){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,d=h.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,h){const c=l.array,d=l.updateRanges;if(s.bindBuffer(h,o),d.length===0)s.bufferSubData(h,0,c);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:a,update:r}}class ri extends xe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,d=t/o,u=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const x=p*u-r;for(let y=0;y<h;y++){const _=y*d-a;g.push(_,-x,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+h*p,_=x+h*(p+1),L=x+1+h*(p+1),T=x+1+h*p;f.push(y,_,T),f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.width,t.height,t.widthSegments,t.heightSegments)}}var Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Id=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kd=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#ifdef USE_BUMPMAP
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,tu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,eu=`vec3 transformedNormal = objectNormal;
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
#endif`,iu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,su=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,au=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ru="gl_FragColor = linearToOutputTexel( gl_FragColor );",ou=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lu=`#ifdef USE_ENVMAP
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
#endif`,hu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cu=`#ifdef USE_ENVMAP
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
#endif`,du=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uu=`#ifdef USE_ENVMAP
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
#endif`,fu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vu=`#ifdef USE_GRADIENTMAP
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
}`,_u=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yu=`uniform bool receiveShadow;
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
#endif`,Su=`#ifdef USE_ENVMAP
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
#endif`,wu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Au=`PhysicalMaterial material;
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
#endif`,Cu=`struct PhysicalMaterial {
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
}`,Ru=`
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
#endif`,Pu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Du=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ou=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ku=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bu=`#if defined( USE_POINTS_UV )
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
#endif`,zu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xu=`#ifdef USE_MORPHTARGETS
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
#endif`,qu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$u=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ju=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ku=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ju=`#ifdef USE_NORMALMAP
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
#endif`,Qu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ef=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,df=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mf=`float getShadowMask() {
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
}`,gf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vf=`#ifdef USE_SKINNING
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
#endif`,_f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xf=`#ifdef USE_SKINNING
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
#endif`,Mf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bf=`#ifdef USE_TRANSMISSION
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
#endif`,Ef=`#ifdef USE_TRANSMISSION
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lf=`uniform sampler2D t2D;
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,If=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`#include <common>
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
}`,Of=`#if DEPTH_PACKING == 3200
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
}`,kf=`#define DISTANCE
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
}`,Bf=`#define DISTANCE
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
}`,zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vf=`uniform float scale;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Wf=`#include <common>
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
}`,Xf=`uniform vec3 diffuse;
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
}`,qf=`#define LAMBERT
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
}`,Yf=`#define LAMBERT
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
}`,$f=`#define MATCAP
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
}`,jf=`#define MATCAP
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
}`,Zf=`#define NORMAL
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
}`,Kf=`#define NORMAL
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
}`,Jf=`#define PHONG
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
}`,Qf=`#define PHONG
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
}`,tp=`#define STANDARD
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
}`,ep=`#define STANDARD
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
}`,ip=`#define TOON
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
}`,np=`#define TOON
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
}`,sp=`uniform float size;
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
}`,ap=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,op=`uniform vec3 color;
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
}`,lp=`uniform float rotation;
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
}`,hp=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Pd,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Id,alphatest_fragment:Ud,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:kd,batching_vertex:Bd,begin_vertex:zd,beginnormal_vertex:Hd,bsdfs:Vd,iridescence_fragment:Gd,bumpmap_pars_fragment:Wd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:Yd,clipping_planes_vertex:$d,color_fragment:jd,color_pars_fragment:Zd,color_pars_vertex:Kd,color_vertex:Jd,common:Qd,cube_uv_reflection_fragment:tu,defaultnormal_vertex:eu,displacementmap_pars_vertex:iu,displacementmap_vertex:nu,emissivemap_fragment:su,emissivemap_pars_fragment:au,colorspace_fragment:ru,colorspace_pars_fragment:ou,envmap_fragment:lu,envmap_common_pars_fragment:hu,envmap_pars_fragment:cu,envmap_pars_vertex:du,envmap_physical_pars_fragment:Su,envmap_vertex:uu,fog_vertex:fu,fog_pars_vertex:pu,fog_fragment:mu,fog_pars_fragment:gu,gradientmap_pars_fragment:vu,lightmap_pars_fragment:_u,lights_lambert_fragment:xu,lights_lambert_pars_fragment:Mu,lights_pars_begin:yu,lights_toon_fragment:wu,lights_toon_pars_fragment:bu,lights_phong_fragment:Eu,lights_phong_pars_fragment:Tu,lights_physical_fragment:Au,lights_physical_pars_fragment:Cu,lights_fragment_begin:Ru,lights_fragment_maps:Pu,lights_fragment_end:Lu,logdepthbuf_fragment:Du,logdepthbuf_pars_fragment:Iu,logdepthbuf_pars_vertex:Uu,logdepthbuf_vertex:Nu,map_fragment:Fu,map_pars_fragment:Ou,map_particle_fragment:ku,map_particle_pars_fragment:Bu,metalnessmap_fragment:zu,metalnessmap_pars_fragment:Hu,morphinstance_vertex:Vu,morphcolor_vertex:Gu,morphnormal_vertex:Wu,morphtarget_pars_vertex:Xu,morphtarget_vertex:qu,normal_fragment_begin:Yu,normal_fragment_maps:$u,normal_pars_fragment:ju,normal_pars_vertex:Zu,normal_vertex:Ku,normalmap_pars_fragment:Ju,clearcoat_normal_fragment_begin:Qu,clearcoat_normal_fragment_maps:tf,clearcoat_pars_fragment:ef,iridescence_pars_fragment:nf,opaque_fragment:sf,packing:af,premultiplied_alpha_fragment:rf,project_vertex:of,dithering_fragment:lf,dithering_pars_fragment:hf,roughnessmap_fragment:cf,roughnessmap_pars_fragment:df,shadowmap_pars_fragment:uf,shadowmap_pars_vertex:ff,shadowmap_vertex:pf,shadowmask_pars_fragment:mf,skinbase_vertex:gf,skinning_pars_vertex:vf,skinning_vertex:_f,skinnormal_vertex:xf,specularmap_fragment:Mf,specularmap_pars_fragment:yf,tonemapping_fragment:Sf,tonemapping_pars_fragment:wf,transmission_fragment:bf,transmission_pars_fragment:Ef,uv_pars_fragment:Tf,uv_pars_vertex:Af,uv_vertex:Cf,worldpos_vertex:Rf,background_vert:Pf,background_frag:Lf,backgroundCube_vert:Df,backgroundCube_frag:If,cube_vert:Uf,cube_frag:Nf,depth_vert:Ff,depth_frag:Of,distanceRGBA_vert:kf,distanceRGBA_frag:Bf,equirect_vert:zf,equirect_frag:Hf,linedashed_vert:Vf,linedashed_frag:Gf,meshbasic_vert:Wf,meshbasic_frag:Xf,meshlambert_vert:qf,meshlambert_frag:Yf,meshmatcap_vert:$f,meshmatcap_frag:jf,meshnormal_vert:Zf,meshnormal_frag:Kf,meshphong_vert:Jf,meshphong_frag:Qf,meshphysical_vert:tp,meshphysical_frag:ep,meshtoon_vert:ip,meshtoon_frag:np,points_vert:sp,points_frag:ap,shadow_vert:rp,shadow_frag:op,sprite_vert:lp,sprite_frag:hp},ot={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},gi={basic:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new It(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:He([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:He([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:He([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new It(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:He([ot.points,ot.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:He([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:He([ot.common,ot.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:He([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:He([ot.sprite,ot.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:He([ot.common,ot.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:He([ot.lights,ot.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};gi.physical={uniforms:He([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const qs={r:0,b:0,g:0},nn=new pi,cp=new jt;function dp(s,t,e,i,n,a,r){const o=new It(0);let l=a===!0?0:1,h,c,d=null,u=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const _=g(x);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,y){const _=g(y);_&&(_.isCubeTexture||_.mapping===ya)?(c===void 0&&(c=new F(new ut(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Jn(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),nn.copy(y.backgroundRotation),nn.x*=-1,nn.y*=-1,nn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(nn.y*=-1,nn.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(nn)),c.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ae,(d!==_||u!==_.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new F(new ri(2,2),new ye({name:"BackgroundMaterial",uniforms:Jn(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Zt.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function p(x,y){x.getRGB(qs,$h(s)),i.buffers.color.setClear(qs.r,qs.g,qs.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function up(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,r=!1;function o(M,R,I,k,B){let q=!1;const z=d(k,I,R);a!==z&&(a=z,h(a.object)),q=f(M,k,I,B),q&&g(M,k,I,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,_(M,R,I,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function h(M){return s.bindVertexArray(M)}function c(M){return s.deleteVertexArray(M)}function d(M,R,I){const k=I.wireframe===!0;let B=i[M.id];B===void 0&&(B={},i[M.id]=B);let q=B[R.id];q===void 0&&(q={},B[R.id]=q);let z=q[k];return z===void 0&&(z=u(l()),q[k]=z),z}function u(M){const R=[],I=[],k=[];for(let B=0;B<e;B++)R[B]=0,I[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,R,I,k){const B=a.attributes,q=R.attributes;let z=0;const J=I.getAttributes();for(const W in J)if(J[W].location>=0){const nt=B[W];let mt=q[W];if(mt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),nt===void 0||nt.attribute!==mt||mt&&nt.data!==mt.data)return!0;z++}return a.attributesNum!==z||a.index!==k}function g(M,R,I,k){const B={},q=R.attributes;let z=0;const J=I.getAttributes();for(const W in J)if(J[W].location>=0){let nt=q[W];nt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));const mt={};mt.attribute=nt,nt&&nt.data&&(mt.data=nt.data),B[W]=mt,z++}a.attributes=B,a.attributesNum=z,a.index=k}function v(){const M=a.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){const I=a.newAttributes,k=a.enabledAttributes,B=a.attributeDivisors;I[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),B[M]!==R&&(s.vertexAttribDivisor(M,R),B[M]=R)}function x(){const M=a.newAttributes,R=a.enabledAttributes;for(let I=0,k=R.length;I<k;I++)R[I]!==M[I]&&(s.disableVertexAttribArray(I),R[I]=0)}function y(M,R,I,k,B,q,z){z===!0?s.vertexAttribIPointer(M,R,I,B,q):s.vertexAttribPointer(M,R,I,k,B,q)}function _(M,R,I,k){v();const B=k.attributes,q=I.getAttributes(),z=R.defaultAttributeValues;for(const J in q){const W=q[J];if(W.location>=0){let Q=B[J];if(Q===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){const nt=Q.normalized,mt=Q.itemSize,Et=t.get(Q);if(Et===void 0)continue;const kt=Et.buffer,Y=Et.type,et=Et.bytesPerElement,gt=Y===s.INT||Y===s.UNSIGNED_INT||Q.gpuType===go;if(Q.isInterleavedBufferAttribute){const st=Q.data,wt=st.stride,Rt=Q.offset;if(st.isInstancedInterleavedBuffer){for(let Nt=0;Nt<W.locationSize;Nt++)p(W.location+Nt,st.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,kt);for(let Nt=0;Nt<W.locationSize;Nt++)y(W.location+Nt,mt/W.locationSize,Y,nt,wt*et,(Rt+mt/W.locationSize*Nt)*et,gt)}else{if(Q.isInstancedBufferAttribute){for(let st=0;st<W.locationSize;st++)p(W.location+st,Q.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let st=0;st<W.locationSize;st++)m(W.location+st);s.bindBuffer(s.ARRAY_BUFFER,kt);for(let st=0;st<W.locationSize;st++)y(W.location+st,mt/W.locationSize,Y,nt,mt*et,mt/W.locationSize*st*et,gt)}}else if(z!==void 0){const nt=z[J];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(W.location,nt);break;case 3:s.vertexAttrib3fv(W.location,nt);break;case 4:s.vertexAttrib4fv(W.location,nt);break;default:s.vertexAttrib1fv(W.location,nt)}}}}x()}function L(){C();for(const M in i){const R=i[M];for(const I in R){const k=R[I];for(const B in k)c(k[B].object),delete k[B];delete R[I]}delete i[M]}}function T(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const I in R){const k=R[I];for(const B in k)c(k[B].object),delete k[B];delete R[I]}delete i[M.id]}function P(M){for(const R in i){const I=i[R];if(I[M.id]===void 0)continue;const k=I[M.id];for(const B in k)c(k[B].object),delete k[B];delete I[M.id]}}function C(){S(),r=!0,a!==n&&(a=n,h(a.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function fp(s,t,e){let i;function n(h){i=h}function a(h,c){s.drawArrays(i,h,c),e.update(c,i,1)}function r(h,c,d){d!==0&&(s.drawArraysInstanced(i,h,c,d),e.update(c,i,d))}function o(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,d);let f=0;for(let g=0;g<d;g++)f+=c[g];e.update(f,i,1)}function l(h,c,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)r(h[g],c[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=c[v]*u[v];e.update(g,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function pp(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(P){return!(P!==ai&&i.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const C=P===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==xi&&i.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Qe&&!C)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,T=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:L,maxSamples:T}}function mp(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new ln,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||a&&!m)a?c(null):h();else{const x=a?0:i,y=x*4;let _=p.clippingState||null;l.value=_,_=c(g,u,y,f);for(let L=0;L!==y;++L)_[L]=e[L];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==v;++y,_+=4)r.copy(d[y]).applyMatrix4(x,o),r.normal.toArray(m,_),m[_+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function gp(s){let t=new WeakMap;function e(r,o){return o===fa?r.mapping=Zn:o===Dr&&(r.mapping=Kn),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===fa||o===Dr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new Td(l.height);return h.fromEquirectangularTexture(s,r),t.set(r,h),r.addEventListener("dispose",n),e(h.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class Eo extends jh{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Xn=4,gl=[.125,.215,.35,.446,.526,.582],cn=20,ir=new Eo,vl=new It;let nr=null,sr=0,ar=0,rr=!1;const hn=(1+Math.sqrt(5))/2,Fn=1/hn,_l=[new E(-hn,Fn,0),new E(hn,Fn,0),new E(-Fn,0,hn),new E(Fn,0,hn),new E(0,hn,-Fn),new E(0,hn,Fn),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class lo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){nr=this._renderer.getRenderTarget(),sr=this._renderer.getActiveCubeFace(),ar=this._renderer.getActiveMipmapLevel(),rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nr,sr,ar),this._renderer.xr.enabled=rr,t.scissorTest=!1,Ys(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zn||t.mapping===Kn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nr=this._renderer.getRenderTarget(),sr=this._renderer.getActiveCubeFace(),ar=this._renderer.getActiveMipmapLevel(),rr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:We,format:ai,colorSpace:vn,depthBuffer:!1},n=xl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xl(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vp(a)),this._blurMaterial=_p(a,t,e)}return n}_compileMaterial(t){const e=new F(this._lodPlanes[0],t);this._renderer.compile(e,ir)}_sceneToCubeUV(t,e,i,n){const o=new Je(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(vl),c.toneMapping=Yi,c.autoClear=!1;const f=new ce({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new F(new ut,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(vl),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));const y=this._cubeSize;Ys(n,x*y,p>2?y:0,y,y),c.setRenderTarget(n),v&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=u,c.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===Zn||t.mapping===Kn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ml());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new F(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ys(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,ir)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=_l[(n-a-1)%_l.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new F(this._lodPlanes[n],h),u=h.uniforms,f=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*cn-1),v=a/g,m=isFinite(a)?1+Math.floor(c*v):cn;m>cn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cn}`);const p=[];let x=0;for(let P=0;P<cn;++P){const C=P/v,S=Math.exp(-C*C/2);p.push(S),P===0?x+=S:P<m&&(x+=2*S)}for(let P=0;P<p.length;P++)p[P]=p[P]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;const _=this._sizeLods[n],L=3*_*(n>y-Xn?n-y+Xn:0),T=4*(this._cubeSize-_);Ys(e,L,T,3*_,2*_),l.setRenderTarget(e),l.render(d,ir)}}function vp(s){const t=[],e=[],i=[];let n=s;const a=s-Xn+1+gl.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>s-Xn?l=gl[r-s+Xn-1]:r===0&&(l=0),i.push(l);const h=1/(o-2),c=-h,d=1+h,u=[c,c,d,c,d,d,c,c,d,d,c,d],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let T=0;T<f;T++){const P=T%3*2/3-1,C=T>2?0:-1,S=[P,C,0,P+2/3,C,0,P+2/3,C+1,0,P,C,0,P+2/3,C+1,0,P,C+1,0];x.set(S,v*g*T),y.set(u,m*g*T);const M=[T,T,T,T,T,T];_.set(M,p*g*T)}const L=new xe;L.setAttribute("position",new Ie(x,v)),L.setAttribute("uv",new Ie(y,m)),L.setAttribute("faceIndex",new Ie(_,p)),t.push(L),n>Xn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function xl(s,t,e){const i=new ei(s,t,e);return i.texture.mapping=ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ys(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function _p(s,t,e){const i=new Float32Array(cn),n=new E(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:cn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:To(),fragmentShader:`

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
		`,blending:Le,depthTest:!1,depthWrite:!1})}function Ml(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:To(),fragmentShader:`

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
		`,blending:Le,depthTest:!1,depthWrite:!1})}function yl(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:To(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Le,depthTest:!1,depthWrite:!1})}function To(){return`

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
	`}function xp(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,h=l===fa||l===Dr,c=l===Zn||l===Kn;if(h||c){let d=t.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new lo(s)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return h&&f&&f.height>0||c&&f&&n(f)?(e===null&&(e=new lo(s)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function a(o){const l=o.target;l.removeEventListener("dispose",a);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Mp(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&vs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function yp(s,t,e,i){const n={},a=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",r),delete n[u.id];const f=a.get(u);f&&(t.remove(f),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",r),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],s.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function h(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,_=x.length;y<_;y+=3){const L=x[y+0],T=x[y+1],P=x[y+2];u.push(L,T,T,P,P,L)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,_=x.length/3-1;y<_;y+=3){const L=y+0,T=y+1,P=y+2;u.push(L,T,T,P,P,L)}}else return;const m=new(Vh(u)?Yh:qh)(u,1);m.version=v;const p=a.get(d);p&&t.remove(p),a.set(d,m)}function c(d){const u=a.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&h(d)}else h(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:c}}function Sp(s,t,e){let i;function n(u){i=u}let a,r;function o(u){a=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(i,f,a,u*r),e.update(f,i,1)}function h(u,f,g){g!==0&&(s.drawElementsInstanced(i,f,a,u*r,g),e.update(f,i,g))}function c(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)h(u[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,a,u,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function wp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function bp(s,t,e){const i=new WeakMap,n=new he;function a(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let S=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=o.attributes.position.count*y,L=1;_>t.maxTextureSize&&(L=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const T=new Float32Array(_*L*4*d),P=new Wh(T,_,L,d);P.type=Qe,P.needsUpdate=!0;const C=y*4;for(let M=0;M<d;M++){const R=m[M],I=p[M],k=x[M],B=_*L*4*M;for(let q=0;q<R.count;q++){const z=q*C;f===!0&&(n.fromBufferAttribute(R,q),T[B+z+0]=n.x,T[B+z+1]=n.y,T[B+z+2]=n.z,T[B+z+3]=0),g===!0&&(n.fromBufferAttribute(I,q),T[B+z+4]=n.x,T[B+z+5]=n.y,T[B+z+6]=n.z,T[B+z+7]=0),v===!0&&(n.fromBufferAttribute(k,q),T[B+z+8]=n.x,T[B+z+9]=n.y,T[B+z+10]=n.z,T[B+z+11]=k.itemSize===4?n.w:1)}}u={count:d,texture:P,size:new vt(_,L)},i.set(o,u),o.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:a}}function Ep(s,t,e,i){let n=new WeakMap;function a(l){const h=i.render.frame,c=l.geometry,d=t.get(l,c);if(n.get(d)!==h&&(t.update(d),n.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==h&&(u.update(),n.set(u,h))}return d}function r(){n=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:r}}class Ao extends De{constructor(t,e,i,n,a,r,o,l,h,c=Yn){if(c!==Yn&&c!==mn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Yn&&(i=fn),i===void 0&&c===mn&&(i=pn),super(null,n,a,r,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=l!==void 0?l:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jh=new De,Sl=new Ao(1,1),Qh=new Wh,tc=new ld,ec=new Zh,wl=[],bl=[],El=new Float32Array(16),Tl=new Float32Array(9),Al=new Float32Array(4);function es(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=wl[n];if(a===void 0&&(a=new Float32Array(n),wl[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ce(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ea(s,t){let e=bl[t];e===void 0&&(e=new Int32Array(t),bl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Tp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ap(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Ce(e,t)}}function Cp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Ce(e,t)}}function Rp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Ce(e,t)}}function Pp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;Al.set(i),s.uniformMatrix2fv(this.addr,!1,Al),Ce(e,i)}}function Lp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;Tl.set(i),s.uniformMatrix3fv(this.addr,!1,Tl),Ce(e,i)}}function Dp(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Ae(e,i))return;El.set(i),s.uniformMatrix4fv(this.addr,!1,El),Ce(e,i)}}function Ip(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Up(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Ce(e,t)}}function Np(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Ce(e,t)}}function Fp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Ce(e,t)}}function Op(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Ce(e,t)}}function Bp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Ce(e,t)}}function zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Ce(e,t)}}function Hp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(Sl.compareFunction=Hh,a=Sl):a=Jh,e.setTexture2D(t||a,n)}function Vp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||tc,n)}function Gp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||ec,n)}function Wp(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Qh,n)}function Xp(s){switch(s){case 5126:return Tp;case 35664:return Ap;case 35665:return Cp;case 35666:return Rp;case 35674:return Pp;case 35675:return Lp;case 35676:return Dp;case 5124:case 35670:return Ip;case 35667:case 35671:return Up;case 35668:case 35672:return Np;case 35669:case 35673:return Fp;case 5125:return Op;case 36294:return kp;case 36295:return Bp;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return Hp;case 35679:case 36299:case 36307:return Vp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Wp}}function qp(s,t){s.uniform1fv(this.addr,t)}function Yp(s,t){const e=es(t,this.size,2);s.uniform2fv(this.addr,e)}function $p(s,t){const e=es(t,this.size,3);s.uniform3fv(this.addr,e)}function jp(s,t){const e=es(t,this.size,4);s.uniform4fv(this.addr,e)}function Zp(s,t){const e=es(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Kp(s,t){const e=es(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jp(s,t){const e=es(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Qp(s,t){s.uniform1iv(this.addr,t)}function tm(s,t){s.uniform2iv(this.addr,t)}function em(s,t){s.uniform3iv(this.addr,t)}function im(s,t){s.uniform4iv(this.addr,t)}function nm(s,t){s.uniform1uiv(this.addr,t)}function sm(s,t){s.uniform2uiv(this.addr,t)}function am(s,t){s.uniform3uiv(this.addr,t)}function rm(s,t){s.uniform4uiv(this.addr,t)}function om(s,t,e){const i=this.cache,n=t.length,a=Ea(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Ce(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Jh,a[r])}function lm(s,t,e){const i=this.cache,n=t.length,a=Ea(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Ce(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||tc,a[r])}function hm(s,t,e){const i=this.cache,n=t.length,a=Ea(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Ce(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||ec,a[r])}function cm(s,t,e){const i=this.cache,n=t.length,a=Ea(e,n);Ae(i,a)||(s.uniform1iv(this.addr,a),Ce(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Qh,a[r])}function dm(s){switch(s){case 5126:return qp;case 35664:return Yp;case 35665:return $p;case 35666:return jp;case 35674:return Zp;case 35675:return Kp;case 35676:return Jp;case 5124:case 35670:return Qp;case 35667:case 35671:return tm;case 35668:case 35672:return em;case 35669:case 35673:return im;case 5125:return nm;case 36294:return sm;case 36295:return am;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return om;case 35679:case 36299:case 36307:return lm;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return cm}}class um{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xp(e.type)}}class fm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dm(e.type)}}class pm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const or=/(\w+)(\])?(\[|\.)?/g;function Cl(s,t){s.seq.push(t),s.map[t.id]=t}function mm(s,t,e){const i=s.name,n=i.length;for(or.lastIndex=0;;){const a=or.exec(i),r=or.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===n){Cl(e,h===void 0?new um(o,s,t):new fm(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new pm(o),Cl(e,d)),e=d}}}class da{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);mm(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function Rl(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const gm=37297;let vm=0;function _m(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Pl=new Vt;function xm(s){Zt._getMatrix(Pl,Zt.workingColorSpace,s);const t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case wa:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ll(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+_m(s.getShaderSource(t),r)}else return n}function Mm(s,t){const e=xm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ym(s,t){let e;switch(t){case Eh:e="Linear";break;case Th:e="Reinhard";break;case Ah:e="Cineon";break;case mo:e="ACESFilmic";break;case Ch:e="AgX";break;case Rh:e="Neutral";break;case Vc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $s=new E;function Sm(){Zt.getLuminanceCoefficients($s);const s=$s.x.toFixed(4),t=$s.y.toFixed(4),e=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function bm(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Em(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function _s(s){return s!==""}function Dl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Il(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ho(s){return s.replace(Tm,Cm)}const Am=new Map;function Cm(s,t){let e=Gt[t];if(e===void 0){const i=Am.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ho(e)}const Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(s){return s.replace(Rm,Pm)}function Pm(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Nl(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Dm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Zn:case Kn:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Im(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Kn:t="ENVMAP_MODE_REFRACTION";break}return t}function Um(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case po:t="ENVMAP_BLENDING_MULTIPLY";break;case zc:t="ENVMAP_BLENDING_MIX";break;case Hc:t="ENVMAP_BLENDING_ADD";break}return t}function Nm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Fm(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Lm(e),h=Dm(e),c=Im(e),d=Um(e),u=Nm(e),f=wm(e),g=bm(a),v=n.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Yi?ym("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Mm("linearToOutputTexel",e.outputColorSpace),Sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),r=ho(r),r=Dl(r,e),r=Il(r,e),o=ho(o),o=Dl(o,e),o=Il(o,e),r=Ul(r),o=Ul(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+r,_=x+p+o,L=Rl(n,n.VERTEX_SHADER,y),T=Rl(n,n.FRAGMENT_SHADER,_);n.attachShader(v,L),n.attachShader(v,T),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function P(R){if(s.debug.checkShaderErrors){const I=n.getProgramInfoLog(v).trim(),k=n.getShaderInfoLog(L).trim(),B=n.getShaderInfoLog(T).trim();let q=!0,z=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,L,T);else{const J=Ll(n,L,"vertex"),W=Ll(n,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+J+`
`+W)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||B==="")&&(z=!1);z&&(R.diagnostics={runnable:q,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:B,prefix:p}})}n.deleteShader(L),n.deleteShader(T),C=new da(n,v),S=Em(n,v)}let C;this.getUniforms=function(){return C===void 0&&P(this),C};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,gm)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=T,this}let Om=0;class km{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Bm(t),e.set(t,i)),i}}class Bm{constructor(t){this.id=Om++,this.code=t,this.usedTimes=0}}function zm(s,t,e,i,n,a,r){const o=new wo,l=new km,h=new Set,c=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,I,k){const B=I.fog,q=k.geometry,z=S.isMeshStandardMaterial?I.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),W=J&&J.mapping===ya?J.image.height:null,Q=g[S.type];S.precision!==null&&(f=n.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const nt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,mt=nt!==void 0?nt.length:0;let Et=0;q.morphAttributes.position!==void 0&&(Et=1),q.morphAttributes.normal!==void 0&&(Et=2),q.morphAttributes.color!==void 0&&(Et=3);let kt,Y,et,gt;if(Q){const se=gi[Q];kt=se.vertexShader,Y=se.fragmentShader}else kt=S.vertexShader,Y=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),gt=l.getFragmentShaderID(S);const st=s.getRenderTarget(),wt=s.state.buffers.depth.getReversed(),Rt=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,ue=!!S.map,Yt=!!S.matcap,pe=!!J,U=!!S.aoMap,Ue=!!S.lightMap,Xt=!!S.bumpMap,qt=!!S.normalMap,Ct=!!S.displacementMap,ne=!!S.emissiveMap,Tt=!!S.metalnessMap,A=!!S.roughnessMap,w=S.anisotropy>0,H=S.clearcoat>0,j=S.dispersion>0,K=S.iridescence>0,$=S.sheen>0,_t=S.transmission>0,rt=w&&!!S.anisotropyMap,lt=H&&!!S.clearcoatMap,Wt=H&&!!S.clearcoatNormalMap,tt=H&&!!S.clearcoatRoughnessMap,ft=K&&!!S.iridescenceMap,Pt=K&&!!S.iridescenceThicknessMap,Ut=$&&!!S.sheenColorMap,pt=$&&!!S.sheenRoughnessMap,$t=!!S.specularMap,Ft=!!S.specularColorMap,Kt=!!S.specularIntensityMap,D=_t&&!!S.transmissionMap,at=_t&&!!S.thicknessMap,X=!!S.gradientMap,Z=!!S.alphaMap,dt=S.alphaTest>0,ht=!!S.alphaHash,zt=!!S.extensions;let _e=Yi;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(_e=s.toneMapping);const Ne={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:kt,fragmentShader:Y,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:gt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&k.instanceColor!==null,instancingMorph:Rt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:vn,alphaToCoverage:!!S.alphaToCoverage,map:ue,matcap:Yt,envMap:pe,envMapMode:pe&&J.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:Ue,bumpMap:Xt,normalMap:qt,displacementMap:u&&Ct,emissiveMap:ne,normalMapObjectSpace:qt&&S.normalMapType===Xc,normalMapTangentSpace:qt&&S.normalMapType===Sa,metalnessMap:Tt,roughnessMap:A,anisotropy:w,anisotropyMap:rt,clearcoat:H,clearcoatMap:lt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:tt,dispersion:j,iridescence:K,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:$,sheenColorMap:Ut,sheenRoughnessMap:pt,specularMap:$t,specularColorMap:Ft,specularIntensityMap:Kt,transmission:_t,transmissionMap:D,thicknessMap:at,gradientMap:X,opaque:S.transparent===!1&&S.blending===dn&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:dt,alphaHash:ht,combine:S.combine,mapUv:ue&&v(S.map.channel),aoMapUv:U&&v(S.aoMap.channel),lightMapUv:Ue&&v(S.lightMap.channel),bumpMapUv:Xt&&v(S.bumpMap.channel),normalMapUv:qt&&v(S.normalMap.channel),displacementMapUv:Ct&&v(S.displacementMap.channel),emissiveMapUv:ne&&v(S.emissiveMap.channel),metalnessMapUv:Tt&&v(S.metalnessMap.channel),roughnessMapUv:A&&v(S.roughnessMap.channel),anisotropyMapUv:rt&&v(S.anisotropyMap.channel),clearcoatMapUv:lt&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(S.sheenRoughnessMap.channel),specularMapUv:$t&&v(S.specularMap.channel),specularColorMapUv:Ft&&v(S.specularColorMap.channel),specularIntensityMapUv:Kt&&v(S.specularIntensityMap.channel),transmissionMapUv:D&&v(S.transmissionMap.channel),thicknessMapUv:at&&v(S.thicknessMap.channel),alphaMapUv:Z&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(qt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(ue||Z),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Et,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:ue&&S.map.isVideoTexture===!0&&Zt.getTransfer(S.map.colorSpace)===ae,decodeVideoTextureEmissive:ne&&S.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(S.emissiveMap.colorSpace)===ae,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Be,flipSided:S.side===Xe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ne.vertexUv1s=h.has(1),Ne.vertexUv2s=h.has(2),Ne.vertexUv3s=h.has(3),h.clear(),Ne}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(M,S),y(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){const M=g[S.type];let R;if(M){const I=gi[M];R=_i.clone(I.uniforms)}else R=S.uniforms;return R}function L(S,M){let R;for(let I=0,k=c.length;I<k;I++){const B=c[I];if(B.cacheKey===M){R=B,++R.usedTimes;break}}return R===void 0&&(R=new Fm(s,M,S,a),c.push(R)),R}function T(S){if(--S.usedTimes===0){const M=c.indexOf(S);c[M]=c[c.length-1],c.pop(),S.destroy()}}function P(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:L,releaseProgram:T,releaseShaderCache:P,programs:c,dispose:C}}function Hm(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function Vm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Fl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ol(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(d,u,f,g,v,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function o(d,u,f,g,v,m){const p=r(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,g,v,m){const p=r(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function h(d,u){e.length>1&&e.sort(d||Vm),i.length>1&&i.sort(u||Fl),n.length>1&&n.sort(u||Fl)}function c(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:c,sort:h}}function Gm(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new Ol,s.set(i,[r])):n>=a.length?(r=new Ol,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new It};break;case"SpotLight":e={position:new E,direction:new E,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new E,halfWidth:new E,halfHeight:new E};break}return s[t.id]=e,e}}}function Xm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let qm=0;function Ym(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function $m(s){const t=new Wm,e=Xm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new E);const n=new E,a=new jt,r=new jt;function o(h){let c=0,d=0,u=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,y=0,_=0,L=0,T=0,P=0;h.sort(Ym);for(let S=0,M=h.length;S<M;S++){const R=h[S],I=R.color,k=R.intensity,B=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=I.r*k,d+=I.g*k,u+=I.b*k;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],k);P++}else if(R.isDirectionalLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,W=e.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=R.shadow.matrix,x++}i.directional[f]=z,f++}else if(R.isSpotLight){const z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(I).multiplyScalar(k),z.distance=B,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[v]=z;const J=R.shadow;if(R.map&&(i.spotLightMap[L]=R.map,L++,J.updateMatrices(R),R.castShadow&&T++),i.spotLightMatrix[v]=J.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=q,_++}v++}else if(R.isRectAreaLight){const z=t.get(R);z.color.copy(I).multiplyScalar(k),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=z,m++}else if(R.isPointLight){const z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){const J=R.shadow,W=e.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=R.shadow.matrix,y++}i.point[g]=z,g++}else if(R.isHemisphereLight){const z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(k),z.groundColor.copy(R.groundColor).multiplyScalar(k),i.hemi[p]=z,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ot.LTC_FLOAT_1,i.rectAreaLTC2=ot.LTC_FLOAT_2):(i.rectAreaLTC1=ot.LTC_HALF_1,i.rectAreaLTC2=ot.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=u;const C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==L||C.numLightProbes!==P)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=P,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=L,C.numLightProbes=P,i.version=qm++)}function l(h,c){let d=0,u=0,f=0,g=0,v=0;const m=c.matrixWorldInverse;for(let p=0,x=h.length;p<x;p++){const y=h[p];if(y.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),d++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const _=i.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function kl(s){const t=new $m(s),e=[],i=[];function n(c){h.camera=c,e.length=0,i.length=0}function a(c){e.push(c)}function r(c){i.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function jm(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new kl(s),t.set(n,[o])):a>=r.length?(o=new kl(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class ic extends Mi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zm extends Mi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jm=`uniform sampler2D shadow_pass;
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
}`;function Qm(s,t,e){let i=new bo;const n=new vt,a=new vt,r=new he,o=new ic({depthPacking:zh}),l=new Zm,h={},c=e.maxTextureSize,d={[ji]:Xe,[Xe]:ji,[Be]:Be},u=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Km,fragmentShader:Jm}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new F(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(T,P,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Le),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const k=p!==Pi&&this.type===Pi,B=p===Pi&&this.type!==Pi;for(let q=0,z=T.length;q<z;q++){const J=T[q],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);const Q=W.getFrameExtents();if(n.multiply(Q),a.copy(W.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/Q.x),n.x=a.x*Q.x,W.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/Q.y),n.y=a.y*Q.y,W.mapSize.y=a.y)),W.map===null||k===!0||B===!0){const mt=this.type!==Pi?{minFilter:qe,magFilter:qe}:{};W.map!==null&&W.map.dispose(),W.map=new ei(n.x,n.y,mt),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const nt=W.getViewportCount();for(let mt=0;mt<nt;mt++){const Et=W.getViewport(mt);r.set(a.x*Et.x,a.y*Et.y,a.x*Et.z,a.y*Et.w),I.viewport(r),W.updateMatrices(J,mt),i=W.getFrustum(),_(P,C,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Pi&&x(W,C),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,R)};function x(T,P){const C=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ei(n.x,n.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(P,null,C,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(P,null,C,f,v,null)}function y(T,P,C,S){let M=null;const R=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)M=R;else if(M=C.isPointLight===!0?l:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const I=M.uuid,k=P.uuid;let B=h[I];B===void 0&&(B={},h[I]=B);let q=B[k];q===void 0&&(q=M.clone(),B[k]=q,P.addEventListener("dispose",L)),M=q}if(M.visible=P.visible,M.wireframe=P.wireframe,S===Pi?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:d[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const I=s.properties.get(M);I.light=C}return M}function _(T,P,C,S,M){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Pi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);const k=t.update(T),B=T.material;if(Array.isArray(B)){const q=k.groups;for(let z=0,J=q.length;z<J;z++){const W=q[z],Q=B[W.materialIndex];if(Q&&Q.visible){const nt=y(T,Q,S,M);T.onBeforeShadow(s,T,P,C,k,nt,W),s.renderBufferDirect(C,null,k,nt,T,W),T.onAfterShadow(s,T,P,C,k,nt,W)}}}else if(B.visible){const q=y(T,B,S,M);T.onBeforeShadow(s,T,P,C,k,q,null),s.renderBufferDirect(C,null,k,q,T,null),T.onAfterShadow(s,T,P,C,k,q,null)}}const I=T.children;for(let k=0,B=I.length;k<B;k++)_(I[k],P,C,S,M)}function L(T){T.target.removeEventListener("dispose",L);for(const C in h){const S=h[C],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const t0={[Er]:Tr,[Ar]:Pr,[Cr]:Lr,[jn]:Rr,[Tr]:Er,[Pr]:Ar,[Lr]:Cr,[Rr]:jn};function e0(s,t){function e(){let D=!1;const at=new he;let X=null;const Z=new he(0,0,0,0);return{setMask:function(dt){X!==dt&&!D&&(s.colorMask(dt,dt,dt,dt),X=dt)},setLocked:function(dt){D=dt},setClear:function(dt,ht,zt,_e,Ne){Ne===!0&&(dt*=_e,ht*=_e,zt*=_e),at.set(dt,ht,zt,_e),Z.equals(at)===!1&&(s.clearColor(dt,ht,zt,_e),Z.copy(at))},reset:function(){D=!1,X=null,Z.set(-1,0,0,0)}}}function i(){let D=!1,at=!1,X=null,Z=null,dt=null;return{setReversed:function(ht){if(at!==ht){const zt=t.get("EXT_clip_control");at?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const _e=dt;dt=null,this.setClear(_e)}at=ht},getReversed:function(){return at},setTest:function(ht){ht?st(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(ht){X!==ht&&!D&&(s.depthMask(ht),X=ht)},setFunc:function(ht){if(at&&(ht=t0[ht]),Z!==ht){switch(ht){case Er:s.depthFunc(s.NEVER);break;case Tr:s.depthFunc(s.ALWAYS);break;case Ar:s.depthFunc(s.LESS);break;case jn:s.depthFunc(s.LEQUAL);break;case Cr:s.depthFunc(s.EQUAL);break;case Rr:s.depthFunc(s.GEQUAL);break;case Pr:s.depthFunc(s.GREATER);break;case Lr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=ht}},setLocked:function(ht){D=ht},setClear:function(ht){dt!==ht&&(at&&(ht=1-ht),s.clearDepth(ht),dt=ht)},reset:function(){D=!1,X=null,Z=null,dt=null,at=!1}}}function n(){let D=!1,at=null,X=null,Z=null,dt=null,ht=null,zt=null,_e=null,Ne=null;return{setTest:function(se){D||(se?st(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(se){at!==se&&!D&&(s.stencilMask(se),at=se)},setFunc:function(se,oi,yi){(X!==se||Z!==oi||dt!==yi)&&(s.stencilFunc(se,oi,yi),X=se,Z=oi,dt=yi)},setOp:function(se,oi,yi){(ht!==se||zt!==oi||_e!==yi)&&(s.stencilOp(se,oi,yi),ht=se,zt=oi,_e=yi)},setLocked:function(se){D=se},setClear:function(se){Ne!==se&&(s.clearStencil(se),Ne=se)},reset:function(){D=!1,at=null,X=null,Z=null,dt=null,ht=null,zt=null,_e=null,Ne=null}}}const a=new e,r=new i,o=new n,l=new WeakMap,h=new WeakMap;let c={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,L=null,T=null,P=new It(0,0,0),C=0,S=!1,M=null,R=null,I=null,k=null,B=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,J=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=J>=2);let Q=null,nt={};const mt=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),kt=new he().fromArray(mt),Y=new he().fromArray(Et);function et(D,at,X,Z){const dt=new Uint8Array(4),ht=s.createTexture();s.bindTexture(D,ht),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<X;zt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,dt):s.texImage2D(at+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,dt);return ht}const gt={};gt[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),st(s.DEPTH_TEST),r.setFunc(jn),Xt(!1),qt(Xo),st(s.CULL_FACE),U(Le);function st(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function wt(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function Rt(D,at){return d[D]!==at?(s.bindFramebuffer(D,at),d[D]=at,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=at),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Nt(D,at){let X=f,Z=!1;if(D){X=u.get(at),X===void 0&&(X=[],u.set(at,X));const dt=D.textures;if(X.length!==dt.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,zt=dt.length;ht<zt;ht++)X[ht]=s.COLOR_ATTACHMENT0+ht;X.length=dt.length,Z=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,Z=!0);Z&&s.drawBuffers(X)}function ue(D){return g!==D?(s.useProgram(D),g=D,!0):!1}const Yt={[fi]:s.FUNC_ADD,[Tc]:s.FUNC_SUBTRACT,[Ac]:s.FUNC_REVERSE_SUBTRACT};Yt[Cc]=s.MIN,Yt[Rc]=s.MAX;const pe={[gs]:s.ZERO,[Pc]:s.ONE,[Lc]:s.SRC_COLOR,[yr]:s.SRC_ALPHA,[Nc]:s.SRC_ALPHA_SATURATE,[br]:s.DST_COLOR,[wr]:s.DST_ALPHA,[Dc]:s.ONE_MINUS_SRC_COLOR,[Sr]:s.ONE_MINUS_SRC_ALPHA,[Uc]:s.ONE_MINUS_DST_COLOR,[Ic]:s.ONE_MINUS_DST_ALPHA,[Fc]:s.CONSTANT_COLOR,[Oc]:s.ONE_MINUS_CONSTANT_COLOR,[kc]:s.CONSTANT_ALPHA,[Bc]:s.ONE_MINUS_CONSTANT_ALPHA};function U(D,at,X,Z,dt,ht,zt,_e,Ne,se){if(D===Le){v===!0&&(wt(s.BLEND),v=!1);return}if(v===!1&&(st(s.BLEND),v=!0),D!==bh){if(D!==m||se!==S){if((p!==fi||_!==fi)&&(s.blendEquation(s.FUNC_ADD),p=fi,_=fi),se)switch(D){case dn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFunc(s.ONE,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case dn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ti:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case qo:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Yo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,y=null,L=null,T=null,P.set(0,0,0),C=0,m=D,S=se}return}dt=dt||at,ht=ht||X,zt=zt||Z,(at!==p||dt!==_)&&(s.blendEquationSeparate(Yt[at],Yt[dt]),p=at,_=dt),(X!==x||Z!==y||ht!==L||zt!==T)&&(s.blendFuncSeparate(pe[X],pe[Z],pe[ht],pe[zt]),x=X,y=Z,L=ht,T=zt),(_e.equals(P)===!1||Ne!==C)&&(s.blendColor(_e.r,_e.g,_e.b,Ne),P.copy(_e),C=Ne),m=D,S=!1}function Ue(D,at){D.side===Be?wt(s.CULL_FACE):st(s.CULL_FACE);let X=D.side===Xe;at&&(X=!X),Xt(X),D.blending===dn&&D.transparent===!1?U(Le):U(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);const Z=D.stencilWrite;o.setTest(Z),Z&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ne(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function qt(D){D!==bc?(st(s.CULL_FACE),D!==R&&(D===Xo?s.cullFace(s.BACK):D===Ec?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),R=D}function Ct(D){D!==I&&(z&&s.lineWidth(D),I=D)}function ne(D,at,X){D?(st(s.POLYGON_OFFSET_FILL),(k!==at||B!==X)&&(s.polygonOffset(at,X),k=at,B=X)):wt(s.POLYGON_OFFSET_FILL)}function Tt(D){D?st(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function A(D){D===void 0&&(D=s.TEXTURE0+q-1),Q!==D&&(s.activeTexture(D),Q=D)}function w(D,at,X){X===void 0&&(Q===null?X=s.TEXTURE0+q-1:X=Q);let Z=nt[X];Z===void 0&&(Z={type:void 0,texture:void 0},nt[X]=Z),(Z.type!==D||Z.texture!==at)&&(Q!==X&&(s.activeTexture(X),Q=X),s.bindTexture(D,at||gt[D]),Z.type=D,Z.texture=at)}function H(){const D=nt[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Wt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(D){kt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),kt.copy(D))}function pt(D){Y.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function $t(D,at){let X=h.get(at);X===void 0&&(X=new WeakMap,h.set(at,X));let Z=X.get(D);Z===void 0&&(Z=s.getUniformBlockIndex(at,D.name),X.set(D,Z))}function Ft(D,at){const Z=h.get(at).get(D);l.get(at)!==Z&&(s.uniformBlockBinding(at,Z,D.__bindingPointIndex),l.set(at,Z))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},Q=null,nt={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,y=null,_=null,L=null,T=null,P=new It(0,0,0),C=0,S=!1,M=null,R=null,I=null,k=null,B=null,kt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:st,disable:wt,bindFramebuffer:Rt,drawBuffers:Nt,useProgram:ue,setBlending:U,setMaterial:Ue,setFlipSided:Xt,setCullFace:qt,setLineWidth:Ct,setPolygonOffset:ne,setScissorTest:Tt,activeTexture:A,bindTexture:w,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:K,texImage2D:ft,texImage3D:Pt,updateUBOMapping:$t,uniformBlockBinding:Ft,texStorage2D:Wt,texStorage3D:tt,texSubImage2D:$,texSubImage3D:_t,compressedTexSubImage2D:rt,compressedTexSubImage3D:lt,scissor:Ut,viewport:pt,reset:Kt}}function Bl(s,t,e,i){const n=i0(i);switch(e){case Uh:return s*t;case Fh:return s*t;case Oh:return s*t*2;case xo:return s*t/n.components*n.byteLength;case Mo:return s*t/n.components*n.byteLength;case kh:return s*t*2/n.components*n.byteLength;case yo:return s*t*2/n.components*n.byteLength;case Nh:return s*t*3/n.components*n.byteLength;case ai:return s*t*4/n.components*n.byteLength;case So:return s*t*4/n.components*n.byteLength;case ra:case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case la:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nr:case Or:return Math.max(s,16)*Math.max(t,8)/4;case Ur:case Fr:return Math.max(s,8)*Math.max(t,8)/2;case kr:case Br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vr:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Gr:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wr:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Xr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case qr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Yr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $r:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jr:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Zr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Kr:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Jr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qr:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ca:case eo:case io:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Bh:case no:return Math.ceil(s/4)*Math.ceil(t/4)*8;case so:case ao:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i0(s){switch(s){case xi:case Lh:return{byteLength:1,components:1};case Ms:case Dh:case We:return{byteLength:2,components:1};case vo:case _o:return{byteLength:2,components:4};case fn:case go:case Qe:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function n0(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new vt,c=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return f?new OffscreenCanvas(A,w):ys("canvas")}function v(A,w,H){let j=1;const K=Tt(A);if((K.width>H||K.height>H)&&(j=H/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(j*K.width),_t=Math.floor(j*K.height);d===void 0&&(d=g($,_t));const rt=w?g($,_t):d;return rt.width=$,rt.height=_t,rt.getContext("2d").drawImage(A,0,0,$,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+_t+")."),rt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){s.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(A,w,H,j,K=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=w;if(w===s.RED&&(H===s.FLOAT&&($=s.R32F),H===s.HALF_FLOAT&&($=s.R16F),H===s.UNSIGNED_BYTE&&($=s.R8)),w===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.R8UI),H===s.UNSIGNED_SHORT&&($=s.R16UI),H===s.UNSIGNED_INT&&($=s.R32UI),H===s.BYTE&&($=s.R8I),H===s.SHORT&&($=s.R16I),H===s.INT&&($=s.R32I)),w===s.RG&&(H===s.FLOAT&&($=s.RG32F),H===s.HALF_FLOAT&&($=s.RG16F),H===s.UNSIGNED_BYTE&&($=s.RG8)),w===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RG8UI),H===s.UNSIGNED_SHORT&&($=s.RG16UI),H===s.UNSIGNED_INT&&($=s.RG32UI),H===s.BYTE&&($=s.RG8I),H===s.SHORT&&($=s.RG16I),H===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGB8UI),H===s.UNSIGNED_SHORT&&($=s.RGB16UI),H===s.UNSIGNED_INT&&($=s.RGB32UI),H===s.BYTE&&($=s.RGB8I),H===s.SHORT&&($=s.RGB16I),H===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&($=s.RGBA8UI),H===s.UNSIGNED_SHORT&&($=s.RGBA16UI),H===s.UNSIGNED_INT&&($=s.RGBA32UI),H===s.BYTE&&($=s.RGBA8I),H===s.SHORT&&($=s.RGBA16I),H===s.INT&&($=s.RGBA32I)),w===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),w===s.RGBA){const _t=K?wa:Zt.getTransfer(j);H===s.FLOAT&&($=s.RGBA32F),H===s.HALF_FLOAT&&($=s.RGBA16F),H===s.UNSIGNED_BYTE&&($=_t===ae?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(A,w){let H;return A?w===null||w===fn||w===pn?H=s.DEPTH24_STENCIL8:w===Qe?H=s.DEPTH32F_STENCIL8:w===Ms&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fn||w===pn?H=s.DEPTH_COMPONENT24:w===Qe?H=s.DEPTH_COMPONENT32F:w===Ms&&(H=s.DEPTH_COMPONENT16),H}function L(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==qe&&A.minFilter!==Ge?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function T(A){const w=A.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&c.delete(w)}function P(A){const w=A.target;w.removeEventListener("dispose",P),M(w)}function C(A){const w=i.get(A);if(w.__webglInit===void 0)return;const H=A.source,j=u.get(H);if(j){const K=j[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(A),Object.keys(j).length===0&&u.delete(H)}i.remove(A)}function S(A){const w=i.get(A);s.deleteTexture(w.__webglTexture);const H=A.source,j=u.get(H);delete j[w.__cacheKey],r.memory.textures--}function M(A){const w=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let K=0;K<w.__webglFramebuffer[j].length;K++)s.deleteFramebuffer(w.__webglFramebuffer[j][K]);else s.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)s.deleteFramebuffer(w.__webglFramebuffer[j]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=A.textures;for(let j=0,K=H.length;j<K;j++){const $=i.get(H[j]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),r.memory.textures--),i.remove(H[j])}i.remove(A)}let R=0;function I(){R=0}function k(){const A=R;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),R+=1,A}function B(A){const w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function q(A,w){const H=i.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.version>0&&H.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,A,w);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+w)}function z(A,w){const H=i.get(A);if(A.version>0&&H.__version!==A.version){Y(H,A,w);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+w)}function J(A,w){const H=i.get(A);if(A.version>0&&H.__version!==A.version){Y(H,A,w);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+w)}function W(A,w){const H=i.get(A);if(A.version>0&&H.__version!==A.version){et(H,A,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+w)}const Q={[Ni]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[Ir]:s.MIRRORED_REPEAT},nt={[qe]:s.NEAREST,[Gc]:s.NEAREST_MIPMAP_NEAREST,[As]:s.NEAREST_MIPMAP_LINEAR,[Ge]:s.LINEAR,[Ia]:s.LINEAR_MIPMAP_NEAREST,[Xi]:s.LINEAR_MIPMAP_LINEAR},mt={[qc]:s.NEVER,[Jc]:s.ALWAYS,[Yc]:s.LESS,[Hh]:s.LEQUAL,[$c]:s.EQUAL,[Kc]:s.GEQUAL,[jc]:s.GREATER,[Zc]:s.NOTEQUAL};function Et(A,w){if(w.type===Qe&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ge||w.magFilter===Ia||w.magFilter===As||w.magFilter===Xi||w.minFilter===Ge||w.minFilter===Ia||w.minFilter===As||w.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,Q[w.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Q[w.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Q[w.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,nt[w.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qe||w.minFilter!==As&&w.minFilter!==Xi||w.type===Qe&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function kt(A,w){let H=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",T));const j=w.source;let K=u.get(j);K===void 0&&(K={},u.set(j,K));const $=B(w);if($!==A.__cacheKey){K[$]===void 0&&(K[$]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),K[$].usedTimes++;const _t=K[A.__cacheKey];_t!==void 0&&(K[A.__cacheKey].usedTimes--,_t.usedTimes===0&&S(w)),A.__cacheKey=$,A.__webglTexture=K[$].texture}return H}function Y(A,w,H){let j=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=s.TEXTURE_3D);const K=kt(A,w),$=w.source;e.bindTexture(j,A.__webglTexture,s.TEXTURE0+H);const _t=i.get($);if($.version!==_t.__version||K===!0){e.activeTexture(s.TEXTURE0+H);const rt=Zt.getPrimaries(Zt.workingColorSpace),lt=w.colorSpace===Wi?null:Zt.getPrimaries(w.colorSpace),Wt=w.colorSpace===Wi||rt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let tt=v(w.image,!1,n.maxTextureSize);tt=ne(w,tt);const ft=a.convert(w.format,w.colorSpace),Pt=a.convert(w.type);let Ut=y(w.internalFormat,ft,Pt,w.colorSpace,w.isVideoTexture);Et(j,w);let pt;const $t=w.mipmaps,Ft=w.isVideoTexture!==!0,Kt=_t.__version===void 0||K===!0,D=$.dataReady,at=L(w,tt);if(w.isDepthTexture)Ut=_(w.format===mn,w.type),Kt&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Ut,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Ut,tt.width,tt.height,0,ft,Pt,null));else if(w.isDataTexture)if($t.length>0){Ft&&Kt&&e.texStorage2D(s.TEXTURE_2D,at,Ut,$t[0].width,$t[0].height);for(let X=0,Z=$t.length;X<Z;X++)pt=$t[X],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,Pt,pt.data):e.texImage2D(s.TEXTURE_2D,X,Ut,pt.width,pt.height,0,ft,Pt,pt.data);w.generateMipmaps=!1}else Ft?(Kt&&e.texStorage2D(s.TEXTURE_2D,at,Ut,tt.width,tt.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Pt,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Ut,tt.width,tt.height,0,ft,Pt,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ft&&Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ut,$t[0].width,$t[0].height,tt.depth);for(let X=0,Z=$t.length;X<Z;X++)if(pt=$t[X],w.format!==ai)if(ft!==null)if(Ft){if(D)if(w.layerUpdates.size>0){const dt=Bl(pt.width,pt.height,w.format,w.type);for(const ht of w.layerUpdates){const zt=pt.data.subarray(ht*dt/pt.data.BYTES_PER_ELEMENT,(ht+1)*dt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,ht,pt.width,pt.height,1,ft,zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,tt.depth,ft,pt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Ut,pt.width,pt.height,tt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,pt.width,pt.height,tt.depth,ft,Pt,pt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,Ut,pt.width,pt.height,tt.depth,0,ft,Pt,pt.data)}else{Ft&&Kt&&e.texStorage2D(s.TEXTURE_2D,at,Ut,$t[0].width,$t[0].height);for(let X=0,Z=$t.length;X<Z;X++)pt=$t[X],w.format!==ai?ft!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(s.TEXTURE_2D,X,Ut,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,pt.width,pt.height,ft,Pt,pt.data):e.texImage2D(s.TEXTURE_2D,X,Ut,pt.width,pt.height,0,ft,Pt,pt.data)}else if(w.isDataArrayTexture)if(Ft){if(Kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Ut,tt.width,tt.height,tt.depth),D)if(w.layerUpdates.size>0){const X=Bl(tt.width,tt.height,w.format,w.type);for(const Z of w.layerUpdates){const dt=tt.data.subarray(Z*X/tt.data.BYTES_PER_ELEMENT,(Z+1)*X/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,ft,Pt,dt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Pt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ut,tt.width,tt.height,tt.depth,0,ft,Pt,tt.data);else if(w.isData3DTexture)Ft?(Kt&&e.texStorage3D(s.TEXTURE_3D,at,Ut,tt.width,tt.height,tt.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Pt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Ut,tt.width,tt.height,tt.depth,0,ft,Pt,tt.data);else if(w.isFramebufferTexture){if(Kt)if(Ft)e.texStorage2D(s.TEXTURE_2D,at,Ut,tt.width,tt.height);else{let X=tt.width,Z=tt.height;for(let dt=0;dt<at;dt++)e.texImage2D(s.TEXTURE_2D,dt,Ut,X,Z,0,ft,Pt,null),X>>=1,Z>>=1}}else if($t.length>0){if(Ft&&Kt){const X=Tt($t[0]);e.texStorage2D(s.TEXTURE_2D,at,Ut,X.width,X.height)}for(let X=0,Z=$t.length;X<Z;X++)pt=$t[X],Ft?D&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ft,Pt,pt):e.texImage2D(s.TEXTURE_2D,X,Ut,ft,Pt,pt);w.generateMipmaps=!1}else if(Ft){if(Kt){const X=Tt(tt);e.texStorage2D(s.TEXTURE_2D,at,Ut,X.width,X.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Pt,tt)}else e.texImage2D(s.TEXTURE_2D,0,Ut,ft,Pt,tt);m(w)&&p(j),_t.__version=$.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function et(A,w,H){if(w.image.length!==6)return;const j=kt(A,w),K=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+H);const $=i.get(K);if(K.version!==$.__version||j===!0){e.activeTexture(s.TEXTURE0+H);const _t=Zt.getPrimaries(Zt.workingColorSpace),rt=w.colorSpace===Wi?null:Zt.getPrimaries(w.colorSpace),lt=w.colorSpace===Wi||_t===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const Wt=w.isCompressedTexture||w.image[0].isCompressedTexture,tt=w.image[0]&&w.image[0].isDataTexture,ft=[];for(let Z=0;Z<6;Z++)!Wt&&!tt?ft[Z]=v(w.image[Z],!0,n.maxCubemapSize):ft[Z]=tt?w.image[Z].image:w.image[Z],ft[Z]=ne(w,ft[Z]);const Pt=ft[0],Ut=a.convert(w.format,w.colorSpace),pt=a.convert(w.type),$t=y(w.internalFormat,Ut,pt,w.colorSpace),Ft=w.isVideoTexture!==!0,Kt=$.__version===void 0||j===!0,D=K.dataReady;let at=L(w,Pt);Et(s.TEXTURE_CUBE_MAP,w);let X;if(Wt){Ft&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,$t,Pt.width,Pt.height);for(let Z=0;Z<6;Z++){X=ft[Z].mipmaps;for(let dt=0;dt<X.length;dt++){const ht=X[dt];w.format!==ai?Ut!==null?Ft?D&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ht.width,ht.height,Ut,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,$t,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,0,0,ht.width,ht.height,Ut,pt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt,$t,ht.width,ht.height,0,Ut,pt,ht.data)}}}else{if(X=w.mipmaps,Ft&&Kt){X.length>0&&at++;const Z=Tt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,$t,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ft[Z].width,ft[Z].height,Ut,pt,ft[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,$t,ft[Z].width,ft[Z].height,0,Ut,pt,ft[Z].data);for(let dt=0;dt<X.length;dt++){const zt=X[dt].image[Z].image;Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,zt.width,zt.height,Ut,pt,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,$t,zt.width,zt.height,0,Ut,pt,zt.data)}}else{Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ut,pt,ft[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,$t,Ut,pt,ft[Z]);for(let dt=0;dt<X.length;dt++){const ht=X[dt];Ft?D&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,0,0,Ut,pt,ht.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,dt+1,$t,Ut,pt,ht.image[Z])}}}m(w)&&p(s.TEXTURE_CUBE_MAP),$.__version=K.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function gt(A,w,H,j,K,$){const _t=a.convert(H.format,H.colorSpace),rt=a.convert(H.type),lt=y(H.internalFormat,_t,rt,H.colorSpace),Wt=i.get(w),tt=i.get(H);if(tt.__renderTarget=w,!Wt.__hasExternalTextures){const ft=Math.max(1,w.width>>$),Pt=Math.max(1,w.height>>$);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,$,lt,ft,Pt,w.depth,0,_t,rt,null):e.texImage2D(K,$,lt,ft,Pt,0,_t,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),qt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,K,tt.__webglTexture,0,Xt(w)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,K,tt.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(A,w,H){if(s.bindRenderbuffer(s.RENDERBUFFER,A),w.depthBuffer){const j=w.depthTexture,K=j&&j.isDepthTexture?j.type:null,$=_(w.stencilBuffer,K),_t=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=Xt(w);qt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,$,w.width,w.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,$,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,$,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,A)}else{const j=w.textures;for(let K=0;K<j.length;K++){const $=j[K],_t=a.convert($.format,$.colorSpace),rt=a.convert($.type),lt=y($.internalFormat,_t,rt,$.colorSpace),Wt=Xt(w);H&&qt(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,lt,w.width,w.height):qt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,lt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,lt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);const K=j.__webglTexture,$=Xt(w);if(w.depthTexture.format===Yn)qt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(w.depthTexture.format===mn)qt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Rt(A){const w=i.get(A),H=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){const K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=j}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");wt(w.__webglFramebuffer,A)}else if(H){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=s.createRenderbuffer(),st(w.__webglDepthbuffer[j],A,!1);else{const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),st(w.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(A,w,H){const j=i.get(A);w!==void 0&&gt(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Rt(A)}function ue(A){const w=A.texture,H=i.get(A),j=i.get(w);A.addEventListener("dispose",P);const K=A.textures,$=A.isWebGLCubeRenderTarget===!0,_t=K.length>1;if(_t||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=w.version,r.memory.textures++),$){H.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[rt]=[];for(let lt=0;lt<w.mipmaps.length;lt++)H.__webglFramebuffer[rt][lt]=s.createFramebuffer()}else H.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let rt=0;rt<w.mipmaps.length;rt++)H.__webglFramebuffer[rt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(_t)for(let rt=0,lt=K.length;rt<lt;rt++){const Wt=i.get(K[rt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),r.memory.textures++)}if(A.samples>0&&qt(A)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let rt=0;rt<K.length;rt++){const lt=K[rt];H.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[rt]);const Wt=a.convert(lt.format,lt.colorSpace),tt=a.convert(lt.type),ft=y(lt.internalFormat,Wt,tt,lt.colorSpace,A.isXRRenderTarget===!0),Pt=Xt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,ft,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,H.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),st(H.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),Et(s.TEXTURE_CUBE_MAP,w);for(let rt=0;rt<6;rt++)if(w.mipmaps&&w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)gt(H.__webglFramebuffer[rt][lt],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else gt(H.__webglFramebuffer[rt],A,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(w)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let rt=0,lt=K.length;rt<lt;rt++){const Wt=K[rt],tt=i.get(Wt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Et(s.TEXTURE_2D,Wt),gt(H.__webglFramebuffer,A,Wt,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),m(Wt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(rt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,j.__webglTexture),Et(rt,w),w.mipmaps&&w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)gt(H.__webglFramebuffer[lt],A,w,s.COLOR_ATTACHMENT0,rt,lt);else gt(H.__webglFramebuffer,A,w,s.COLOR_ATTACHMENT0,rt,0);m(w)&&p(rt),e.unbindTexture()}A.depthBuffer&&Rt(A)}function Yt(A){const w=A.textures;for(let H=0,j=w.length;H<j;H++){const K=w[H];if(m(K)){const $=x(A),_t=i.get(K).__webglTexture;e.bindTexture($,_t),p($),e.unbindTexture()}}}const pe=[],U=[];function Ue(A){if(A.samples>0){if(qt(A)===!1){const w=A.textures,H=A.width,j=A.height;let K=s.COLOR_BUFFER_BIT;const $=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=i.get(A),rt=w.length>1;if(rt)for(let lt=0;lt<w.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let lt=0;lt<w.length;lt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[lt]);const Wt=i.get(w[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,H,j,0,0,H,j,K,s.NEAREST),l===!0&&(pe.length=0,U.length=0,pe.push(s.COLOR_ATTACHMENT0+lt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(pe.push($),U.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let lt=0;lt<w.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[lt]);const Wt=i.get(w[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const w=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Xt(A){return Math.min(n.maxSamples,A.samples)}function qt(A){const w=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ct(A){const w=r.render.frame;c.get(A)!==w&&(c.set(A,w),A.update())}function ne(A,w){const H=A.colorSpace,j=A.format,K=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||H!==vn&&H!==Wi&&(Zt.getTransfer(H)===ae?(j!==ai||K!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Tt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Nt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=qt}function s0(s,t){function e(i,n=Wi){let a;const r=Zt.getTransfer(n);if(i===xi)return s.UNSIGNED_BYTE;if(i===vo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_o)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return s.BYTE;if(i===Dh)return s.SHORT;if(i===Ms)return s.UNSIGNED_SHORT;if(i===go)return s.INT;if(i===fn)return s.UNSIGNED_INT;if(i===Qe)return s.FLOAT;if(i===We)return s.HALF_FLOAT;if(i===Uh)return s.ALPHA;if(i===Nh)return s.RGB;if(i===ai)return s.RGBA;if(i===Fh)return s.LUMINANCE;if(i===Oh)return s.LUMINANCE_ALPHA;if(i===Yn)return s.DEPTH_COMPONENT;if(i===mn)return s.DEPTH_STENCIL;if(i===xo)return s.RED;if(i===Mo)return s.RED_INTEGER;if(i===kh)return s.RG;if(i===yo)return s.RG_INTEGER;if(i===So)return s.RGBA_INTEGER;if(i===ra||i===oa||i===la||i===ha)if(r===ae)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===ra)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===la)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ha)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===ra)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===la)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ha)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ur||i===Nr||i===Fr||i===Or)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ur)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Or)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kr||i===Br||i===zr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===kr||i===Br)return r===ae?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===zr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hr||i===Vr||i===Gr||i===Wr||i===Xr||i===qr||i===Yr||i===$r||i===jr||i===Zr||i===Kr||i===Jr||i===Qr||i===to)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Hr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$r)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qr)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===to)return r===ae?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ca||i===eo||i===io)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===ca)return r===ae?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===io)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bh||i===no||i===so||i===ao)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===ca)return a.COMPRESSED_RED_RGTC1_EXT;if(i===no)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===so)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ao)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class a0 extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class St extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const r0={type:"move"};class lr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,g=.005;h.inputState.pinching&&u>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new St;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const o0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l0=`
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

}`;class h0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new De,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ye({vertexShader:o0,fragmentShader:l0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new F(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class c0 extends ts{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,g=null;const v=new h0,m=e.getContextAttributes();let p=null,x=null;const y=[],_=[],L=new vt;let T=null;const P=new Je;P.viewport=new he;const C=new Je;C.viewport=new he;const S=[P,C],M=new a0;let R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=y[Y];return et===void 0&&(et=new lr,y[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=y[Y];return et===void 0&&(et=new lr,y[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=y[Y];return et===void 0&&(et=new lr,y[Y]=et),et.getHandSpace()};function k(Y){const et=_.indexOf(Y.inputSource);if(et===-1)return;const gt=y[et];gt!==void 0&&(gt.update(Y.inputSource,Y.frame,h||r),gt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",q);for(let Y=0;Y<y.length;Y++){const et=_[Y];et!==null&&(_[Y]=null,y[Y].disconnect(et))}R=null,I=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,x=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",B),n.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(L),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ei(f.framebufferWidth,f.framebufferHeight,{format:ai,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,gt=null,st=null;m.depth&&(st=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?mn:Yn,gt=m.stencil?pn:fn);const wt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:a};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(wt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new ei(u.textureWidth,u.textureHeight,{format:ai,type:xi,depthTexture:new Ao(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await n.requestReferenceSpace(o),kt.setContext(n),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Y){for(let et=0;et<Y.removed.length;et++){const gt=Y.removed[et],st=_.indexOf(gt);st>=0&&(_[st]=null,y[st].disconnect(gt))}for(let et=0;et<Y.added.length;et++){const gt=Y.added[et];let st=_.indexOf(gt);if(st===-1){for(let Rt=0;Rt<y.length;Rt++)if(Rt>=_.length){_.push(gt),st=Rt;break}else if(_[Rt]===null){_[Rt]=gt,st=Rt;break}if(st===-1)break}const wt=y[st];wt&&wt.connect(gt)}}const z=new E,J=new E;function W(Y,et,gt){z.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(gt.matrixWorld);const st=z.distanceTo(J),wt=et.projectionMatrix.elements,Rt=gt.projectionMatrix.elements,Nt=wt[14]/(wt[10]-1),ue=wt[14]/(wt[10]+1),Yt=(wt[9]+1)/wt[5],pe=(wt[9]-1)/wt[5],U=(wt[8]-1)/wt[0],Ue=(Rt[8]+1)/Rt[0],Xt=Nt*U,qt=Nt*Ue,Ct=st/(-U+Ue),ne=Ct*-U;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ne),Y.translateZ(Ct),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),wt[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Tt=Nt+Ct,A=ue+Ct,w=Xt-ne,H=qt+(st-ne),j=Yt*ue/A*Tt,K=pe*ue/A*Tt;Y.projectionMatrix.makePerspective(w,H,j,K,Tt,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Q(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let et=Y.near,gt=Y.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(gt=v.depthFar)),M.near=C.near=P.near=et,M.far=C.far=P.far=gt,(R!==M.near||I!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,I=M.far),P.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,M.layers.mask=P.layers.mask|C.layers.mask;const st=Y.parent,wt=M.cameras;Q(M,st);for(let Rt=0;Rt<wt.length;Rt++)Q(wt[Rt],st);wt.length===2?W(M,P,C):M.projectionMatrix.copy(P.projectionMatrix),nt(Y,M,st)};function nt(Y,et,gt){gt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(gt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=oo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let mt=null;function Et(Y,et){if(c=et.getViewerPose(h||r),g=et,c!==null){const gt=c.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let st=!1;gt.length!==M.cameras.length&&(M.cameras.length=0,st=!0);for(let Rt=0;Rt<gt.length;Rt++){const Nt=gt[Rt];let ue=null;if(f!==null)ue=f.getViewport(Nt);else{const pe=d.getViewSubImage(u,Nt);ue=pe.viewport,Rt===0&&(t.setRenderTargetTextures(x,pe.colorTexture,u.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(x))}let Yt=S[Rt];Yt===void 0&&(Yt=new Je,Yt.layers.enable(Rt),Yt.viewport=new he,S[Rt]=Yt),Yt.matrix.fromArray(Nt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Nt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),Rt===0&&(M.matrix.copy(Yt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),st===!0&&M.cameras.push(Yt)}const wt=n.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Rt=d.getDepthInformation(gt[0]);Rt&&Rt.isValid&&Rt.texture&&v.init(t,Rt,n.renderState)}}for(let gt=0;gt<y.length;gt++){const st=_[gt],wt=y[gt];st!==null&&wt!==void 0&&wt.update(st,et,h||r)}mt&&mt(Y,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const kt=new Kh;kt.setAnimationLoop(Et),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}}const sn=new pi,d0=new jt;function u0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$h(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,x,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),d(m,p)):p.isMeshPhongMaterial?(a(m,p),c(m,p)):p.isMeshStandardMaterial?(a(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,y):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,_=x.envMapRotation;y&&(m.envMap.value=y,sn.copy(_),sn.x*=-1,sn.y*=-1,sn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(sn.y*=-1,sn.z*=-1),m.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(sn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function f0(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const _=y.program;i.uniformBlockBinding(x,_)}function h(x,y){let _=n[x.id];_===void 0&&(g(x),_=c(x),n[x.id]=_,x.addEventListener("dispose",m));const L=y.program;i.updateUBOMapping(x,L);const T=t.render.frame;a[x.id]!==T&&(u(x),a[x.id]=T)}function c(x){const y=d();x.__bindingPointIndex=y;const _=s.createBuffer(),L=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,L,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function d(){for(let x=0;x<o;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=n[x.id],_=x.uniforms,L=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,P=_.length;T<P;T++){const C=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,M=C.length;S<M;S++){const R=C[S];if(f(R,T,S,L)===!0){const I=R.__offset,k=Array.isArray(R.value)?R.value:[R.value];let B=0;for(let q=0;q<k.length;q++){const z=k[q],J=v(z);typeof z=="number"||typeof z=="boolean"?(R.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,I+B,R.__data)):z.isMatrix3?(R.__data[0]=z.elements[0],R.__data[1]=z.elements[1],R.__data[2]=z.elements[2],R.__data[3]=0,R.__data[4]=z.elements[3],R.__data[5]=z.elements[4],R.__data[6]=z.elements[5],R.__data[7]=0,R.__data[8]=z.elements[6],R.__data[9]=z.elements[7],R.__data[10]=z.elements[8],R.__data[11]=0):(z.toArray(R.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,y,_,L){const T=x.value,P=y+"_"+_;if(L[P]===void 0)return typeof T=="number"||typeof T=="boolean"?L[P]=T:L[P]=T.clone(),!0;{const C=L[P];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return L[P]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(x){const y=x.uniforms;let _=0;const L=16;for(let P=0,C=y.length;P<C;P++){const S=Array.isArray(y[P])?y[P]:[y[P]];for(let M=0,R=S.length;M<R;M++){const I=S[M],k=Array.isArray(I.value)?I.value:[I.value];for(let B=0,q=k.length;B<q;B++){const z=k[B],J=v(z),W=_%L,Q=W%J.boundary,nt=W+Q;_+=Q,nt!==0&&L-nt<J.storage&&(_+=L-nt),I.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=J.storage}}}const T=_%L;return T>0&&(_+=L-T),x.__size=_,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const _=r.indexOf(y.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function p(){for(const x in n)s.deleteBuffer(n[x]);r=[],n={},a={}}return{bind:l,update:h,dispose:p}}class p0{constructor(t={}){const{canvas:e=td(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=Yi,this.toneMappingExposure=1;const _=this;let L=!1,T=0,P=0,C=null,S=-1,M=null;const R=new he,I=new he;let k=null;const B=new It(0);let q=0,z=e.width,J=e.height,W=1,Q=null,nt=null;const mt=new he(0,0,z,J),Et=new he(0,0,z,J);let kt=!1;const Y=new bo;let et=!1,gt=!1;const st=new jt,wt=new jt,Rt=new E,Nt=new he,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function pe(){return C===null?W:1}let U=i;function Ue(b,N){return e.getContext(b,N)}try{const b={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${fo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),U===null){const N="webgl2";if(U=Ue(N,b),U===null)throw Ue(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Xt,qt,Ct,ne,Tt,A,w,H,j,K,$,_t,rt,lt,Wt,tt,ft,Pt,Ut,pt,$t,Ft,Kt,D;function at(){Xt=new Mp(U),Xt.init(),Ft=new s0(U,Xt),qt=new pp(U,Xt,t,Ft),Ct=new e0(U,Xt),qt.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),ne=new wp(U),Tt=new Hm,A=new n0(U,Xt,Ct,Tt,qt,Ft,ne),w=new gp(_),H=new xp(_),j=new Rd(U),Kt=new up(U,j),K=new yp(U,j,ne,Kt),$=new Ep(U,K,j,ne),Ut=new bp(U,qt,A),tt=new mp(Tt),_t=new zm(_,w,H,Xt,qt,Kt,tt),rt=new u0(_,Tt),lt=new Gm,Wt=new jm(Xt),Pt=new dp(_,w,H,Ct,$,f,l),ft=new Qm(_,$,qt),D=new f0(U,ne,qt,Ct),pt=new fp(U,Xt,ne),$t=new Sp(U,Xt,ne),ne.programs=_t.programs,_.capabilities=qt,_.extensions=Xt,_.properties=Tt,_.renderLists=lt,_.shadowMap=ft,_.state=Ct,_.info=ne}at();const X=new c0(_,U);this.xr=X,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=Xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(z,J,!1))},this.getSize=function(b){return b.set(z,J)},this.setSize=function(b,N,V=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=b,J=N,e.width=Math.floor(b*W),e.height=Math.floor(N*W),V===!0&&(e.style.width=b+"px",e.style.height=N+"px"),this.setViewport(0,0,b,N)},this.getDrawingBufferSize=function(b){return b.set(z*W,J*W).floor()},this.setDrawingBufferSize=function(b,N,V){z=b,J=N,W=V,e.width=Math.floor(b*V),e.height=Math.floor(N*V),this.setViewport(0,0,b,N)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(mt)},this.setViewport=function(b,N,V,G){b.isVector4?mt.set(b.x,b.y,b.z,b.w):mt.set(b,N,V,G),Ct.viewport(R.copy(mt).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Et)},this.setScissor=function(b,N,V,G){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,N,V,G),Ct.scissor(I.copy(Et).multiplyScalar(W).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(b){Ct.setScissorTest(kt=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){nt=b},this.getClearColor=function(b){return b.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(b=!0,N=!0,V=!0){let G=0;if(b){let O=!1;if(C!==null){const it=C.texture.format;O=it===So||it===yo||it===Mo}if(O){const it=C.texture.type,ct=it===xi||it===fn||it===Ms||it===pn||it===vo||it===_o,xt=Pt.getClearColor(),Mt=Pt.getClearAlpha(),Ot=xt.r,Ht=xt.g,yt=xt.b;ct?(g[0]=Ot,g[1]=Ht,g[2]=yt,g[3]=Mt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=Ot,v[1]=Ht,v[2]=yt,v[3]=Mt,U.clearBufferiv(U.COLOR,0,v))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT),V&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),lt.dispose(),Wt.dispose(),Tt.dispose(),w.dispose(),H.dispose(),$.dispose(),Kt.dispose(),D.dispose(),_t.dispose(),X.dispose(),X.removeEventListener("sessionstart",Fo),X.removeEventListener("sessionend",Oo),Ki.stop()};function Z(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const b=ne.autoReset,N=ft.enabled,V=ft.autoUpdate,G=ft.needsUpdate,O=ft.type;at(),ne.autoReset=b,ft.enabled=N,ft.autoUpdate=V,ft.needsUpdate=G,ft.type=O}function ht(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function zt(b){const N=b.target;N.removeEventListener("dispose",zt),_e(N)}function _e(b){Ne(b),Tt.remove(b)}function Ne(b){const N=Tt.get(b).programs;N!==void 0&&(N.forEach(function(V){_t.releaseProgram(V)}),b.isShaderMaterial&&_t.releaseShaderCache(b))}this.renderBufferDirect=function(b,N,V,G,O,it){N===null&&(N=ue);const ct=O.isMesh&&O.matrixWorld.determinant()<0,xt=xc(b,N,V,G,O);Ct.setMaterial(G,ct);let Mt=V.index,Ot=1;if(G.wireframe===!0){if(Mt=K.getWireframeAttribute(V),Mt===void 0)return;Ot=2}const Ht=V.drawRange,yt=V.attributes.position;let Jt=Ht.start*Ot,fe=(Ht.start+Ht.count)*Ot;it!==null&&(Jt=Math.max(Jt,it.start*Ot),fe=Math.min(fe,(it.start+it.count)*Ot)),Mt!==null?(Jt=Math.max(Jt,0),fe=Math.min(fe,Mt.count)):yt!=null&&(Jt=Math.max(Jt,0),fe=Math.min(fe,yt.count));const me=fe-Jt;if(me<0||me===1/0)return;Kt.setup(O,G,xt,V,Mt);let Ye,ee=pt;if(Mt!==null&&(Ye=j.get(Mt),ee=$t,ee.setIndex(Ye)),O.isMesh)G.wireframe===!0?(Ct.setLineWidth(G.wireframeLinewidth*pe()),ee.setMode(U.LINES)):ee.setMode(U.TRIANGLES);else if(O.isLine){let bt=G.linewidth;bt===void 0&&(bt=1),Ct.setLineWidth(bt*pe()),O.isLineSegments?ee.setMode(U.LINES):O.isLineLoop?ee.setMode(U.LINE_LOOP):ee.setMode(U.LINE_STRIP)}else O.isPoints?ee.setMode(U.POINTS):O.isSprite&&ee.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ee.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))ee.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const bt=O._multiDrawStarts,Si=O._multiDrawCounts,ie=O._multiDrawCount,li=Mt?j.get(Mt).bytesPerElement:1,Sn=Tt.get(G).currentProgram.getUniforms();for(let je=0;je<ie;je++)Sn.setValue(U,"_gl_DrawID",je),ee.render(bt[je]/li,Si[je])}else if(O.isInstancedMesh)ee.renderInstances(Jt,me,O.count);else if(V.isInstancedBufferGeometry){const bt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Si=Math.min(V.instanceCount,bt);ee.renderInstances(Jt,me,Si)}else ee.render(Jt,me)};function se(b,N,V){b.transparent===!0&&b.side===Be&&b.forceSinglePass===!1?(b.side=Xe,b.needsUpdate=!0,Ts(b,N,V),b.side=ji,b.needsUpdate=!0,Ts(b,N,V),b.side=Be):Ts(b,N,V)}this.compile=function(b,N,V=null){V===null&&(V=b),p=Wt.get(V),p.init(N),y.push(p),V.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==V&&b.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const it=O.material;if(it)if(Array.isArray(it))for(let ct=0;ct<it.length;ct++){const xt=it[ct];se(xt,V,O),G.add(xt)}else se(it,V,O),G.add(it)}),y.pop(),p=null,G},this.compileAsync=function(b,N,V=null){const G=this.compile(b,N,V);return new Promise(O=>{function it(){if(G.forEach(function(ct){Tt.get(ct).currentProgram.isReady()&&G.delete(ct)}),G.size===0){O(b);return}setTimeout(it,10)}Xt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let oi=null;function yi(b){oi&&oi(b)}function Fo(){Ki.stop()}function Oo(){Ki.start()}const Ki=new Kh;Ki.setAnimationLoop(yi),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(b){oi=b,X.setAnimationLoop(b),b===null?Ki.stop():Ki.start()},X.addEventListener("sessionstart",Fo),X.addEventListener("sessionend",Oo),this.render=function(b,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(N),N=X.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,N,C),p=Wt.get(b,y.length),p.init(N),y.push(p),wt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(wt),gt=this.localClippingEnabled,et=tt.init(this.clippingPlanes,gt),m=lt.get(b,x.length),m.init(),x.push(m),X.enabled===!0&&X.isPresenting===!0){const it=_.xr.getDepthSensingMesh();it!==null&&Da(it,N,-1/0,_.sortObjects)}Da(b,N,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,nt),Yt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Yt&&Pt.addToRenderList(m,b),this.info.render.frame++,et===!0&&tt.beginShadows();const V=p.state.shadowsArray;ft.render(V,b,N),et===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(p.setupLights(),N.isArrayCamera){const it=N.cameras;if(O.length>0)for(let ct=0,xt=it.length;ct<xt;ct++){const Mt=it[ct];Bo(G,O,b,Mt)}Yt&&Pt.render(b);for(let ct=0,xt=it.length;ct<xt;ct++){const Mt=it[ct];ko(m,b,Mt,Mt.viewport)}}else O.length>0&&Bo(G,O,b,N),Yt&&Pt.render(b),ko(m,b,N);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(_,b,N),Kt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],et===!0&&tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Da(b,N,V,G){if(b.visible===!1)return;if(b.layers.test(N.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(N);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){G&&Nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(wt);const ct=$.update(b),xt=b.material;xt.visible&&m.push(b,ct,xt,V,Nt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const ct=$.update(b),xt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Nt.copy(b.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Nt.copy(ct.boundingSphere.center)),Nt.applyMatrix4(b.matrixWorld).applyMatrix4(wt)),Array.isArray(xt)){const Mt=ct.groups;for(let Ot=0,Ht=Mt.length;Ot<Ht;Ot++){const yt=Mt[Ot],Jt=xt[yt.materialIndex];Jt&&Jt.visible&&m.push(b,ct,Jt,V,Nt.z,yt)}}else xt.visible&&m.push(b,ct,xt,V,Nt.z,null)}}const it=b.children;for(let ct=0,xt=it.length;ct<xt;ct++)Da(it[ct],N,V,G)}function ko(b,N,V,G){const O=b.opaque,it=b.transmissive,ct=b.transparent;p.setupLightsView(V),et===!0&&tt.setGlobalState(_.clippingPlanes,V),G&&Ct.viewport(R.copy(G)),O.length>0&&Es(O,N,V),it.length>0&&Es(it,N,V),ct.length>0&&Es(ct,N,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Bo(b,N,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new ei(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?We:xi,minFilter:Xi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const it=p.state.transmissionRenderTarget[G.id],ct=G.viewport||R;it.setSize(ct.z,ct.w);const xt=_.getRenderTarget();_.setRenderTarget(it),_.getClearColor(B),q=_.getClearAlpha(),q<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Pt.render(V);const Mt=_.toneMapping;_.toneMapping=Yi;const Ot=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),et===!0&&tt.setGlobalState(_.clippingPlanes,G),Es(b,V,G),A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let yt=0,Jt=N.length;yt<Jt;yt++){const fe=N[yt],me=fe.object,Ye=fe.geometry,ee=fe.material,bt=fe.group;if(ee.side===Be&&me.layers.test(G.layers)){const Si=ee.side;ee.side=Xe,ee.needsUpdate=!0,zo(me,V,G,Ye,ee,bt),ee.side=Si,ee.needsUpdate=!0,Ht=!0}}Ht===!0&&(A.updateMultisampleRenderTarget(it),A.updateRenderTargetMipmap(it))}_.setRenderTarget(xt),_.setClearColor(B,q),Ot!==void 0&&(G.viewport=Ot),_.toneMapping=Mt}function Es(b,N,V){const G=N.isScene===!0?N.overrideMaterial:null;for(let O=0,it=b.length;O<it;O++){const ct=b[O],xt=ct.object,Mt=ct.geometry,Ot=G===null?ct.material:G,Ht=ct.group;xt.layers.test(V.layers)&&zo(xt,N,V,Mt,Ot,Ht)}}function zo(b,N,V,G,O,it){b.onBeforeRender(_,N,V,G,O,it),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(_,N,V,G,b,it),O.transparent===!0&&O.side===Be&&O.forceSinglePass===!1?(O.side=Xe,O.needsUpdate=!0,_.renderBufferDirect(V,N,G,O,b,it),O.side=ji,O.needsUpdate=!0,_.renderBufferDirect(V,N,G,O,b,it),O.side=Be):_.renderBufferDirect(V,N,G,O,b,it),b.onAfterRender(_,N,V,G,O,it)}function Ts(b,N,V){N.isScene!==!0&&(N=ue);const G=Tt.get(b),O=p.state.lights,it=p.state.shadowsArray,ct=O.state.version,xt=_t.getParameters(b,O.state,it,N,V),Mt=_t.getProgramCacheKey(xt);let Ot=G.programs;G.environment=b.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(b.isMeshStandardMaterial?H:w).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?N.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",zt),Ot=new Map,G.programs=Ot);let Ht=Ot.get(Mt);if(Ht!==void 0){if(G.currentProgram===Ht&&G.lightsStateVersion===ct)return Vo(b,xt),Ht}else xt.uniforms=_t.getUniforms(b),b.onBeforeCompile(xt,_),Ht=_t.acquireProgram(xt,Mt),Ot.set(Mt,Ht),G.uniforms=xt.uniforms;const yt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(yt.clippingPlanes=tt.uniform),Vo(b,xt),G.needsLights=yc(b),G.lightsStateVersion=ct,G.needsLights&&(yt.ambientLightColor.value=O.state.ambient,yt.lightProbe.value=O.state.probe,yt.directionalLights.value=O.state.directional,yt.directionalLightShadows.value=O.state.directionalShadow,yt.spotLights.value=O.state.spot,yt.spotLightShadows.value=O.state.spotShadow,yt.rectAreaLights.value=O.state.rectArea,yt.ltc_1.value=O.state.rectAreaLTC1,yt.ltc_2.value=O.state.rectAreaLTC2,yt.pointLights.value=O.state.point,yt.pointLightShadows.value=O.state.pointShadow,yt.hemisphereLights.value=O.state.hemi,yt.directionalShadowMap.value=O.state.directionalShadowMap,yt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,yt.spotShadowMap.value=O.state.spotShadowMap,yt.spotLightMatrix.value=O.state.spotLightMatrix,yt.spotLightMap.value=O.state.spotLightMap,yt.pointShadowMap.value=O.state.pointShadowMap,yt.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=Ht,G.uniformsList=null,Ht}function Ho(b){if(b.uniformsList===null){const N=b.currentProgram.getUniforms();b.uniformsList=da.seqWithValue(N.seq,b.uniforms)}return b.uniformsList}function Vo(b,N){const V=Tt.get(b);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function xc(b,N,V,G,O){N.isScene!==!0&&(N=ue),A.resetTextureUnits();const it=N.fog,ct=G.isMeshStandardMaterial?N.environment:null,xt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:vn,Mt=(G.isMeshStandardMaterial?H:w).get(G.envMap||ct),Ot=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ht=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),yt=!!V.morphAttributes.position,Jt=!!V.morphAttributes.normal,fe=!!V.morphAttributes.color;let me=Yi;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(me=_.toneMapping);const Ye=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ee=Ye!==void 0?Ye.length:0,bt=Tt.get(G),Si=p.state.lights;if(et===!0&&(gt===!0||b!==M)){const ii=b===M&&G.id===S;tt.setState(G,b,ii)}let ie=!1;G.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==Si.state.version||bt.outputColorSpace!==xt||O.isBatchedMesh&&bt.batching===!1||!O.isBatchedMesh&&bt.batching===!0||O.isBatchedMesh&&bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&bt.instancing===!1||!O.isInstancedMesh&&bt.instancing===!0||O.isSkinnedMesh&&bt.skinning===!1||!O.isSkinnedMesh&&bt.skinning===!0||O.isInstancedMesh&&bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&bt.instancingMorph===!1&&O.morphTexture!==null||bt.envMap!==Mt||G.fog===!0&&bt.fog!==it||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==tt.numPlanes||bt.numIntersection!==tt.numIntersection)||bt.vertexAlphas!==Ot||bt.vertexTangents!==Ht||bt.morphTargets!==yt||bt.morphNormals!==Jt||bt.morphColors!==fe||bt.toneMapping!==me||bt.morphTargetsCount!==ee)&&(ie=!0):(ie=!0,bt.__version=G.version);let li=bt.currentProgram;ie===!0&&(li=Ts(G,N,O));let Sn=!1,je=!1,is=!1;const ge=li.getUniforms(),mi=bt.uniforms;if(Ct.useProgram(li.program)&&(Sn=!0,je=!0,is=!0),G.id!==S&&(S=G.id,je=!0),Sn||M!==b){Ct.buffers.depth.getReversed()?(st.copy(b.projectionMatrix),id(st),nd(st),ge.setValue(U,"projectionMatrix",st)):ge.setValue(U,"projectionMatrix",b.projectionMatrix),ge.setValue(U,"viewMatrix",b.matrixWorldInverse);const Fi=ge.map.cameraPosition;Fi!==void 0&&Fi.setValue(U,Rt.setFromMatrixPosition(b.matrixWorld)),qt.logarithmicDepthBuffer&&ge.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ge.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,je=!0,is=!0)}if(O.isSkinnedMesh){ge.setOptional(U,O,"bindMatrix"),ge.setOptional(U,O,"bindMatrixInverse");const ii=O.skeleton;ii&&(ii.boneTexture===null&&ii.computeBoneTexture(),ge.setValue(U,"boneTexture",ii.boneTexture,A))}O.isBatchedMesh&&(ge.setOptional(U,O,"batchingTexture"),ge.setValue(U,"batchingTexture",O._matricesTexture,A),ge.setOptional(U,O,"batchingIdTexture"),ge.setValue(U,"batchingIdTexture",O._indirectTexture,A),ge.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(U,"batchingColorTexture",O._colorsTexture,A));const ns=V.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&Ut.update(O,V,li),(je||bt.receiveShadow!==O.receiveShadow)&&(bt.receiveShadow=O.receiveShadow,ge.setValue(U,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(mi.envMap.value=Mt,mi.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(mi.envMapIntensity.value=N.environmentIntensity),je&&(ge.setValue(U,"toneMappingExposure",_.toneMappingExposure),bt.needsLights&&Mc(mi,is),it&&G.fog===!0&&rt.refreshFogUniforms(mi,it),rt.refreshMaterialUniforms(mi,G,W,J,p.state.transmissionRenderTarget[b.id]),da.upload(U,Ho(bt),mi,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(da.upload(U,Ho(bt),mi,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ge.setValue(U,"center",O.center),ge.setValue(U,"modelViewMatrix",O.modelViewMatrix),ge.setValue(U,"normalMatrix",O.normalMatrix),ge.setValue(U,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const ii=G.uniformsGroups;for(let Fi=0,Oi=ii.length;Fi<Oi;Fi++){const Go=ii[Fi];D.update(Go,li),D.bind(Go,li)}}return li}function Mc(b,N){b.ambientLightColor.needsUpdate=N,b.lightProbe.needsUpdate=N,b.directionalLights.needsUpdate=N,b.directionalLightShadows.needsUpdate=N,b.pointLights.needsUpdate=N,b.pointLightShadows.needsUpdate=N,b.spotLights.needsUpdate=N,b.spotLightShadows.needsUpdate=N,b.rectAreaLights.needsUpdate=N,b.hemisphereLights.needsUpdate=N}function yc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,N,V){Tt.get(b.texture).__webglTexture=N,Tt.get(b.depthTexture).__webglTexture=V;const G=Tt.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,N){const V=Tt.get(b);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(b,N=0,V=0){C=b,T=N,P=V;let G=!0,O=null,it=!1,ct=!1;if(b){const Mt=Tt.get(b);if(Mt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Mt.__hasExternalTextures)A.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const yt=b.depthTexture;if(Mt.__boundDepthTexture!==yt){if(yt!==null&&Tt.has(yt)&&(b.width!==yt.image.width||b.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(ct=!0);const Ht=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ht[N])?O=Ht[N][V]:O=Ht[N],it=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?O=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ht)?O=Ht[V]:O=Ht,R.copy(b.viewport),I.copy(b.scissor),k=b.scissorTest}else R.copy(mt).multiplyScalar(W).floor(),I.copy(Et).multiplyScalar(W).floor(),k=kt;if(Ct.bindFramebuffer(U.FRAMEBUFFER,O)&&G&&Ct.drawBuffers(b,O),Ct.viewport(R),Ct.scissor(I),Ct.setScissorTest(k),it){const Mt=Tt.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,V)}else if(ct){const Mt=Tt.get(b.texture),Ot=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.__webglTexture,V||0,Ot)}S=-1},this.readRenderTargetPixels=function(b,N,V,G,O,it,ct){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){Ct.bindFramebuffer(U.FRAMEBUFFER,xt);try{const Mt=b.texture,Ot=Mt.format,Ht=Mt.type;if(!qt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=b.width-G&&V>=0&&V<=b.height-O&&U.readPixels(N,V,G,O,Ft.convert(Ot),Ft.convert(Ht),it)}finally{const Mt=C!==null?Tt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(U.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(b,N,V,G,O,it,ct){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(xt=xt[ct]),xt){const Mt=b.texture,Ot=Mt.format,Ht=Mt.type;if(!qt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=b.width-G&&V>=0&&V<=b.height-O){Ct.bindFramebuffer(U.FRAMEBUFFER,xt);const yt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.bufferData(U.PIXEL_PACK_BUFFER,it.byteLength,U.STREAM_READ),U.readPixels(N,V,G,O,Ft.convert(Ot),Ft.convert(Ht),0);const Jt=C!==null?Tt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(U.FRAMEBUFFER,Jt);const fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ed(U,fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,yt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,it),U.deleteBuffer(yt),U.deleteSync(fe),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,N=null,V=0){b.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,b=arguments[1]);const G=Math.pow(2,-V),O=Math.floor(b.image.width*G),it=Math.floor(b.image.height*G),ct=N!==null?N.x:0,xt=N!==null?N.y:0;A.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,ct,xt,O,it),Ct.unbindTexture()},this.copyTextureToTexture=function(b,N,V=null,G=null,O=0){b.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],N=arguments[2],O=arguments[3]||0,V=null);let it,ct,xt,Mt,Ot,Ht,yt,Jt,fe;const me=b.isCompressedTexture?b.mipmaps[O]:b.image;V!==null?(it=V.max.x-V.min.x,ct=V.max.y-V.min.y,xt=V.isBox3?V.max.z-V.min.z:1,Mt=V.min.x,Ot=V.min.y,Ht=V.isBox3?V.min.z:0):(it=me.width,ct=me.height,xt=me.depth||1,Mt=0,Ot=0,Ht=0),G!==null?(yt=G.x,Jt=G.y,fe=G.z):(yt=0,Jt=0,fe=0);const Ye=Ft.convert(N.format),ee=Ft.convert(N.type);let bt;N.isData3DTexture?(A.setTexture3D(N,0),bt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),bt=U.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),bt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);const Si=U.getParameter(U.UNPACK_ROW_LENGTH),ie=U.getParameter(U.UNPACK_IMAGE_HEIGHT),li=U.getParameter(U.UNPACK_SKIP_PIXELS),Sn=U.getParameter(U.UNPACK_SKIP_ROWS),je=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,me.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,me.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Mt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ht);const is=b.isDataArrayTexture||b.isData3DTexture,ge=N.isDataArrayTexture||N.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const mi=Tt.get(b),ns=Tt.get(N),ii=Tt.get(mi.__renderTarget),Fi=Tt.get(ns.__renderTarget);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,ii.__webglFramebuffer),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fi.__webglFramebuffer);for(let Oi=0;Oi<xt;Oi++)is&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(b).__webglTexture,O,Ht+Oi),b.isDepthTexture?(ge&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Tt.get(N).__webglTexture,O,fe+Oi),U.blitFramebuffer(Mt,Ot,it,ct,yt,Jt,it,ct,U.DEPTH_BUFFER_BIT,U.NEAREST)):ge?U.copyTexSubImage3D(bt,O,yt,Jt,fe+Oi,Mt,Ot,it,ct):U.copyTexSubImage2D(bt,O,yt,Jt,fe+Oi,Mt,Ot,it,ct);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ge?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(bt,O,yt,Jt,fe,it,ct,xt,Ye,ee,me.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(bt,O,yt,Jt,fe,it,ct,xt,Ye,me.data):U.texSubImage3D(bt,O,yt,Jt,fe,it,ct,xt,Ye,ee,me):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,yt,Jt,it,ct,Ye,ee,me.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,yt,Jt,me.width,me.height,Ye,me.data):U.texSubImage2D(U.TEXTURE_2D,O,yt,Jt,it,ct,Ye,ee,me);U.pixelStorei(U.UNPACK_ROW_LENGTH,Si),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ie),U.pixelStorei(U.UNPACK_SKIP_PIXELS,li),U.pixelStorei(U.UNPACK_SKIP_ROWS,Sn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,je),O===0&&N.generateMipmaps&&U.generateMipmap(bt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(b,N,V=null,G=null,O=0){return b.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,b=arguments[2],N=arguments[3],O=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,N,V,G,O)},this.initRenderTarget=function(b){Tt.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ct.unbindTexture()},this.resetState=function(){T=0,P=0,C=null,Ct.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Co{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new It(t),this.density=e}clone(){return new Co(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class m0 extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class g0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ze=new E;class ma{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=vi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=le(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=le(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=le(e,this.array),i=le(i,this.array),n=le(n,this.array),a=le(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new Ie(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ro extends Mi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let On;const ls=new E,kn=new E,Bn=new E,zn=new vt,hs=new vt,nc=new jt,js=new E,cs=new E,Zs=new E,zl=new vt,hr=new vt,Hl=new vt;class sc extends Se{constructor(t=new Ro){if(super(),this.isSprite=!0,this.type="Sprite",On===void 0){On=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new g0(e,5);On.setIndex([0,1,2,0,2,3]),On.setAttribute("position",new ma(i,3,0,!1)),On.setAttribute("uv",new ma(i,2,3,!1))}this.geometry=On,this.material=t,this.center=new vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kn.setFromMatrixScale(this.matrixWorld),nc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kn.multiplyScalar(-Bn.z);const i=this.material.rotation;let n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));const r=this.center;Ks(js.set(-.5,-.5,0),Bn,r,kn,n,a),Ks(cs.set(.5,-.5,0),Bn,r,kn,n,a),Ks(Zs.set(.5,.5,0),Bn,r,kn,n,a),zl.set(0,0),hr.set(1,0),Hl.set(1,1);let o=t.ray.intersectTriangle(js,cs,Zs,!1,ls);if(o===null&&(Ks(cs.set(-.5,.5,0),Bn,r,kn,n,a),hr.set(0,1),o=t.ray.intersectTriangle(js,Zs,cs,!1,ls),o===null))return;const l=t.ray.origin.distanceTo(ls);l<t.near||l>t.far||e.push({distance:l,point:ls.clone(),uv:si.getInterpolation(ls,js,cs,Zs,zl,hr,Hl,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ks(s,t,e,i,n,a){zn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(hs.x=a*zn.x-n*zn.y,hs.y=n*zn.x+a*zn.y):hs.copy(zn),s.copy(t),s.x+=hs.x,s.y+=hs.y,s.applyMatrix4(nc)}class Ta extends De{constructor(t=null,e=1,i=1,n,a,r,o,l,h=qe,c=qe,d,u){super(null,r,o,l,h,c,n,a,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends Ie{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hn=new jt,Gl=new jt,Js=[],Wl=new xn,v0=new jt,ds=new F,us=new Mn;class ac extends F{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,v0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),Wl.copy(t.boundingBox).applyMatrix4(Hn),this.boundingBox.union(Wl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Hn),us.copy(t.boundingSphere).applyMatrix4(Hn),this.boundingSphere.union(us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),us.copy(this.boundingSphere),us.applyMatrix4(i),t.ray.intersectsSphere(us)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Hn),Gl.multiplyMatrices(i,Hn),ds.matrixWorld=Gl,ds.raycast(t,Js);for(let r=0,o=Js.length;r<o;r++){const l=Js[r];l.instanceId=a,l.object=this,e.push(l)}Js.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(n*this.count),n,this.count,xo,Qe));const a=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Aa extends Mi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ga=new E,va=new E,Xl=new jt,fs=new ba,Qs=new Mn,cr=new E,ql=new E;class Po extends Se{constructor(t=new xe,e=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)ga.fromBufferAttribute(e,n-1),va.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ga.distanceTo(va);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qs.copy(i.boundingSphere),Qs.applyMatrix4(n),Qs.radius+=a,t.ray.intersectsSphere(Qs)===!1)return;Xl.copy(n).invert(),fs.copy(t.ray).applyMatrix4(Xl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=h){const p=c.getX(v),x=c.getX(v+1),y=ta(this,t,fs,l,p,x);y&&e.push(y)}if(this.isLineLoop){const v=c.getX(g-1),m=c.getX(f),p=ta(this,t,fs,l,v,m);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=h){const p=ta(this,t,fs,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=ta(this,t,fs,l,g-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function ta(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(ga.fromBufferAttribute(r,n),va.fromBufferAttribute(r,a),e.distanceSqToSegment(ga,va,cr,ql)>i)return;cr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(cr);if(!(l<t.near||l>t.far))return{distance:l,point:ql.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const Yl=new E,$l=new E;class _0 extends Po{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Yl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Yl.distanceTo($l);t.setAttribute("lineDistance",new re(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rc extends Mi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const jl=new jt,co=new ba,ea=new Mn,ia=new E;class x0 extends Se{constructor(t=new xe,e=new rc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(n),ea.radius+=a,t.ray.intersectsSphere(ea)===!1)return;jl.copy(n).invert(),co.copy(t.ray).applyMatrix4(jl);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,d=i.attributes.position;if(h!==null){const u=Math.max(0,r.start),f=Math.min(h.count,r.start+r.count);for(let g=u,v=f;g<v;g++){const m=h.getX(g);ia.fromBufferAttribute(d,m),Zl(ia,m,l,n,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,v=f;g<v;g++)ia.fromBufferAttribute(d,g),Zl(ia,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Zl(s,t,e,i,n,a,r){const o=co.distanceSqToPoint(s);if(o<e){const l=new E;co.closestPointToPoint(s,l),l.applyMatrix4(i);const h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;a.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class oc extends De{constructor(t,e,i,n,a,r,o,l,h){super(t,e,i,n,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gn extends xe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],l=[],h=new E,c=new vt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*n;h.x=t*Math.cos(f),h.y=t*Math.sin(f),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[u]/t+1)/2,c.y=(r[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new re(r,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dt extends xe{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),a=Math.floor(a);const c=[],d=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new re(d,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function x(){const _=new E,L=new E;let T=0;const P=(e-t)/i;for(let C=0;C<=a;C++){const S=[],M=C/a,R=M*(e-t)+t;for(let I=0;I<=n;I++){const k=I/n,B=k*l+o,q=Math.sin(B),z=Math.cos(B);L.x=R*q,L.y=-M*i+m,L.z=R*z,d.push(L.x,L.y,L.z),_.set(q,P,z).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-M),S.push(g++)}v.push(S)}for(let C=0;C<n;C++)for(let S=0;S<a;S++){const M=v[S][C],R=v[S+1][C],I=v[S+1][C+1],k=v[S][C+1];(t>0||S!==0)&&(c.push(M,R,k),T+=3),(e>0||S!==a-1)&&(c.push(R,I,k),T+=3)}h.addGroup(p,T,0),p+=T}function y(_){const L=g,T=new vt,P=new E;let C=0;const S=_===!0?t:e,M=_===!0?1:-1;for(let I=1;I<=n;I++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const R=g;for(let I=0;I<=n;I++){const B=I/n*l+o,q=Math.cos(B),z=Math.sin(B);P.x=S*z,P.y=m*M,P.z=S*q,d.push(P.x,P.y,P.z),u.push(0,M,0),T.x=q*.5+.5,T.y=z*.5*M+.5,f.push(T.x,T.y),g++}for(let I=0;I<n;I++){const k=L+I,B=R+I;_===!0?c.push(B,B+1,k):c.push(B+1,B,k),C+=3}h.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Me extends Dt{constructor(t=1,e=1,i=32,n=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Me(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ca extends xe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),h(i),c(),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(a.slice(),3)),this.setAttribute("uv",new re(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new E,_=new E,L=new E;for(let T=0;T<e.length;T+=3)f(e[T+0],y),f(e[T+1],_),f(e[T+2],L),l(y,_,L,x)}function l(x,y,_,L){const T=L+1,P=[];for(let C=0;C<=T;C++){P[C]=[];const S=x.clone().lerp(_,C/T),M=y.clone().lerp(_,C/T),R=T-C;for(let I=0;I<=R;I++)I===0&&C===T?P[C][I]=S:P[C][I]=S.clone().lerp(M,I/R)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){const M=Math.floor(S/2);S%2===0?(u(P[C][M+1]),u(P[C+1][M]),u(P[C][M])):(u(P[C][M+1]),u(P[C+1][M+1]),u(P[C+1][M]))}}function h(x){const y=new E;for(let _=0;_<a.length;_+=3)y.x=a[_+0],y.y=a[_+1],y.z=a[_+2],y.normalize().multiplyScalar(x),a[_+0]=y.x,a[_+1]=y.y,a[_+2]=y.z}function c(){const x=new E;for(let y=0;y<a.length;y+=3){x.x=a[y+0],x.y=a[y+1],x.z=a[y+2];const _=m(x)/2/Math.PI+.5,L=p(x)/Math.PI+.5;r.push(_,1-L)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){const y=r[x+0],_=r[x+2],L=r[x+4],T=Math.max(y,_,L),P=Math.min(y,_,L);T>.9&&P<.1&&(y<.2&&(r[x+0]+=1),_<.2&&(r[x+2]+=1),L<.2&&(r[x+4]+=1))}}function u(x){a.push(x.x,x.y,x.z)}function f(x,y){const _=x*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){const x=new E,y=new E,_=new E,L=new E,T=new vt,P=new vt,C=new vt;for(let S=0,M=0;S<a.length;S+=9,M+=6){x.set(a[S+0],a[S+1],a[S+2]),y.set(a[S+3],a[S+4],a[S+5]),_.set(a[S+6],a[S+7],a[S+8]),T.set(r[M+0],r[M+1]),P.set(r[M+2],r[M+3]),C.set(r[M+4],r[M+5]),L.copy(x).add(y).add(_).divideScalar(3);const R=m(L);v(T,M+0,x,R),v(P,M+2,y,R),v(C,M+4,_,R)}}function v(x,y,_,L){L<0&&x.x===1&&(r[y]=x.x-1),_.x===0&&_.z===0&&(r[y]=L/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.vertices,t.indices,t.radius,t.details)}}class Ra extends Ca{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ra(t.radius,t.detail)}}class Lo extends Ca{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lo(t.radius,t.detail)}}class Pa extends xe{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],h=[],c=[];let d=t;const u=(e-t)/n,f=new E,g=new vt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=a+m/i*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),h.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,c.push(g.x,g.y)}d+=u}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const x=p+m,y=x,_=x+i+1,L=x+i+2,T=x+1;o.push(y,_,T),o.push(_,L,T)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Te extends xe{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const c=[],d=new E,u=new E,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const x=[],y=p/i;let _=0;p===0&&r===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const T=L/e;d.x=-t*Math.cos(n+T*a)*Math.sin(r+y*o),d.y=t*Math.cos(r+y*o),d.z=t*Math.sin(n+T*a)*Math.sin(r+y*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(T+_,1-y),x.push(h++)}c.push(x)}for(let p=0;p<i;p++)for(let x=0;x<e;x++){const y=c[p][x+1],_=c[p][x],L=c[p+1][x],T=c[p+1][x+1];(p!==0||r>0)&&f.push(y,_,T),(p!==i-1||l<Math.PI)&&f.push(_,L,T)}this.setIndex(f),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(v,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Zi extends xe{constructor(t=1,e=.4,i=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],l=[],h=[],c=new E,d=new E,u=new E;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const v=g/n*a,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),u.subVectors(d,c).normalize(),l.push(u.x,u.y,u.z),h.push(g/n),h.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const v=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,x=(n+1)*f+g;r.push(v,m,x),r.push(m,p,x)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class M0 extends ye{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Lt extends Mi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class y0 extends Mi{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class S0 extends Mi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const _a={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class w0{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){o++,a===!1&&n.onStart!==void 0&&n.onStart(c,r,o),a=!0},this.itemEnd=function(c){r++,n.onProgress!==void 0&&n.onProgress(c,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){const f=h[d],g=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}}const b0=new w0;class ws{constructor(t){this.manager=t!==void 0?t:b0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ws.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ci={};class E0 extends Error{constructor(t,e){super(t),this.response=e}}class T0 extends ws{constructor(t){super(t)}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=_a.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0),a;if(Ci[t]!==void 0){Ci[t].push({onLoad:e,onProgress:i,onError:n});return}Ci[t]=[],Ci[t].push({onLoad:e,onProgress:i,onError:n});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=Ci[t],d=h.body.getReader(),u=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){x();function x(){d.read().then(({done:y,value:_})=>{if(y)p.close();else{v+=_.byteLength;const L=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let T=0,P=c.length;T<P;T++){const C=c[T];C.onProgress&&C.onProgress(L)}p.enqueue(_),x()}},y=>{p.error(y)})}}});return new Response(m)}else throw new E0(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return h.arrayBuffer().then(g=>f.decode(g))}}}).then(h=>{_a.add(t,h);const c=Ci[t];delete Ci[t];for(let d=0,u=c.length;d<u;d++){const f=c[d];f.onLoad&&f.onLoad(h)}}).catch(h=>{const c=Ci[t];if(c===void 0)throw this.manager.itemError(t),h;delete Ci[t];for(let d=0,u=c.length;d<u;d++){const f=c[d];f.onError&&f.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class A0 extends ws{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=_a.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=ys("img");function l(){c(),_a.add(t,this),e&&e(this),a.manager.itemEnd(t)}function h(d){c(),n&&n(d),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class C0 extends ws{constructor(t){super(t)}load(t,e,i,n){const a=this,r=new Ta,o=new T0(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(t,function(l){let h;try{h=a.parse(l)}catch(c){if(n!==void 0)n(c);else{console.error(c);return}}h.image!==void 0?r.image=h.image:h.data!==void 0&&(r.image.width=h.width,r.image.height=h.height,r.image.data=h.data),r.wrapS=h.wrapS!==void 0?h.wrapS:Di,r.wrapT=h.wrapT!==void 0?h.wrapT:Di,r.magFilter=h.magFilter!==void 0?h.magFilter:Ge,r.minFilter=h.minFilter!==void 0?h.minFilter:Ge,r.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0&&(r.colorSpace=h.colorSpace),h.flipY!==void 0&&(r.flipY=h.flipY),h.format!==void 0&&(r.format=h.format),h.type!==void 0&&(r.type=h.type),h.mipmaps!==void 0&&(r.mipmaps=h.mipmaps,r.minFilter=Xi),h.mipmapCount===1&&(r.minFilter=Ge),h.generateMipmaps!==void 0&&(r.generateMipmaps=h.generateMipmaps),r.needsUpdate=!0,e&&e(r,h)},i,n),r}}class R0 extends ws{constructor(t){super(t)}load(t,e,i,n){const a=new De,r=new A0(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class Do extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class P0 extends Do{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const dr=new jt,Kl=new E,Jl=new E;class lc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),Jl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jl),e.updateMatrixWorld(),dr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ql=new jt,ps=new E,ur=new E;class L0 extends lc{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),i.position.copy(ps),ur.copy(i.position),ur.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ur),i.updateMatrixWorld(),n.makeTranslation(-ps.x,-ps.y,-ps.z),Ql.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql)}}class bs extends Do{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new L0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class D0 extends lc{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class I0 extends Do{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new D0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class hc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=th();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function th(){return performance.now()}const eh=new jt;class cc{constructor(t,e,i=0,n=1/0){this.ray=new ba(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(t,e=!0,i=[]){return uo(t,this,i,e),i.sort(ih),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)uo(t[n],this,i,e);return i.sort(ih),i}}function ih(s,t){return s.distance-t.distance}function uo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)uo(a[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fo);class U0{constructor(t){this.dom=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.lmb=!1,this.rmb=!1,this.lmbPressed=!1,this.locked=!1,this.onLockChange=null,addEventListener("keydown",e=>{this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),["Space","Tab"].includes(e.code)&&e.preventDefault()}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.lmb=this.rmb=!1}),addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX||0,this.mouseDY+=e.movementY||0)}),addEventListener("mousedown",e=>{this.locked&&(e.button===0&&(this.lmb=!0,this.lmbPressed=!0),e.button===2&&(this.rmb=!0))}),addEventListener("mouseup",e=>{e.button===0&&(this.lmb=!1),e.button===2&&(this.rmb=!1)}),addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,this.locked||(this.lmb=this.rmb=!1,this.keys.clear()),this.onLockChange&&this.onLockChange(this.locked)})}lock(){try{const t=this.dom.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(t){return this.keys.has(t)}hit(t){return this.pressed.has(t)}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.lmbPressed=!1}}class N0{constructor(){this.ctx=null,this.master=null,this.sfx=null,this.musicBus=null,this.noiseBuf=null,this.volume=.7,this.musicVolume=.5,this.mood="calm"}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume;const e=this.ctx.createDynamicsCompressor();this.master.connect(e).connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.connect(this.master),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicVolume,this.musicBus.connect(this.master),this.verb=this.ctx.createConvolver();const i=this.ctx.sampleRate*2.2,n=this.ctx.createBuffer(2,i,this.ctx.sampleRate);for(let o=0;o<2;o++){const l=n.getChannelData(o);for(let h=0;h<i;h++)l[h]=(Math.random()*2-1)*Math.pow(1-h/i,2.6)}this.verb.buffer=n,this.verbGain=this.ctx.createGain(),this.verbGain.gain.value=.25,this.verb.connect(this.verbGain).connect(this.master),this.sfx.connect(this.verb);const a=this.ctx.sampleRate*2;this.noiseBuf=this.ctx.createBuffer(1,a,this.ctx.sampleRate);const r=this.noiseBuf.getChannelData(0);for(let o=0;o<a;o++)r[o]=Math.random()*2-1;this.startAmbience(),this.startMusic()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}setMusicVolume(t){this.musicVolume=t,this.musicBus&&(this.musicBus.gain.value=t)}get t(){return this.ctx.currentTime}_noise(t,{freq:e=1e3,q:i=1,type:n="lowpass",gain:a=1,attack:r=.002,decay:o=t,dest:l=this.sfx,when:h=0}={}){if(!this.ctx)return;const c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type=n,d.frequency.value=e,d.Q.value=i;const u=this.ctx.createGain(),f=this.t+h;u.gain.setValueAtTime(1e-4,f),u.gain.exponentialRampToValueAtTime(a,f+r),u.gain.exponentialRampToValueAtTime(1e-4,f+o),c.connect(d).connect(u).connect(l),c.start(f,Math.random()*1.5,t+.05)}_tone(t,e,{type:i="sine",gain:n=.3,slide:a=0,when:r=0,dest:o=this.sfx,attack:l=0}={}){if(!this.ctx)return;const h=this.ctx.createOscillator();h.type=i;const c=this.t+r;h.frequency.setValueAtTime(t,c),a&&h.frequency.exponentialRampToValueAtTime(Math.max(20,t+a),c+e);const d=this.ctx.createGain();l?(d.gain.setValueAtTime(1e-4,c),d.gain.exponentialRampToValueAtTime(n,c+l)):d.gain.setValueAtTime(n,c),d.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(d).connect(o),h.start(c),h.stop(c+e+.05)}_panned(t){if(!this.ctx)return this.sfx;const e=this.ctx.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.sfx),e}handgun(){this._noise(.25,{freq:2600,gain:.9,decay:.22}),this._tone(140,.12,{type:"square",gain:.25,slide:-90})}shotgun(){this._noise(.5,{freq:1500,gain:1,decay:.45}),this._tone(80,.3,{type:"sawtooth",gain:.35,slide:-50})}rifle(){this._noise(.6,{freq:3200,gain:1,decay:.5}),this._tone(110,.2,{type:"square",gain:.3,slide:-70}),this._noise(.12,{freq:900,type:"bandpass",q:4,gain:.3,when:.55})}magnum(){this._noise(.8,{freq:1800,gain:1,decay:.7}),this._tone(60,.4,{type:"sawtooth",gain:.5,slide:-30})}dryFire(){this._tone(1800,.03,{type:"square",gain:.1})}reload(t=1.3){this._tone(900,.04,{type:"square",gain:.12}),this._tone(600,.05,{type:"square",gain:.12,when:t*.3}),this._tone(1200,.04,{type:"square",gain:.14,when:t*.8})}pump(){this._noise(.12,{freq:900,type:"bandpass",q:3,gain:.5,decay:.1}),this._noise(.1,{freq:1300,type:"bandpass",q:3,gain:.5,decay:.08,when:.14})}impact(){this._noise(.08,{freq:3e3,type:"bandpass",q:2,gain:.25,decay:.07})}wood(){this._noise(.25,{freq:700,type:"bandpass",q:1.5,gain:.8,decay:.2}),this._noise(.4,{freq:300,gain:.3,decay:.35,when:.05})}flesh(){this._noise(.12,{freq:500,q:2,gain:.5,decay:.11})}headshot(){this.flesh(),this._noise(.2,{freq:300,gain:.6,decay:.18})}kick(){this._noise(.15,{freq:400,gain:.9,decay:.14}),this._tone(90,.15,{gain:.5,slide:-40})}slash(){this._noise(.15,{freq:4e3,type:"highpass",gain:.35,decay:.12})}whoosh(){this._noise(.5,{freq:600,type:"bandpass",q:.8,gain:.7,attack:.15,decay:.45})}squelch(){this._noise(.4,{freq:350,q:5,type:"bandpass",gain:.8,decay:.35}),this._tone(120,.4,{type:"sawtooth",gain:.15,slide:80})}bellHit(){this._tone(520,1.2,{type:"triangle",gain:.25}),this._tone(1310,.8,{type:"sine",gain:.1})}explosion(t=1){this._noise(1.6,{freq:600,gain:1*t,decay:1.5,attack:.005}),this._tone(55,1,{gain:.7*t,slide:-30})}flash(){this._noise(.6,{freq:6e3,type:"highpass",gain:.7,decay:.5}),this._tone(3e3,.8,{gain:.08})}fuse(){this._noise(1,{freq:5e3,type:"highpass",gain:.15,decay:1})}pickup(){this._tone(660,.08,{type:"triangle",gain:.2}),this._tone(990,.12,{type:"triangle",gain:.2,when:.08})}cash(){[1320,1760].forEach((t,e)=>this._tone(t,.12,{type:"triangle",gain:.15,when:e*.06}))}heal(){[523,659,784].forEach((t,e)=>this._tone(t,.25,{type:"sine",gain:.15,when:e*.08}))}save(){[392,523,659,784].forEach((t,e)=>this._tone(t,.6,{type:"sine",gain:.12,when:e*.15,attack:.05}))}hurt(){this._noise(.25,{freq:700,gain:.7,decay:.2}),this._tone(180,.25,{type:"sawtooth",gain:.2,slide:-80})}step(t){this._noise(.06,{freq:t?500:350,gain:t?.12:.07,decay:.05})}qte(){this._tone(880,.1,{type:"square",gain:.15}),this._tone(1320,.1,{type:"square",gain:.15,when:.1})}thunder(t=0){this._noise(3.5,{freq:180,gain:.9,attack:.08,decay:3.4,when:t}),this._noise(.4,{freq:1200,gain:.3,decay:.35,when:t})}bell(){[0,1.2,2.4].forEach(t=>{this._tone(220,1.6,{type:"triangle",gain:.25,when:t}),this._tone(331,1.3,{type:"sine",gain:.15,when:t}),this._tone(557,.9,{type:"sine",gain:.06,when:t})})}groan(t=0,e=1){if(!this.ctx)return;const i=this._panned(t),n=this.ctx.createOscillator();n.type="sawtooth";const a=(70+Math.random()*50)*e;n.frequency.setValueAtTime(a,this.t),n.frequency.linearRampToValueAtTime(a*(.7+Math.random()*.5),this.t+.7);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=500+Math.random()*400,r.Q.value=4;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,this.t),o.gain.exponentialRampToValueAtTime(.18,this.t+.12),o.gain.exponentialRampToValueAtTime(1e-4,this.t+.8),n.connect(r).connect(o).connect(i),n.start(),n.stop(this.t+.9)}roar(){this._tone(60,1.4,{type:"sawtooth",gain:.5,slide:30}),this._noise(1.3,{freq:400,q:3,type:"bandpass",gain:.6,decay:1.2})}generator(){this._tone(50,1.5,{type:"square",gain:.12}),this._noise(1.5,{freq:200,gain:.2,decay:1.4})}gate(){this._tone(70,2.5,{type:"sawtooth",gain:.3,slide:20}),this._noise(2.5,{freq:300,type:"bandpass",q:2,gain:.4,decay:2.4})}door(){this._tone(90,1.4,{type:"sawtooth",gain:.15,slide:-30}),this._noise(1.2,{freq:500,type:"bandpass",q:3,gain:.3,decay:1.1})}startAmbience(){const t=this.ctx.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=400,e.Q.value=.8;const i=this.ctx.createOscillator();i.frequency.value=.07;const n=this.ctx.createGain();n.gain.value=250,i.connect(n).connect(e.frequency);const a=this.ctx.createGain();a.gain.value=.05,t.connect(e).connect(a).connect(this.master),t.start(),i.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;const o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.value=2500,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,r.connect(o).connect(this.rainGain).connect(this.master),r.start()}setRain(t){this.rainGain&&this.rainGain.gain.setTargetAtTime(t*.06,this.t,.5)}startMusic(){const t=this.ctx;this.layers={};const e=()=>{const l=t.createGain();return l.gain.value=0,l.connect(this.musicBus),l},i=e();i.gain.value=.5,[41.2,61.7].forEach(l=>{const h=t.createOscillator();h.type="sine",h.frequency.value=l;const c=t.createGain();c.gain.value=.12,h.connect(c).connect(i),h.start()}),this.layers.drone=i;const n=e(),a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=500,a.Q.value=3,a.connect(n);const r=t.createOscillator();r.frequency.value=.05;const o=t.createGain();o.gain.value=300,r.connect(o).connect(a.frequency),r.start(),[110,116.5,164.8,155.6].forEach(l=>{const h=t.createOscillator();h.type="sawtooth",h.frequency.value=l,h.detune.value=(Math.random()-.5)*14;const c=t.createGain();c.gain.value=.03,h.connect(c).connect(a),h.start()}),this.layers.tension=n,this.layers.combat=e(),this.layers.boss=e(),this.layers.safe=e(),this.seqStep=0,this.nextNote=t.currentTime+.1,this.setMood("calm")}setMood(t){if(!this.layers||this.mood===t){this.mood=t;return}this.mood=t;const e={calm:{tension:.25,combat:0,boss:0,safe:0,drone:.5},tension:{tension:.6,combat:0,boss:0,safe:0,drone:.6},combat:{tension:.5,combat:.9,boss:0,safe:0,drone:.6},boss:{tension:.4,combat:0,boss:1,safe:0,drone:.7},safe:{tension:0,combat:0,boss:0,safe:.8,drone:.15},silent:{tension:0,combat:0,boss:0,safe:0,drone:0}}[t];for(const i in e)this.layers[i].gain.setTargetAtTime(e[i],this.t,1.2)}tick(){if(!this.ctx||!this.layers)return;const t=this.ctx;for(;this.nextNote<t.currentTime+.2;){const e=this.nextNote,i=this.seqStep++,a=60/(this.mood==="boss"?132:112)/2;(i%2===0||i%8===3)&&this._drum(e,i%8===0?70:55,.5,this.layers.combat),i%16===0&&this._stab(e,[146.8,155.6,220],.9,this.layers.combat),i%16===8&&this._stab(e,[130.8,138.6,196],.9,this.layers.combat),this._drum(e,i%4===0?60:45,i%4===0?.7:.35,this.layers.boss),i%32===0&&this._stab(e,[73.4,77.8,110,116.5],2.4,this.layers.boss,"sawtooth");const r=[293.7,349.2,440,523.3,440,349.2,392,466.2,392,329.6,293.7,0];if(i%3===0){const o=r[i/3%r.length|0];o&&this._bell(e,o,this.layers.safe)}this.nextNote+=a}}_drum(t,e,i,n){const a=this.ctx.createOscillator();a.frequency.setValueAtTime(e*2,t),a.frequency.exponentialRampToValueAtTime(e,t+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(i*.4,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.35),a.connect(r).connect(n),a.start(t),a.stop(t+.4)}_stab(t,e,i,n,a="sawtooth"){const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1800,t),r.frequency.exponentialRampToValueAtTime(300,t+i),r.connect(n);for(const o of e){const l=this.ctx.createOscillator();l.type=a,l.frequency.value=o;const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(.05,t+.05),h.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(h).connect(r),l.start(t),l.stop(t+i+.05)}}_bell(t,e,i){[1,2.76].forEach((n,a)=>{const r=this.ctx.createOscillator();r.type="sine",r.frequency.value=e*n;const o=this.ctx.createGain();o.gain.setValueAtTime(a?.03:.08,t),o.gain.exponentialRampToValueAtTime(1e-4,t+1.6),r.connect(o).connect(i),r.start(t),r.stop(t+1.7)})}}const At=(s,t,e,i)=>{const n=new F(new ut(s,t,e),i);return n.castShadow=!0,n.receiveShadow=!1,n};class Io{constructor(t){const e=t.mats,i=t.heavy?1.25:1;this.owner=t.owner||null,this.hitboxes=[],this.root=new St,this.body=new St,this.root.add(this.body);const n=(m,p)=>(p&&this.owner&&(m.userData.owner=this.owner,m.userData.zone=p,this.hitboxes.push(m)),m);this.hipH=.92,this.pelvis=new St,this.pelvis.position.y=this.hipH,this.body.add(this.pelvis);const a=At(.36*i,.2,.22*i,e.bottom);this.pelvis.add(n(a,"body")),this.spine=new St,this.spine.position.y=.1,this.pelvis.add(this.spine);const r=At(.34*i,.26,.2*i,e.top);r.position.y=.13,this.spine.add(n(r,"body")),this.chest=new St,this.chest.position.y=.26,this.spine.add(this.chest);const o=At(.46*i,.34,.25*i,e.top);o.position.y=.17,this.chest.add(n(o,"body")),this.chestMesh=o,this.neck=new St,this.neck.position.y=.36,this.chest.add(this.neck);const l=At(.1,.08,.1,e.skin);l.position.y=.03,this.neck.add(l),this.head=new St,this.head.position.y=.08,this.neck.add(this.head);const h=At(.22,.26,.24,e.skin);if(h.position.y=.12,this.head.add(n(h,"head")),this.headMesh=h,e.hair){const m=At(.24,.08,.26,e.hair);m.position.y=.26,this.head.add(m);const p=At(.24,.18,.06,e.hair);p.position.set(0,.17,-.11),this.head.add(p)}const c=m=>{const p=new St;p.position.set(m*.29*i,.3,0),this.chest.add(p);const x=At(.12*i,.32,.12*i,e.top);x.position.y=-.16,p.add(n(x,"body"));const y=new St;y.position.y=-.32,p.add(y);const _=At(.1*i,.3,.1*i,e.top);_.position.y=-.15,y.add(n(_,"body"));const L=new St;L.position.y=-.3,y.add(L);const T=At(.08,.1,.09,e.skin);return T.position.y=-.04,L.add(T),{sh:p,el:y,hand:L}},d=c(-1),u=c(1);this.shL=d.sh,this.elL=d.el,this.handL=d.hand,this.shR=u.sh,this.elR=u.el,this.handR=u.hand;const f=m=>{const p=new St;p.position.set(m*.11*i,0,0),this.pelvis.add(p);const x=At(.15*i,.44,.16*i,e.bottom);x.position.y=-.22,p.add(n(x,"leg"));const y=new St;y.position.y=-.44,p.add(y);const _=At(.13*i,.42,.14*i,e.bottom);_.position.y=-.21,y.add(n(_,"leg"));const L=At(.15*i,.1,.27,e.boots);return L.position.set(0,-.44,.05),y.add(L),{hip:p,kn:y}},g=f(-1),v=f(1);this.hipL=g.hip,this.knL=g.kn,this.hipR=v.hip,this.knR=v.kn,this.joints={pelvis:this.pelvis,spine:this.spine,chest:this.chest,neck:this.neck,head:this.head,shL:this.shL,elL:this.elL,handL:this.handL,shR:this.shR,elR:this.elR,handR:this.handR,hipL:this.hipL,knL:this.knL,hipR:this.hipR,knR:this.knR,body:this.body},this.target={};for(const m in this.joints)this.target[m]=[0,0,0];this.pelvisY=this.hipH}neutral(){for(const t in this.target){const e=this.target[t];e[0]=e[1]=e[2]=0}this.pelvisY=this.hipH,this.bodyY=0}set(t,e=0,i=0,n=0){const a=this.target[t];a[0]=e,a[1]=i,a[2]=n}add(t,e=0,i=0,n=0){const a=this.target[t];a[0]+=e,a[1]+=i,a[2]+=n}walk(t,e,i=!1,n=0){const a=(i?.85:.55)*e,r=Math.sin(t),o=Math.cos(t);this.add("hipL",r*a),this.add("hipR",-r*a),this.add("knL",Math.max(0,-o)*a*1.4+.05),this.add("knR",Math.max(0,o)*a*1.4+.05),this.add("shL",-r*a*.7),this.add("shR",r*a*.7),this.add("elL",-.25-e*.3*(i?1.6:1)),this.add("elR",-.25-e*.3*(i?1.6:1)),this.add("chest",0,r*.1*e),this.add("spine",i?.15:.03),this.pelvisY=this.hipH-Math.abs(o)*.04*e-(i?.03:0),n&&(this.add("spine",.25*n),this.add("neck",.25*n,0,Math.sin(t*.5)*.2*n),this.add("chest",0,0,Math.sin(t)*.08*n))}apply(t,e=14){const i=Math.min(1,t*e);for(const n in this.joints){const a=this.joints[n],r=this.target[n];a.rotation.x+=(r[0]-a.rotation.x)*i,a.rotation.y+=(r[1]-a.rotation.y)*i,a.rotation.z+=(r[2]-a.rotation.z)*i}this.pelvis.position.y+=(this.pelvisY-this.pelvis.position.y)*i,this.body.position.y+=((this.bodyY||0)-this.body.position.y)*i}snap(){this.apply(1,1e3)}setEmissive(t){this.root.traverse(e=>{e.isMesh&&e.material&&e.material.emissive&&!e.userData.keepEmissive&&e.material.emissive.setHex(t)})}}function Bt(s,t={}){return new Lt({color:s,roughness:.9,...t})}const fr=new E(0,1,0);function F0(s){const t=new St,e=new Lt({color:1776413,roughness:.4,metalness:.8}),i=new Lt({color:4861466,roughness:.8});let n=.24;if(s==="handgun"){const r=At(.045,.06,.24,e);r.position.z=.08,t.add(r);const o=At(.04,.12,.05,e);o.position.set(0,-.07,-.02),o.rotation.x=-.25,t.add(o)}else if(s==="shotgun"){const r=At(.055,.055,.75,e);r.position.z=.3,t.add(r);const o=At(.07,.06,.2,i);o.position.set(0,-.05,.35),t.add(o);const l=At(.06,.12,.35,i);l.position.set(0,-.04,-.2),t.add(l),n=.68}else if(s==="rifle"){const r=At(.04,.04,.95,e);r.position.z=.38,t.add(r);const o=At(.06,.08,.4,i);o.position.set(0,-.03,.05),t.add(o);const l=At(.06,.13,.35,i);l.position.set(0,-.05,-.28),t.add(l);const h=new F(new Dt(.028,.028,.3,8),e);h.rotation.x=Math.PI/2,h.position.set(0,.07,.08),t.add(h),n=.86}else if(s==="magnum"){const r=At(.05,.055,.3,e);r.position.z=.13,t.add(r);const o=new F(new Dt(.045,.045,.08,8),e);o.rotation.x=Math.PI/2,t.add(o);const l=At(.04,.13,.05,i);l.position.set(0,-.08,-.05),l.rotation.x=-.3,t.add(l),n=.3}const a=new Se;return a.position.set(0,.01,n),t.add(a),t.userData.muzzle=a,t.userData.long=s==="shotgun"||s==="rifle",t.rotation.x=Math.PI/2,t.position.y=-.06,t}class O0{constructor(t){this.game=t,this.audio=t.audio,this.pos=new E,this.vel=new E,this.yaw=Math.PI,this.pitch=-.05,this.bodyYaw=Math.PI,this.radius=.45,this.maxHealth=100,this.health=100,this.aiming=!1,this.aimBlend=0,this.walkPhase=0,this.stepTimer=0,this.action=null,this.hurtTimer=0,this.invuln=0,this.grabbed=null,this.dead=!1,this.quickTurn=0,this.recoil=0,this.shake=0,this.scoped=!1,this.camPos=new E,this.camRay=new cc,this.weaponId="handgun",this.buildModel()}buildModel(){const t=new Io({mats:{top:Bt(3488322),bottom:Bt(2369324),skin:Bt(13147264,{roughness:.7}),boots:Bt(1315087,{roughness:.7}),hair:Bt(2759186)}});this.rig=t;const e=Bt(3488322);this.coatTail=new St,this.coatTail.position.y=-.05,t.pelvis.add(this.coatTail);const i=At(.42,.55,.26,e);i.position.y=-.27,this.coatTail.add(i);const n=Bt(8000532),a=At(.3,.1,.28,n);a.position.y=.36,t.chest.add(a),this.scarfTail=new St,this.scarfTail.position.set(.1,.34,-.14),t.chest.add(this.scarfTail);const r=At(.09,.42,.03,n);r.position.y=-.2,this.scarfTail.add(r);const o=At(.48,.12,.27,e);o.position.y=.3,t.chest.add(o);const l=At(.38,.05,.24,Bt(3811866));l.position.y=.02,t.pelvis.add(l);const h=At(.06,.16,.1,Bt(3811866));h.position.set(.2,-.08,0),t.pelvis.add(h),this.guns={};for(const u of["handgun","shotgun","rifle","magnum"]){const f=F0(u);f.visible=u==="handgun",t.handR.add(f),this.guns[u]=f}this.knife=new St;const c=At(.02,.04,.24,new Lt({color:13620182,metalness:.9,roughness:.2}));c.position.z=.15,this.knife.add(c);const d=At(.03,.04,.1,Bt(1118481));this.knife.add(d),this.knife.rotation.x=Math.PI/2,this.knife.position.y=-.06,this.knife.visible=!1,t.handL.add(this.knife),this.model=t.root,this.fill=new bs(13161710,2.2,9,1.4),this.fill.position.set(0,2.4,1.5),this.model.add(this.fill)}attach(t){t.add(this.model)}get muzzle(){return this.guns[this.weaponId].userData.muzzle}setWeaponVisual(t){this.weaponId=t;for(const e in this.guns)this.guns[e].visible=e===t}forward(t=new E){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}busy(){return!!this.action&&["kick","knee","knife","stab","dodge","heal"].includes(this.action.type)}startAction(t,e,i={}){this.action={type:t,t:0,dur:e,...i}}update(t,e,i,n){const a=this.rig;if(this.dead){this.animateDeath(t),a.apply(t,8),this.model.position.copy(this.pos),this.model.visible=!0,this.updateCamera(t,i);return}const r=.0022*(n.sens||1)*(this.aiming?this.scoped?.25:.6:1),o=n.invertY?-1:1;if(this.grabbed?this.yaw-=e.mouseDX*r*.2:(this.yaw-=e.mouseDX*r,this.pitch-=e.mouseDY*r*o),this.pitch=Math.max(-.9,Math.min(.75,this.pitch)),this.quickTurn>0){const x=Math.min(this.quickTurn,t*Math.PI*3.2);this.yaw+=x,this.quickTurn-=x}else e.hit("KeyQ")&&!this.grabbed&&!this.busy()&&(this.quickTurn=Math.PI);this.action&&(this.action.t+=t,this.action.t>=this.action.dur&&(this.action=null)),this.invuln=Math.max(0,this.invuln-t),this.aiming=e.rmb&&!this.grabbed&&!this.busy(),this.aimBlend+=((this.aiming?1:0)-this.aimBlend)*Math.min(1,t*12),this.scoped=this.aiming&&this.aimBlend>.8&&this.weaponId==="rifle";const l=this.forward(new E),h=new E().crossVectors(l,fr),c=new E;e.down("KeyW")&&c.add(l),e.down("KeyS")&&c.sub(l),e.down("KeyD")&&c.add(h),e.down("KeyA")&&c.sub(h);const d=!this.grabbed&&!this.busy(),u=c.lengthSq()>0&&d,f=u&&e.down("ShiftLeft")&&!this.aiming,g=this.aiming?this.scoped?0:1.5:f?6:3.1;if(u?c.normalize().multiplyScalar(g):c.set(0,0,0),this.action&&this.action.type==="dodge"){const x=1-this.action.t/this.action.dur;c.copy(this.action.dir).multiplyScalar(9*x)}this.vel.lerp(c,Math.min(1,t*10)),this.pos.addScaledVector(this.vel,t),this.game.level.collide(this.pos,this.radius);let v=this.bodyYaw;this.aiming||this.action&&this.action.type!=="dodge"?v=this.yaw:this.vel.lengthSq()>.3&&(v=Math.atan2(-this.vel.x,-this.vel.z));const m=Math.atan2(Math.sin(v-this.bodyYaw),Math.cos(v-this.bodyYaw));this.bodyYaw+=m*Math.min(1,t*(this.aiming?20:10));const p=this.vel.length();this.walkPhase+=t*p*2.3,p>.5&&(this.stepTimer-=t*p,this.stepTimer<=0&&(this.stepTimer=1.6,this.audio.step(f))),this.pose(t,p,f),this.model.position.copy(this.pos),this.model.rotation.y=this.bodyYaw+Math.PI,this.model.visible=!this.scoped,this.updateCamera(t,i)}pose(t,e,i){const n=this.rig,a=this.aimBlend,r=this.action;n.neutral(),n.walk(this.walkPhase,Math.min(1,e/3),i),n.add("chest",Math.sin(performance.now()*.002)*.02);const o=this.guns[this.weaponId].userData.long;if(n.add("shR",-.25,0,0),n.add("elR",-.35),o&&(n.add("shL",-.6,.3,-.2),n.add("elL",-1.1)),this.recoil=Math.max(0,this.recoil-t*6),a>.01){const h=this.pitch,c=-Math.PI/2-h-this.recoil*.5,d=(u,f,g,v)=>{const m=n.target[u];m[0]+=(f-m[0])*a,m[1]+=(g-m[1])*a,m[2]+=(v-m[2])*a};o?(d("shR",c+.25,-.35,0),d("elR",-.5,0,0),d("shL",c+.1,.55,0),d("elL",-.35,0,0),d("chest",0,.25,0),d("head",-h*.6,-.25,0)):(d("shR",c,.05,0),d("elR",0,0,0),d("shL",c+.15,.6,0),d("elL",-.3,0,0),d("head",-h*.6,0,0)),d("spine",.05,0,0)}if(this.knife.visible=!1,r){const h=r.t/r.dur;if(r.type==="knife"){this.knife.visible=!0;const c=Math.sin(Math.min(1,h*1.6)*Math.PI);n.set("shL",-1.4,.9-h*2.2,-.2),n.set("elL",-.4*c),n.set("chest",0,-.5+h*1,0)}else if(r.type==="stab"){this.knife.visible=!0;const c=Math.sin(h*Math.PI);n.set("spine",.6*c),n.set("shL",-1-c*1.2,0,0),n.set("elL",-.3),n.set("knL",.9*c),n.set("knR",.9*c),n.set("hipL",-.7*c),n.set("hipR",-.7*c),n.pelvisY=n.hipH-.3*c}else if(r.type==="kick"){const c=Math.sin(Math.min(1,h*1.4)*Math.PI);n.set("hipR",-1.7*c,0,.7*c),n.set("knR",.3*(1-c)),n.set("pelvis",0,-c*1.3,-.2*c),n.set("hipL",.15*c),n.set("shL",-.5,0,-.6*c),n.set("shR",0,0,.8*c)}else if(r.type==="knee"){const c=Math.sin(Math.min(1,h*1.5)*Math.PI);n.set("hipR",-1.6*c),n.set("knR",1.8*c),n.set("spine",-.2*c),n.set("shL",-1.6*c),n.set("shR",-1.6*c),n.set("elL",-1.2*c),n.set("elR",-1.2*c)}else if(r.type==="dodge"){const c=Math.sin(h*Math.PI);n.pelvisY=n.hipH-.45*c,n.set("spine",.7*c),n.set("knL",1.6*c),n.set("knR",1.6*c),n.set("hipL",-1*c),n.set("hipR",-1*c),n.set("body",0,0,c*.6*(r.side||1))}else r.type==="heal"&&(n.set("shL",-1.2,.3,0),n.set("elL",-1.6),n.set("head",.3))}const l=this.game.weapons;l&&l.reloading>0&&!r&&(n.set("shL",-1,.4,0),n.set("elL",-1.3+Math.sin(performance.now()*.02)*.2),n.set("shR",-.9,-.2,0),n.set("elR",-.6)),this.hurtTimer>0&&(this.hurtTimer-=t,n.add("spine",-Math.sin(this.hurtTimer*20)*.15)),this.grabbed&&(n.set("shL",-1.3),n.set("shR",-1.1),n.set("elL",-.8),n.set("elR",-.8),n.set("spine",.25)),this.coatTail.rotation.x=-Math.min(.6,e*.08)-Math.max(0,-Math.min(n.target.hipL[0],n.target.hipR[0]))*.3,this.scarfTail.rotation.x=.2+e*.1+Math.sin(performance.now()*.005)*.12,n.apply(t,r?22:14)}updateCamera(t,e){const i=this.aimBlend,n=this.forward(new E),a=new E().crossVectors(n,fr),r=new E(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));if(this.scoped){const p=new E(this.pos.x,this.pos.y+1.62,this.pos.z).addScaledVector(n,.25);this.camPos.copy(p),e.position.copy(p);const x=performance.now();e.lookAt(p.clone().addScaledVector(r,20).add(new E(Math.sin(x*.0013)*.08,Math.cos(x*.0011)*.08,0))),e.fov!==16&&(e.fov=16,e.updateProjectionMatrix());return}const o=3.9-i*1.7,l=.8+i*.1,h=1.7+(1-i)*.1,c=new E(this.pos.x,this.pos.y+h,this.pos.z).addScaledVector(a,l);let d=c.clone().addScaledVector(r,-o);const u=new E(this.pos.x,this.pos.y+h,this.pos.z),f=d.clone().sub(u),g=f.length();this.camRay.set(u,f.normalize()),this.camRay.far=g;const v=this.camRay.intersectObjects(this.game.level.rayTargets,!1);v.length&&(d=u.clone().addScaledVector(f,Math.max(.3,v[0].distance-.25))),d.y<.4&&(d.y=.4),this.camPos.lengthSq()===0&&this.camPos.copy(d),this.camPos.lerp(d,Math.min(1,t*18)),e.position.copy(this.camPos),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),e.position.x+=(Math.random()-.5)*this.shake*.3,e.position.y+=(Math.random()-.5)*this.shake*.3),e.lookAt(c.clone().addScaledVector(r,20));const m=70-i*16;Math.abs(e.fov-m)>.05&&(e.fov+=(m-e.fov)*Math.min(1,t*12),e.updateProjectionMatrix())}damage(t,e){return this.dead||this.invuln>0?!1:(t*=this.game.difficulty.dmgTaken,this.health=Math.max(0,this.health-t),this.hurtTimer=.4,this.shake=Math.max(this.shake,.8),this.audio.hurt(),this.game.onPlayerHurt(t,e),this.health<=0&&(this.dead=!0,this.deathT=0,this.grabbed=null,this.action=null),!0)}heal(t){this.health=Math.min(this.maxHealth,this.health+t)}dodge(t){const e=new E().crossVectors(this.forward(new E),fr);this.startAction("dodge",.55,{dir:e.multiplyScalar(t),side:t}),this.invuln=.7}animateDeath(t){this.deathT+=t;const e=Math.min(1,this.deathT*1.6),i=this.rig;i.neutral(),i.set("body",-e*Math.PI/2*.95),i.bodyY=.15*e,i.set("shL",-2.5*e),i.set("shR",-2.2*e),i.set("knL",.4*e)}reset(t,e=Math.PI){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.bodyYaw=e,this.pitch=-.05,this.health=this.maxHealth,this.dead=!1,this.grabbed=null,this.action=null,this.quickTurn=0,this.invuln=0,this.hurtTimer=0,this.rig.neutral(),this.rig.snap(),this.camPos.set(0,0,0)}}const nh=new E,ms=new E,sh=[{top:4930090,bottom:2894374,skin:9402984},{top:3817520,bottom:2499616,skin:9073762},{top:5917242,bottom:3158060,skin:8350812},{top:3093304,bottom:2301724,skin:9468518},{top:6303786,bottom:2762274,skin:8810590},{top:4867126,bottom:3813926,skin:9075306}];class k0{constructor(t,e,i="villager",n=null){this.game=t,this.level=t.level,this.type=i,this.boss=i==="warden",this.variant=n||this.pickVariant(),this.pos=e.clone(),this.vel=new E,this.yaw=Math.random()*Math.PI*2,this.radius=this.boss?.9:.42;const a=t.difficulty.hpMult,r={villager:5+Math.random()*2,cultist:8+Math.random()*2,mutant:10,warden:70}[i];this.maxHp=r*a,this.hp=this.maxHp,this.state="idle",this.stateT=0,this.speed={villager:2.1+Math.random()*.9,cultist:2.4+Math.random()*.6,mutant:2.6,warden:2.3}[i],this.alert=!1,this.attackCd=1+Math.random(),this.rangedCd=2+Math.random()*3,this.walkPhase=Math.random()*10,this.groanT=2+Math.random()*6,this.dead=!1,this.removeT=0,this.hitFlash=0,this.scale=this.boss?1.75:.95+Math.random()*.12,this.headless=!1,this.shieldHp=this.variant==="shield"?10:0,this.mutateChance=0,this.enraged=!1,this.buildModel(),i==="mutant"&&this.growParasite()}pickVariant(){if(this.type==="villager"){const t=Math.random();return t<.62?"tool":t<.8?"sickle":t<.92?"dynamite":"torch"}if(this.type==="cultist"){const t=Math.random();return t<.5?"flail":t<.75?"shield":"crossbow"}return"none"}get ranged(){return["sickle","dynamite","crossbow"].includes(this.variant)}buildModel(){let t;this.boss?t={top:2760472,bottom:1841172,skin:7035468}:this.type==="cultist"?t={top:4868680,bottom:3815992,skin:8022620}:t=sh[Math.floor(Math.random()*sh.length)];const e={top:Bt(t.top),bottom:Bt(t.bottom),skin:Bt(t.skin),boots:Bt(1972242),hair:this.type==="villager"&&Math.random()<.6?Bt(1907223):null};this.mats=e;const i=new Io({mats:e,heavy:this.boss,owner:this});this.rig=i,this.hitboxes=i.hitboxes;const n=new ce({color:this.boss?16723984:this.type==="cultist"?16760896:16738848}),a=new Lt({color:6974058,metalness:.7,roughness:.5}),r=Bt(5914148);if(this.boss){const h=At(.52,.9,.05,Bt(3877404));h.position.set(0,-.1,.17),i.spine.add(h);const c=At(.62,.06,.34,a);c.position.y=.2,c.rotation.z=.5,i.chest.add(c);const d=At(.26,.3,.06,new Lt({color:3815994,metalness:.7,roughness:.5}));d.position.set(0,.12,.13),i.head.add(d);const u=new F(new ut(.2,.03,.02),n);u.position.set(0,.16,.17),i.head.add(u);const f=At(.3,.2,.3,Bt(1709072));f.position.y=.28,i.head.add(f)}else if(this.type==="cultist"){const h=new F(new Dt(.22,.42,.95,8),e.top);h.position.y=-.45,h.castShadow=!0,i.pelvis.add(h);const c=At(.3,.32,.3,e.top);c.position.y=.14,i.head.add(c);const d=At(.18,.18,.02,Bt(328965));d.position.set(0,.1,.152),i.head.add(d),[-.05,.05].forEach(f=>{const g=new F(new ut(.035,.02,.01),n);g.position.set(f,.12,.16),i.head.add(g)});const u=At(.48,.07,.27,Bt(6953492));u.position.y=.04,i.pelvis.add(u);for(let f=-1;f<=1;f++){const g=new F(new Me(.04,.07,6),new Lt({color:11569722,metalness:.8,roughness:.3}));g.position.set(f*.12,-.04,.14),i.pelvis.add(g)}}else{if([-.055,.055].forEach(h=>{const c=new F(new ut(.035,.022,.02),n);c.position.set(h,.14,.125),i.head.add(c)}),Math.random()<.45){const h=At(.34,.05,.34,Bt(2761240));h.position.y=.28,i.head.add(h);const c=At(.22,.1,.22,Bt(2761240));c.position.y=.34,i.head.add(c)}if(Math.random()<.4){const h=At(.48,.3,.27,Bt(2763298));h.position.y=.17,i.chest.add(h)}if(Math.random()<.3){const h=At(.2,.08,.26,Bt(5909034));h.position.y=.06,i.head.add(h)}}const o=new St,l=this.variant;if(this.boss){const h=new F(new Dt(.04,.05,1.4,6),r);h.position.y=-.2,o.add(h);const c=new F(new ut(.35,.3,.55),a);c.position.y=-.95,o.add(c)}else if(l==="tool"){const h=Math.random();if(h<.35){const c=new F(new Dt(.025,.025,1.3,5),r);c.position.y=-.3,o.add(c);for(let d=-1;d<=1;d++){const u=new F(new ut(.015,.25,.015),a);u.position.set(d*.06,-1.05,0),o.add(u)}}else if(h<.7){const c=new F(new Dt(.025,.025,.7,5),r);c.position.y=-.15,o.add(c);const d=new F(new ut(.04,.16,.22),a);d.position.set(0,-.45,.07),o.add(d)}else{const c=new F(new Dt(.03,.03,.8,5),r);c.position.y=-.2,o.add(c)}}else if(l==="sickle"){const h=new F(new Dt(.02,.02,.3,5),r);h.position.y=-.05,o.add(h);const c=new F(new Zi(.15,.015,4,10,Math.PI),a);c.position.set(0,-.3,.08),c.rotation.y=Math.PI/2,o.add(c)}else if(l==="dynamite"){this.stick=new St;const h=new F(new Dt(.035,.035,.22,6),Bt(10496024));this.stick.add(h);const c=new F(new Te(.03,6,6),new ce({color:16765024}));c.position.y=.13,this.stick.add(c),this.stick.position.y=-.05,this.stick.visible=!1,o.add(this.stick)}else if(l==="torch"){const h=new F(new Dt(.03,.035,.8,5),r);h.position.y=-.25,o.add(h);const c=new F(new Me(.1,.3,6),new ce({color:16748592,transparent:!0,blending:ti,depthWrite:!1}));c.position.y=.25,c.rotation.x=Math.PI,o.add(c),this.torchFlame=c}else if(l==="flail"){const h=new F(new Dt(.025,.025,.5,5),r);h.position.y=-.15,o.add(h);const c=new F(new Ra(.1,0),a);c.position.y=-.6,o.add(c)}else if(l==="crossbow"){const h=At(.05,.05,.55,r);h.position.z=.15,o.add(h);const c=At(.6,.03,.04,a);c.position.z=.38,o.add(c),this.glint=new F(new Te(.04,6,6),new ce({color:16719904})),this.glint.position.z=.42,this.glint.visible=!1,o.add(this.glint)}if(o.position.y=-.06,o.rotation.x=Math.PI/2,l==="crossbow"&&(o.rotation.x=Math.PI/2),o.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),i.handR.add(o),this.weapon=o,l==="shield"){const h=new St,c=At(.62,.9,.06,Bt(4863008));c.userData.owner=this,c.userData.zone="shield",h.add(c);const d=new F(new Dt(.1,.1,.05,8),a);d.rotation.x=Math.PI/2,d.position.z=.05,h.add(d),[-.35,.35].forEach(u=>{const f=At(.64,.05,.07,a);f.position.y=u,h.add(f)}),h.position.set(0,-.12,.14),h.rotation.x=-Math.PI/2,i.handL.add(h),this.shield=h,this.shieldPlate=c,this.hitboxes.push(c)}i.root.scale.setScalar(this.scale),i.root.position.copy(this.pos),this.model=i.root,this.game.level.scene.add(this.model)}growParasite(){this.rig.head.visible=!1,this.headless=!0;const t=new St;t.position.y=.08;const e=new Lt({color:14207152,emissive:16728096,emissiveIntensity:.8,roughness:.4});e.userData={};const i=new F(new Te(.13,10,8),e);i.position.y=.1,i.userData.owner=this,i.userData.zone="core",i.userData.keepEmissive=!0,t.add(i),this.hitboxes.push(i),this.ribbons=[];const n=new Lt({color:13351072,roughness:.6,emissive:2230789});for(let a=0;a<6;a++){const r=new St;r.rotation.set(-.3+Math.random()*.6,a/6*Math.PI*2,0);let o=r;const l=[];for(let h=0;h<7;h++){const c=new St;c.position.y=h===0?.1:.12;const d=new F(new ut(.06-h*.006,.13,.02),n);d.position.y=.06,d.castShadow=!0,c.add(d),o.add(c),o=c,l.push(c)}t.add(r),this.ribbons.push({chain:r,segs:l,ph:Math.random()*6})}this.rig.neck.add(t),this.parasite=t}mutateFromCorpse(){this.type="mutant",this.dead=!1,this.mutateChance=0,this.removeT=0,this.model.position.y=0,this.maxHp=10*this.game.difficulty.hpMult,this.hp=this.maxHp,this.speed=2.6,this.variant="none",this.weapon.visible=!1,this.growParasite(),this.setState("rise"),this.alert=!0,this.game.audio.squelch()}setState(t){this.state=t,this.stateT=0}takeHit(t,e,i,n={}){if(this.dead)return!1;const a=this.game;if(e==="shield"&&this.shield)return this.shieldHp-=t,a.effects.sparks(this.shieldPlate.getWorldPosition(nh)),a.audio.impact(),this.shieldHp<=0?this.breakShield():n.knock&&this.setState("flinch"),!1;let r=e==="head"?2.2:e==="leg"?.8:e==="core"?3:1;if(this.boss&&e==="head"&&(r=1.6),this.type==="mutant"&&e!=="core"&&(r*=.35),this.hp-=t*r,this.hitFlash=.12,this.alert=!0,this.hp<=0)return this.die(i,e==="head"&&!this.boss&&t*r>=2.5),!0;if(this.state==="windup"&&this.variant==="dynamite"&&this.stick.visible&&this.dropDynamite(),this.type==="mutant")return e==="core"&&this.state!=="stagger"&&(this.setState("stagger"),this.staggerKind="head"),!1;if(!this.boss)e==="head"&&this.state!=="stagger"?(this.setState("stagger"),this.staggerKind="head"):e==="leg"?(this.setState("stagger"),this.staggerKind="leg"):n.knock&&t>=3?this.knock(i,0):this.state!=="stagger"&&this.state!=="knocked"&&this.setState("flinch"),a.player.grabbed===this&&(a.player.grabbed=null);else{const o=t>=6;e==="head"&&(Math.random()<.3||o)&&this.state!=="stagger"?(this.setState("stagger"),this.staggerKind="head"):e==="leg"&&Math.random()<.15&&(this.setState("stagger"),this.staggerKind="leg"),!this.enraged&&this.hp<this.maxHp*.5&&(this.enraged=!0,this.speed*=1.25,a.audio.roar(),a.toast("典狱者暴怒了！",2))}return!1}breakShield(){if(!this.shield)return;const t=this.shield.getWorldPosition(new E);this.rig.handL.remove(this.shield);const e=this.hitboxes.indexOf(this.shieldPlate);e>=0&&this.hitboxes.splice(e,1),this.game.effects.burst(t,4863008,14,4,.8,9,2),this.shield=null,this.variant="flail",this.setState("flinch")}knock(t,e){return this.dead?!1:(this.hp-=e,this.alert=!0,this.hp<=0?(this.die(t,!1),!0):(this.state==="windup"&&this.variant==="dynamite"&&this.stick&&this.stick.visible&&this.dropDynamite(),this.boss?this.setState("flinch"):(this.setState("knocked"),this.knockDir=t.clone().setY(0).normalize(),this.game.player.grabbed===this&&(this.game.player.grabbed=null)),!1))}dropDynamite(){this.stick.visible=!1,this.game.spawnDynamite(this.pos.clone().setY(.2),new E(0,0,0),.9)}die(t,e){this.stick&&this.stick.visible&&(this.stick.visible=!1,this.game.spawnDynamite(this.pos.clone().setY(.2),new E,.9)),this.dead=!0,this.setState("dead"),this.removeT=0,this.fallDir=t?t.clone():new E(0,0,1),e&&(this.rig.head.visible=!1,this.headless=!0),this.parasite&&(this.parasite.visible=!1),this.glint&&(this.glint.visible=!1)}canAttackNow(t){return!t.dead&&!t.grabbed||this.boss}update(t){const e=this.game,i=e.player;if(this.stateT+=t,this.hitFlash>0&&(this.hitFlash-=t,this.rig.setEmissive(this.hitFlash>0?5570560:0)),this.dead){this.animateDead(t);return}const n=nh.set(i.pos.x-this.pos.x,0,i.pos.z-this.pos.z),a=n.length(),r=a<28&&!this.level.blocked(this.pos.x,this.pos.z,i.pos.x,i.pos.z);e.alertAll&&a<70&&(this.alert=!0),!this.alert&&r&&a<16&&(this.alert=!0,e.onEnemyAlert(this));let o=0,l=null;const h=this.state;this.groanT-=t,this.groanT<=0&&a<30&&(this.groanT=3+Math.random()*7,e.audio.groan(e.panFor(this.pos),this.boss?.6:this.type==="cultist"?1.3:1));const c=()=>Math.atan2(n.x,n.z);if(h==="idle"||h==="wander")this.alert?this.setState("chase"):((!this.wanderTarget||this.pos.distanceTo(this.wanderTarget)<1||this.stateT>8)&&(this.wanderTarget=this.pos.clone().add(new E((Math.random()-.5)*10,0,(Math.random()-.5)*10)),this.stateT=0),ms.subVectors(this.wanderTarget,this.pos),l=Math.atan2(ms.x,ms.z),o=.7);else if(h==="rise")this.stateT>1.6&&this.setState("chase");else if(h==="chase"){l=c(),o=this.speed*(a>12?1.25:1),this.variant==="crossbow"&&(a<8?o=-this.speed*.7:a<16&&(o=0)),this.attackCd-=t,this.rangedCd-=t;const f=this.boss?2.6:this.type==="mutant"?3:this.variant==="flail"?2:1.5;a<f&&this.attackCd<=0&&!i.dead?this.setState(this.type==="mutant"?"lash":"windup"):this.ranged&&a>6&&a<20&&this.rangedCd<=0&&r?this.setState("windup_ranged"):this.boss&&a>7&&a<18&&this.stateT>2.5&&Math.random()<t*(this.enraged?.9:.5)?(this.setState("charge"),this.chargeDir=n.clone().normalize(),e.audio.roar()):this.boss&&a<5&&this.attackCd<=0&&Math.random()<t*1.2&&(this.setState("slam"),e.startQTE("闪避！",.75,()=>{i.dodge(Math.random()<.5?-1:1)},null,this))}else if(h==="windup"){l=c();const f=this.boss?this.enraged?.65:.85:.55;if(this.stateT>f){this.setState("strike");const g=this.boss?3:this.variant==="flail"?2.4:1.9,m=ms.set(Math.sin(this.yaw),0,Math.cos(this.yaw)).dot(n.clone().normalize());if(a<g&&m>.4&&!i.dead)if(this.type==="villager"&&Math.random()<.28&&!i.grabbed&&!i.busy())i.grabbed=this,this.setState("grab"),e.toast("被抓住了！连按 F 挣脱"),e.grabMash=0;else{const p=this.boss?36:this.variant==="torch"?18:this.variant==="flail"?16:12+Math.random()*5;i.damage(p,this)&&this.boss&&i.pos.add(n.clone().normalize().multiplyScalar(2.2))}}}else if(h==="strike")this.stateT>(this.boss?.7:.4)&&(this.attackCd=this.boss?this.enraged?1.1:1.6:1.4+Math.random(),this.setState("chase"));else if(h==="slam"){if(l=c(),this.stateT>.85&&!this.slammed){this.slammed=!0;const f=this.pos.clone().add(new E(Math.sin(this.yaw),0,Math.cos(this.yaw)).multiplyScalar(2.2));e.effects.burst(f.clone().setY(.1),5918784,30,6,.8,9,2),e.audio.explosion(.5),i.shake=Math.max(i.shake,1.2),i.pos.distanceTo(f)<3.4&&i.damage(48,this)}this.stateT>1.6&&(this.slammed=!1,this.attackCd=1.2,this.setState("chase"))}else if(h==="grab")l=c(),i.grabbed!==this?this.setState("flinch"):this.stateT>2.6&&(i.damage(25,this),i.grabbed=null,this.attackCd=2,this.setState("chase"));else if(h==="windup_ranged"){l=c();const f=this.variant==="crossbow"?1:this.variant==="dynamite"?1.2:.7;this.variant==="dynamite"&&(this.stick.visible=!0),this.glint&&(this.glint.visible=Math.floor(this.stateT*10)%2===0),this.stateT>f&&(this.variant==="sickle"?e.spawnSickle(this):this.variant==="crossbow"?(e.spawnBolt(this),this.glint.visible=!1):this.variant==="dynamite"&&this.stick.visible&&(this.stick.visible=!1,e.throwDynamite(this)),this.rangedCd=this.variant==="crossbow"?3+Math.random()*1.5:4+Math.random()*3,this.setState("throw_follow"))}else h==="throw_follow"?this.stateT>.45&&this.setState("chase"):h==="lash"?(l=c(),this.stateT>.6&&!this.lashed&&(this.lashed=!0,a<3.4&&!i.dead&&i.damage(22,this)),this.stateT>1.1&&(this.lashed=!1,this.attackCd=1.2,this.setState("chase"))):h==="charge"?(o=9,l=Math.atan2(this.chargeDir.x,this.chargeDir.z),a<2&&!this.chargeHit&&(this.chargeHit=!0,i.damage(30,this)&&i.pos.addScaledVector(this.chargeDir,3)),this.stateT>1.6&&(this.chargeHit=!1,this.setState("chase"),this.attackCd=.8)):h==="flinch"?this.stateT>.35&&this.setState("chase"):h==="stagger"?this.stateT>(this.staggerKind==="leg"?2.4:2)&&this.setState("chase"):h==="knocked"&&(this.stateT<.4&&this.pos.addScaledVector(this.knockDir,t*6),this.stateT>2.6&&this.setState("chase"));if(l!==null){const f=Math.atan2(Math.sin(l-this.yaw),Math.cos(l-this.yaw));this.yaw+=f*Math.min(1,t*(h==="charge"?2:6))}const d=ms.set(Math.sin(this.yaw),0,Math.cos(this.yaw));this.vel.lerp(d.multiplyScalar(o),Math.min(1,t*6)),this.pos.addScaledVector(this.vel,t);for(const f of e.enemies){if(f===this||f.dead)continue;const g=this.pos.x-f.pos.x,v=this.pos.z-f.pos.z,m=this.radius+f.radius,p=g*g+v*v;if(p<m*m&&p>1e-6){const x=Math.sqrt(p),y=(m-x)*.5;this.pos.x+=g/x*y,this.pos.z+=v/x*y}}const u=Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z);if(u<this.radius+i.radius&&u>1e-4){const f=this.radius+i.radius-u;this.pos.x-=(i.pos.x-this.pos.x)/u*f,this.pos.z-=(i.pos.z-this.pos.z)/u*f}this.level.collide(this.pos,this.radius),this.animate(t),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw}animate(t){const e=this.rig,i=this.state,n=this.stateT,a=this.vel.length();this.walkPhase+=t*a*(this.boss?1.6:2.6),e.neutral();const r=this.type==="villager"||this.type==="mutant"?1:.3;if(e.walk(this.walkPhase,Math.min(1,Math.abs(a)/2.2),!1,r),e.add("shR",-.25),e.add("elR",-.3),this.shield&&(e.set("shL",-.9,.4,0),e.set("elL",-1.2)),i==="chase"&&this.type==="villager"&&(e.add("shL",-1),e.add("elL",-.2)),this.type==="mutant"&&(e.add("shL",-.2),e.add("shR",.1),e.add("spine",.2)),this.variant==="crossbow"&&(e.set("shR",-1.45,0,0),e.set("elR",-.2),e.set("shL",-1.4,.5,0),e.set("elL",-.4)),i==="windup"){const o=Math.min(1,n/(this.boss?.85:.55));e.set("shR",-2.6*o,0,0),e.set("spine",-.15*o),e.set("chest",0,.3*o,0),this.type==="villager"&&!this.shield&&e.set("shL",-1.4*o)}if(i==="strike"){const o=Math.min(1,n/.12);e.set("shR",-2.6+3.2*o,0,0),e.set("spine",.35*o),e.set("chest",0,.3-.6*o,0)}if(i==="slam")if(n<.85){const o=Math.min(1,n/.7);e.set("shR",-3*o),e.set("shL",-3*o),e.set("spine",-.3*o)}else e.set("shR",-.6),e.set("shL",-.6),e.set("spine",.7),e.pelvisY=e.hipH-.25,e.set("knL",.6),e.set("knR",.6),e.set("hipL",-.5),e.set("hipR",-.5);if(i==="grab"&&(e.set("shL",-1.5),e.set("shR",-1.5),e.set("elL",-.4),e.set("elR",-.4),e.set("spine",.3+Math.sin(n*20)*.05)),i==="windup_ranged")if(this.variant==="crossbow")e.set("shR",-1.55),e.set("shL",-1.5,.5,0),e.set("head",.05);else{const o=Math.min(1,n/.7);e.set("shR",-2.8*o),e.set("chest",0,.4*o,0)}if(i==="throw_follow"&&this.variant!=="crossbow"&&(e.set("shR",-.6),e.set("spine",.3)),i==="charge"&&(e.set("spine",.5),e.set("shR",-1.2),e.set("shL",-.8),e.walk(this.walkPhase*1.4,1,!0)),i==="flinch"&&e.add("spine",-.4*(1-n/.35)),i==="stagger"&&(this.staggerKind==="head"?(e.set("spine",-.25),e.set("shL",-2.6,0,.5),e.set("shR",-2.4,0,-.5),e.set("elL",-1.6),e.set("elR",-1.6),e.set("neck",.4+Math.sin(n*6)*.1),e.set("pelvis",0,0,Math.sin(n*3)*.15)):(e.pelvisY=e.hipH-.42,e.set("hipL",-1.5),e.set("knL",1.5),e.set("hipR",.2),e.set("knR",1.9),e.set("spine",.4),e.set("shL",-.5))),i==="knocked"||i==="rise"){let o;if(i==="knocked"){const l=Math.min(1,n/.4),h=n>1.8?Math.max(0,1-(n-1.8)/.8):1;o=l*h}else o=Math.max(0,1-n/1.4);e.set("body",-o*Math.PI/2),e.bodyY=.15*o,e.set("shL",-2.4*o),e.set("shR",-2.2*o)}if(i==="lash"){const o=Math.min(1,n/.6);e.set("spine",-.3*o+(n>.6?.6:0))}if(e.apply(t,i==="strike"||i==="slam"?30:12),this.ribbons){const o=performance.now()*.004,l=i==="lash"?Math.min(1,n/.6):0;for(const h of this.ribbons)h.segs.forEach((c,d)=>{c.rotation.x=Math.sin(o*2+h.ph+d*.7)*.35+(i==="lash"&&n>.6?.25:-l*.15),c.rotation.z=Math.cos(o*1.6+h.ph+d*.5)*.3,c.scale.y=1+(i==="lash"&&n>.6&&n<.9?2.4:l*.4)})}this.torchFlame&&(this.torchFlame.scale.y=.8+Math.random()*.5)}animateDead(t){this.removeT+=t;const e=this.rig,i=Math.min(1,this.stateT*2.2);if(e.neutral(),e.set("body",-i*Math.PI/2*.98),e.bodyY=.12*i,e.set("shL",-2.8*i),e.set("shR",-2.5*i),e.set("knL",.3*i),e.apply(t,10),this.mutateChance>0&&this.removeT>1.6&&!this.mutateRolled&&(this.mutateRolled=!0,Math.random()<this.mutateChance)){this.mutateFromCorpse();return}this.removeT>7&&(this.model.position.y-=t*.4)}dispose(){this.game.level.scene.remove(this.model),this.model.traverse(t=>{t.isMesh&&t.geometry.dispose()})}}const Vn={greet:["灯还亮着，铺子就开着。","又是你啊，调查员。今天要些什么？","雨夜赶路，总得备点家伙。","慢慢看，这儿的东西都不咬人。"],buy:["好眼光。","拿稳了，别浪费。","这玩意儿会帮你活过今晚。"],sell:["嗯……成色不错，收了。","这东西在山外能换不少。"],upgrade:["我给它上了点油，更趁手了。","改好了，试试看？"],poor:["钱不够啊，朋友。","再去村里转转吧，总能捡到点什么。"]};class B0{constructor(t,e){this.stall=e;const i=new Io({mats:{top:Bt(4078124),bottom:Bt(2762272),skin:Bt(11045488),boots:Bt(1709586)}});this.rig=i;const n=new F(new Dt(.2,.5,.7,8),Bt(5917232));n.position.y=.05,i.chest.add(n);const a=new F(new Dt(.42,.42,.03,16),Bt(10125392));a.position.y=.27,i.head.add(a);const r=new F(new Dt(.14,.17,.16,12),Bt(10125392));r.position.y=.35,i.head.add(r);const o=At(.2,.12,.05,Bt(11577496));o.position.set(0,.02,.12),i.head.add(o);const l=new ce({color:10473727});[-.05,.05].forEach(m=>{const p=new F(new Zi(.03,.006,4,10),l);p.position.set(m,.14,.125),i.head.add(p)});const h=new St;h.position.set(0,.15,-.22),i.chest.add(h),[-.2,.2].forEach(m=>{const p=At(.04,.9,.04,Bt(4863008));p.position.set(m,.2,0),h.add(p)}),[.55,0,-.2].forEach(m=>{const p=At(.44,.04,.04,Bt(4863008));p.position.set(0,m,0),h.add(p)});const c=new Lt({color:10132112,metalness:.8,roughness:.3});this.trinkets=[];for(let m=0;m<6;m++){const p=new F(m%2?new ut(.07,.09,.03):new Dt(.03,.03,.1,6),c);p.position.set(-.18+m*.07,.45-m%3*.2,-.05),h.add(p),this.trinkets.push(p)}const d=At(.36,.3,.24,Bt(5909018));d.position.set(0,.25,-.1),h.add(d);const u=new St,f=new F(new Dt(.025,.03,2,6),Bt(3811864));f.position.y=.4,u.add(f);const g=At(.25,.03,.03,Bt(3811864));g.position.set(.12,1.38,0),u.add(g);const v=new F(new ut(.14,.2,.14),new ce({color:11065599}));v.position.set(.24,1.22,0),u.add(v),this.lantern=v,u.rotation.x=-Math.PI/2+.1,u.position.y=-.06,i.handL.add(u),this.lanternLight=new bs(10473727,1.2,6,1.6),v.add(this.lanternLight),i.root.position.copy(e.pos),i.root.rotation.y=e.rot,t.scene.add(i.root),this.model=i.root,this.t=Math.random()*10}update(t,e){this.t+=t;const i=this.rig;i.neutral(),i.set("shL",-.5,0,-.1),i.set("elL",-.4),i.set("shR",-.3,0,.1),i.set("elR",-.5),i.add("chest",Math.sin(this.t*1.6)*.03),i.set("spine",.12);const n=e.x-this.model.position.x,a=e.z-this.model.position.z,r=Math.hypot(n,a);if(r<8){const o=Math.atan2(n,a)-this.model.rotation.y,l=Math.atan2(Math.sin(o),Math.cos(o));i.set("head",0,Math.max(-.8,Math.min(.8,l)),0),r<3&&i.set("shR",-1.2,0,.3)}i.apply(t,6);for(let o=0;o<this.trinkets.length;o++)this.trinkets[o].rotation.z=Math.sin(this.t*2+o)*.2;this.lanternLight.intensity=1.1+Math.sin(this.t*7)*.1}}const te={handgun:{name:'手枪 · P-9 "麻雀"',type:"weapon",w:3,h:2,weapon:"handgun",price:0,sell:400,desc:"调查局配发的 9mm 手枪，可靠、轻便。"},shotgun:{name:'霰弹枪 · M-12 "犁"',type:"weapon",w:7,h:2,weapon:"shotgun",price:6e3,sell:2500,desc:"近距离威力巨大，可以击退成群敌人。"},rifle:{name:'栓动步枪 · R-7 "苍鹭"',type:"weapon",w:8,h:2,weapon:"rifle",price:11e3,sell:5e3,desc:"带瞄准镜的远程步枪，可贯穿多个目标。右键开镜。"},magnum:{name:'左轮 · .45 "老狼"',type:"weapon",w:4,h:2,weapon:"magnum",price:22e3,sell:9e3,desc:"大口径左轮，几乎一枪一个。"},ammo_hg:{name:"手枪子弹",type:"ammo",w:2,h:1,stack:60,ammoFor:"handgun",sell:0,desc:"9mm 子弹。"},ammo_sg:{name:"霰弹",type:"ammo",w:2,h:1,stack:18,ammoFor:"shotgun",sell:0,desc:"12 号霰弹。"},ammo_rf:{name:"步枪子弹",type:"ammo",w:2,h:1,stack:15,ammoFor:"rifle",sell:0,desc:"步枪用子弹。"},ammo_mg:{name:"马格南子弹",type:"ammo",w:2,h:1,stack:12,ammoFor:"magnum",sell:0,desc:".45 大口径子弹。"},herb:{name:"苦艾草",type:"heal",w:1,h:2,heal:35,sell:60,desc:"山里常见的草药，恢复少量体力。可与其它草药组合。"},shroom:{name:"赤伞菇",type:"mix",w:1,h:2,sell:80,desc:"单独食用无效。与苦艾草组合后能完全恢复体力。"},herb2:{name:"苦艾草 ×2",type:"heal",w:1,h:2,heal:80,sell:150,desc:"两份苦艾草捣在一起，恢复大量体力。"},herbmix:{name:"苦艾赤伞剂",type:"heal",w:1,h:2,heal:100,maxUp:10,sell:300,desc:"完全恢复体力，并永久提升 10 点体力上限。"},spray:{name:"急救喷雾",type:"heal",w:1,h:2,heal:100,price:4e3,sell:1500,desc:"完全恢复体力。"},flash:{name:"闪爆弹",type:"throw",w:1,h:2,price:1500,sell:500,desc:"强光让周围敌人长时间失明；对寄生体致命。"},frag:{name:"破片手雷",type:"throw",w:1,h:2,price:2500,sell:800,desc:"大范围爆炸伤害。"},egg:{name:"野鸡蛋",type:"heal",w:1,h:1,heal:20,sell:30,desc:"……还挺新鲜的。"}},Uo={fuse:{name:"发电机保险丝",desc:"老式陶瓷保险丝，北门发电机用。"},seal:{name:"钟楼印章",desc:"刻着三口钟的铜印，能打开修道院礼拜堂。"}},un={pendant:{name:"琥珀吊坠",value:3e3},pocketwatch:{name:"勘测队的银怀表",value:4500},wellring:{name:"井底的金戒指",value:2500},brooch:{name:"珍珠胸针",value:3500},chalice:{name:"镀银圣杯",value:6e3},rosary:{name:"黑曜石念珠",value:5e3},reliquary:{name:"钟形圣物匣",value:9e3},coins:{name:"一袋古银币",value:1500}},qi={handgun:{name:"P-9",mag:[10,13,16,20],damage:[1.5,1.8,2.2,2.7,3.3],rate:[.28,.24,.2],reload:[1.3,1,.8],pellets:1,spread:.004,range:80,sound:"handgun",recoil:.5,ammo:"ammo_hg",pierce:0,costs:{damage:[2500,4e3,7e3,11e3],mag:[2e3,3500,6e3],rate:[3e3,5e3],reload:[2e3,3500]}},shotgun:{name:"M-12",mag:[6,8,10,12],damage:[1.1,1.35,1.6,2,2.5],rate:[.95,.8,.7],reload:[2.4,1.9,1.5],pellets:8,spread:.07,range:22,sound:"shotgun",recoil:1.2,ammo:"ammo_sg",pierce:0,knock:!0,costs:{damage:[4e3,7e3,1e4,15e3],mag:[3e3,5e3,8e3],rate:[4e3,6e3],reload:[3e3,5e3]}},rifle:{name:"R-7",mag:[5,7,10],damage:[8,10,12.5,15,19],rate:[1.3,1.1,.9],reload:[2.6,2.1,1.6],pellets:1,spread:0,range:150,sound:"rifle",recoil:1.4,ammo:"ammo_rf",pierce:3,costs:{damage:[5e3,8e3,12e3,18e3],mag:[4e3,7e3],rate:[5e3,8e3],reload:[4e3,6e3]}},magnum:{name:".45",mag:[6,8],damage:[14,17,21,26],rate:[.8,.65],reload:[2.6,2],pellets:1,spread:.003,range:100,sound:"magnum",recoil:1.8,ammo:"ammo_mg",pierce:3,knock:!0,costs:{damage:[12e3,18e3,25e3],mag:[1e4],rate:[1e4],reload:[8e3]}}},z0={damage:"威力",mag:"弹匣容量",rate:"射速",reload:"换弹速度"},ah={1:["shotgun","rifle","spray","flash","frag","case_l"],2:["shotgun","rifle","magnum","spray","flash","frag","case_l","case_xl"]},qn={case_m:{name:"手提箱 · 中",w:10,h:6},case_l:{name:"手提箱 · 大",w:12,h:7,price:9e3},case_xl:{name:"手提箱 · 特大",w:14,h:8,price:18e3}};class H0{constructor(t){this.game=t,this.currentItem=null,this.cooldown=0,this.reloading=0,this.ray=new cc,this.shots=0,this.hits=0,this.headshots=0;const e=new xe().setFromPoints([new E,new E(0,0,-1)]);this.laser=new Po(e,new Aa({color:16719904,transparent:!0,opacity:.55,blending:ti,depthWrite:!1})),this.laser.frustumCulled=!1,this.dot=new F(new Te(.025,6,6),new ce({color:16724016,blending:ti,transparent:!0,depthWrite:!1,depthTest:!1})),this.dot.renderOrder=10,this.laser.visible=this.dot.visible=!1}attach(t){t.add(this.laser,this.dot)}get id(){return this.currentItem?te[this.currentItem.id].weapon:"handgun"}get W(){return qi[this.id]}stat(t){const e=this.currentItem;return this.W[t][e?e.upg[t]:0]}get magSize(){return this.stat("mag")}get mag(){return this.currentItem?this.currentItem.mag:0}get reserve(){return this.game.inv.count(this.W.ammo)}equip(t){!t||this.currentItem===t||(this.currentItem=t,this.reloading=0,this.cooldown=.35,this.game.player.setWeaponVisual(this.id),this.id==="shotgun"||this.id==="rifle"?this.game.audio.pump():this.game.audio.reload(.4))}cycle(t){const e=this.game.inv.weapons();t<e.length?this.equip(e[t]):this.game.toast("该栏位没有武器")}startReload(){const t=this.currentItem;!t||this.reloading>0||t.mag>=this.magSize||this.reserve<=0||(this.reloading=this.stat("reload"),this.game.audio.reload(this.reloading))}cast(t,e,i,n=0){this.ray.set(t,e),this.ray.far=i;const a=this.ray.intersectObjects(this.game.rayTargetsWithEnemies(),!1),r=[],o=new Set;for(const l of a){const h=l.object.userData.owner;if(h){if(h.dead||!l.object.visible||l.object.userData.zone==="head"&&h.headless||o.has(h))continue;if(o.add(h),r.push(l),l.object.userData.zone==="shield"||r.length>n)return r;continue}return r.push(l),r}return r}update(t,e){const i=this.game,n=i.player;if(this.cooldown-=t,this.reloading>0&&(this.reloading-=t,this.reloading<=0&&this.currentItem)){const o=i.inv.consume(this.W.ammo,this.magSize-this.currentItem.mag);this.currentItem.mag+=o,this.id==="shotgun"&&i.audio.pump()}for(let o=0;o<4;o++)e.hit("Digit"+(o+1))&&this.cycle(o);e.hit("KeyR")&&this.startReload();const a=n.aimBlend>.6&&!n.dead&&!n.scoped;this.laser.visible=this.dot.visible=a;let r=null;if(a||e.lmbPressed&&n.aiming){this.ray.setFromCamera({x:0,y:0},i.camera);const o=this.ray.ray.origin.clone(),l=this.ray.ray.direction.clone(),h=this.cast(o,l,150,0);if(r=h.length?h[0].point.clone():o.clone().addScaledVector(l,150),a){const c=n.muzzle.getWorldPosition(new E),d=this.laser.geometry.attributes.position;d.setXYZ(0,c.x,c.y,c.z),d.setXYZ(1,r.x,r.y,r.z),d.needsUpdate=!0,this.laser.geometry.computeBoundingSphere();const u=.02*(1+n.vel.length()),f=performance.now();this.dot.position.copy(r).add(new E(Math.sin(f*.003)*u*.3,Math.cos(f*.0023)*u*.3,0))}}e.lmbPressed&&n.aiming&&!n.dead&&r&&this.fire(r)}fire(t){const e=this.game,i=e.player,n=this.W,a=this.currentItem;if(!a||this.cooldown>0||this.reloading>0)return;if(a.mag<=0){e.audio.dryFire(),this.cooldown=.2,this.reserve>0?this.startReload():e.toast("没有弹药了");return}a.mag--,this.cooldown=this.stat("rate"),this.shots++,e.audio[n.sound](),i.recoil=n.recoil,i.shake=Math.max(i.shake,n.recoil*.3);const r=i.muzzle.getWorldPosition(new E),o=i.scoped?e.camera.position.clone():r,l=t.clone().sub(o).normalize();i.scoped||e.effects.muzzle(r,l),e.alertNear(i.pos,30);const h=this.stat("damage"),c={core:4,head:3,leg:2,body:1,armor:0};let d=!1,u=!1;const f=new Map;for(let g=0;g<n.pellets;g++){const v=l.clone(),m=n.spread*(i.vel.length()>.5?1.6:1);v.x+=(Math.random()-.5)*m*2,v.y+=(Math.random()-.5)*m*2,v.z+=(Math.random()-.5)*m*2,v.normalize();const p=this.cast(o,v,n.range,n.pierce),x=p.length?p[p.length-1].point:o.clone().addScaledVector(v,n.range);g<3&&e.effects.tracer(r,x);for(const y of p){const _=y.object.userData,L=_.owner;if(L){const T=_.zone;if(T==="shield"){L.takeHit(h,"shield",l,{knock:n.knock});continue}T!=="armor"&&(d=!0,(T==="head"||T==="core")&&(u=!0),e.effects.blood(y.point,T==="head"?14:8));let P=f.get(L);P||(P={dmg:0,zone:T},f.set(L,P)),P.dmg+=h,(c[T]??1)>(c[P.zone]??1)&&(P.zone=T)}else _.barrel?e.explodeBarrel(_.barrel):_.breakable?e.breakCrate(_.breakable):_.dynamite?e.detonate(_.dynamite):(e.effects.sparks(y.point),y.face&&e.effects.bulletHole(y.point,y.face.normal.clone().transformDirection(y.object.matrixWorld)),e.audio.impact())}}for(const[g,v]of f){const m=g.takeHit(v.dmg,v.zone,l,{knock:n.knock});v.zone==="head"||v.zone==="core"?e.audio.headshot():v.zone!=="armor"&&e.audio.flesh(),m&&e.onEnemyKilled(g,v.zone==="head")}d&&(this.hits++,u&&this.headshots++,e.hud.hitmarker(u))}}class V0{constructor(t){this.scene=t,this.parts=[],this.tracers=[],this.decals=[],this.flashes=[],this.spikes=[],this.pGeo=new ut(.06,.06,.06),this.matCache={},this.flashLight=new bs(16760944,0,8,2),t.add(this.flashLight),this.flashT=0,this.decalGeo=new gn(.08,8),this.bloodGeo=new gn(.5,10)}mat(t,e=!1){const i=t+(e?"a":"");return this.matCache[i]||(this.matCache[i]=new ce({color:t,transparent:!0,depthWrite:!e,blending:e?ti:dn})),this.matCache[i]}clear(){for(const t of this.parts)this.scene.remove(t.m);for(const t of this.tracers)this.scene.remove(t.l);for(const t of this.decals)this.scene.remove(t);for(const t of this.flashes)this.scene.remove(t.m);for(const t of this.spikes)this.scene.remove(t.m);this.parts=[],this.tracers=[],this.decals=[],this.flashes=[],this.spikes=[]}burst(t,e,i,n=3,a=.6,r=9,o=1,l=!1){for(let h=0;h<i;h++){const c=new F(this.pGeo,this.mat(e,l));c.position.copy(t),c.scale.setScalar(o*(.6+Math.random()*.8));const d=new E(Math.random()-.5,Math.random()*.8+.2,Math.random()-.5).normalize().multiplyScalar(n*(.4+Math.random()));this.scene.add(c),this.parts.push({m:c,v:d,life:a,g:r})}this.parts.length>700&&this.parts.splice(0,this.parts.length-700).forEach(c=>this.scene.remove(c.m))}blood(t,e=10){this.burst(t,6948358,e,3,.7,9,1.2)}sparks(t){this.burst(t,16765562,6,4,.25,6,.6,!0),this.burst(t,7037008,4,1.5,.5,5,1)}splinters(t){this.burst(t,5914148,18,4,.9,10,1.6),this.burst(t,9071172,8,3,.7,10,1)}muzzle(t,e){this.flashLight.position.copy(t),this.flashLight.intensity=6,this.flashT=.06;const i=new F(new Me(.1,.4,6),this.mat(16760928,!0));i.position.copy(t).addScaledVector(e,.18),i.quaternion.setFromUnitVectors(new E(0,1,0),e),this.scene.add(i),this.flashes.push({m:i,life:.05}),this.burst(t.clone().addScaledVector(e,.2),9077880,2,.8,.5,-.5,1.5)}tracer(t,e){const i=new xe().setFromPoints([t.clone(),e.clone()]),n=new Po(i,new Aa({color:16769184,transparent:!0,opacity:.7,blending:ti}));this.scene.add(n),this.tracers.push({l:n,life:.06})}bulletHole(t,e){const i=new F(this.decalGeo,this.mat(657413));i.position.copy(t).addScaledVector(e,.01),i.lookAt(t.clone().add(e)),this.scene.add(i),this.decals.push(i),this.decals.length>140&&this.scene.remove(this.decals.shift())}bloodPool(t){const e=new F(this.bloodGeo,this.mat(3801859));e.rotation.x=-Math.PI/2,e.position.set(t.x,.03+Math.random()*.01,t.z),e.scale.setScalar(.6+Math.random()*.8),this.scene.add(e),this.decals.push(e),this.decals.length>140&&this.scene.remove(this.decals.shift())}explosion(t,e=1){this.burst(t,16747040,40*e,9*e,.6,2,3,!0),this.burst(t,16769152,20*e,6*e,.35,0,2,!0),this.burst(t,2236440,30*e,4,1.4,-1,4),this.flashLight.position.copy(t).setY(2),this.flashLight.intensity=30*e,this.flashLight.distance=30,this.flashT=.25;const i=new F(new Te(1,12,12),new ce({color:16752704,transparent:!0,opacity:.9,blending:ti,depthWrite:!1}));i.position.copy(t),this.scene.add(i),this.flashes.push({m:i,life:.35,grow:14*e});const n=new F(this.bloodGeo,this.mat(657930));n.rotation.x=-Math.PI/2,n.position.set(t.x,.035,t.z),n.scale.setScalar(5*e),this.scene.add(n),this.decals.push(n)}flashbang(t){this.burst(t,16777215,40,10,.4,0,2,!0),this.flashLight.position.copy(t).setY(1.5),this.flashLight.color.setHex(14544639),this.flashLight.intensity=60,this.flashLight.distance=40,this.flashT=.3}spike(t){const e=new St;e.position.set(t.x,0,t.z);const i=new Lt({color:14207152,roughness:.5,emissive:3149832});for(let n=0;n<5;n++){const a=new F(new Me(.15,1.6+Math.random(),5),i);a.position.set((Math.random()-.5)*1.2,.8,(Math.random()-.5)*1.2),a.rotation.set((Math.random()-.5)*.5,0,(Math.random()-.5)*.5),e.add(a)}e.scale.y=.01,this.scene.add(e),this.spikes.push({m:e,t:0})}update(t){for(let e=this.parts.length-1;e>=0;e--){const i=this.parts[e];i.life-=t,i.v.y-=i.g*t,i.m.position.addScaledVector(i.v,t),i.m.position.y<.03&&(i.m.position.y=.03,i.v.multiplyScalar(.3)),i.m.scale.multiplyScalar(1-t*.5),i.life<=0&&(this.scene.remove(i.m),this.parts.splice(e,1))}for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life-=t,i.life<=0&&(this.scene.remove(i.l),i.l.geometry.dispose(),i.l.material.dispose(),this.tracers.splice(e,1))}for(let e=this.flashes.length-1;e>=0;e--){const i=this.flashes[e];i.life-=t,i.grow&&(i.m.scale.addScalar(t*i.grow),i.m.material.opacity=Math.max(0,i.life/.35)),i.life<=0&&(this.scene.remove(i.m),i.m.geometry.dispose(),this.flashes.splice(e,1))}for(let e=this.spikes.length-1;e>=0;e--){const i=this.spikes[e];i.t+=t,i.m.scale.y=i.t<.12?i.t/.12:i.t>1.2?Math.max(.01,1-(i.t-1.2)*3):1,i.t>1.55&&(this.scene.remove(i.m),this.spikes.splice(e,1))}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flashLight.intensity=0,this.flashLight.distance=8,this.flashLight.color.setHex(16760944)))}}const G0={ammo:13213760,heal:3115562,mix:11546656,throw:14540253,weapon:4473924};class W0{constructor(t){this.game=t,this.items=[]}get scene(){return this.game.level.scene}spawn(t,e,i={}){const n=new St;let a,r;if(t==="money"){a=new St;const h=new Lt({color:14200896,metalness:.9,roughness:.3,emissive:4206608});for(let c=0;c<4;c++){const d=new F(new Dt(.07,.07,.02,10),h);d.position.set((Math.random()-.5)*.12,c*.025,(Math.random()-.5)*.12),a.add(d)}r=`◈ ${i.amount}`}else if(t==="treasure")a=new F(new Lo(.12,0),new Lt({color:16769184,emissive:16760928,emissiveIntensity:.9,metalness:.8,roughness:.2})),r=un[i.id].name;else if(t==="key"){a=new St;const h=new Lt({color:16760896,emissive:16752672,emissiveIntensity:.5,metalness:.6,roughness:.3}),c=new F(i.id==="fuse"?new Dt(.08,.08,.35,10):new Dt(.14,.14,.05,16),h);i.id==="fuse"?c.rotation.z=Math.PI/2:c.rotation.x=Math.PI/2,a.add(c),r=Uo[i.id].name}else{const h=te[i.id],c=G0[h.type]||11184810,d=new Lt({color:c,emissive:c,emissiveIntensity:.25,roughness:.5});if(h.type==="weapon"){a=new St;const u=new F(new ut(.08,.08,h.w*.14),d),f=new F(new ut(.09,.14,.3),new Lt({color:5913120}));f.position.set(0,-.04,-h.w*.07),a.add(u,f)}else if(h.type==="ammo")a=new F(new ut(.32,.18,.22),d);else if(h.type==="throw")a=new F(new Te(.13,10,10),d);else if(i.id==="egg")a=new F(new Te(.08,10,8),new Lt({color:15722192}));else{a=new St;for(let f=0;f<5;f++){const g=new F(new Me(.06,.3,4),d);g.rotation.z=(f-2)*.35,g.position.set((f-2)*.04,.1,0),a.add(g)}const u=new F(new Dt(.1,.08,.12,8),new Lt({color:6965808}));u.position.y=-.05,a.add(u)}r=h.name+(i.amount>1?` ×${i.amount}`:"")}n.add(a);const o=new F(new Pa(.28,.36,20),new ce({color:t==="treasure"?16765024:16771488,transparent:!0,opacity:.35,side:Be,depthWrite:!1}));o.rotation.x=-Math.PI/2,n.add(o),n.position.copy(e),n.position.y<.4&&(n.position.y=.4),o.position.y=-(n.position.y-.04),this.scene.add(n);const l={kind:t,id:i.id,amount:i.amount||1,g:n,inner:a,label:r,t:Math.random()*6,life:i.life??(t==="item"&&te[i.id].type!=="weapon"?90:1/0),flag:i.flag};return this.items.push(l),l}update(t){for(let e=this.items.length-1;e>=0;e--){const i=this.items[e];i.t+=t,i.life-=t,i.inner.rotation.y+=t*1.5,i.inner.position.y=Math.sin(i.t*2.5)*.06,i.life<=0&&this.remove(i)}}nearest(t,e=1.6){let i=null,n=e;for(const a of this.items){const r=Math.hypot(a.g.position.x-t.x,a.g.position.z-t.z);r<n&&(n=r,i=a)}return i}remove(t){this.scene.remove(t.g);const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1)}clear(){[...this.items].forEach(t=>this.remove(t)),this.items=[]}}let rh=1;class pr{constructor(t="case_m"){this.setCase(t),this.items=[]}setCase(t){this.caseId=t,this.w=qn[t].w,this.h=qn[t].h}dims(t){const e=te[t.id];return t.rot?[e.h,e.w]:[e.w,e.h]}fits(t,e,i,n,a=null){const r=te[t],o=e?r.h:r.w,l=e?r.w:r.h;if(i<0||n<0||i+o>this.w||n+l>this.h)return!1;for(const h of this.items){if(h===a)continue;const[c,d]=this.dims(h);if(i<h.x+c&&i+o>h.x&&n<h.y+d&&n+l>h.y)return!1}return!0}findSpot(t){for(const e of[!1,!0])for(let i=0;i<this.h;i++)for(let n=0;n<this.w;n++)if(this.fits(t,e,n,i))return{x:n,y:i,rot:e};return null}make(t,e=1){const i={uid:rh++,id:t,x:0,y:0,rot:!1,count:e},n=te[t];if(n.type==="weapon"){const a=qi[n.weapon];i.upg={damage:0,mag:0,rate:0,reload:0},i.mag=a.mag[0]}return i}add(t,e=1,i=null){const n=te[t];if(n.stack){for(const r of this.items){if(r.id!==t||r.count>=n.stack)continue;const o=Math.min(n.stack-r.count,e);if(r.count+=o,e-=o,e<=0)return 0}for(;e>0;){const r=this.findSpot(t);if(!r)return e;const o=this.make(t,Math.min(n.stack,e));Object.assign(o,r),this.items.push(o),e-=o.count}return 0}let a=e;for(;a>0;){const r=this.findSpot(t);if(!r)return a;const o=i||this.make(t,1);Object.assign(o,r),this.items.push(o),a--}return 0}canAdd(t,e=1){const i=te[t];if(i.stack){let n=0;for(const a of this.items)a.id===t&&(n+=i.stack-a.count);if(n>=e)return!0}return!!this.findSpot(t)}count(t){let e=0;for(const i of this.items)i.id===t&&(e+=i.count);return e}has(t){return this.items.some(e=>e.id===t)}consume(t,e){let i=e;const n=this.items.filter(a=>a.id===t).sort((a,r)=>a.count-r.count);for(const a of n){const r=Math.min(a.count,i);if(a.count-=r,i-=r,a.count<=0&&this.remove(a),i<=0)break}return e-i}remove(t){const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1)}weapons(){const t=["handgun","shotgun","rifle","magnum"];return this.items.filter(e=>te[e.id].type==="weapon").sort((e,i)=>t.indexOf(te[e.id].weapon)-t.indexOf(te[i.id].weapon))}firstOf(t){return this.items.find(e=>te[e.id].type===t)}repack(){const t=this.items.slice().sort((i,n)=>{const a=te[i.id],r=te[n.id];return r.w*r.h-a.w*a.h});this.items=[];const e=[];for(const i of t){const n=this.findSpot(i.id);if(!n){e.push(i);continue}Object.assign(i,n),this.items.push(i)}return e}serialize(){return{caseId:this.caseId,items:this.items.map(t=>({...t,upg:t.upg?{...t.upg}:void 0}))}}load(t){this.setCase(t.caseId||"case_m"),this.items=(t.items||[]).map(e=>({...e,uid:rh++}))}}class X0{constructor(t){this.game=t,this.active=null,this.bars=document.getElementById("letterbox"),this.sub=document.getElementById("subtitle"),this.skipEl=document.getElementById("skip-hint")}play(t,e){this.active={shots:t,i:0,t:0,onDone:e},this.game.onCineStart(),this.bars.classList.add("on"),this.skipEl.classList.remove("hidden"),this.startShot()}startShot(){const t=this.active.shots[this.active.i];t.onStart&&t.onStart(),t.text?(this.sub.innerHTML=(t.speaker?`<span class="spk">${t.speaker}</span>`:"")+t.text,this.sub.classList.add("show")):this.sub.classList.remove("show")}skip(){this.active&&this.finish()}finish(){const t=this.active.onDone;this.active=null,this.bars.classList.remove("on"),this.sub.classList.remove("show"),this.skipEl.classList.add("hidden"),this.game.onCineEnd(),t&&t()}update(t,e){const i=this.active;if(!i)return!1;const n=i.shots[i.i];i.t+=t;const a=Math.min(1,i.t/n.dur),r=a*a*(3-2*a),o=new E(...n.from),l=new E(...n.to||n.from);e.position.copy(o.lerp(l,r));const h=new E(...n.look),c=new E(...n.lookTo||n.look);if(e.lookAt(h.lerp(c,r)),e.fov!==(n.fov||50)&&(e.fov=n.fov||50,e.updateProjectionMatrix()),i.t>=n.dur){if(i.i++,i.t=0,i.i>=i.shots.length)return this.finish(),!0;this.startShot()}return!0}}class q0{constructor(t,e){this.scene=t,this.audio=e;const i=2600,n=new Float32Array(i*6);this.drops=[];for(let r=0;r<i;r++)this.drops.push({x:(Math.random()-.5)*50,y:Math.random()*25,z:(Math.random()-.5)*50,s:18+Math.random()*8});const a=new xe;a.setAttribute("position",new Ie(n,3)),this.lines=new _0(a,new Aa({color:9083568,transparent:!0,opacity:.35,depthWrite:!1})),this.lines.frustumCulled=!1,t.add(this.lines),this.enabled=!1,this.lightningT=8+Math.random()*10,this.flash=0}setEnabled(t){this.enabled=t,this.lines.visible=t,this.audio.setRain(t?1:0)}update(t,e,i,n){const a=this.enabled&&!n;if(this.lines.visible=a,this.audio.setRain(a?1:this.enabled?.35:0),a){const r=this.lines.geometry.attributes.position.array,o=e.position.x,l=e.position.y,h=e.position.z;for(let c=0;c<this.drops.length;c++){const d=this.drops[c];d.y-=d.s*t,d.y<-2&&(d.y=20+Math.random()*5,d.x=(Math.random()-.5)*50,d.z=(Math.random()-.5)*50);const u=o+d.x,f=l+d.y-6,g=h+d.z;r[c*6]=u,r[c*6+1]=f,r[c*6+2]=g,r[c*6+3]=u+.05,r[c*6+4]=f+.45,r[c*6+5]=g+.02}this.lines.geometry.attributes.position.needsUpdate=!0}if(this.enabled&&i.hemi)if(this.lightningT-=t,this.lightningT<=0&&(this.lightningT=12+Math.random()*18,this.flash=1,this.audio.thunder(.6+Math.random()*1.5)),this.flash>0){this.flash=Math.max(0,this.flash-t*2.5);const r=this.flash>.6||this.flash>.2&&this.flash<.35?this.flash:0;i.hemi.intensity=i.hemiBase+r*(n?1:4)}else i.hemi.intensity=i.hemiBase}}const xs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class yn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Y0=new Eo(-1,1,1,-1,0,1);class $0 extends xe{constructor(){super(),this.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new re([0,2,0,0,2,0],2))}}const j0=new $0;class La{constructor(t){this._mesh=new F(j0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Y0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class dc extends yn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=_i.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new La(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class oh extends yn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Z0 extends yn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class K0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new vt);this._width=i.width,this._height=i.height,e=new ei(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dc(xs),this.copyPass.material.blending=Le,this.clock=new hc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,a=this.passes.length;n<a;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}oh!==void 0&&(r instanceof oh?i=!0:r instanceof Z0&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class J0 extends yn{constructor(t,e,i=null,n=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const Q0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Qn extends yn{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new It(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ei(a,r,{type:We}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new ei(a,r,{type:We});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new ei(a,r,{type:We});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),r=Math.round(r/2)}const o=Q0;this.highPassUniforms=_i.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new vt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=xs;this.copyUniforms=_i.clone(c.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:ti,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new It,this.oldClearAlpha=1,this.basic=new ce,this.fsQuad=new La(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,n),this.renderTargetsVertical[a].setSize(i,n),this.separableBlurMaterials[a].uniforms.invSize.value=new vt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Qn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Qn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Qn.BlurDirectionX=new vt(1,0);Qn.BlurDirectionY=new vt(0,1);const tg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class eg extends yn{constructor(){super();const t=tg;this.uniforms=_i.clone(t.uniforms),this.material=new M0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new La(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Zt.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ah?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ch?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rh&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const na={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new vt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new jt},cameraProjectionMatrixInverse:{value:new jt},cameraWorldMatrix:{value:new jt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new E(-1,-1,-1)},sceneBoxMax:{value:new E(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},sa={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},mr={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ig(s=5){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=ng(t),i=e.length,n=new Uint8Array(i*4);for(let r=0;r<i;++r){const o=e[r],l=2*Math.PI*o/i,h=new E(Math.cos(l),Math.sin(l),0).normalize();n[r*4]=(h.x*.5+.5)*255,n[r*4+1]=(h.y*.5+.5)*255,n[r*4+2]=127,n[r*4+3]=255}const a=new Ta(n,t,t);return a.wrapS=Ni,a.wrapT=Ni,a.needsUpdate=!0,a}function ng(s){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0);let n=Math.floor(t/2),a=t-1;for(let r=1;r<=e;){if(n===-1&&a===t?(a=t-2,n=0):(a===t&&(a=0),n<0&&(n=t-1)),i[n*t+a]!==0){a-=2,n++;continue}else i[n*t+a]=r++;a++,n--}return i}const aa={defines:{SAMPLES:16,SAMPLE_VECTORS:uc(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new vt},cameraProjectionMatrixInverse:{value:new jt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function uc(s,t,e){const i=sg(s,t,e);let n="vec3[SAMPLES](";for(let a=0;a<s;a++){const r=i[a];n+=`vec3(${r.x}, ${r.y}, ${r.z})${a<s-1?",":")"}`}return n}function sg(s,t,e){const i=[];for(let n=0;n<s;n++){const a=2*Math.PI*t*n/s,r=Math.pow(n/(s-1),e);i.push(new E(Math.cos(a),Math.sin(a),r))}return i}class ag{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,a){return t[0]*e+t[1]*i+t[2]*n+t[3]*a}noise(t,e){let i,n,a;const r=.5*(Math.sqrt(3)-1),o=(t+e)*r,l=Math.floor(t+o),h=Math.floor(e+o),c=(3-Math.sqrt(3))/6,d=(l+h)*c,u=l-d,f=h-d,g=t-u,v=e-f;let m,p;g>v?(m=1,p=0):(m=0,p=1);const x=g-m+c,y=v-p+c,_=g-1+2*c,L=v-1+2*c,T=l&255,P=h&255,C=this.perm[T+this.perm[P]]%12,S=this.perm[T+m+this.perm[P+p]]%12,M=this.perm[T+1+this.perm[P+1]]%12;let R=.5-g*g-v*v;R<0?i=0:(R*=R,i=R*R*this.dot(this.grad3[C],g,v));let I=.5-x*x-y*y;I<0?n=0:(I*=I,n=I*I*this.dot(this.grad3[S],x,y));let k=.5-_*_-L*L;return k<0?a=0:(k*=k,a=k*k*this.dot(this.grad3[M],_,L)),70*(i+n+a)}noise3d(t,e,i){let n,a,r,o;const h=(t+e+i)*.3333333333333333,c=Math.floor(t+h),d=Math.floor(e+h),u=Math.floor(i+h),f=1/6,g=(c+d+u)*f,v=c-g,m=d-g,p=u-g,x=t-v,y=e-m,_=i-p;let L,T,P,C,S,M;x>=y?y>=_?(L=1,T=0,P=0,C=1,S=1,M=0):x>=_?(L=1,T=0,P=0,C=1,S=0,M=1):(L=0,T=0,P=1,C=1,S=0,M=1):y<_?(L=0,T=0,P=1,C=0,S=1,M=1):x<_?(L=0,T=1,P=0,C=0,S=1,M=1):(L=0,T=1,P=0,C=1,S=1,M=0);const R=x-L+f,I=y-T+f,k=_-P+f,B=x-C+2*f,q=y-S+2*f,z=_-M+2*f,J=x-1+3*f,W=y-1+3*f,Q=_-1+3*f,nt=c&255,mt=d&255,Et=u&255,kt=this.perm[nt+this.perm[mt+this.perm[Et]]]%12,Y=this.perm[nt+L+this.perm[mt+T+this.perm[Et+P]]]%12,et=this.perm[nt+C+this.perm[mt+S+this.perm[Et+M]]]%12,gt=this.perm[nt+1+this.perm[mt+1+this.perm[Et+1]]]%12;let st=.6-x*x-y*y-_*_;st<0?n=0:(st*=st,n=st*st*this.dot3(this.grad3[kt],x,y,_));let wt=.6-R*R-I*I-k*k;wt<0?a=0:(wt*=wt,a=wt*wt*this.dot3(this.grad3[Y],R,I,k));let Rt=.6-B*B-q*q-z*z;Rt<0?r=0:(Rt*=Rt,r=Rt*Rt*this.dot3(this.grad3[et],B,q,z));let Nt=.6-J*J-W*W-Q*Q;return Nt<0?o=0:(Nt*=Nt,o=Nt*Nt*this.dot3(this.grad3[gt],J,W,Q)),32*(n+a+r+o)}noise4d(t,e,i,n){const a=this.grad4,r=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,d,u,f,g;const v=(t+e+i+n)*l,m=Math.floor(t+v),p=Math.floor(e+v),x=Math.floor(i+v),y=Math.floor(n+v),_=(m+p+x+y)*h,L=m-_,T=p-_,P=x-_,C=y-_,S=t-L,M=e-T,R=i-P,I=n-C,k=S>M?32:0,B=S>R?16:0,q=M>R?8:0,z=S>I?4:0,J=M>I?2:0,W=R>I?1:0,Q=k+B+q+z+J+W,nt=r[Q][0]>=3?1:0,mt=r[Q][1]>=3?1:0,Et=r[Q][2]>=3?1:0,kt=r[Q][3]>=3?1:0,Y=r[Q][0]>=2?1:0,et=r[Q][1]>=2?1:0,gt=r[Q][2]>=2?1:0,st=r[Q][3]>=2?1:0,wt=r[Q][0]>=1?1:0,Rt=r[Q][1]>=1?1:0,Nt=r[Q][2]>=1?1:0,ue=r[Q][3]>=1?1:0,Yt=S-nt+h,pe=M-mt+h,U=R-Et+h,Ue=I-kt+h,Xt=S-Y+2*h,qt=M-et+2*h,Ct=R-gt+2*h,ne=I-st+2*h,Tt=S-wt+3*h,A=M-Rt+3*h,w=R-Nt+3*h,H=I-ue+3*h,j=S-1+4*h,K=M-1+4*h,$=R-1+4*h,_t=I-1+4*h,rt=m&255,lt=p&255,Wt=x&255,tt=y&255,ft=o[rt+o[lt+o[Wt+o[tt]]]]%32,Pt=o[rt+nt+o[lt+mt+o[Wt+Et+o[tt+kt]]]]%32,Ut=o[rt+Y+o[lt+et+o[Wt+gt+o[tt+st]]]]%32,pt=o[rt+wt+o[lt+Rt+o[Wt+Nt+o[tt+ue]]]]%32,$t=o[rt+1+o[lt+1+o[Wt+1+o[tt+1]]]]%32;let Ft=.6-S*S-M*M-R*R-I*I;Ft<0?c=0:(Ft*=Ft,c=Ft*Ft*this.dot4(a[ft],S,M,R,I));let Kt=.6-Yt*Yt-pe*pe-U*U-Ue*Ue;Kt<0?d=0:(Kt*=Kt,d=Kt*Kt*this.dot4(a[Pt],Yt,pe,U,Ue));let D=.6-Xt*Xt-qt*qt-Ct*Ct-ne*ne;D<0?u=0:(D*=D,u=D*D*this.dot4(a[Ut],Xt,qt,Ct,ne));let at=.6-Tt*Tt-A*A-w*w-H*H;at<0?f=0:(at*=at,f=at*at*this.dot4(a[pt],Tt,A,w,H));let X=.6-j*j-K*K-$*$-_t*_t;return X<0?g=0:(X*=X,g=X*X*this.dot4(a[$t],j,K,$,_t)),27*(c+d+u+f+g)}}class ui extends yn{constructor(t,e,i,n,a,r,o){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ig(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new ei(this.width,this.height,{type:We}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new ye({defines:Object.assign({},na.defines),uniforms:_i.clone(na.uniforms),vertexShader:na.vertexShader,fragmentShader:na.fragmentShader,blending:Le,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new y0,this.normalMaterial.blending=Le,this.pdMaterial=new ye({defines:Object.assign({},aa.defines),uniforms:_i.clone(aa.uniforms),vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new ye({defines:Object.assign({},sa.defines),uniforms:_i.clone(sa.uniforms),vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,blending:Le}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new ye({uniforms:_i.clone(xs.uniforms),vertexShader:xs.vertexShader,fragmentShader:xs.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:br,blendDst:gs,blendEquation:fi,blendSrcAlpha:wr,blendDstAlpha:gs,blendEquationAlpha:fi}),this.blendMaterial=new ye({uniforms:_i.clone(mr.uniforms),vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:bh,blendSrc:br,blendDst:gs,blendEquation:fi,blendSrcAlpha:wr,blendDstAlpha:gs,blendEquationAlpha:fi}),this.fsQuad=new La(null),this.originalClearColor=new It,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Ao,this.depthTexture.format=mn,this.depthTexture.type=pn,this.normalRenderTarget=new ei(this.width,this.height,{minFilter:qe,magFilter:qe,type:We,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=uc(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ui.OUTPUT.Off:break;case ui.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ui.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ui.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ui.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case ui.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case ui.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Le,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,a){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(a||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}renderOverride(t,e,i,n,a){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,a=e.clearAlpha||a,n!=null&&(t.setClearColor(n),t.setClearAlpha(a||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){const n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){const e=new ag,i=t*t*4,n=new Uint8Array(i);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const l=r,h=o;n[(r*t+o)*4]=(e.noise(l,h)*.5+.5)*255,n[(r*t+o)*4+1]=(e.noise(l+t,h)*.5+.5)*255,n[(r*t+o)*4+2]=(e.noise(l,h+t)*.5+.5)*255,n[(r*t+o)*4+3]=(e.noise(l+t,h+t)*.5+.5)*255}const a=new Ta(n,t,t,ai,xi);return a.wrapS=Ni,a.wrapT=Ni,a.needsUpdate=!0,a}}ui.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const rg={uniforms:{tDiffuse:{value:null},time:{value:0},grain:{value:.06},vignette:{value:1},flash:{value:0},damage:{value:0},sat:{value:.78},aberr:{value:.0015},lowHp:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time, grain, vignette, flash, damage, sat, aberr, lowHp;
    varying vec2 vUv;
    float rand(vec2 co){ return fract(sin(dot(co, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5;
      float d = length(c);
      vec2 off = c * aberr * (1.0 + d * 2.0);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, sat - lowHp * 0.5);
      // split tone: warm highlights, teal shadows
      col += vec3(0.04, 0.015, -0.02) * smoothstep(0.3, 1.0, l);
      col += vec3(-0.015, 0.01, 0.03) * (1.0 - smoothstep(0.0, 0.35, l));
      col = (col - 0.5) * 1.08 + 0.5;
      col *= 1.0 - smoothstep(0.45, 1.0, d) * 0.5 * vignette;
      col = pow(max(col, 0.0), vec3(0.92));
      col += (rand(vUv * (time + 1.0)) - 0.5) * grain;
      col = mix(col, vec3(0.55, 0.0, 0.0), damage * smoothstep(0.2, 0.8, d));
      col = mix(col, vec3(1.0), flash);
      gl_FragColor = vec4(col, 1.0);
    }`};class og{constructor(t,e,i){this.renderer=t,this.composer=new K0(t),this.renderPass=new J0(e,i),this.composer.addPass(this.renderPass),this.gtao=new ui(e,i,innerWidth,innerHeight),this.gtao.output=ui.OUTPUT.Default,this.gtao.blendIntensity=.85,this.gtao.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1.2,scale:1,samples:12}),this.gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),this.composer.addPass(this.gtao),this.bloom=new Qn(new vt(innerWidth/2,innerHeight/2),.55,.6,.82),this.composer.addPass(this.bloom),this.output=new eg,this.composer.addPass(this.output),this.grade=new dc(rg),this.composer.addPass(this.grade),this.u=this.grade.uniforms,this.enabled=!0}setQuality(t){this.enabled=t!=="low",this.bloom.enabled=t==="high",this.gtao.enabled=t==="high"}setSize(t,e){this.composer.setSize(t,e),this.bloom.setSize(t/2,e/2),this.gtao.setSize(t,e)}render(t,e,i){this.u.time.value=(this.u.time.value+t)%100,this.u.flash.value=Math.max(0,this.u.flash.value-t*1.2),this.u.damage.value=Math.max(0,this.u.damage.value-t*1.5),this.enabled?(this.renderPass.scene=e,this.renderPass.camera=i,this.gtao.scene=e,this.gtao.camera=i,this.composer.render(t)):this.renderer.render(e,i)}}class lg extends C0{constructor(t){super(t),this.type=We}parse(t){const r=function(C,S){switch(C){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(S||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(S||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(S||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(S||""))}},c=`
`,d=function(C,S,M){S=S||1024;let I=C.pos,k=-1,B=0,q="",z=String.fromCharCode.apply(null,new Uint16Array(C.subarray(I,I+128)));for(;0>(k=z.indexOf(c))&&B<S&&I<C.byteLength;)q+=z,B+=z.length,I+=128,z+=String.fromCharCode.apply(null,new Uint16Array(C.subarray(I,I+128)));return-1<k?(C.pos+=B+k+1,q+z.slice(0,k)):!1},u=function(C){const S=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,B={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let q,z;for((C.pos>=C.byteLength||!(q=d(C)))&&r(1,"no header found"),(z=q.match(S))||r(3,"bad initial token"),B.valid|=1,B.programtype=z[1],B.string+=q+`
`;q=d(C),q!==!1;){if(B.string+=q+`
`,q.charAt(0)==="#"){B.comments+=q+`
`;continue}if((z=q.match(M))&&(B.gamma=parseFloat(z[1])),(z=q.match(R))&&(B.exposure=parseFloat(z[1])),(z=q.match(I))&&(B.valid|=2,B.format=z[1]),(z=q.match(k))&&(B.valid|=4,B.height=parseInt(z[1],10),B.width=parseInt(z[2],10)),B.valid&2&&B.valid&4)break}return B.valid&2||r(3,"missing format specifier"),B.valid&4||r(3,"missing image size specifier"),B},f=function(C,S,M){const R=S;if(R<8||R>32767||C[0]!==2||C[1]!==2||C[2]&128)return new Uint8Array(C);R!==(C[2]<<8|C[3])&&r(3,"wrong scanline width");const I=new Uint8Array(4*S*M);I.length||r(4,"unable to allocate buffer space");let k=0,B=0;const q=4*R,z=new Uint8Array(4),J=new Uint8Array(q);let W=M;for(;W>0&&B<C.byteLength;){B+4>C.byteLength&&r(1),z[0]=C[B++],z[1]=C[B++],z[2]=C[B++],z[3]=C[B++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=R)&&r(3,"bad rgbe scanline format");let Q=0,nt;for(;Q<q&&B<C.byteLength;){nt=C[B++];const Et=nt>128;if(Et&&(nt-=128),(nt===0||Q+nt>q)&&r(3,"bad scanline data"),Et){const kt=C[B++];for(let Y=0;Y<nt;Y++)J[Q++]=kt}else J.set(C.subarray(B,B+nt),Q),Q+=nt,B+=nt}const mt=R;for(let Et=0;Et<mt;Et++){let kt=0;I[k]=J[Et+kt],kt+=R,I[k+1]=J[Et+kt],kt+=R,I[k+2]=J[Et+kt],kt+=R,I[k+3]=J[Et+kt],k+=4}W--}return I},g=function(C,S,M,R){const I=C[S+3],k=Math.pow(2,I-128)/255;M[R+0]=C[S+0]*k,M[R+1]=C[S+1]*k,M[R+2]=C[S+2]*k,M[R+3]=1},v=function(C,S,M,R){const I=C[S+3],k=Math.pow(2,I-128)/255;M[R+0]=Fs.toHalfFloat(Math.min(C[S+0]*k,65504)),M[R+1]=Fs.toHalfFloat(Math.min(C[S+1]*k,65504)),M[R+2]=Fs.toHalfFloat(Math.min(C[S+2]*k,65504)),M[R+3]=Fs.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;const p=u(m),x=p.width,y=p.height,_=f(m.subarray(m.pos),x,y);let L,T,P;switch(this.type){case Qe:P=_.length/4;const C=new Float32Array(P*4);for(let M=0;M<P;M++)g(_,M*4,C,M*4);L=C,T=Qe;break;case We:P=_.length/4;const S=new Uint16Array(P*4);for(let M=0;M<P;M++)v(_,M*4,S,M*4);L=S,T=We;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:x,height:y,data:L,header:p.string,gamma:p.gamma,exposure:p.exposure,type:T}}setDataType(t){return this.type=t,this}load(t,e,i,n){function a(r,o){switch(r.type){case Qe:case We:r.colorSpace=vn,r.minFilter=Ge,r.magFilter=Ge,r.generateMipmaps=!1,r.flipY=!0;break}e&&e(r,o)}return super.load(t,a,i,n)}}const lh={ground:"sparse_grass",mud:"muddy_tracks",dirt:"muddy_tracks",flag:"cobblestone_floor_01",stone:"castle_wall_slates",plaster:"plastered_wall_04",wood:"weathered_brown_planks",roof:"clay_roof_tiles_02",trunk:"pine_bark",rock:"rock_wall_08",rust:"rusty_metal_02"},fc={ground:3.5,mud:3.5,dirt:3,flag:2.4,stone:3,plaster:3.2,wood:2,roof:2.4,trunk:1.2,rock:2.5,rust:1.6,metal:1.6,hay:2,dark:2,cloth:1.5,candle:1,leaves:2,red:1.5,window:1,glass:1},hg={ground:12107944,mud:13682872,dirt:13156016,flag:13157564,stone:13157568,plaster:14209220,wood:13154472,roof:13152424,trunk:11575440,rock:12631220,rust:16777215},cg=new R0,gr={};function vr(s,t,e){return new Promise((i,n)=>cg.load(s,a=>{a.wrapS=a.wrapT=Ni,a.anisotropy=e,t&&(a.colorSpace=ke),i(a)},void 0,n))}function dg(s,t=8){if(!gr[s]){const e=`./tex/${s}/`;gr[s]=Promise.all([vr(e+"diff.jpg",!0,t),vr(e+"nor.jpg",!1,t),vr(e+"arm.jpg",!1,t)]).then(([i,n,a])=>({map:i,normalMap:n,arm:a}))}return gr[s]}let hh=!1;async function ug(s,t){if(hh)return!0;const e=Math.min(8,t.capabilities.getMaxAnisotropy()),i=Object.keys(lh).filter(n=>s[n]||n==="mud");try{const n=await Promise.all(i.map(a=>dg(lh[a],e)));if(i.forEach((a,r)=>{const o=n[r];if(a==="mud"){s.ground&&s.ground.userData.mudMap&&(s.ground.userData.mudMap.value=o.map);return}const l=s[a];l.map=o.map,l.normalMap=o.normalMap,l.normalScale=new vt(1,1),l.roughnessMap=o.arm,l.aoMap=o.arm,l.aoMapIntensity=.85,l.roughness=.92,l.color.setHex(hg[a]||16777215),a==="rust"?(l.metalnessMap=o.arm,l.metalness=1):l.metalness=0,l.flatShading=!1,l.userData.pbr=!0,l.needsUpdate=!0}),s.metal&&s.rust){const a=s.rust;Object.assign(s.metal,{map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,metalnessMap:a.metalnessMap,metalness:1}),s.metal.color.setHex(9079434),s.metal.needsUpdate=!0}if(s.barkInst){const a=n[i.indexOf("trunk")],r=o=>{const l=o.clone();return l.repeat.set(1,4),l.needsUpdate=!0,l};Object.assign(s.barkInst,{map:r(a.map),normalMap:r(a.normalMap),roughnessMap:r(a.arm),aoMap:r(a.arm)}),s.barkInst.color.setHex(11049096),s.barkInst.needsUpdate=!0}return hh=!0,!0}catch(n){return console.warn("PBR textures unavailable, keeping procedural materials",n),!1}}function fg(s,t){s.userData.mudMap={value:t},s.userData.uWet={value:0},s.customProgramCacheKey=()=>"ground-splat",s.onBeforeCompile=e=>{e.uniforms.mudMap=s.userData.mudMap,e.uniforms.uWet=s.userData.uWet,e.vertexShader=`attribute float aSplat;
varying float vSplat;
varying vec2 vWUv;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
  vSplat = aSplat; vWUv = uv;`),e.fragmentShader=`uniform sampler2D mudMap;
uniform float uWet;
varying float vSplat;
varying vec2 vWUv;
`+e.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec4 mudC = texture2D(mudMap, vWUv * 0.85);
  float sp = smoothstep(0.38, 0.62, vSplat + (mudC.g - 0.4) * 0.35);
  diffuseColor.rgb = mix(diffuseColor.rgb, mudC.rgb * vec3(0.8, 0.76, 0.72), sp);
  float pn = texture2D(mudMap, vWUv * 0.07 + 0.31).g * 0.6 + texture2D(mudMap, vWUv * 0.023).r * 0.4;
  float puddle = smoothstep(0.5, 0.56, pn) * smoothstep(0.7, 0.95, vSplat) * uWet;
  diffuseColor.rgb *= 1.0 - 0.18 * uWet * sp - 0.45 * puddle;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, 0.5, sp * uWet);
  roughnessFactor = mix(roughnessFactor, 0.04, puddle);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = normalize(mix(normal, normalize(vNormal), puddle));`)},s.needsUpdate=!0}function pg(s,t){const e=s.attributes.position,i=s.attributes.normal,n=new Float32Array(e.count*2);for(let a=0;a<e.count;a++){const r=e.getX(a),o=e.getY(a),l=e.getZ(a),h=Math.abs(i.getX(a)),c=Math.abs(i.getY(a)),d=Math.abs(i.getZ(a));let u,f;c>=h&&c>=d?(u=r,f=l):h>=d?(u=l,f=o):(u=r,f=o),n[a*2]=u/t,n[a*2+1]=f/t}s.setAttribute("uv",new Ie(n,2))}class mg{constructor(){this.uniforms={uTime:{value:0},uFlash:{value:0},uHorizon:{value:new It(1909291)},uZenith:{value:new It(658708)},uCloud:{value:new It(3818066)},uMoonDir:{value:new E(-.5,.55,-.65).normalize()}};const t=new ye({uniforms:this.uniforms,side:Xe,depthWrite:!1,depthTest:!0,fog:!1,vertexShader:`varying vec3 vDir;
        void main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 vDir;
        uniform float uTime, uFlash; uniform vec3 uHorizon, uZenith, uCloud, uMoonDir;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
        float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { v += a * noise(p); p = p * 2.03 + 1.7; a *= 0.5; } return v; }
        void main() {
          vec3 d = normalize(vDir);
          float h = max(d.y, 0.0);
          vec3 col = mix(uHorizon, uZenith, pow(h, 0.6));
          vec2 uv = d.xz / (d.y + 0.18) * 1.3 + vec2(uTime * 0.012, uTime * 0.005);
          float base = fbm(uv);
          float c = smoothstep(0.38, 0.8, base);
          float detail = fbm(uv * 3.1 + 5.0);
          float md = max(dot(d, uMoonDir), 0.0);
          vec3 cloud = uCloud * (0.55 + 0.6 * detail) + vec3(0.35, 0.4, 0.5) * pow(md, 10.0) * (0.4 + 0.6 * (1.0 - c));
          col += vec3(0.12, 0.14, 0.2) * pow(md, 6.0);
          col = mix(col, cloud, c * smoothstep(0.0, 0.2, h));
          col += vec3(0.8, 0.85, 0.95) * pow(md, 900.0) * (1.0 - c) * 2.0;
          col += uFlash * vec3(0.55, 0.6, 0.8) * (0.25 + c * detail);
          col = mix(uHorizon, col, smoothstep(-0.02, 0.12, d.y));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new F(new Te(390,32,16),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}setFog(t){const e=new It(t);this.uniforms.uHorizon.value.copy(e),this.uniforms.uZenith.value.copy(e).multiplyScalar(.42),this.uniforms.uCloud.value.copy(e).multiplyScalar(1.9)}update(t,e,i){this.uniforms.uTime.value+=t,this.uniforms.uFlash.value=i||0,this.mesh.position.copy(e)}}function xa(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new xe;let h=0;for(let c=0;c<s.length;++c){const d=s[c];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,c),h+=f}}if(e){let c=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+c);c+=s[u].attributes.position.count}l.setIndex(d)}for(const c in a){const d=ch(a[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in r){const d=r[c][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<r[c].length;++v)f.push(r[c][v][u]);const g=ch(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function ch(s){let t,e,i,n=-1,a=0;for(let h=0;h<s.length;++h){const c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*e}const r=new t(a),o=new Ie(r,e,i);let l=0;for(let h=0;h<s.length;++h){const c=s[h];if(c.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=c.count;u<f;u++)for(let g=0;g<e;g++){const v=c.getComponent(u,g);o.setComponent(u+d,g,v)}}else r.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}const pc={value:0};function No(s,t,e){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const n=new oc(i);return n.colorSpace=ke,n.anisotropy=4,n}let dh,uh,fh;function gg(){return dh||(dh=No(128,128,(s,t,e)=>{for(let i=0;i<70;i++){const n=Math.random()*t,a=(Math.random()-.5)*30,r=e*(.05+Math.random()*.45),o=50+Math.random()*50,l=s.createLinearGradient(0,e,0,r);l.addColorStop(0,`rgb(${o*.35},${o*.5},${o*.2})`),l.addColorStop(1,`rgb(${o*1.1+30},${o*1.2+40},${o*.55})`),s.strokeStyle=l,s.lineWidth=1.5+Math.random()*2,s.beginPath(),s.moveTo(n,e),s.quadraticCurveTo(n+a*.3,(e+r)/2,n+a,r),s.stroke()}}))}function vg(){return uh||(uh=No(256,128,(s,t,e)=>{s.strokeStyle="#2a2116",s.lineWidth=3,s.beginPath(),s.moveTo(0,e/2),s.quadraticCurveTo(t*.5,e*.45,t,e*.5),s.stroke();for(let i=0;i<900;i++){const n=Math.random(),a=n*t,r=e*.5,o=(1-n*.55)*e*.46,l=r+(Math.random()-.5)*2*o*Math.sqrt(Math.random()),h=25+Math.random()*35;s.strokeStyle=`rgba(${h*.6},${h+12},${h*.55},0.95)`,s.lineWidth=1.2,s.beginPath(),s.moveTo(a,r+(l-r)*.2),s.lineTo(a+6+Math.random()*6,l),s.stroke()}}))}function mc(){return fh||(fh=No(128,128,(s,t,e)=>{for(let n=0;n<26;n++){const a=t/2+(Math.random()-.5)*t*.45,r=e/2+(Math.random()-.5)*e*.45,o=t*(.16+Math.random()*.2),l=s.createRadialGradient(a,r,0,a,r,o);l.addColorStop(0,"rgba(255,255,255,0.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.fillRect(0,0,t,e)}s.globalCompositeOperation="destination-in";const i=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.6,"rgba(0,0,0,0.8)"),i.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=i,s.fillRect(0,0,t,e),s.globalCompositeOperation="source-over"}))}function gc(s,t,e){s.customProgramCacheKey=()=>e,s.onBeforeCompile=i=>{i.uniforms.uTime=pc,i.vertexShader=`uniform float uTime;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
    vec3 ip = vec3(instanceMatrix[3]);
  #else
    vec3 ip = vec3(0.0);
  #endif
  float h = max(position.y, 0.0);
  float w = sin(uTime * 1.6 + ip.x * 0.35 + ip.z * 0.27) + 0.5 * sin(uTime * 3.1 + ip.x * 0.9);
  transformed.x += w * ${t.toFixed(3)} * h * h;
  transformed.z += w * ${(t*.6).toFixed(3)} * h * h;`)}}function _g(s,t,e,i){if(!t)return[];const n=[];for(let p=0;p<3;p++){const x=new ri(.9,.55,1,2);x.translate(0,.275,0),x.rotateY(p/3*Math.PI),n.push(x)}const a=xa(n),r=a.attributes.normal;for(let p=0;p<r.count;p++)r.setXYZ(p,0,1,0);const o=new S0({map:gg(),alphaTest:.45,side:Be,color:9080944});gc(o,.35,"grass-wind");const l=24,h=new Map,c=new jt,d=new _n,u=new E,f=new E(0,1,0);let g=0,v=0;for(;g<t&&v<t*6;){v++;const p=e.minX+Math.random()*(e.maxX-e.minX),x=e.minZ+Math.random()*(e.maxZ-e.minZ);if(!i(p,x))continue;const y=`${Math.floor(p/l)},${Math.floor(x/l)}`;h.has(y)||h.set(y,[]),d.setFromAxisAngle(f,Math.random()*Math.PI);const _=.7+Math.random()*.8;u.set(_,_*(.8+Math.random()*.6),_),c.compose(new E(p,0,x),d,u),h.get(y).push(c.clone()),g++}const m=[];for(const p of h.values()){const x=new ac(a,o,p.length);p.forEach((y,_)=>x.setMatrixAt(_,y)),x.receiveShadow=!0,x.castShadow=!1,x.computeBoundingSphere(),x.userData.dynamic=!0,s.scene.add(x),m.push(x)}return m}function xg(s,t,e){if(!t.length)return;const i=new Dt(.12,.3,1,7,1);i.translate(0,.5,0);const n=[],a=7;for(let y=0;y<a;y++){const _=.3+y/a*.66,L=.42*(1-y/a)+.08,T=9-Math.floor(y/2);for(let P=0;P<T;P++){const C=new ri(L,L*.55);C.translate(L/2,0,0),C.rotateX(-Math.PI/2+.25),C.rotateZ(-.35-Math.random()*.2),C.rotateY(P/T*Math.PI*2+y*.7+Math.random()*.3),C.translate(0,_,0),n.push(C)}}new Me(.05,.12,5).translate(0,1.02,0);const o=xa(n.map(y=>y.index?y.toNonIndexed():y)),l=[];for(let y=0;y<6;y++){const _=new Dt(.008,.02,.35,4);_.translate(0,.17,0),_.rotateZ(.9+Math.random()*.5),_.rotateY(Math.random()*6.28),_.translate(0,.45+y*.08,0),l.push(_)}const h=xa(l),c=new Lt({map:vg(),alphaTest:.4,side:Be,roughness:.95,color:10135696});gc(c,.06,"crown-wind");const d=new ic({depthPacking:zh,map:c.map,alphaTest:.4}),u=t.filter(y=>!y.dead),f=t.filter(y=>y.dead),g=new jt,v=new _n,m=new E(0,1,0),p=(y,_,L,T,P)=>{const C=new ac(y,_,L.length);return L.forEach((S,M)=>{v.setFromAxisAngle(m,S.rot);const R=8*S.s*(S.dead?.85:1),I=T==="crown"?R*.6:T==="dead"?R*.5:S.s*.95;g.compose(new E(S.x,0,S.z),v,new E(I,R,I)),C.setMatrixAt(M,g)}),C.castShadow=P,C.receiveShadow=!0,C.computeBoundingSphere(),C.userData.dynamic=!0,s.scene.add(C),C},x=p(i,e.barkInst,t,"trunk",!0);if(s.rayTargets.push(x),u.length){const y=p(o,c,u,"crown",!0);y.customDepthMaterial=d}f.length&&p(h,e.barkInst,f,"dead",!0)}function Mg(s,t,e,i=9082536){const n=[];for(let a=0;a<t;a++){const r=new Ro({map:mc(),color:i,transparent:!0,opacity:.1+Math.random()*.08,depthWrite:!1,fog:!0}),o=new sc(r),l=10+Math.random()*14;o.scale.set(l*1.8,l*.55,1),o.position.set(e.minX+Math.random()*(e.maxX-e.minX),.6+Math.random()*1.6,e.minZ+Math.random()*(e.maxZ-e.minZ)),o.userData.v=new vt((Math.random()-.5)*.4,(Math.random()-.5)*.4),o.userData.base=r.opacity,o.userData.dynamic=!0,o.renderOrder=2,s.scene.add(o),n.push(o)}s.mist={sprites:n,area:e}}function yg(s,t){const e=[];for(const n of t)for(let a=0;a<(n.big?10:6);a++){const r=new Ro({map:mc(),color:n.big?4208688:5921376,transparent:!0,opacity:0,depthWrite:!1}),o=new sc(r);o.userData={src:n,t:Math.random()*6,life:5+Math.random()*3,dynamic:!0},s.scene.add(o),e.push(o)}const i=[];for(const n of t.filter(a=>a.embers)){const r=new Float32Array(120),o=[];for(let c=0;c<40;c++)o.push({t:Math.random()*3,life:1.5+Math.random()*2,vx:(Math.random()-.5)*.6,vz:(Math.random()-.5)*.6});const l=new xe;l.setAttribute("position",new Ie(r,3));const h=new x0(l,new rc({color:16752704,size:.07,transparent:!0,opacity:.9,blending:ti,depthWrite:!1}));h.frustumCulled=!1,h.userData.dynamic=!0,s.scene.add(h),i.push({pts:h,data:o,src:n})}s.smoke={puffs:e,embers:i}}function Sg(s,t,e){if(pc.value=e,s.mist){const i=s.mist.area;for(const n of s.mist.sprites)if(n.position.x+=n.userData.v.x*t,n.position.z+=n.userData.v.y*t,n.position.x<i.minX&&(n.position.x=i.maxX),n.position.x>i.maxX&&(n.position.x=i.minX),n.position.z<i.minZ&&(n.position.z=i.maxZ),n.position.z>i.maxZ&&(n.position.z=i.minZ),s.camPos){const a=n.position.distanceTo(s.camPos)-n.scale.x*.35;n.material.opacity=n.userData.base*Math.max(0,Math.min(1,(a-2)/10))}}if(s.smoke){for(const i of s.smoke.puffs){const n=i.userData;n.t+=t,n.t>n.life&&(n.t=0);const a=n.t/n.life,r=n.src.pos;i.position.set(r.x+Math.sin(n.t*.7+r.x)*.3+a*2.2,r.y+a*(n.src.big?7:5),r.z+a*1.2);const o=(n.src.big?1.6:.9)+a*(n.src.big?5:3);i.scale.set(o,o,1),i.material.opacity=Math.sin(a*Math.PI)*(n.src.big?.38:.28),i.material.rotation=n.t*.2}for(const i of s.smoke.embers){const n=i.pts.geometry.attributes.position.array,a=i.src.pos;i.data.forEach((r,o)=>{r.t+=t,r.t>r.life&&(r.t=0,r.vx=(Math.random()-.5)*.6,r.vz=(Math.random()-.5)*.6),n[o*3]=a.x+r.vx*r.t+Math.sin(r.t*3+o)*.15,n[o*3+1]=a.y-1+r.t*1.6,n[o*3+2]=a.z+r.vz*r.t}),i.pts.geometry.attributes.position.needsUpdate=!0}}}function an(s,t,e,i=1){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);const a=new oc(n);return a.wrapS=a.wrapT=Ni,a.repeat.set(i,i),a.colorSpace=ke,a.anisotropy=4,a}function wg(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}let rn=null;function bg(){if(rn)return rn;const s=an(512,512,(o,l,h)=>{o.fillStyle="#2d2a20",o.fillRect(0,0,l,h);for(let c=0;c<9e3;c++){const d=30+Math.random()*40;o.fillStyle=`rgba(${d+10},${d+8},${d-5},${Math.random()*.5})`,o.fillRect(Math.random()*l,Math.random()*h,2+Math.random()*3,2+Math.random()*3)}for(let c=0;c<1400;c++){o.strokeStyle=`rgba(${40+Math.random()*30},${55+Math.random()*30},25,0.6)`;const d=Math.random()*l,u=Math.random()*h;o.beginPath(),o.moveTo(d,u),o.lineTo(d+(Math.random()-.5)*4,u-4-Math.random()*6),o.stroke()}},1),t=an(256,256,(o,l,h)=>{o.fillStyle="#4a3624",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=32){o.fillStyle=`rgb(${60+Math.random()*20},${42+Math.random()*14},${26+Math.random()*10})`,o.fillRect(0,c+1,l,30);for(let d=0;d<40;d++){o.strokeStyle="rgba(20,12,6,0.35)",o.beginPath();const u=c+Math.random()*30;o.moveTo(0,u),o.bezierCurveTo(l/3,u+3,2*l/3,u-3,l,u),o.stroke()}o.fillStyle="rgba(0,0,0,.6)",o.fillRect(0,c,l,2)}}),e=an(256,256,(o,l,h)=>{o.fillStyle="#5a564e",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=28)for(let d=c/28%2?-20:0;d<l;d+=48){const u=70+Math.random()*30;o.fillStyle=`rgb(${u},${u-4},${u-10})`,o.fillRect(d+2,c+2,44,24)}for(let c=0;c<3e3;c++)o.fillStyle=`rgba(0,0,0,${Math.random()*.15})`,o.fillRect(Math.random()*l,Math.random()*h,2,2);for(let c=0;c<40;c++)o.fillStyle=`rgba(40,60,30,${Math.random()*.3})`,o.beginPath(),o.arc(Math.random()*l,Math.random()*h,3+Math.random()*10,0,7),o.fill()}),i=an(256,256,(o,l,h)=>{o.fillStyle="#3a2a22",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=16)for(let d=c/16%2?-12:0;d<l;d+=24){const u=40+Math.random()*25;o.fillStyle=`rgb(${u+20},${u},${u-8})`,o.fillRect(d+1,c+1,22,14)}}),n=an(256,256,(o,l,h)=>{o.fillStyle="#3d3326",o.fillRect(0,0,l,h);for(let c=0;c<5e3;c++){const d=45+Math.random()*35;o.fillStyle=`rgba(${d+8},${d},${d-10},0.6)`,o.fillRect(Math.random()*l,Math.random()*h,2,2)}},1),a=an(256,256,(o,l,h)=>{o.fillStyle="#4a4740",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=64)for(let d=0;d<l;d+=64){const u=55+Math.random()*25;o.fillStyle=`rgb(${u},${u-2},${u-6})`,o.fillRect(d+2,c+2,60,60)}for(let c=0;c<2500;c++)o.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,o.fillRect(Math.random()*l,Math.random()*h,2,2)},1),r=an(256,256,(o,l,h)=>{o.fillStyle="#6d6455",o.fillRect(0,0,l,h);for(let c=0;c<6e3;c++){const d=85+Math.random()*30;o.fillStyle=`rgba(${d},${d-6},${d-16},0.35)`,o.fillRect(Math.random()*l,Math.random()*h,3,3)}for(let c=0;c<30;c++)o.fillStyle=`rgba(30,25,20,${Math.random()*.25})`,o.beginPath(),o.ellipse(Math.random()*l,Math.random()*h,10+Math.random()*30,5+Math.random()*20,Math.random()*3,0,7),o.fill()});rn={ground:new Lt({map:s,roughness:1}),wood:new Lt({map:t,roughness:.95}),stone:new Lt({map:e,roughness:.95}),roof:new Lt({map:i,roughness:.9}),dirt:new Lt({map:n,roughness:1}),flag:new Lt({map:a,roughness:.9}),plaster:new Lt({map:r,roughness:1}),dark:new Lt({color:657414,roughness:1}),trunk:new Lt({color:2826006,roughness:1}),leaves:new Lt({color:1845786,roughness:1,flatShading:!0}),metal:new Lt({color:5593180,roughness:.5,metalness:.7}),rust:new Lt({color:5978918,roughness:.8,metalness:.4}),red:new Lt({color:9050642,roughness:.6,metalness:.3}),window:new Lt({color:0,emissive:16752704,emissiveIntensity:.6}),rock:new Lt({color:4867904,roughness:1,flatShading:!0}),hay:new Lt({color:9073728,roughness:1}),candle:new Lt({color:15260864,emissive:3351057,roughness:.8}),cloth:new Lt({color:4853776,roughness:1,side:Be}),glass:new Lt({color:2241348,emissive:3364266,emissiveIntensity:.5,roughness:.3}),barkInst:new Lt({color:2826006,roughness:1})};for(const o in rn)rn[o].userData.tile=fc[o]||2;return fg(rn.ground,n),rn}const Ma=class Ma{constructor(t,e=1337){this.world=t,this.scene=new St,t.add(this.scene),this.boxes=[],this.circles=[],this.rayTargets=[],this.barrels=[],this.breakables=[],this.lights=[],this.flames=[],this.shrines=[],this.traders=[],this.treasureSpots=[],this.doors=[],this.bounds=95,this.boundsCenter=new vt(0,0),this.rand=wg(e),this.spawnPoints=[],this.points={},this.mats=bg(),this.rain=!1,this.trees=[],this.smokeSources=[],this.grassArea=null}get quality(){return Ma.quality}splatAt(t,e){return .45+.4*Math.sin(t*.11+Math.sin(e*.07)*2)*Math.cos(e*.09-t*.03)}noGrass(){return!1}isFree(t,e,i=.5){if(this.noGrass(t,e))return!1;for(const n of this.boxes)if(t>n.minX-i&&t<n.maxX+i&&e>n.minZ-i&&e<n.maxZ+i)return!1;for(const n of this.circles){const a=t-n.x,r=e-n.z,o=n.r+i*.6;if(a*a+r*r<o*o)return!1}return!0}dispose(){this.world.remove(this.scene),this.scene.traverse(t=>{(t.isMesh||t.isLine)&&t.geometry&&t.geometry.dispose(),t.isLight&&t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}setupSky({bg:t=1382946,fog:e=1909291,density:i=.02,hemiSky:n=9082538,hemiGround:a=2760726,hemi:r=1,moonColor:o=11122902,moon:l=1.4}={}){this.world.background=new It(t),this.world.fog=new Co(e,i),this.baseFog=i;const h=new P0(n,a,r);this.scene.add(h),this.hemi=h,this.hemiBase=r;const c=new I0(o,l);c.position.set(-40,60,-25),c.castShadow=!0,c.shadow.mapSize.set(2048,2048);const d=c.shadow.camera;d.left=-45,d.right=45,d.top=45,d.bottom=-45,d.near=1,d.far=200,c.shadow.bias=-8e-4,this.scene.add(c),this.scene.add(c.target),this.moon=c,this.moonBase=l}addBoxCollider(t,e,i,n){const a={minX:t,maxX:e,minZ:i,maxZ:n,active:!0};return this.boxes.push(a),a}addRotatedBoxCollider(t,e,i,n,a){const r=Math.abs(Math.cos(a)),o=Math.abs(Math.sin(a)),l=(i*r+n*o)/2,h=(i*o+n*r)/2;return this.addBoxCollider(t-l,t+l,e-h,e+h)}addPostCollider(t,e,i){const n={x:t,z:e,r:i};return this.circles.push(n),n}removeCircle(t){const e=this.circles.indexOf(t);e>=0&&this.circles.splice(e,1)}removeRayTarget(t){const e=this.rayTargets.indexOf(t);e>=0&&this.rayTargets.splice(e,1)}addBox(t,e,i,n,a,r,o,l=0,h=!0){const c=new F(new ut(n,a,r),o);return c.position.set(t,e,i),c.rotation.y=l,c.castShadow=!0,c.receiveShadow=!0,this.scene.add(c),this.rayTargets.push(c),h&&(c.userData.collider=this.addRotatedBoxCollider(t,i,n,r,l)),c}addGroundPlane(t,e,i=80,n=85){const a=new ri(t,t,i,i),r=a.attributes.position;for(let d=0;d<r.count;d++){const u=r.getX(d),f=r.getY(d),g=Math.hypot(u,f),v=Math.max(0,g-n)*.35,m=Math.min(v,18);r.setZ(d,Math.min(v*v,320)*.08+Math.sin(u*.15)*Math.cos(f*.13)*(.15+m*.5)+Math.sin(u*.043+f*.031)*m*.35)}a.computeVertexNormals();const o=fc.ground,l=a.attributes.uv,h=new Float32Array(r.count);for(let d=0;d<r.count;d++){const u=r.getX(d),f=r.getY(d);l.setXY(d,u/o,f/o),h[d]=Math.max(0,Math.min(1,this.splatAt(u,-f)))}a.setAttribute("aSplat",new Ie(h,1));const c=new F(a,e);return c.rotation.x=-Math.PI/2,c.receiveShadow=!0,this.scene.add(c),this.ground=c,c}addHouse(t,e,i,n,a,r={}){const o=new St;o.position.set(t,0,e),o.rotation.y=a;const l=r.h||4.2,h=new F(new ut(i,l,n),r.mat||(this.rand()<.5?this.mats.stone:this.rand()<.5?this.mats.wood:this.mats.plaster));if(h.position.y=l/2,h.castShadow=h.receiveShadow=!0,o.add(h),this.rayTargets.push(h),h.material===this.mats.plaster){for(const m of[-i/2+.1,i/2-.1]){const p=new F(new ut(.2,l,.2),this.mats.trunk);p.position.set(m,l/2,n/2+.02),o.add(p)}const v=new F(new ut(i,.2,.2),this.mats.trunk);v.position.set(0,l*.55,n/2+.02),o.add(v)}const c=new Dt(.01,Math.max(i,n)/2*1.05,2.6,4,1),d=new F(c,this.mats.roof);d.rotation.y=Math.PI/4,d.scale.set(i/Math.max(i,n)*1.1,1,n/Math.max(i,n)*1.1),d.position.y=l+1.3,d.castShadow=!0,o.add(d),this.rayTargets.push(d);const u=new F(new ut(1.3,2.4,.1),this.mats.dark);u.position.set(0,1.2,n/2+.03),o.add(u);const f=this.rand()<.45;for(const v of[-i/3,i/3]){const m=new F(new ut(.9,.9,.1),f?this.mats.window:this.mats.dark);m.position.set(v,2.6,n/2+.03),o.add(m);const p=new F(new ut(1.2,.15,.08),this.mats.wood);p.position.set(v,2.6,n/2+.1),p.rotation.z=.5+this.rand()*.3,o.add(p)}const g=new F(new ut(.8,2.5,.8),this.mats.stone);g.position.set(i/4,l+1.6,-n/5),g.castShadow=!0,o.add(g);{const v=new E(i/4,l+2.9,-n/5).applyAxisAngle(new E(0,1,0),a).add(new E(t,0,e));this.rand()<.7&&this.smokeSources.push({pos:v})}if(this.rand()<.4){const v=new F(new ri(.8,1.2),this.mats.cloth);v.position.set(i/2-.6,2.6,n/2+.12),o.add(v)}return this.scene.add(o),this.addRotatedBoxCollider(t,e,i,n,a),o}addPost(t,e,i,n){const a=new F(new Dt(n*.8,n,i,6),this.mats.wood);a.position.set(t,i/2,e),a.rotation.y=this.rand()*3,a.rotation.z=(this.rand()-.5)*.08,a.castShadow=!0,this.scene.add(a),this.rayTargets.push(a);const r=new F(new Me(n*.8,.6,6),this.mats.wood);r.position.set(t,i+.3,e),this.scene.add(r),this.circles.push({x:t,z:e,r:n+.25})}addFence(t,e,i,n){const a=new St;a.position.set(t,0,e),a.rotation.y=n;for(let r=0;r<=i;r+=2.5){const o=new F(new ut(.2,1.4,.2),this.mats.wood);o.position.set(r-i/2,.7,0),o.castShadow=!0,a.add(o)}[.5,1.1].forEach(r=>{const o=new F(new ut(i,.12,.08),this.mats.wood);o.position.y=r,o.rotation.z=(this.rand()-.5)*.05,o.castShadow=!0,a.add(o),this.rayTargets.push(o)}),this.scene.add(a),this.addRotatedBoxCollider(t,e,i,.35,n)}addTree(t,e,i,n){this.trees.push({x:t,z:e,s:i,rot:this.rand()*6.28,dead:this.rand()<.22}),n&&this.circles.push({x:t,z:e,r:.45*i})}addRock(t,e,i){const n=new F(new Ra(i,0),this.mats.rock);n.position.set(t,i*.4,e),n.rotation.set(this.rand()*3,this.rand()*3,0),n.scale.y=.6,n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.rayTargets.push(n),this.circles.push({x:t,z:e,r:i*.9})}addCrate(t,e,i="random",n=0){const r=new F(new ut(.95,.95,.95),this.mats.wood);r.position.set(t,n+.95/2,e),r.rotation.y=this.rand()*.6,r.castShadow=r.receiveShadow=!0;const o=new F(new ut(.95*1.02,.1,.06),this.mats.trunk);o.rotation.z=.78,o.position.z=.95/2+.01,r.add(o);const l=o.clone();l.position.z=-.95/2-.01,r.add(l),this.scene.add(r),this.rayTargets.push(r);const h=n===0?{x:t,z:e,r:.6}:null;r.userData.dynamic=!0,h&&this.circles.push(h);const c={mesh:r,col:h,loot:i,alive:!0};return r.userData.breakable=c,this.breakables.push(c),c}addCrateStack(t,e){const i=1+Math.floor(this.rand()*3);for(let n=0;n<i;n++)n===2?this.addCrate(t+.5,e,"random",.95):this.addCrate(t+n*1.1,e,"random")}addBarrel(t,e,i){const n=new F(new Dt(.5,.5,1.2,12),i?this.mats.red:this.mats.rust);n.position.set(t,.6,e),n.castShadow=!0,n.receiveShadow=!0,this.scene.add(n),this.rayTargets.push(n);const a={x:t,z:e,r:.7};if(n.userData.dynamic=!0,this.circles.push(a),i){const r=new F(new Zi(.51,.04,4,16),this.mats.metal);r.rotation.x=Math.PI/2,r.position.y=.3,n.add(r);const o=new F(new ri(.4,.4),new ce({color:15777824}));o.position.set(0,.1,.51),n.add(o),n.userData.barrel={mesh:n,col:a,alive:!0},this.barrels.push(n.userData.barrel)}return n}addWell(t,e){const i=new St;i.position.set(t,0,e);const n=this.mats.stone.clone();n.side=Be;const a=new F(new Dt(1.3,1.4,1,14,1,!0),n);a.position.y=.5,a.castShadow=!0,i.add(a);const r=new F(new gn(1.25,14),this.mats.dark);r.rotation.x=-Math.PI/2,r.position.y=.4,i.add(r),[-1.2,1.2].forEach(l=>{const h=new F(new ut(.2,2.6,.2),this.mats.wood);h.position.set(l,1.3,0),h.castShadow=!0,i.add(h)});const o=new F(new Me(1.9,1,4),this.mats.roof);o.position.y=3,o.rotation.y=Math.PI/4,o.castShadow=!0,i.add(o),this.scene.add(i),this.rayTargets.push(a),this.circles.push({x:t,z:e,r:1.6})}addTorch(t,e,i=2.6,n=!0){const a=new F(new Dt(.08,.1,i,6),this.mats.trunk);a.position.set(t,i/2,e),a.castShadow=!0,this.scene.add(a);const r=new F(new Me(.18,.5,6),new ce({color:16752704,blending:ti,transparent:!0,depthWrite:!1}));r.position.set(t,i+.25,e),this.scene.add(r),this.flames.push(r),n&&this.addFlickerLight(t,i+.4,e,16751168,2,14,!1),this.circles.push({x:t,z:e,r:.3})}addFlickerLight(t,e,i,n,a,r,o){const l=new bs(n,a,r,1.6);return l.position.set(t,e,i),o&&(l.castShadow=!0,l.shadow.mapSize.set(512,512),l.shadow.bias=-.004),this.scene.add(l),this.lights.push({l,base:a,seed:Math.random()*100}),l}addBonfire(t,e){const i=new St;i.position.set(t,0,e);for(let r=0;r<7;r++){const o=new F(new Dt(.15,.18,2.2,6),this.mats.trunk);o.rotation.z=Math.PI/2.6,o.rotation.y=r/7*Math.PI*2,o.position.y=.6,i.add(o)}const n=new F(new Zi(1.4,.3,6,14),this.mats.rock);n.rotation.x=Math.PI/2,n.position.y=.15,i.add(n);const a=new ce({color:16742938,transparent:!0,opacity:.85,blending:ti,depthWrite:!1});for(let r=0;r<6;r++){const o=new F(new Me(.35+Math.random()*.2,1.4+Math.random(),6),a);o.position.set((Math.random()-.5)*.7,1.1,(Math.random()-.5)*.7),i.add(o),this.flames.push(o)}return this.scene.add(i),this.circles.push({x:t,z:e,r:1.8}),this.addFlickerLight(t,2.4,e,16742954,3.5,22,!0),i}addShrine(t,e,i=0,n="shrine"){const a=new St;a.position.set(t,0,e),a.rotation.y=i;const r=new F(new ut(1,1.1,.6),this.mats.stone);r.position.y=.55,r.castShadow=!0,a.add(r);const o=new F(new ut(.9,.9,.55),this.mats.stone);o.position.y=1.55,a.add(o);const l=new F(new ut(.6,.6,.1),this.mats.dark);l.position.set(0,1.55,.25),a.add(l);const h=new F(new Me(.75,.5,4),this.mats.roof);h.position.y=2.25,h.rotation.y=Math.PI/4,a.add(h);for(let d=-1;d<=1;d++){const u=new F(new Dt(.035,.035,.18+Math.abs(d)*-.05+.05,6),this.mats.candle);u.position.set(d*.15,1.18,.3),a.add(u);const f=new F(new Te(.03,6,6),new ce({color:16765056}));f.position.set(d*.15,1.3,.3),a.add(f),this.flames.push(f)}this.scene.add(a),this.addRotatedBoxCollider(t,e,1,.6,i);const c={id:n,pos:new E(t+Math.sin(i)*1.2,0,e+Math.cos(i)*1.2),group:a};return this.shrines.push(c),c}addTraderStall(t,e,i=0,n="trader"){const a=new St;a.position.set(t,0,e),a.rotation.y=i;const r=new F(new ut(2.2,.9,.8),this.mats.wood);r.position.set(0,.45,.9),r.castShadow=!0,a.add(r);const o=new F(new ut(2.25,.02,.85),this.mats.cloth);o.position.set(0,.91,.9),a.add(o);for(const u of[-1.3,1.3]){const f=new F(new ut(.12,2.6,.12),this.mats.trunk);f.position.set(u,1.3,.5),f.castShadow=!0,a.add(f)}const l=new F(new ut(3,.06,1.8),this.mats.cloth);l.position.set(0,2.6,.4),l.rotation.x=-.2,l.castShadow=!0,a.add(l);for(let u=0;u<4;u++){const f=new F(new ut(.25,.15,.2),u%2?this.mats.metal:this.mats.rust);f.position.set(-.7+u*.45,.98,.85),a.add(f)}const h=new F(new ut(.18,.25,.18),new ce({color:10473727}));h.position.set(1.25,2.2,.6),a.add(h),this.scene.add(a);const c=new E(0,0,.9).applyAxisAngle(new E(0,1,0),i).add(new E(t,0,e));this.addRotatedBoxCollider(c.x,c.z,2.4,.9,i);const d={id:n,pos:new E(t,0,e),rot:i,interact:new E(0,0,2.2).applyAxisAngle(new E(0,1,0),i).add(new E(t,0,e))};return this.traders.push(d),d}addTreasure(t,e,i,n){this.treasureSpots.push({pos:new E(t,e,i),id:n})}finalize(){this.scene.updateMatrixWorld(!0);const t=new Set(this.flames),e=new Map,i=[],n=o=>{for(let l=o;l&&l!==this.scene;l=l.parent)if(l.userData.dynamic)return!0;return!1};this.scene.traverse(o=>{if(!o.isMesh||t.has(o)||n(o)||o.material.transparent||Array.isArray(o.material)||o===this.ground)return;const l=o.material.uuid+(o.castShadow?"s":"n");let h=e.get(l);h||(h={mat:o.material,cast:o.castShadow,geos:[]},e.set(l,h));let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();c.applyMatrix4(o.matrixWorld);for(const d of Object.keys(c.attributes))["position","normal","uv"].includes(d)||c.deleteAttribute(d);pg(c,o.material.userData.tile||2),h.geos.push(c),i.push(o)});for(const o of i)o.parent.remove(o);const a=[];this.scene.traverse(o=>{o.isGroup&&o!==this.scene&&o.children.length===0&&a.push(o)});for(const o of a)o.parent&&o.parent.remove(o);let r=0;for(const o of e.values()){const l=xa(o.geos,!1);if(o.geos.forEach(c=>c.dispose()),!l)continue;const h=new F(l,o.mat);h.castShadow=o.cast,h.receiveShadow=!0,h.matrixAutoUpdate=!1,this.scene.add(h),r++}this.batchStats={merged:i.length,drawCalls:r},this.buildAtmosphere()}buildAtmosphere(){const t=this.quality;xg(this,this.trees,this.mats),this.grassArea&&_g(this,t==="high"?26e3:t==="medium"?11e3:0,this.grassArea,(e,i)=>this.isFree(e,i)),this.grassArea&&t!=="low"&&Mg(this,t==="high"?34:16,this.grassArea),t!=="low"&&yg(this,this.smokeSources)}update(t,e){Sg(this,t,e);for(const i of this.lights)i.l.intensity=i.base*(.8+.2*Math.sin(e*9+i.seed)*Math.sin(e*13.7+i.seed*2)+Math.random()*.08);for(const i of this.flames)i.scale.y=.8+Math.random()*.45,i.rotation.y+=t*2;for(const i of this.doors)i.opening&&i.open<1&&(i.open=Math.min(1,i.open+t*(i.speed||.25)),i.apply(i.open),i.open>.6&&i.collider&&(i.collider.active=!1))}collide(t,e){for(const i of this.boxes){if(!i.active)continue;const n=Math.max(i.minX,Math.min(t.x,i.maxX)),a=Math.max(i.minZ,Math.min(t.z,i.maxZ)),r=t.x-n,o=t.z-a,l=r*r+o*o;if(l<e*e)if(l>1e-8){const h=Math.sqrt(l);t.x=n+r/h*e,t.z=a+o/h*e}else{const h=t.x-i.minX,c=i.maxX-t.x,d=t.z-i.minZ,u=i.maxZ-t.z,f=Math.min(h,c,d,u);f===h?t.x=i.minX-e:f===c?t.x=i.maxX+e:f===d?t.z=i.minZ-e:t.z=i.maxZ+e}}for(const i of this.circles){const n=t.x-i.x,a=t.z-i.z,r=e+i.r,o=n*n+a*a;if(o<r*r&&o>1e-8){const l=Math.sqrt(o);t.x=i.x+n/l*r,t.z=i.z+a/l*r}}return this.clampBounds(t),t}clampBounds(t){const e=this.boundsCenter.x,i=this.boundsCenter.y,n=t.x-e,a=t.z-i,r=Math.hypot(n,a),o=this.bounds-9;r>o&&(t.x=e+n*o/r,t.z=i+a*o/r)}blocked(t,e,i,n){for(const a of this.boxes)if(a.active&&Eg(t,e,i,n,a))return!0;return!1}};Wo(Ma,"quality","high");let Ss=Ma;function Eg(s,t,e,i,n){let a=0,r=1;const o=e-s,l=i-t,h=[-o,o,-l,l],c=[s-n.minX,n.maxX-s,t-n.minZ,n.maxZ-t];for(let d=0;d<4;d++)if(h[d]===0){if(c[d]<0)return!1}else{const u=c[d]/h[d];if(h[d]<0){if(u>r)return!1;u>a&&(a=u)}else{if(u<a)return!1;u<r&&(r=u)}}return!0}const oe=s=>document.getElementById(s);class Tg{constructor(){this.el={hud:oe("hud"),cross:oe("crosshair"),obj:oe("objective-text"),timer:oe("timer"),bossBar:oe("boss-bar"),bossName:oe("boss-name"),bossFill:oe("boss-fill"),ecg:oe("ecg-line"),htext:oe("health-text"),wname:oe("weapon-name"),mag:oe("ammo-mag"),res:oe("ammo-res"),gren:oe("inv-grenade"),herb:oe("inv-herb"),money:oe("hud-money"),prompt:oe("prompt"),toast:oe("toast"),hit:oe("hitmarker"),mini:oe("minimap"),qte:oe("qte"),qteText:oe("qte-text"),qteBar:oe("qte-bar"),scope:oe("scope"),card:oe("chapter-card"),cardT:oe("card-title"),cardS:oe("card-sub"),dmgDir:oe("dmg-dir"),saveMsg:oe("save-msg")},this.ecgT=0,this.toastT=0,this.hitT=0,this.cardT=0,this.dirT=0,this.miniCtx=this.el.mini.getContext("2d")}show(t){this.el.hud.classList.toggle("hidden",!t)}objective(t){this._obj!==t&&(this._obj=t,this.el.obj.textContent=t,this.el.obj.parentElement.classList.remove("flash"),this.el.obj.offsetWidth,this.el.obj.parentElement.classList.add("flash"))}toast(t,e=2.5){this.el.toast.textContent=t,this.el.toast.classList.add("show"),this.toastT=e}prompt(t){t?(this.el.prompt.textContent=t,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")}hitmarker(t){this.el.hit.classList.toggle("head",t),this.el.hit.style.opacity=1,this.hitT=.15}timer(t){t==null?this.el.timer.classList.add("hidden"):(this.el.timer.classList.remove("hidden"),this.el.timer.textContent=`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`)}boss(t,e){t==null?this.el.bossBar.classList.add("hidden"):(this.el.bossBar.classList.remove("hidden"),e&&(this.el.bossName.textContent=e),this.el.bossFill.style.width=`${Math.max(0,t)*100}%`)}qte(t,e){if(t==null){this.el.qte.classList.add("hidden");return}this.el.qte.classList.remove("hidden"),this.el.qteText.textContent=t,this.el.qteBar.style.width=`${e*100}%`}chapterCard(t,e,i=4){this.el.cardT.textContent=t,this.el.cardS.textContent=e,this.el.card.classList.add("show"),this.cardT=i}damageFrom(t){this.el.dmgDir.style.transform=`translate(-50%,-50%) rotate(${t}rad)`,this.el.dmgDir.style.opacity=1,this.dirT=.8}saved(){this.el.saveMsg.classList.add("show"),setTimeout(()=>this.el.saveMsg.classList.remove("show"),1800)}update(t,e){const i=e.player,n=e.weapons,a=i.health/i.maxHealth,r=a>.6?"#6f6":a>.3?"#fc4":"#f44",o=a>.6?"FINE":a>.3?"CAUTION":"DANGER";this.el.htext.textContent=o,this.el.htext.style.color=r,this.el.ecg.style.stroke=r,this.ecgT+=t*(a>.3?1:1.8);const l=[];for(let u=0;u<=60;u++){const f=(u/60+this.ecgT*.6)%1;let g=15;f>.45&&f<.48?g=15-12*(a+.2):f>=.48&&f<.51?g=23:f>.6&&f<.66&&(g=12),l.push(`${u*2},${g}`)}this.el.ecg.setAttribute("points",l.join(" "));const h=n.currentItem;this.el.wname.textContent=(h?te[h.id].name:"")+(n.reloading>0?" · 装填中":""),this.el.mag.textContent=n.mag,this.el.res.textContent=n.reserve,this.el.money.textContent=`◈ ${e.money.toLocaleString()}`;const c=e.grenadeId&&e.inv.count(e.grenadeId)?e.grenadeId:e.inv.has("flash")?"flash":e.inv.has("frag")?"frag":null;this.el.gren.textContent=c?`${c==="flash"?"✸ 闪爆":"✹ 手雷"} ×${e.inv.count(c)}`:"✸ —";const d=e.inv.items.filter(u=>te[u.id].type==="heal").length;this.el.herb.textContent=`✚ ×${d}`,this.el.cross.classList.toggle("aim",i.aimBlend>.5),this.el.scope.classList.toggle("hidden",!i.scoped),this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el.toast.classList.remove("show")),this.hitT>0&&(this.hitT-=t,this.hitT<=0&&(this.el.hit.style.opacity=0)),this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.el.card.classList.remove("show")),this.dirT>0&&(this.dirT-=t,this.el.dmgDir.style.opacity=Math.max(0,this.dirT/.8)),this.drawMinimap(e)}drawMinimap(t){const e=this.miniCtx,i=160,n=1.6,a=t.player;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(i/2,i/2,i/2-1,0,Math.PI*2),e.clip(),e.translate(i/2,i/2),e.rotate(a.yaw-Math.PI),e.translate(-a.pos.x*n,-a.pos.z*n),e.fillStyle="rgba(180,160,120,0.35)";for(const o of t.level.boxes)o.active&&e.fillRect(o.minX*n,o.minZ*n,(o.maxX-o.minX)*n,(o.maxZ-o.minZ)*n);const r=t.objectiveTarget;r&&(e.fillStyle="#ffd060",e.beginPath(),e.arc(r.x*n,r.z*n,4,0,Math.PI*2),e.fill()),e.fillStyle="#8ec4ff";for(const o of t.level.traders)e.fillRect(o.pos.x*n-3,o.pos.z*n-3,6,6);e.fillStyle="#ffcf80";for(const o of t.level.shrines)e.beginPath(),e.arc(o.pos.x*n,o.pos.z*n,2.5,0,7),e.fill();for(const o of t.enemies)o.dead||(e.fillStyle=o.boss?"#ff2020":"rgba(255,80,60,0.9)",e.beginPath(),e.arc(o.pos.x*n,o.pos.z*n,o.boss?4:2.5,0,Math.PI*2),e.fill());e.restore(),e.fillStyle="#9ef",e.beginPath(),e.moveTo(i/2,i/2-6),e.lineTo(i/2-4,i/2+4),e.lineTo(i/2+4,i/2+4),e.fill()}}const _r=new Map;function vc(s,t,e,i=44){const n=`${s}:${t}x${e}`;if(_r.has(n))return _r.get(n);const a=t*i,r=e*i,o=document.createElement("canvas");o.width=a,o.height=r;const l=o.getContext("2d"),h=e>t&&["handgun","shotgun","rifle","magnum","ammo_hg","ammo_sg","ammo_rf","ammo_mg"].includes(s);h&&(l.translate(a,0),l.rotate(Math.PI/2));const c=h?r:a,d=h?a:r;l.lineJoin="round";const u="#2a2c30",f="#6a6e74",g="#6a4426",v=(p,x,y,_,L,T)=>{l.beginPath(),l.roundRect(p,x,y,_,L),l.fillStyle=T,l.fill()};switch(s){case"handgun":v(c*.1,d*.3,c*.75,d*.18,3,u),v(c*.1,d*.3,c*.75,3,1,f),l.fillStyle=u,l.beginPath(),l.moveTo(c*.15,d*.45),l.lineTo(c*.36,d*.45),l.lineTo(c*.3,d*.85),l.lineTo(c*.12,d*.85),l.fill();break;case"magnum":v(c*.3,d*.33,c*.6,d*.12,2,u),v(c*.22,d*.28,c*.22,d*.24,4,"#3a3c40"),l.fillStyle=g,l.beginPath(),l.moveTo(c*.12,d*.45),l.lineTo(c*.3,d*.45),l.lineTo(c*.26,d*.88),l.lineTo(c*.06,d*.84),l.fill();break;case"shotgun":v(c*.32,d*.32,c*.64,d*.12,2,u),v(c*.5,d*.44,c*.2,d*.12,2,g),l.fillStyle=g,l.beginPath(),l.moveTo(c*.04,d*.42),l.lineTo(c*.34,d*.32),l.lineTo(c*.34,d*.5),l.lineTo(c*.06,d*.72),l.fill();break;case"rifle":v(c*.35,d*.38,c*.62,d*.08,2,u),v(c*.25,d*.38,c*.32,d*.16,3,g),v(c*.3,d*.18,c*.25,d*.12,4,u),l.fillStyle=g,l.beginPath(),l.moveTo(c*.03,d*.45),l.lineTo(c*.27,d*.4),l.lineTo(c*.27,d*.56),l.lineTo(c*.05,d*.75),l.fill();break;case"ammo_hg":case"ammo_sg":case"ammo_rf":case"ammo_mg":{const p={ammo_hg:"#8a7a3a",ammo_sg:"#8a2a1a",ammo_rf:"#4a5a3a",ammo_mg:"#3a3a5a"}[s];v(c*.08,d*.15,c*.84,d*.7,4,p),l.fillStyle="#d8c070";for(let x=0;x<4;x++)l.fillRect(c*(.16+x*.18),d*.28,c*.1,d*.44);break}case"herb":case"herb2":case"herbmix":case"shroom":{v(c*.2,d*.62,c*.6,d*.3,4,"#6a4a30");const p=s==="shroom"?null:"#3f8a34";if(p){l.fillStyle=p;for(let x=0;x<(s==="herb"?3:5);x++)l.beginPath(),l.ellipse(c*(.3+x*.1),d*(.42-x%2*.1),c*.1,d*.16,(x-2)*.4,0,7),l.fill()}(s==="shroom"||s==="herbmix")&&(l.fillStyle="#c02a1a",l.beginPath(),l.ellipse(c*.55,d*.36,c*.28,d*.12,0,Math.PI,0),l.fill(),l.fillStyle="#e8d8c0",l.fillRect(c*.5,d*.36,c*.1,d*.26));break}case"spray":v(c*.3,d*.2,c*.4,d*.72,6,"#d8d8d0"),v(c*.3,d*.45,c*.4,d*.12,2,"#2a8a3a"),v(c*.4,d*.08,c*.2,d*.12,2,"#555");break;case"flash":case"frag":{l.fillStyle=s==="flash"?"#c8c8c0":"#4a5a3a",l.beginPath(),l.ellipse(c*.5,d*.58,c*.3,d*.28,0,0,7),l.fill(),v(c*.4,d*.18,c*.2,d*.16,2,"#555"),l.strokeStyle="#999",l.lineWidth=2,l.beginPath(),l.arc(c*.66,d*.24,c*.08,0,7),l.stroke();break}case"egg":l.fillStyle="#efe6d0",l.beginPath(),l.ellipse(c*.5,d*.55,c*.25,d*.32,0,0,7),l.fill();break;default:v(c*.2,d*.2,c*.6,d*.6,6,"#777")}const m=o.toDataURL();return _r.set(n,m),m}const be=44,Ag=[[["herb","herb"],"herb2"],[["herb","shroom"],"herbmix"],[["herb2","shroom"],"herbmix"]];class Cg{constructor(t){this.game=t,this.root=document.getElementById("case"),this.gridEl=document.getElementById("case-grid"),this.infoEl=document.getElementById("case-info"),this.keyEl=document.getElementById("case-keys"),this.btns=document.getElementById("case-btns"),this.sel=null,this.combineFrom=null,this.drag=null,addEventListener("mousemove",e=>this.onMove(e)),addEventListener("mouseup",e=>this.onUp(e)),addEventListener("keydown",e=>{this.isOpen()&&e.code==="KeyR"&&this.drag&&(this.drag.rot=!this.drag.rot,this.updateGhost(e))})}isOpen(){return!this.root.classList.contains("hidden")}open(){this.root.classList.remove("hidden"),this.sel=null,this.combineFrom=null,this.render()}close(){this.root.classList.add("hidden"),this.drag=null}render(){const t=this.game.inv,e=this.gridEl;e.innerHTML="",e.style.width=`${t.w*be}px`,e.style.height=`${t.h*be}px`,e.style.backgroundSize=`${be}px ${be}px`;const i=this.game.weapons.currentItem;for(const o of t.items){const[l,h]=t.dims(o),c=te[o.id],d=document.createElement("div");d.className="case-item"+(o===this.sel?" sel":"")+(o===i?" eq":"")+(this.combineFrom&&o!==this.combineFrom?" combinable":""),d.style.left=`${o.x*be}px`,d.style.top=`${o.y*be}px`,d.style.width=`${l*be-2}px`,d.style.height=`${h*be-2}px`,d.style.backgroundImage=`url(${vc(o.id,l,h,be)})`;let u="";if(c.stack?u=`${o.count}`:c.type==="weapon"&&(u=`${o.mag}`),u){const f=document.createElement("span");f.className="cnt",f.textContent=u,d.appendChild(f)}if(o===i){const f=document.createElement("span");f.className="eqtag",f.textContent="E",d.appendChild(f)}d.onmousedown=f=>{f.preventDefault(),this.onDown(f,o)},e.appendChild(d)}this.renderInfo();const n=this.game,a=Object.keys(n.keyItems).filter(o=>n.keyItems[o]).map(o=>`<div class="key">◆ ${Uo[o].name}</div>`).join("")||'<div class="dim">（无）</div>',r=n.treasures.map(o=>`<div class="tre">✦ ${un[o].name} <span class="dim">${un[o].value}</span></div>`).join("")||'<div class="dim">（无）</div>';this.keyEl.innerHTML=`<div class="money">◈ ${n.money.toLocaleString()}</div><h4>关键道具</h4>${a}<h4>宝物</h4>${r}`}renderInfo(){const t=this.sel,e=this.btns;if(e.innerHTML="",!t){this.infoEl.innerHTML='<div class="dim">左键选择物品，拖动来整理（拖动时按 R 旋转）。<br/>Tab / Esc 关闭。</div>';return}const i=te[t.id];let n="";if(i.type==="weapon"){const r=qi[i.weapon],o=t.upg;n=`<div class="stats">威力 ${r.damage[o.damage]}　弹匣 ${r.mag[o.mag]}<br/>射速 ${r.rate[o.rate]}s　换弹 ${r.reload[o.reload]}s</div>`}this.infoEl.innerHTML=`<div class="name">${i.name}${i.stack?" ×"+t.count:""}</div><div class="desc">${i.desc||""}</div>${n}`;const a=(r,o)=>{const l=document.createElement("button");l.textContent=r,l.onclick=o,e.appendChild(l)};i.type==="weapon"&&a("装备",()=>{this.game.weapons.equip(t),this.render()}),i.type==="heal"&&a("使用",()=>{this.game.useHeal(t),this.sel=null,this.render()}),i.type==="throw"&&a(this.game.grenadeId===t.id?"已设为投掷物":"设为投掷物 (G)",()=>{this.game.grenadeId=t.id,this.render()}),["heal","mix"].includes(i.type)&&["herb","herb2","shroom"].includes(t.id)&&a("组合",()=>{this.combineFrom=t,this.infoEl.innerHTML+='<div class="hint">选择另一个草药进行组合</div>',this.render()}),a("旋转",()=>{const r=!t.rot;this.game.inv.fits(t.id,r,t.x,t.y,t)?(t.rot=r,this.render()):this.flash("空间不足")}),(i.type!=="weapon"||this.game.inv.weapons().length>1)&&a("丢弃",()=>{confirm(`丢弃 ${i.name}？`)&&(this.game.weapons.currentItem===t&&this.game.weapons.equip(this.game.inv.weapons().find(r=>r!==t)),this.game.inv.remove(t),this.sel=null,this.render())})}flash(t){this.infoEl.insertAdjacentHTML("beforeend",`<div class="hint">${t}</div>`)}tryCombine(t,e){const i=[t.id,e.id];for(const[n,a]of Ag)if(n[0]===i[0]&&n[1]===i[1]||n[0]===i[1]&&n[1]===i[0]){const r=this.game.inv;r.remove(t),r.remove(e);const o=r.make(a),l=r.findSpot(a);return l&&(Object.assign(o,l),r.items.push(o)),this.sel=o,this.game.audio.pickup(),!0}return!1}onDown(t,e){if(this.combineFrom){const n=this.combineFrom;this.combineFrom=null,e!==n&&!this.tryCombine(n,e)&&this.flash("无法组合"),this.render();return}this.sel=e;const i=this.gridEl.getBoundingClientRect();this.drag={it:e,rot:e.rot,startX:t.clientX,startY:t.clientY,offX:t.clientX-i.left-e.x*be,offY:t.clientY-i.top-e.y*be,moved:!1},this.render()}onMove(t){!this.drag||!this.isOpen()||(Math.abs(t.clientX-this.drag.startX)+Math.abs(t.clientY-this.drag.startY)>6&&(this.drag.moved=!0),this.drag.moved&&this.updateGhost(t))}cellAt(t){const e=this.gridEl.getBoundingClientRect();return{x:Math.round((t.clientX-e.left-this.drag.offX)/be),y:Math.round((t.clientY-e.top-this.drag.offY)/be)}}updateGhost(t){let e=document.getElementById("case-ghost");e||(e=document.createElement("div"),e.id="case-ghost",this.gridEl.appendChild(e));const i=te[this.drag.it.id],n=this.drag.rot?i.h:i.w,a=this.drag.rot?i.w:i.h,r=this.cellAt(t),o=this.game.inv.fits(this.drag.it.id,this.drag.rot,r.x,r.y,this.drag.it);e.style.left=`${r.x*be}px`,e.style.top=`${r.y*be}px`,e.style.width=`${n*be-2}px`,e.style.height=`${a*be-2}px`,e.className=o?"ok":"bad"}onUp(t){if(!this.drag)return;const e=this.drag;if(this.drag=null,e.moved){const i=this.gridEl.getBoundingClientRect(),n={x:Math.round((t.clientX-i.left-e.offX)/be),y:Math.round((t.clientY-i.top-e.offY)/be)};this.game.inv.fits(e.it.id,e.rot,n.x,n.y,e.it)&&(e.it.x=n.x,e.it.y=n.y,e.it.rot=e.rot)}this.render()}}const Gn=s=>s[Math.floor(Math.random()*s.length)];class Rg{constructor(t){this.game=t,this.root=document.getElementById("shop"),this.body=document.getElementById("shop-body"),this.lineEl=document.getElementById("shop-line"),this.moneyEl=document.getElementById("shop-money"),this.tab="buy",document.querySelectorAll("#shop-tabs button").forEach(e=>{e.onclick=()=>{this.tab=e.dataset.tab,this.render()}}),document.getElementById("shop-close").onclick=()=>this.game.closeShop()}isOpen(){return!this.root.classList.contains("hidden")}open(){this.root.classList.remove("hidden"),this.tab="buy",this.say(Gn(Vn.greet)),this.render()}close(){this.root.classList.add("hidden")}say(t){this.lineEl.textContent=`「${t}」`}render(){const t=this.game;this.moneyEl.textContent=`◈ ${t.money.toLocaleString()}`,document.querySelectorAll("#shop-tabs button").forEach(n=>n.classList.toggle("active",n.dataset.tab===this.tab));const e=[],i=(n,a,r,o,l,h,c=!1)=>{e.push({icon:n,name:a,sub:r,price:o,btn:l,fn:h,disabled:c})};if(this.tab==="buy")for(const n of ah[t.chapterNum]||ah[1]){if(qn[n]){const l=qn[n],h=qn[t.inv.caseId].w>=l.w;i(null,l.name,`${l.w} × ${l.h} 格`,l.price,h?"已拥有":"购买",()=>this.buyCase(n),h);continue}const a=te[n],o=a.type==="weapon"&&t.inv.weapons().some(l=>l.id===n);i(n,a.name,a.desc,a.price,o?"已拥有":"购买",()=>this.buy(n),o)}else if(this.tab==="sell"){for(const n of t.inv.items){const a=te[n.id];if(!a.sell||a.type==="weapon"&&t.inv.weapons().length<=1)continue;const r=this.sellValue(n);i(n.id,a.name+(a.stack?" ×"+n.count:""),a.type==="weapon"?"改造越多，售价越高":"",r,"出售",()=>this.sell(n))}t.treasures.forEach((n,a)=>i(null,"✦ "+un[n].name,"宝物",un[n].value,"出售",()=>this.sellTreasure(a))),e.length||e.push({empty:"没有可以出售的东西。"})}else if(this.tab==="upgrade")for(const n of t.inv.weapons()){const a=te[n.id],r=qi[a.weapon];e.push({header:a.name});for(const o of["damage","mag","rate","reload"]){const l=n.upg[o],h=r[o].length-1,c=r[o][l],d=l<h?r[o][l+1]:null,u=l<h?r.costs[o][l]:null,f="■".repeat(l+1)+"□".repeat(h-l);i(null,`${z0[o]}　${f}`,d!=null?`${c} → ${d}`:`${c}（满级）`,u,d!=null?"改造":"满级",()=>this.upgrade(n,o),d==null)}}this.body.innerHTML="";for(const n of e){if(n.header){const l=document.createElement("div");l.className="shop-h",l.textContent=n.header,this.body.appendChild(l);continue}if(n.empty){const l=document.createElement("div");l.className="dim",l.textContent=n.empty,this.body.appendChild(l);continue}const a=document.createElement("div");a.className="shop-row";const r=n.icon?`<div class="ic" style="background-image:url(${vc(n.icon,Math.min(te[n.icon].w,4),Math.min(te[n.icon].h,2),26)})"></div>`:'<div class="ic"></div>';a.innerHTML=`${r}<div class="nm">${n.name}<div class="sub">${n.sub||""}</div></div><div class="pr">${n.price!=null?"◈ "+n.price.toLocaleString():""}</div>`;const o=document.createElement("button");o.textContent=n.btn,o.disabled=n.disabled,o.onclick=n.fn,a.appendChild(o),this.body.appendChild(a)}}pay(t){return this.game.money<t?(this.say(Gn(Vn.poor)),this.game.audio.dryFire(),!1):(this.game.money-=t,this.game.audio.cash(),!0)}buy(t){const e=te[t],i=this.game;if(!i.inv.canAdd(t)){this.say("你的箱子装不下了。先整理一下，或者买个大点的箱子。");return}if(this.pay(e.price)){if(i.inv.add(t,1),e.type==="weapon"){const n=i.inv.items.find(r=>r.id===t),a=qi[e.weapon].ammo;i.inv.add(a,{ammo_sg:6,ammo_rf:5,ammo_mg:4}[a]||0),i.weapons.equip(n)}this.say(Gn(Vn.buy)),this.render()}}buyCase(t){const e=this.game;this.pay(qn[t].price)&&(e.inv.setCase(t),e.inv.repack(),this.say("新箱子，皮子是好皮子。"),this.render())}sellValue(t){const e=te[t.id];if(e.type==="weapon"){const i=t.upg,n=qi[e.weapon];let a=0;for(const r in i)for(let o=0;o<i[r];o++)a+=n.costs[r][o];return e.sell+Math.floor(a*.5)}return e.sell*(e.stack,1)}sell(t){const e=this.game;confirm(`出售 ${te[t.id].name}？`)&&(e.money+=this.sellValue(t),e.weapons.currentItem===t&&e.weapons.equip(e.inv.weapons().find(i=>i!==t)),e.inv.remove(t),e.audio.cash(),this.say(Gn(Vn.sell)),this.render())}sellTreasure(t){const e=this.game;e.money+=un[e.treasures[t]].value,e.treasures.splice(t,1),e.audio.cash(),this.say(Gn(Vn.sell)),this.render()}upgrade(t,e){const i=qi[te[t.id].weapon],n=i.costs[e][t.upg[e]];this.pay(n)&&(t.upg[e]++,e==="mag"&&(t.mag=i.mag[t.upg.mag]),this.say(Gn(Vn.upgrade)),this.render())}}class Pg extends Ss{constructor(t){super(t,1337),this.chapter=1,this.build()}build(){this.setupSky({bg:1382946,fog:1909291,density:.02}),this.rain=!0;const t=this.rand;this.addGroundPlane(260,this.mats.ground,220),this.grassArea={minX:-82,maxX:82,minZ:-86,maxZ:86},this.points={start:new E(0,0,78),square:new E(0,0,0),shotgun:new E(-30,1.15,18),fuse:new E(34,1,-24),generator:new E(9,0,-66),gate:new E(0,0,-82),exit:new E(0,0,-92),bossSpawn:new E(-20,0,-60)},[[-24,-6,9,8,.1],[22,8,8,9,-.05],[-22,30,10,8,0],[24,34,9,8,.05],[-40,-30,10,9,.2],[-12,-40,8,8,-.1],[20,-46,9,8,0],[-36,52,9,8,-.1],[38,58,8,8,.1],[46,10,8,10,0],[-50,8,9,9,.05]].forEach(([d,u,f,g,v])=>this.addHouse(d,u,f,g,v)),this.addShed(-30,18,7,6,Math.PI/2),this.addBarn(34,-24,12,10);const e=88;for(let d=0;d<Math.PI*2;d+=.045){const u=Math.sin(d)*e,f=Math.cos(d)*e;Math.abs(u)<5||this.addPost(u,f,3.5+t()*1.2,.35)}this.addBox(0,.9,e+1,8,1.8,2.2,this.mats.wood,.2),this.addBarrel(-3,e-1.5,!1),this.addBarrel(3.2,e-1.8,!1),this.buildGate(e),this.buildGenerator(),this.addBonfire(0,0);const i=new F(new Dt(.18,.22,5,8),this.mats.dark);i.position.y=2.5,this.scene.add(i),[[-5,50,1],[5,30,0],[-5,-22,1],[5,-45,0],[-6,-78,1],[6,-78,0],[28,-20,1],[-26,22,0],[-4,70,1]].forEach(([d,u,f])=>this.addTorch(d,u,2.6,!!f)),this.addWell(12,-14),[[8,16],[-10,12],[14,-8],[-14,-12],[6,-30],[-8,-55],[16,-60],[-18,40],[10,44],[-6,66],[28,-32],[40,-18],[-28,10],[-44,-18],[44,26]].forEach(([d,u])=>{t()<.65?this.addCrateStack(d,u):this.addBarrel(d,u,!1)}),[[-7,-7],[9,5],[-3,-48],[12,-70],[-10,-72],[30,-16],[-16,26],[4,26]].forEach(([d,u])=>this.addBarrel(d,u,!0));for(let d=60;d>-70;d-=22)Math.abs(d)<22||(this.addFence(-8.5,d,10,Math.PI/2),this.addFence(8.5,d+8,10,Math.PI/2));for(let d=0;d<260;d++){const u=t()*Math.PI*2,f=58+t()*75,g=Math.sin(u)*f,v=Math.cos(u)*f;Math.abs(g)<8||this.addTree(g,v,.8+t()*.8,f<e-2)}for(let d=0;d<40;d++){const u=(t()-.5)*150,f=(t()-.5)*150;Math.abs(u)<9||Math.hypot(u,f)<22||Math.hypot(u,f)>84||this.addRock(u,f,.5+t()*1.2)}const n=new ce({color:856085,fog:!0}),a=new ce({color:856085,fog:!1});for(let d=0;d<18;d++){const u=d/18*Math.PI*2,f=new F(new Me(30+t()*30,30+t()*40,5),n);f.position.set(Math.sin(u)*190,0,Math.cos(u)*190),this.scene.add(f)}const r=new St;r.position.set(25,0,-175);const o=new F(new ut(18,14,30),a);o.position.y=22,r.add(o);const l=new F(new ut(7,34,7),a);l.position.set(0,32,16),r.add(l);const h=new F(new Me(5,14,4),a);h.position.set(0,56,16),r.add(h);const c=new F(new ut(2,3,.2),new ce({color:16734752,fog:!1}));c.position.set(0,44,19.6),r.add(c),this.scene.add(r),this.addShrine(-6,74,Math.PI/2,"v_start"),this.addTraderStall(-14,-24,Math.PI/2*.9,"v_trader"),this.addShrine(-12,-30,Math.PI/2,"v_mid"),this.addTreasure(-30,1.2,15.8,"pendant"),this.addTreasure(30.5,.4,-27.5,"pocketwatch"),this.addTreasure(12,.55,-14,"wellring"),this.addTreasure(44,.4,32,"brooch"),this.smokeSources.push({pos:new E(0,2.6,0),big:!0,embers:!0}),this.spawnPoints=[[-45,-12],[45,-2],[-42,40],[42,44],[-30,-55],[30,-58],[-55,25],[55,24],[0,-60],[-20,-70],[22,-72],[-60,-10],[60,-30]].map(([d,u])=>new E(d,0,u)),this.finalize()}splatAt(t,e){const i=.22+.25*Math.sin(t*.13+Math.sin(e*.05)*2.5)*Math.cos(e*.11-t*.04),n=1-Math.min(1,Math.max(0,(Math.abs(t)-3.2)/2.2)),a=1-Math.min(1,Math.max(0,(Math.hypot(t,e)-18.5)/3)),r=1-Math.min(1,Math.max(0,(Math.hypot(t-34,e+24)-7)/3));return Math.max(i,n*(e>-90?1:0),a,r)}noGrass(t,e){return Math.abs(t)<4.6||Math.hypot(t,e)<21||Math.hypot(t,e)>87}buildGate(t){const e=new St;e.position.set(0,0,-t);const i=new F(new ut(1.2,7,1.2),this.mats.stone);i.position.set(-5.5,3.5,0);const n=i.clone();n.position.x=5.5;const a=new F(new ut(12.5,.8,1),this.mats.wood);a.position.y=7,[i,n,a].forEach(l=>{l.castShadow=!0,l.receiveShadow=!0,e.add(l),this.rayTargets.push(l)});const r=new St;r.userData.dynamic=!0;for(let l=-2;l<=2;l++){const h=new F(new ut(.35,6,.35),this.mats.rust);h.position.set(l*2.2,3,0),h.castShadow=!0,r.add(h),this.rayTargets.push(h)}[1.2,4.6].forEach(l=>{const h=new F(new ut(10,.4,.3),this.mats.rust);h.position.y=l,r.add(h),this.rayTargets.push(h)}),e.add(r);const o=new F(new Te(.4,8,6),new Lt({color:12432284}));o.position.set(0,7.8,.3),e.add(o),this.scene.add(e),this.addPostCollider(-5.5,-t,.9),this.addPostCollider(5.5,-t,.9),this.gate={group:e,doors:r,collider:this.addBoxCollider(-5,5,-t-.5,-t+.5),open:0,opening:!1,apply:l=>{r.position.y=l*6.2}},this.doors.push(this.gate)}buildGenerator(){const t=this.points.generator,e=new St;e.position.copy(t);const i=new F(new ut(2.4,1.6,1.4),this.mats.rust);i.position.y=.8;const n=new F(new Dt(.45,.45,2.2,12),this.mats.red);n.rotation.z=Math.PI/2,n.position.y=1.85;const a=new F(new Te(.15,8,8),new Lt({color:2228224,emissive:16711680,emissiveIntensity:.2}));a.position.set(.9,1.7,.72),a.userData.keepEmissive=!0,[i,n].forEach(o=>{o.castShadow=!0,e.add(o),this.rayTargets.push(o)}),e.add(a),this.scene.add(e),this.generator={group:e,lamp:a},this.addBoxCollider(t.x-1.3,t.x+1.3,t.z-.8,t.z+.8);const r=new F(new Dt(.05,.05,18,6),this.mats.dark);r.rotation.x=Math.PI/2,r.rotation.z=.5,r.position.set(5,.05,-74),this.scene.add(r)}addShed(t,e,i,n,a){const l=new St;l.position.set(t,0,e),l.rotation.y=a;const h=[[0,3.2/2,-n/2,i,3.2,.3],[-i/2,3.2/2,0,.3,3.2,n],[i/2,3.2/2,0,.3,3.2,n]];h.forEach(([f,g,v,m,p,x])=>{const y=new F(new ut(m,p,x),this.mats.wood);y.position.set(f,g,v),y.castShadow=y.receiveShadow=!0,l.add(y),this.rayTargets.push(y)});const c=new F(new ut(i+.8,.25,n+1),this.mats.roof);c.position.y=3.2+.1,c.rotation.x=.12,c.castShadow=!0,l.add(c),this.rayTargets.push(c);const d=new F(new ut(2.2,.1,1),this.mats.wood);d.position.set(0,1,-n/2+.9),l.add(d),this.scene.add(l),l.updateMatrixWorld(!0),h.forEach(([f,,g,v,,m])=>{const p=new E(f,0,g).applyMatrix4(l.matrixWorld);this.addRotatedBoxCollider(p.x,p.z,v,m,a)});const u=new E(0,1.15,-n/2+.9).applyMatrix4(l.matrixWorld);this.points.shotgun.set(u.x,1.15,u.z)}addBarn(t,e,i,n){[[t,e-n/2,i,.4],[t-i/2,e,.4,n],[t+i/2,e,.4,n],[t-i/2+2.5,e+n/2,5,.4],[t+i/2-2.5,e+n/2,5,.4]].forEach(([c,d,u,f])=>this.addBox(c,6/2,d,u,6,f,this.mats.wood));const o=new F(new ut(i/2+1.5,.3,n+1.5),this.mats.roof);o.position.set(t-i/4,6+1.6,e),o.rotation.z=.5,o.castShadow=!0,this.scene.add(o);const l=o.clone();l.position.x=t+i/4,l.rotation.z=-.5,this.scene.add(l),this.rayTargets.push(o,l),[[-3,-2.5],[-3,-1],[3.5,-3]].forEach(([c,d])=>this.addBox(t+c,.6,e+d,1.8,1.2,1.2,this.mats.hay)),this.addBox(t-3,1.8,e-1.8,1.8,1.2,1.2,this.mats.hay,.2,!1),this.points.fuse.set(t+1,1,e-3.2);const h=new F(new ut(2.4,.9,1),this.mats.wood);h.position.set(t+1,.45,e-3.4),h.castShadow=!0,this.scene.add(h),this.addCrate(t+4,e+2),this.addCrate(t-4,e+2.5),this.addFlickerLight(t,4,e,16756832,1.6,14,!1)}collide(t,e){return super.collide(t,e),t}clampBounds(t){const e=Math.hypot(t.x,t.z),i=this.gate.open>.6&&Math.abs(t.x)<4.5?200:this.bounds-9;e>i&&(t.x*=i/e,t.z*=i/e)}}const Pe=(s,t,e)=>new E(s,t,e),Lg=50;class Dg{constructor(t){this.game=t,this.num=1,this.title="第一章 · 空洞教区",this.sub="CHAPTER 1 · HOLLOW PARISH"}createLevel(t){return new Pg(t)}canSave(){return["explore","fuse","generator","escape"].includes(this.phase)}get mutateChance(){return["explore","ambush"].includes(this.phase)?0:.18}start(t){const e=this.game,i=e.level;this.phase=t.phase||"explore",this.ambushKills=0,this.ambushSpawned=0,this.spawnT=0,this.defendT=0;const n=i.shrines.find(l=>l.id===t.shrineId),a=n?n.pos:i.points.start;e.player.reset(a,Math.PI),e.alertAll=!1,e.flags.shotgun||e.pickups.spawn("item",i.points.shotgun.clone(),{id:"shotgun",flag:"shotgun"});const r={pendant:0,pocketwatch:0,wellring:0,brooch:0};for(const l of i.treasureSpots)!e.flags["t_"+l.id]&&l.id in r&&e.pickups.spawn("treasure",l.pos.clone(),{id:l.id,flag:"t_"+l.id});const o=[["ammo_hg",Pe(2,0,60),10],["herb",Pe(-14,0,22),1],["ammo_hg",Pe(18,0,-2),10],["flash",Pe(-18,0,-18),1],["herb",Pe(28,0,-30),1],["ammo_sg",Pe(-26,0,16),6],["shroom",Pe(-30,0,-36),1],["ammo_hg",Pe(6,0,-58),10],["herb",Pe(-5,0,-62),1],["ammo_sg",Pe(14,0,-64),4],["frag",Pe(-14,0,-66),1],["egg",Pe(26,0,30),1]];for(const[l,h,c]of o)e.pickups.spawn("item",h,{id:l,amount:c});if(e.pickups.spawn("money",Pe(-20,0,46),{amount:800}),e.pickups.spawn("money",Pe(40,0,-10),{amount:1200}),this.phase==="explore")[[-4,4],[5,3],[3,-5],[-6,-3],[0,7],[-3,34],[4,52],[14,-4],[-12,8]].forEach(([l,h])=>e.spawnEnemy("villager",Pe(l,0,h),"tool")),e.spawnEnemy("villager",Pe(10,0,12),"sickle"),this.setObj(),t.fresh?this.intro():e.hud.chapterCard(this.title,this.sub);else if(this.phase==="fuse"){e.flags.fuse||e.pickups.spawn("key",i.points.fuse.clone(),{id:"fuse",flag:"fuse"});for(let l=0;l<3;l++)e.spawnAtEdge("villager");this.setObj()}else if(this.phase==="generator"){for(let l=0;l<4;l++)e.spawnAtEdge("villager");this.setObj()}else this.phase==="escape"&&(i.gate.open=1,i.gate.apply(1),i.gate.collider.active=!1,this.setObj());e.audio.setMood(this.phase==="explore"?"calm":"tension")}setObj(){const t=this.game,e=t.level.points,i={explore:["沿着土路进村，调查失踪的勘测队。",e.square],ambush:["在广场上活下来：击倒被侵蚀的村民",null],fuse:["北门被锁住了。去东边谷仓找发电机保险丝。（广场西侧有提灯商人）",e.fuse],generator:["把保险丝装进北门旁的发电机。",e.generator],defend:["守住发电机，直到闸门马达预热完成。",e.generator],boss:["击倒「典狱者」。",null],escape:["穿过北门，前往山上的修道院。",e.exit]}[this.phase];t.setObjective(i[0],i[1])}intro(){const t=this.game;t.cine.play([{from:[38,16,62],to:[22,10,44],look:[0,1,10],lookTo:[0,1,0],dur:5,text:"深秋，北境山区。一支地质勘测队在名为「空洞教区」的山村失去联络，已经三天了。"},{from:[6,2.2,66],to:[2.5,1.8,72],look:[0,1.4,78],lookTo:[0,1.6,78],dur:4.5,text:"调查局派来的只有一个人。",onStart:()=>{t.player.pos.set(0,0,78),t.player.bodyYaw=Math.PI,t.player.model.rotation.y=0}},{from:[-2,1.8,74],to:[-1,1.7,70],look:[0,1.5,40],lookTo:[0,2,10],dur:4.5,speaker:"黑尔",text:"……没有狗叫，没有炊烟。这村子安静得不正常。"},{from:[10,6,22],to:[6,4,16],look:[0,1.5,0],dur:4.5,text:"广场上的篝火还烧着。火堆边站着的人，一动不动地望着火。"}],()=>{t.hud.chapterCard(this.title,this.sub)})}bossIntro(){const t=this.game,e=this.boss;t.cine.play([{from:[-10,2,-50],to:[-13,1.6,-55],look:[e.pos.x,2,e.pos.z],lookTo:[e.pos.x,2.6,e.pos.z],dur:3.2,text:"树林里传来铁链拖地的声音。",onStart:()=>t.audio.roar()},{from:[e.pos.x+2.5,1.2,e.pos.z+3.5],to:[e.pos.x+1.8,1.5,e.pos.z+2.6],look:[e.pos.x,3,e.pos.z],dur:2.8,text:"「典狱者」—— 村子的刽子手。",fov:40}],()=>{t.hud.boss(1,"THE WARDEN · 典狱者"),t.audio.setMood("boss")})}onEnemyAlert(){this.phase==="explore"&&this.triggerAmbush()}triggerAmbush(){const t=this.game;this.phase="ambush",t.alertAll=!0,t.audio.bell(),t.audio.setMood("combat"),t.toast("远处教堂的钟声响起……他们发现你了！",3.5),this.setObj()}onEnemyKilled(t){if(t.boss){this.onBossKilled();return}this.phase==="ambush"&&this.ambushKills++}onBossKilled(){const t=this.game,e=t.level;this.phase="escape",t.hud.boss(null),t.toast("典狱者倒下了。闸门正在开启！",4),e.gate.opening=!0,t.audio.gate(),t.audio.setMood("calm"),t.alertAll=!1,this.setObj(),t.pickups.spawn("treasure",this.boss.pos.clone().setY(.4),{id:"coins"}),t.pickups.spawn("money",this.boss.pos.clone().add(Pe(1,0,0)),{amount:5e3}),t.flags.ch1boss=!0}interactions(){const t=this.game,e=t.level.points,i=[];return this.phase==="generator"&&t.keyItems.fuse&&i.push({pos:e.generator,r:3,label:"F · 安装保险丝",fn:()=>this.startDefend()}),i}startDefend(){const t=this.game;this.phase="defend",t.keyItems.fuse=!1,this.defendT=Lg,t.audio.generator(),t.level.generator.lamp.material.emissiveIntensity=2,t.audio.setMood("combat"),t.toast("发电机启动 —— 闸门马达需要时间预热。守住！",4),t.alertAll=!0,this.setObj()}onPickupKey(t){if(t==="fuse"&&this.phase==="fuse"){this.phase="generator",this.game.toast("拿到保险丝。去北门旁的发电机。",3.5);for(let e=0;e<4;e++)this.game.spawnAtEdge("villager");this.setObj()}}update(t){const e=this.game,i=e.player,n=e.level.points;if(this.phase==="explore")i.pos.distanceTo(n.square)<24&&this.triggerAmbush();else if(this.phase==="ambush"){this.spawnT-=t;const a=12;this.spawnT<=0&&e.aliveCount()<7&&this.ambushSpawned<10&&(this.spawnT=2.2,e.spawnAtEdge("villager"),this.ambushSpawned++),e.hud.objective(`在广场上活下来：击倒被侵蚀的村民（${Math.min(this.ambushKills,a)}/${a}）`),this.ambushKills>=a&&(this.phase="fuse",e.alertAll=!1,e.audio.setMood("tension"),e.toast("北门由发电机驱动，保险丝不见了。",4),e.flags.fuse||e.pickups.spawn("key",n.fuse.clone(),{id:"fuse",flag:"fuse"}),this.setObj())}else this.phase==="fuse"||this.phase==="generator"?(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<4&&(this.spawnT=8,e.spawnAtEdge("villager"))):this.phase==="defend"?(this.defendT-=t,e.hud.timer(Math.max(0,this.defendT)),this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<9&&(this.spawnT=1.7,e.spawnAtEdge("villager",Math.random()<.15?"dynamite":null)),this.defendT<=0&&(this.phase="boss",e.hud.timer(null),this.boss=e.spawnEnemy("warden",n.bossSpawn.clone()),this.boss.alert=!0,this.boss.setState("chase"),this.setObj(),this.bossIntro())):this.phase==="boss"?(this.boss&&!this.boss.dead&&e.hud.boss(this.boss.hp/this.boss.maxHp),this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<3&&(this.spawnT=10,e.spawnAtEdge("villager"))):this.phase==="escape"&&i.pos.z<-91&&e.nextChapter()}}class Ig extends Ss{constructor(t){super(t,4242),this.chapter=2,this.build()}build(){this.setupSky({bg:1185312,fog:1843241,density:.02,hemiSky:9082544,hemiGround:2760728,hemi:1.3,moon:1.4}),this.rain=!0;const t=this.rand,e=this.mats;this.addGroundPlane(260,e.ground,200,90),this.grassArea={minX:-34,maxX:66,minZ:-54,maxZ:72},this.points={start:new E(0,0,62),gateIn:new E(0,0,36),courtyard:new E(0,0,14),crypt:new E(48,0,2),seal:new E(48,1.1,-1.5),chapelDoor:new E(0,0,-8),altar:new E(0,0,-40),bossSpawn:new E(0,0,-36),rearDoor:new E(0,0,-47),exit:new E(0,0,-72)};const i=new F(new ri(50,50),e.flag);i.rotation.x=-Math.PI/2,i.position.set(0,.02,15),i.receiveShadow=!0,this.scene.add(i);const n=6,a=1,r=(p,x,y,_)=>{const L=Math.abs(y-p)||a,T=Math.abs(_-x)||a;this.addBox((p+y)/2,n/2,(x+_)/2,L,n,T,e.stone)};r(-25,40,-3.5,40),r(3.5,40,25,40),r(-25,-10,-25,40),r(25,18,25,40),r(25,-10,25,8);const o=new F(new ut(8,1.4,1.4),e.stone);o.position.set(0,n+.4,40),o.castShadow=!0,this.scene.add(o);const l=new F(new Zi(.6,.12,6,12),e.metal);l.position.set(0,n+1.6,40),this.scene.add(l);for(let p=-21;p<=21;p+=6)this.addColumn(p,36),this.addColumn(p,-6);for(let p=0;p<=30;p+=6)this.addColumn(-21,p),this.addColumn(21,p);const h=new St;h.position.set(0,0,15);const c=new F(new Dt(3.2,3.4,.9,20),e.stone);c.position.y=.45,c.castShadow=!0,h.add(c);const d=new F(new gn(2.9,20),new Lt({color:791576,roughness:.1,metalness:.4}));d.rotation.x=-Math.PI/2,d.position.y=.8,h.add(d);const u=new F(new Dt(.6,.8,2,8),e.stone);u.position.y=1.5,h.add(u);const f=new F(new Me(.8,2.6,8),e.stone);f.position.y=3.8,h.add(f);const g=new F(new Te(.4,8,6),e.stone);g.position.y=5.2,h.add(g);const v=new F(new Me(.35,.5,8,1,!0),e.metal);v.position.set(.6,4.2,.4),h.add(v),this.scene.add(h),this.rayTargets.push(c,f),this.circles.push({x:0,z:15,r:3.6}),[[-12,30,1],[12,30,0],[-12,2,0],[12,2,1]].forEach(([p,x,y])=>this.addBrazier(p,x,!!y)),[[-17,22],[16,24],[-8,6],[9,33],[-18,6],[18,10]].forEach(([p,x])=>this.addCrateStack(p,x)),[[-6,26],[7,8],[-15,14],[15,18]].forEach(([p,x])=>this.addBarrel(p,x,!0)),this.buildChapel(),this.buildGraveyard();for(let p=0;p<220;p++){const x=t()*Math.PI*2,y=50+t()*80,_=Math.sin(x)*y,L=Math.cos(x)*y+5;_>-30&&_<64&&L>-52&&L<44||Math.abs(_)<6&&L>40||Math.abs(_)<6&&L<-46||this.addTree(_,L,.8+t()*.9,!1)}for(let p=0;p<60;p++){const x=-36+t()*104,y=t()<.5?70+t()*6:-78-t()*4;Math.abs(x)<5||this.addRock(x,y,1+t()*2)}const m=new ce({color:790292,fog:!0});for(let p=0;p<16;p++){const x=p/16*Math.PI*2,y=new F(new Me(30+t()*30,40+t()*40,5),m);y.position.set(Math.sin(x)*190,0,Math.cos(x)*190),this.scene.add(y)}[[-4,52,1],[4,46,0],[-4,66,0]].forEach(([p,x,y])=>this.addTorch(p,x,2.6,!!y)),this.addShrine(-6,58,Math.PI/2,"a_start"),this.addTraderStall(7,54,-Math.PI/2,"a_trader"),this.addShrine(18,-4,-Math.PI/2,"a_mid"),this.addTreasure(-20.5,.4,30,"chalice"),this.addTreasure(56,.5,26,"rosary"),this.addTreasure(0,1,-43,"reliquary"),[[-12,30],[12,30],[-12,2],[12,2]].forEach(([p,x])=>this.smokeSources.push({pos:new E(p,2.2,x),embers:!0})),this.spawnPoints=[[-20,34],[20,34],[-20,-2],[20,-2],[0,38],[22,13],[-22,15]].map(([p,x])=>new E(p,0,x)),this.graveSpawns=[[40,30],[58,28],[36,-6],[58,-6],[46,14]].map(([p,x])=>new E(p,0,x)),this.chapelSpawns=[[-11,-14],[11,-14],[-11,-40],[11,-40]].map(([p,x])=>new E(p,0,x)),this.finalize()}splatAt(t,e){const i=.2+.25*Math.sin(t*.12+Math.sin(e*.06)*2)*Math.cos(e*.1-t*.05),n=(e>38?1:0)*(1-Math.min(1,Math.max(0,(Math.abs(t)-2.2)/2))),a=(t>25&&t<62?1:0)*(1-Math.min(1,Math.max(0,(Math.abs(e-13)-1.2)/1.5))),r=(e<-46?1:0)*(1-Math.min(1,Math.max(0,(Math.abs(t)-2)/2)));return Math.max(i,n,a*.9,r)}noGrass(t,e){return t>-26&&t<26&&e>-47&&e<41||e>38&&Math.abs(t)<3.5||t>25&&t<62&&Math.abs(e-13)<2.5||e<-46&&Math.abs(t)<3.5}addColumn(t,e){const i=new F(new Dt(.42,.5,5,10),this.mats.stone);i.position.set(t,2.5,e),i.castShadow=i.receiveShadow=!0;const n=new F(new ut(1.2,.4,1.2),this.mats.stone);n.position.set(t,5.2,e),n.castShadow=!0,this.scene.add(i,n),this.rayTargets.push(i),this.circles.push({x:t,z:e,r:.6})}addBrazier(t,e,i=!0){const n=new F(new Dt(.55,.3,.6,8),this.mats.metal);n.position.set(t,1.3,e);const a=new F(new Dt(.08,.12,1.1,6),this.mats.metal);a.position.set(t,.55,e),this.scene.add(n,a),this.rayTargets.push(n);const r=new ce({color:16744496,transparent:!0,blending:ti,depthWrite:!1});for(let o=0;o<3;o++){const l=new F(new Me(.22,.8,6),r);l.position.set(t+(o-1)*.15,1.9,e),this.scene.add(l),this.flames.push(l)}i&&this.addFlickerLight(t,2.4,e,16747066,2.6,16,!1),this.circles.push({x:t,z:e,r:.6})}buildChapel(){const t=this.mats,e=11,i=(f,g,v,m)=>{const p=Math.abs(v-f)||1.2,x=Math.abs(m-g)||1.2;this.addBox((f+v)/2,e/2,(g+m)/2,p,e,x,t.stone)};i(-14,-10,-3,-10),i(3,-10,14,-10),i(-14,-46,-3,-46),i(3,-46,14,-46),i(-14,-46,-14,-10),i(14,-46,14,-10),this.addBox(-19.5,3,-10,11,6,1,t.stone),this.addBox(19.5,3,-10,11,6,1,t.stone);const n=new F(new ut(30,6,1.4),t.stone);n.position.set(0,e+3,-10),n.castShadow=!0,this.scene.add(n);const a=new F(new ut(6,26,6),t.stone);a.position.set(0,13,-49.5),a.castShadow=!0,this.scene.add(a),this.addBoxCollider(-3,3,-52.5,-46.6);const r=new F(new Me(4.4,10,4),t.roof);r.position.set(0,31,-49.5),r.rotation.y=Math.PI/4,this.scene.add(r);const o=new F(new ut(17,.4,38),t.roof);o.position.set(-7,e+3.5,-28),o.rotation.z=.45,o.castShadow=!0;const l=o.clone();l.position.x=7,l.rotation.z=-.45,this.scene.add(o,l);for(let f=-16;f>=-40;f-=8)for(const g of[-13.35,13.35]){const v=new F(new ut(.1,4,1.6),t.glass);v.position.set(g,6.5,f),this.scene.add(v)}const h=new F(new gn(2.2,16),new ce({color:10103595}));h.position.set(0,8.5,-45.3),this.scene.add(h);for(let f=-16;f>=-40;f-=8)for(const g of[-7,7]){const v=new F(new Dt(.7,.8,e,10),t.stone);v.position.set(g,e/2,f),v.castShadow=!0,this.scene.add(v),this.rayTargets.push(v),this.circles.push({x:g,z:f,r:.95})}for(let f=-16;f>=-32;f-=4)for(const g of[-10.5,10.5])this.addBox(g,.45,f,4,.9,.8,t.wood);this.addBox(0,.6,-42.5,5,1.2,1.6,t.stone);const c=new F(new ut(5.1,.05,1.7),t.cloth);c.position.set(0,1.23,-42.5),this.scene.add(c);for(let f=-2;f<=2;f++){const g=new F(new Dt(.05,.05,.4,6),t.candle);g.position.set(f*.9,1.45,-42.2),this.scene.add(g)}[[-8,-18],[8,-30],[0,-41]].forEach(([f,g])=>this.addFlickerLight(f,5,g,16756848,4,24,!1)),this.addFlickerLight(0,9,-26,16752736,3,30,!0);const d=new F(new ri(28,36),t.flag);d.rotation.x=-Math.PI/2,d.position.set(0,.03,-28),d.receiveShadow=!0,this.scene.add(d);const u=new F(new ri(3,30),t.cloth);u.rotation.x=-Math.PI/2,u.position.set(0,.04,-27),this.scene.add(u),this.chapelDoor=this.makeDoor(0,-10,6,7),this.rearDoor=this.makeDoor(0,-46,6,7)}makeDoor(t,e,i,n){const a=new St;a.position.set(t,0,e),a.userData.dynamic=!0;const r=new F(new ut(i/2,n,.35),this.mats.wood);r.position.set(-i/4,n/2,0),r.castShadow=!0;const o=r.clone();o.position.x=i/4;const l=new St;l.position.x=-i/2,r.position.x=i/4,l.add(r);const h=new St;h.position.x=i/2,o.position.x=-i/4,h.add(o);for(const d of[r,o]){for(const u of[1.5,4.5]){const f=new F(new ut(i/2,.15,.4),this.mats.metal);f.position.y=u-n/2,d.add(f)}this.rayTargets.push(d)}a.add(l,h),this.scene.add(a);const c={group:a,collider:this.addBoxCollider(t-i/2,t+i/2,e-.4,e+.4),open:0,opening:!1,speed:.8,apply:d=>{l.rotation.y=-d*1.6,h.rotation.y=d*1.6}};return this.doors.push(c),c}buildGraveyard(){const t=this.mats,e=(h,c,d,u)=>{const f=Math.abs(d-h)||.5,g=Math.abs(u-c)||.5;this.addBox((h+d)/2,.6,(c+u)/2,f,1.2,g,t.stone)};e(62,-12,62,36),e(26,-12,62,-12),e(26,36,62,36);for(let h=32;h<=58;h+=4)for(let c=-6;c<=32;c+=5){if(Math.abs(c-2)<5&&h>42&&h<55||Math.abs(c-13)<3||this.rand()<.3)continue;const d=new F(new ut(.8,1+this.rand()*.5,.2),t.stone);if(d.position.set(h+(this.rand()-.5),.5,c),d.rotation.set((this.rand()-.5)*.2,(this.rand()-.5)*.3,(this.rand()-.5)*.2),d.castShadow=!0,this.scene.add(d),this.rayTargets.push(d),this.circles.push({x:d.position.x,z:c,r:.45}),this.rand()<.3){const u=new F(new ut(.9,.25,1.8),t.dirt);u.position.set(d.position.x,.12,c+1.1),this.scene.add(u)}}[[30,28],[60,6],[34,-9]].forEach(([h,c])=>this.addTree(h,c,1.2,!0));const i=48,n=2,a=4.5;this.addBox(i,a/2,n-5,10,a,.8,t.stone),this.addBox(i,a/2,n+5,10,a,.8,t.stone),this.addBox(i+5,a/2,n,.8,a,10,t.stone),this.addBox(i-5,a/2,n-3.4,.8,a,3.2,t.stone),this.addBox(i-5,a/2,n+3.4,.8,a,3.2,t.stone);const r=new F(new ut(11,.6,11),t.stone);r.position.set(i,a+.3,n),r.castShadow=!0,this.scene.add(r);const o=new F(new Me(7,2,4),t.stone);o.position.set(i,a+1.6,n),o.rotation.y=Math.PI/4,this.scene.add(o);const l=this.addBox(i,.5,n-3.5,1,1,1,t.stone);l.position.z=n-3.5,this.points.seal.set(i,1.2,n-3.5),this.addBox(i+2,.5,n+2,2.4,1,1.1,t.stone),this.addBox(i-1.5,.5,n+2.8,2.4,1,1.1,t.stone),this.addFlickerLight(i,3,n,8429823,1.2,10,!1),this.addTorch(i-6.5,n-2.2,2.6,!0),this.addTorch(i-6.5,n+2.2,2.6,!1);for(let h=0;h<3;h++)this.addCrate(56-h*1.1,30)}clampBounds(t){const e=this.rearDoor&&this.rearDoor.open>.6;t.x=Math.max(-34,Math.min(66,t.x)),t.z=Math.min(70,t.z);const i=e&&Math.abs(t.x)<6?-80:-48;t.z<i&&(t.z=i)}isIndoors(t){return t.x>-14&&t.x<14&&t.z<-10&&t.z>-46}}const ph=new E;class Ug{constructor(t,e){this.game=t,this.boss=!0,this.type="bellwether",this.pos=e.clone(),this.vel=new E,this.yaw=0,this.radius=1.6,this.maxHp=160*t.difficulty.hpMult,this.hp=this.maxHp,this.state="idle",this.stateT=0,this.dead=!1,this.removeT=0,this.alert=!0,this.hitFlash=0,this.attackCd=2,this.summonCd=14,this.spikeCd=8,this.phase2=!1,this.headless=!1,this.hitboxes=[],this.telegraphs=[],this.build()}build(){const t=new St,e=Bt(2762274),i=Bt(10127992),n=new Lt({color:8018474,metalness:.85,roughness:.35}),a=(m,p)=>(m.userData.owner=this,m.userData.zone=p,this.hitboxes.push(m),m);this.mats=[e,i,n];const r=new F(new Dt(.8,1.6,3.2,10),e);r.position.y=1.6,r.castShadow=!0,t.add(a(r,"body")),this.bell=new St,this.bell.position.y=3.2,t.add(this.bell);const o=new F(new Dt(.75,1.35,2.2,14,1,!0),n);o.material.side=Be,o.position.y=1.1,o.castShadow=!0,this.bell.add(a(o,"armor"));const l=new F(new Te(.78,12,6,0,Math.PI*2,0,Math.PI/2),n);l.position.y=2.2,this.bell.add(a(l,"armor"));const h=new Lt({color:16765088,emissive:16726544,emissiveIntensity:1.4,roughness:.3});this.heart=new F(new Te(.42,14,10),h),this.heart.position.set(0,.95,.35),this.heart.userData.keepEmissive=!0,this.bell.add(a(this.heart,"core")),this.heartLight=new bs(16732192,2.5,10,1.6),this.heartLight.position.set(0,1,1),this.bell.add(this.heartLight),this.shutters=[];for(const m of[-1,1]){const p=new St;p.position.set(m*.55,1,.95);const x=new F(new ut(.6,1.4,.08),n);x.position.x=-m*.3,p.add(a(x,"armor")),this.bell.add(p),this.shutters.push({pivot:p,side:m})}const c=new F(new Dt(.15,.2,.6,8),i);c.position.y=2.9,this.bell.add(c),this.head=new St,this.head.position.y=3.35,this.bell.add(this.head);const d=At(.5,.62,.5,i);this.head.add(a(d,"head"));const u=At(.64,.7,.62,e);u.position.set(0,.08,-.06),this.head.add(u);const f=new ce({color:16756800});[-.11,.11].forEach(m=>{const p=new F(new ut(.08,.04,.02),f);p.position.set(m,.05,.26),this.head.add(p)});const g=At(.2,.06,.02,Bt(1048576));g.position.set(0,-.15,.26),this.head.add(g),this.arms=[];const v=new Lt({color:12363918,roughness:.6,emissive:2099716});for(const m of[-1,1]){const p=new St;p.position.set(m*1.1,2.2,0),this.bell.add(p);const x=[];let y=p;for(let _=0;_<12;_++){const L=new St;L.position.y=_===0?0:-.42;const T=new F(new ut(.22-_*.012,.44,.12),v);T.position.y=-.21,T.castShadow=!0,L.add(T),_>6&&a(T,"body"),y.add(L),y=L,x.push(L)}this.arms.push({root:p,segs:x,side:m})}t.position.copy(this.pos),this.model=t,this.game.level.scene.add(t),this.heartOpen=1}setState(t){this.state=t,this.stateT=0}takeHit(t,e,i){if(this.dead)return!1;const n=this.game;let a=.2;return e==="core"?a=this.heartOpen>.5?3:0:e==="head"?a=.7:e==="armor"&&(a=0,n.effects.sparks(this.heart.getWorldPosition(ph).add(new E((Math.random()-.5)*1.5,Math.random()-.5,1))),n.audio.bellHit()),a===0?!1:(this.hp-=t*a,this.hitFlash=.12,e==="core"&&t*a>=6&&this.state!=="stagger"&&(this.setState("stagger"),n.audio.roar()),!this.phase2&&this.hp<this.maxHp*.5&&(this.phase2=!0,n.toast("钟鸣者的钟壳裂开了！",2.5),n.audio.bell(),this.summonCd=2),this.hp<=0?(this.die(),!0):!1)}knock(t,e){return this.takeHit(e,"body",t)}stunFlash(){this.dead||(this.setState("stagger"),this.heartOpen=1)}die(){this.dead=!0,this.setState("dead"),this.clearTelegraphs(),this.game.audio.roar(),this.game.audio.bell()}clearTelegraphs(){for(const t of this.telegraphs)this.game.level.scene.remove(t.mesh);this.telegraphs=[]}spawnSpikes(t){const e=this.game.player.pos;for(let i=0;i<t;i++){const n=i===0?e.clone():e.clone().add(new E((Math.random()-.5)*9,0,(Math.random()-.5)*9)),a=new F(new Pa(1,1.25,24),new ce({color:16722448,transparent:!0,opacity:.7,side:Be,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(n.x,.06,n.z),this.game.level.scene.add(a),this.telegraphs.push({mesh:a,pos:n,t:0,fire:1.1+i*.12,done:!1})}}update(t){const e=this.game,i=e.player;if(this.stateT+=t,this.hitFlash>0){this.hitFlash-=t;const d=this.hitFlash>0;this.mats[0].emissive.setHex(d?4456448:0),this.mats[1].emissive.setHex(d?4456448:0)}for(let d=this.telegraphs.length-1;d>=0;d--){const u=this.telegraphs[d];u.t+=t,u.mesh.material.opacity=.4+.4*Math.sin(u.t*20),!u.done&&u.t>u.fire&&(u.done=!0,e.effects.burst(u.pos.clone().setY(.2),14207152,18,7,.6,12,2),e.effects.spike(u.pos),e.audio.squelch(),i.pos.distanceTo(u.pos)<1.3&&i.damage(26,this)),u.t>u.fire+.6&&(e.level.scene.remove(u.mesh),this.telegraphs.splice(d,1))}if(this.dead){this.removeT+=t;const d=Math.min(1,this.stateT/2.5);this.model.rotation.x=-d*.4,this.model.position.y=-d*1.5,this.bell.rotation.z=Math.sin(this.stateT*8)*.1*(1-d),this.heartLight.intensity=2.5*(1-d);return}const n=ph.set(i.pos.x-this.pos.x,0,i.pos.z-this.pos.z),a=n.length(),r=Math.atan2(n.x,n.z);let o=0;const l=this.state;this.attackCd-=t,this.summonCd-=t,this.spikeCd-=t;let h=l==="sweep"&&this.stateT>.5||l==="stagger"||l==="summon"||this.phase2&&Math.sin(performance.now()*.0012)>.2?1:0;l==="intro"&&(h=0),this.heartOpen+=(h-this.heartOpen)*Math.min(1,t*4);for(const d of this.shutters)d.pivot.rotation.y=d.side*this.heartOpen*1.4;if(this.heartLight.intensity=.6+this.heartOpen*2.2,l==="idle"||l==="stalk")o=a>5?this.phase2?2:1.5:0,this.attackCd<=0&&a<7.5?(this.setState("sweep"),e.startQTE("下蹲闪避！",.8,()=>i.dodge(Math.random()<.5?-1:1),null,this)):this.spikeCd<=0?this.setState("spikes"):this.summonCd<=0?this.setState("summon"):this.state==="idle"&&this.setState("stalk");else if(l==="sweep"){if(this.stateT>.9&&!this.swept){this.swept=!0,e.audio.whoosh();const d=new E(Math.sin(this.yaw),0,Math.cos(this.yaw));a<8&&d.dot(n.clone().normalize())>-.1&&i.damage(34,this)}this.stateT>1.8&&(this.swept=!1,this.attackCd=this.phase2?2.2:3.2,this.setState("stalk"))}else l==="spikes"?(this.stateT>.5&&!this.spiked&&(this.spiked=!0,this.spawnSpikes(this.phase2?6:3),e.audio.bell()),this.stateT>1.6&&(this.spiked=!1,this.spikeCd=this.phase2?6:9,this.setState("stalk"))):l==="summon"?(this.stateT>.8&&!this.summoned&&(this.summoned=!0,e.chapter.summonFollowers(this.phase2?3:2),e.audio.bell()),this.stateT>2.4&&(this.summoned=!1,this.summonCd=this.phase2?18:24,this.setState("stalk"))):l==="stagger"?this.stateT>3&&(this.setState("stalk"),this.attackCd=1.5):l==="intro"&&this.stateT>3&&this.setState("stalk");if(l!=="stagger"&&l!=="intro"){const d=Math.atan2(Math.sin(r-this.yaw),Math.cos(r-this.yaw));this.yaw+=d*Math.min(1,t*1.8)}const c=new E(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.vel.lerp(c.multiplyScalar(o),Math.min(1,t*3)),this.pos.addScaledVector(this.vel,t),e.level.collide(this.pos,this.radius),a<this.radius+i.radius&&a>1e-4){const d=this.radius+i.radius-a;i.pos.x+=n.x/a*d,i.pos.z+=n.z/a*d}this.animate(t),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw}animate(t){const e=this.state,i=this.stateT,n=performance.now()*.001;this.bell.rotation.x=e==="stagger"?-.25+Math.sin(i*6)*.05:Math.sin(n*1.3)*.04,this.bell.rotation.z=Math.sin(n*.9)*.05,this.head.rotation.x=e==="stagger"?.4:Math.sin(n)*.1;for(const a of this.arms)a.segs.forEach((r,o)=>{let l=Math.sin(n*2+o*.4+a.side)*.12,h=a.side*(.08+Math.sin(n*1.5+o*.5)*.06);if(e==="sweep")if(i<.9)l=-.18*Math.min(1,i/.9)*(o<3?3:1),h=a.side*.3;else{const c=Math.min(1,(i-.9)/.25);l=.28*c,h=-a.side*.35*c}else e==="spikes"?(l=.25,h=a.side*.05):e==="summon"&&(l=-.15,h=a.side*.25);r.rotation.x+=(l-r.rotation.x)*Math.min(1,t*10),r.rotation.z+=(h-r.rotation.z)*Math.min(1,t*10)})}dispose(){this.clearTelegraphs(),this.game.level.scene.remove(this.model)}}const Ee=(s,t,e)=>new E(s,t,e);class Ng{constructor(t){this.game=t,this.num=2,this.title="第二章 · 低钟修道院",this.sub="CHAPTER 2 · ABBEY OF LOW BELLS"}createLevel(t){return new Ig(t)}canSave(){return["arrive","crypt","chapel","finale"].includes(this.phase)}get mutateChance(){return this.phase==="arrive"?0:.3}start(t){const e=this.game,i=e.level;this.phase=t.phase||"arrive",this.kills=0,this.spawned=0,this.spawnT=0;const n=i.shrines.find(r=>r.id===t.shrineId);e.player.reset(n?n.pos:i.points.start,Math.PI),e.alertAll=!1;for(const r of i.treasureSpots)e.flags["t_"+r.id]||e.pickups.spawn("treasure",r.pos.clone(),{id:r.id,flag:"t_"+r.id});const a=[["ammo_hg",Ee(-3,0,48),12],["herb",Ee(-18,0,30),1],["ammo_sg",Ee(18,0,28),6],["ammo_rf",Ee(-18,0,4),5],["shroom",Ee(20,0,4),1],["flash",Ee(52,0,30),1],["ammo_hg",Ee(36,0,20),12],["herb",Ee(58,0,-8),1],["ammo_mg",Ee(44,0,8),4],["frag",Ee(-10,0,-40),1],["ammo_sg",Ee(10,0,-40),6],["herb",Ee(-10,0,-20),1]];for(const[r,o,l]of a)e.pickups.spawn("item",o,{id:r,amount:l});if(e.pickups.spawn("money",Ee(-22,0,20),{amount:1500}),e.pickups.spawn("money",Ee(40,0,-8),{amount:2e3}),this.phase==="arrive")[[-8,24],[8,20],[0,28],[-14,10],[14,12],[6,4]].forEach(([r,o],l)=>e.spawnEnemy("cultist",Ee(r,0,o),l%3===0?"shield":"flail")),e.spawnEnemy("cultist",Ee(-18,0,30),"crossbow"),e.spawnEnemy("cultist",Ee(18,0,32),"crossbow"),this.intro(t.fresh);else if(this.phase==="crypt"){e.flags.seal||e.pickups.spawn("key",i.points.seal.clone(),{id:"seal",flag:"seal"});for(let r=0;r<3;r++)e.spawnEnemy("cultist",i.graveSpawns[r].clone())}else if(this.phase==="chapel")for(let r=0;r<3;r++)e.spawnEnemy("cultist",i.spawnPoints[r].clone());else this.phase==="finale"&&(i.chapelDoor.open=1,i.chapelDoor.apply(1),i.chapelDoor.collider.active=!1,i.rearDoor.open=1,i.rearDoor.apply(1),i.rearDoor.collider.active=!1);this.phase!=="arrive"&&e.hud.chapterCard(this.title,this.sub),this.setObj(),e.audio.setMood(this.phase==="finale"?"calm":"tension")}setObj(){const t=this.game,e=t.level.points,i={arrive:["进入修道院的回廊庭院。（门口有提灯商人和灯龛）",e.gateIn],courtyard:["肃清庭院里的低钟会信徒",null],crypt:["礼拜堂的门被封住了。去东侧墓园的地下墓室找「钟楼印章」。",e.crypt],chapel:["用钟楼印章打开礼拜堂大门。",e.chapelDoor],boss:["击败「钟鸣者」—— 只有打开的钟壳里露出的心脏才是弱点。",null],finale:["从礼拜堂后门离开，沿山路逃离。",e.exit]}[this.phase];t.setObjective(i[0],i[1])}intro(t){const e=this.game,i=[{from:[0,25,110],to:[0,16,80],look:[0,6,0],dur:4.5,text:"翻过山脊，钟声的来源出现在雨幕里 —— 低钟修道院。"},{from:[8,3,48],to:[4,2.2,44],look:[0,2,20],lookTo:[0,3,10],dur:4,speaker:"黑尔",text:"勘测队的车辙一直延伸到这里。他们进去了……然后呢？"}];if(!t){e.hud.chapterCard(this.title,this.sub);return}e.cine.play(i,()=>e.hud.chapterCard(this.title,this.sub))}bossIntro(){const t=this.game;t.cine.play([{from:[0,2,-14],to:[0,3,-20],look:[0,4,-36],lookTo:[0,6,-36],dur:3.5,text:"礼拜堂深处，有什么东西随着钟声一起呼吸。",onStart:()=>t.audio.bell()},{from:[3,3,-30],to:[2,5,-31],look:[0,6,-36],lookTo:[0,7.5,-36],dur:3.5,text:"「钟鸣者」—— 修道院长与寄生体的结合。",fov:40,onStart:()=>t.audio.roar()},{from:[0,2,-14],to:[0,2,-14],look:[0,5,-36],dur:1.6,speaker:"黑尔",text:"钟壳里有光……那就是它的心脏。"}],()=>{t.hud.boss(1,"THE BELLWETHER · 钟鸣者"),t.audio.setMood("boss"),this.boss.setState("stalk")})}ending(){const t=this.game;t.audio.setMood("safe"),t.cine.play([{from:[0,3,-60],to:[0,6,-80],look:[0,1.5,-72],lookTo:[0,4,-110],dur:5,text:"雨停了。山路尽头，天边泛起了灰白。"},{from:[-3,1.8,-70],to:[-2,1.7,-74],look:[0,1.6,-78],dur:4.5,speaker:"黑尔",text:"勘测队没能等到我。但钟声，终于停了。"},{from:[20,30,-40],to:[40,50,-10],look:[0,0,-30],dur:5,text:"—— 空洞教区事件调查报告，第一卷，完。"}],()=>t.victory())}summonFollowers(t){const e=this.game,i=e.level;for(let n=0;n<t;n++){const a=i.chapelSpawns[Math.floor(Math.random()*i.chapelSpawns.length)],r=e.spawnEnemy("cultist",a.clone().add(Ee((Math.random()-.5)*2,0,(Math.random()-.5)*2)),Math.random()<.3?"crossbow":"flail");r.alert=!0,r.setState("chase")}}onEnemyAlert(){this.phase==="arrive"&&this.startCourtyard()}startCourtyard(){const t=this.game;this.phase="courtyard",t.alertAll=!0,t.audio.bell(),t.audio.setMood("combat"),t.toast("铜铃声四起 —— 低钟会发现了你！",3),this.setObj()}onEnemyKilled(t){if(t===this.boss){this.onBossKilled();return}this.phase==="courtyard"&&this.kills++}onPickupKey(t){const e=this.game,i=e.level;t==="seal"&&(this.phase="chapel",e.toast("拿到钟楼印章……身后的墓穴传来了动静！",3.5),e.audio.setMood("combat"),i.graveSpawns.forEach((n,a)=>{const r=e.spawnEnemy(a<3?"mutant":"cultist",n.clone());r.alert=!0,r.setState(a<3?"rise":"chase")}),this.setObj())}interactions(){const t=this.game,e=t.level.points,i=[];return this.phase==="chapel"&&t.keyItems.seal&&i.push({pos:e.chapelDoor.clone().setZ(-7.5),r:3,label:"F · 使用钟楼印章",fn:()=>this.openChapel()}),this.phase==="finale_door"&&i.push({pos:e.rearDoor.clone().setZ(-44),r:3,label:"F · 打开后门",fn:()=>this.openRear()}),i}openChapel(){const t=this.game,e=t.level;t.keyItems.seal=!1,e.chapelDoor.opening=!0,t.audio.door(),this.phase="boss",t.alertAll=!1;for(const i of t.enemies)!i.dead&&i.type!=="bellwether"&&(i.hp=0,i.die(null,!1));this.boss=new Ug(t,e.points.bossSpawn.clone()),this.boss.setState("intro"),this.boss.yaw=0,t.enemies.push(this.boss),this.lockIn=!0,this.setObj(),setTimeout(()=>this.bossIntro(),900)}onBossKilled(){const t=this.game;t.hud.boss(null),t.audio.setMood("calm"),t.toast("钟鸣者沉入了地面。后门的锁链断开了。",4),this.phase="finale_door",t.pickups.spawn("money",this.boss.pos.clone().setY(.4).add(Ee(0,0,3)),{amount:1e4});for(const e of t.enemies)!e.dead&&e!==this.boss&&e.die(null,!1);t.setObjective("打开礼拜堂后门。",t.level.points.rearDoor)}openRear(){const t=this.game;t.level.rearDoor.opening=!0,t.audio.door(),this.phase="finale",this.setObj()}update(t){const e=this.game,i=e.player;e.level.points;const n=e.level;if(this.phase==="arrive")i.pos.z<38&&Math.abs(i.pos.x)<24&&this.startCourtyard();else if(this.phase==="courtyard"){if(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<7&&this.spawned<9){this.spawnT=2.6,this.spawned++;const r=Math.random();e.spawnAtEdge(r<.5?"cultist":"villager",r<.2?"shield":r<.35?"crossbow":r>.85?"dynamite":null)}e.hud.objective(`肃清庭院里的低钟会信徒（${Math.min(this.kills,14)}/14）`),this.kills>=14&&(this.phase="crypt",e.alertAll=!1,e.audio.setMood("tension"),e.toast("礼拜堂大门上刻着三口钟的凹槽……需要一枚印章。",4),e.flags.seal||e.pickups.spawn("key",n.points.seal.clone(),{id:"seal",flag:"seal"}),this.setObj())}else this.phase==="crypt"||this.phase==="chapel"?(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<4&&(this.spawnT=9,e.spawnAtEdge(Math.random()<.6?"cultist":"villager"))):this.phase==="boss"?(this.boss&&!this.boss.dead&&e.hud.boss(this.boss.hp/this.boss.maxHp),this.lockIn&&i.pos.z<-14&&n.chapelDoor.open>=1&&(this.lockIn=!1,n.chapelDoor.opening=!1,n.chapelDoor.open=0,n.chapelDoor.apply(0),n.chapelDoor.collider.active=!0,e.audio.door())):this.phase==="finale"&&i.pos.z<-70&&!this.ended&&(this.ended=!0,this.ending())}}const mh="hollow-parish-settings-v2",gh="hollow-parish-save-v2",on=s=>`hollow-parish-slot-${s}`,xr="hollow-parish-last-slot",vh=["auto",1,2,3],_h={sens:1,volume:.7,music:.5,invertY:!1,quality:"high",difficulty:"normal"},$e={get(s){try{return localStorage.getItem(s)}catch{return null}},set(s,t){try{return localStorage.setItem(s,t),!0}catch{return!1}},del(s){try{localStorage.removeItem(s)}catch{}}},Mr={load(){try{return{..._h,...JSON.parse($e.get(mh)||"{}")}}catch{return{..._h}}},save(s){$e.set(mh,JSON.stringify(s))}};function xh(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619)>>>0;return t.toString(36)}const Fg=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))),Og=s=>new TextDecoder().decode(Uint8Array.from(atob(s),t=>t.charCodeAt(0))),ve={migrate(){const s=$e.get(gh);s&&!$e.get(on("auto"))&&$e.set(on("auto"),s),s&&$e.del(gh)},load(s){try{return JSON.parse($e.get(on(s)))}catch{return null}},save(s,t){t.savedAt=Date.now(),t.slot=s;const e=$e.set(on(s),JSON.stringify(t));return e&&$e.set(xr,String(s)),e},update(s,t){return $e.set(on(s),JSON.stringify(t))},clear(s){$e.del(on(s))},list(){return vh.map(s=>({id:s,data:this.load(s)}))},any(){return vh.some(s=>!!$e.get(on(s)))},setLast(s){$e.set(xr,String(s))},last(){const s=$e.get(xr);return s?s==="auto"?"auto":Number(s):null},latest(){let s=null;for(const{id:t,data:e}of this.list())e&&(!s||(e.savedAt||0)>(s.data.savedAt||0))&&(s={id:t,data:e});return s},exportCode(s){const t=JSON.stringify(s);return`HP2.${xh(t)}.${Fg(t)}`},importCode(s){const t=String(s||"").trim().replace(/\s+/g,""),e=/^HP2\.([0-9a-z]+)\.([A-Za-z0-9+/=]+)$/.exec(t);if(!e)throw new Error("存档码格式不对");let i;try{i=Og(e[2])}catch{throw new Error("存档码已损坏")}if(xh(i)!==e[1])throw new Error("存档码校验失败（可能复制不完整）");const n=JSON.parse(i);if(!n||!n.chapter||!n.inv)throw new Error("不是有效的存档");return n}},kg="modulepreload",Bg=function(s,t){return new URL(s,t).href},Mh={},zg=function(t,e,i){let n=Promise.resolve();if(e&&e.length>0){const r=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");n=Promise.allSettled(e.map(h=>{if(h=Bg(h,i),h in Mh)return;Mh[h]=!0;const c=h.endsWith(".css"),d=c?'[rel="stylesheet"]':"";if(!!i)for(let g=r.length-1;g>=0;g--){const v=r[g];if(v.href===h&&(!c||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":kg,c||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),c)return new Promise((g,v)=>{f.addEventListener("load",g),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return n.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},Hg="",Vg="",yh="hollow-parish-cloud-auto",de={client:null,user:null,listeners:[],get enabled(){return!1},get autoSync(){try{return localStorage.getItem(yh)!=="0"}catch{return!0}},set autoSync(s){try{localStorage.setItem(yh,s?"1":"0")}catch{}},async init(){if(!this.enabled||this.client)return this.client;const{createClient:s}=await zg(async()=>{const{createClient:e}=await import("./dist-pHgv9sDV.js");return{createClient:e}},[],import.meta.url);this.client=s(Hg,Vg,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,storageKey:"hollow-parish-auth"}});const{data:t}=await this.client.auth.getSession();return this.user=t.session?t.session.user:null,this.client.auth.onAuthStateChange((e,i)=>{this.user=i?i.user:null,this.listeners.forEach(n=>n(this.user))}),this.client},onChange(s){this.listeners.push(s)},get redirect(){return location.origin+location.pathname},async signUp(s,t){await this.init();const{data:e,error:i}=await this.client.auth.signUp({email:s,password:t,options:{emailRedirectTo:this.redirect}});if(i)throw i;return e},async signIn(s,t){await this.init();const{data:e,error:i}=await this.client.auth.signInWithPassword({email:s,password:t});if(i)throw i;return e},async magicLink(s){await this.init();const{error:t}=await this.client.auth.signInWithOtp({email:s,options:{emailRedirectTo:this.redirect}});if(t)throw t},async github(){await this.init();const{error:s}=await this.client.auth.signInWithOAuth({provider:"github",options:{redirectTo:this.redirect}});if(s)throw s},async signOut(){await this.init(),await this.client.auth.signOut(),this.user=null},async list(){if(await this.init(),!this.user)return[];const{data:s,error:t}=await this.client.from("saves").select("slot, updated_at, data").order("slot");if(t)throw t;return s},async upload(s,t){if(await this.init(),!this.user)throw new Error("未登录");const{error:e}=await this.client.from("saves").upsert({user_id:this.user.id,slot:String(s),data:t,updated_at:new Date(t.savedAt||Date.now()).toISOString()},{onConflict:"user_id,slot"});if(e)throw e},async download(s){if(await this.init(),!this.user)throw new Error("未登录");const{data:t,error:e}=await this.client.from("saves").select("data").eq("slot",String(s)).maybeSingle();if(e)throw e;return t?t.data:null},async remove(s){if(await this.init(),!this.user)return;const{error:t}=await this.client.from("saves").delete().eq("slot",String(s));if(t)throw t}},Gg={explore:"村口",ambush:"广场",fuse:"寻找保险丝",generator:"前往发电机",defend:"防守发电机",boss:"Boss 战",escape:"北门",arrive:"修道院门前",courtyard:"回廊庭院",crypt:"墓园",chapel:"礼拜堂前",finale:"后门山路",finale_door:"礼拜堂"},Wg={1:"第一章 · 空洞教区",2:"第二章 · 低钟修道院"},Xg={easy:"简单",normal:"普通",pro:"专家"},Ri=s=>s==="auto"?"自动存档":`存档 ${s}`,qg=s=>`${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`,_c=s=>{if(!s)return"";const t=new Date(s);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`};function ua(s){return s?{title:`${Wg[s.chapter]||"第 "+s.chapter+" 章"} · ${Gg[s.phase]||s.phase}`,meta:`用时 ${qg(s.stats?.time||0)}　难度 ${Xg[s.difficulty]||"普通"}　◈ ${(s.money||0).toLocaleString()}　击杀 ${s.stats?.kills||0}`,date:_c(s.savedAt)}:null}class Yg{constructor(t){this.game=t,this.root=document.getElementById("slots"),this.list=document.getElementById("slots-list"),this.titleEl=document.getElementById("slots-title"),this.io=document.getElementById("slots-io"),this.ioText=document.getElementById("slots-text"),this.ioMsg=document.getElementById("slots-msg"),this.file=document.getElementById("slots-file"),document.getElementById("slots-close").onclick=()=>this.close(),document.getElementById("slots-io-cancel").onclick=()=>this.hideIO(),document.getElementById("slots-io-ok").onclick=()=>this.confirmImport(),document.getElementById("slots-io-copy").onclick=()=>this.copy(),document.getElementById("slots-io-file").onclick=()=>this.file.click(),document.getElementById("slots-io-dl").onclick=()=>this.download(),this.file.onchange=()=>this.readFile(),this.onClose=null,this.cloudEl=document.getElementById("cloud-panel"),this.cloudRows={},de.onChange(()=>{this.isOpen()&&this.refreshCloud(),this.game.refreshTitle()})}isOpen(){return!this.root.classList.contains("hidden")}open(t,e={}){this.mode=t,this.opts=e,this.titleEl.textContent=t==="save"?"存档 · SAVE":"读取存档 · LOAD",this.root.classList.remove("hidden"),this.hideIO(),this.render(),this.refreshCloud()}close(){this.root.classList.add("hidden"),this.hideIO();const t=this.onClose;this.onClose=null,t&&t()}render(){this.list.innerHTML="";for(const{id:t,data:e}of ve.list()){const i=ua(e),n=document.createElement("div");n.className="slot-row"+(e?"":" empty"),n.innerHTML=`<div class="slot-name">${Ri(t)}</div>
        <div class="slot-info">${i?`<div class="slot-t">${i.title}</div><div class="slot-m">${i.meta}</div>`:'<div class="slot-m">—— 空 ——</div>'}</div>
        <div class="slot-date">${i?i.date:""}</div><div class="slot-btns"></div>`;const a=n.querySelector(".slot-btns"),r=(o,l,h="")=>{const c=document.createElement("button");return c.textContent=o,c.className=h,c.onclick=l,a.appendChild(c),c};if(this.mode==="save"&&t!=="auto"&&r("存到这里",()=>this.doSave(t,!!e),"primary"),this.mode==="load"&&e&&r("读取",()=>this.doLoad(t),"primary"),e&&r("导出",()=>this.showExport(t,e)),t!=="auto"&&r("导入",()=>this.showImport(t)),e&&t!=="auto"&&r("删除",()=>{confirm(`删除 ${Ri(t)}？`)&&(ve.clear(t),this.render(),this.game.refreshTitle())}),de.user){const o=this.cloudRows[String(t)],l=document.createElement("div");l.className="slot-cloud",l.textContent=o?`☁ ${_c(Date.parse(o.updated_at))}`:"☁ —",o&&e&&Date.parse(o.updated_at)>(e.savedAt||0)+1e3&&l.classList.add("newer"),n.querySelector(".slot-info").appendChild(l),e&&(r("⇡",()=>this.cloudUp(t,e),"cloud").title="上传到云端"),o&&(r("⇣",()=>this.cloudDown(t),"cloud").title="从云端下载（覆盖本地）")}this.list.appendChild(n)}}doSave(t,e){if(e&&!confirm(`覆盖 ${Ri(t)}？`))return;if(!this.game.saveTo(t,this.opts.shrineId)){alert("存档失败：浏览器存储空间不可用（无痕模式？）");return}this.render(),this.game.hud.saved(),this.game.audio.save(),setTimeout(()=>this.close(),350)}doLoad(t){const e=ve.load(t);e&&(this.onClose=null,this.root.classList.add("hidden"),this.game.loadFromSlot(t,e))}async refreshCloud(){const t=this.cloudEl;if(!de.enabled){t.innerHTML='<span class="dim">☁ 账号云存档未配置（需要 Supabase 项目）</span>';return}try{await de.init()}catch(e){t.innerHTML=`<span class="err">☁ 云服务连接失败：${e.message}</span>`;return}if(!de.user){this.cloudRows={},t.innerHTML=`<div class="cl-row"><b>☁ 账号云存档</b><span class="dim">登录后存档会自动同步到云端，任何设备登录都能继续。</span></div>
        <div class="cl-row"><input id="cl-email" type="email" placeholder="邮箱" autocomplete="email"/><input id="cl-pass" type="password" placeholder="密码（至少 6 位）" autocomplete="current-password"/>
        <button id="cl-in" class="primary">登录</button><button id="cl-up">注册</button><button id="cl-magic">邮件链接登录</button><button id="cl-gh">GitHub 登录</button></div>
        <div id="cl-msg" class="dim"></div>`;const e=()=>[t.querySelector("#cl-email").value.trim(),t.querySelector("#cl-pass").value],i=(a,r)=>{const o=t.querySelector("#cl-msg");o.textContent=a,o.className=r?"err":"dim"},n=async(a,r)=>{try{i("请稍候…"),await a(),i(r)}catch(o){i(this.authErr(o),!0)}};t.querySelector("#cl-in").onclick=()=>n(()=>de.signIn(...e()),"登录成功"),t.querySelector("#cl-up").onclick=()=>n(()=>de.signUp(...e()),"注册成功！如果需要邮箱验证，请先去邮箱点确认链接。"),t.querySelector("#cl-magic").onclick=()=>n(()=>de.magicLink(e()[0]),"登录链接已发到邮箱，在本浏览器打开即可登录。"),t.querySelector("#cl-gh").onclick=()=>n(()=>de.github(),"正在跳转 GitHub…"),t.querySelectorAll("input").forEach(a=>a.addEventListener("keydown",r=>r.stopPropagation())),this.render();return}try{const e=await de.list();this.cloudRows={};for(const i of e)this.cloudRows[i.slot]=i}catch{this.cloudRows={}}t.innerHTML=`<div class="cl-row"><b>☁ 已登录：</b>${de.user.email||de.user.user_metadata?.user_name||"账号"}
      <label class="cl-auto"><input id="cl-auto" type="checkbox" ${de.autoSync?"checked":""}/> 存档时自动上传</label>
      <button id="cl-upall">全部上传</button><button id="cl-downall">全部下载</button><button id="cl-out">退出登录</button></div><div id="cl-msg" class="dim"></div>`,t.querySelector("#cl-auto").onchange=e=>{de.autoSync=e.target.checked},t.querySelector("#cl-out").onclick=async()=>{await de.signOut(),this.refreshCloud()},t.querySelector("#cl-upall").onclick=async()=>{for(const{id:e,data:i}of ve.list())i&&await this.cloudUp(e,i,!0);this.flashCloud("全部上传完成 ✓"),this.refreshCloud()},t.querySelector("#cl-downall").onclick=async()=>{if(confirm("用云端存档覆盖本地所有同名存档位？")){for(const e of Object.keys(this.cloudRows))await this.cloudDown(e==="auto"?"auto":Number(e),!0);this.flashCloud("全部下载完成 ✓")}},this.render()}flashCloud(t,e){const i=this.cloudEl.querySelector("#cl-msg");i&&(i.textContent=t,i.className=e?"err":"dim")}authErr(t){const e=String(t.message||t);return/Invalid login/i.test(e)?"邮箱或密码不对":/Email not confirmed/i.test(e)?"邮箱还没验证，请先点邮件里的确认链接":/already registered/i.test(e)?"这个邮箱已经注册过了，直接登录即可":/Password should be/i.test(e)?"密码至少 6 位":/rate limit/i.test(e)?"操作太频繁，请稍后再试":/fetch|network/i.test(e)?"网络连接失败，请检查网络":e}async cloudUp(t,e,i){try{await de.upload(t,e),i||(this.flashCloud(`${Ri(t)} 已上传 ✓`),this.refreshCloud())}catch(n){this.flashCloud("上传失败："+this.authErr(n),!0)}}async cloudDown(t,e){try{const i=await de.download(t);if(!i||!e&&ve.load(t)&&!confirm(`用云端存档覆盖本地 ${Ri(t)}？`))return;ve.update(t,i),this.render(),this.game.refreshTitle(),e||this.flashCloud(`${Ri(t)} 已从云端下载 ✓`)}catch(i){this.flashCloud("下载失败："+this.authErr(i),!0)}}showExport(t,e){this.ioMode="export",this.ioSlot=t,this.code=ve.exportCode(e),this.ioText.value=this.code,this.ioText.readOnly=!0,this.ioMsg.textContent=`${Ri(t)} 的存档码 —— 复制保存，或在另一台电脑 / 浏览器里「导入」即可继续。`,this.io.dataset.mode="export",this.io.classList.remove("hidden"),this.ioText.select()}showImport(t){this.ioMode="import",this.ioSlot=t,this.ioText.value="",this.ioText.readOnly=!1,this.ioMsg.textContent=`把存档码粘贴到下面，或选择 .hpsave 文件，导入到 ${Ri(t)}。`,this.io.dataset.mode="import",this.io.classList.remove("hidden"),this.ioText.focus()}hideIO(){this.io.classList.add("hidden")}async copy(){try{await navigator.clipboard.writeText(this.ioText.value),this.ioMsg.textContent="已复制到剪贴板 ✓"}catch{this.ioText.select(),document.execCommand&&document.execCommand("copy"),this.ioMsg.textContent="已选中，按 Ctrl/Cmd+C 复制"}}download(){const t=new Blob([this.ioText.value],{type:"text/plain"}),e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=`hollow-parish-${this.ioSlot}-${new Date().toISOString().slice(0,10)}.hpsave`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e3)}readFile(){const t=this.file.files[0];t&&(t.text().then(e=>{this.ioText.value=e.trim(),this.confirmImport()}),this.file.value="")}confirmImport(){if(this.ioMode!=="import"){this.hideIO();return}try{const t=ve.importCode(this.ioText.value);if(ve.load(this.ioSlot)&&!confirm(`覆盖 ${Ri(this.ioSlot)}？`))return;ve.save(this.ioSlot,t),this.ioMsg.textContent="导入成功 ✓",this.render(),this.game.refreshTitle(),setTimeout(()=>this.hideIO(),600)}catch(t){this.ioMsg.textContent="导入失败："+t.message}}}const Qt=s=>document.getElementById(s),Wn={easy:{name:"简单",dmgTaken:.6,hpMult:.8},normal:{name:"普通",dmgTaken:1,hpMult:1},pro:{name:"专家",dmgTaken:1.6,hpMult:1.3}},$g={1:Dg,2:Ng};class jg{constructor(t){this.settings=Mr.load(),this.renderer=new p0({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(innerWidth,innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=wh,this.renderer.toneMapping=mo,this.renderer.toneMappingExposure=1.6,this.renderer.outputColorSpace=ke,t.appendChild(this.renderer.domElement),this.world=new m0,this.camera=new Je(70,innerWidth/innerHeight,.05,420),this.postfx=new og(this.renderer,this.world,this.camera),this.applyQuality(),this.input=new U0(this.renderer.domElement),this.audio=new N0,this.hud=new Tg,this.cine=new X0(this),this.effects=new V0(this.world),this.pickups=new W0(this),this.player=new O0(this),this.player.attach(this.world),this.weapons=new H0(this),this.weapons.attach(this.world),this.weather=new q0(this.world,this.audio),this.caseUI=new Cg(this),this.shopUI=new Rg(this),ve.migrate(),this.saveUI=new Yg(this),this.inv=new pr,this.enemies=[],this.projectiles=[],this.traders=[],this.level=null,this.chapter=null,this.state="title",this.clock=new hc,this.everLocked=!1,this.timeScale=1,this.difficulty=Wn[this.settings.difficulty]||Wn.normal,this.resetProgress(),addEventListener("resize",()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.postfx.setSize(innerWidth,innerHeight)}),this.input.onLockChange=e=>{e&&(this.everLocked=!0),!e&&(this.state==="playing"||this.state==="cutscene")&&this.everLocked&&!this.suppressPause&&this.pause(),this.suppressPause=!1},addEventListener("keydown",e=>{e.code==="Tab"&&(e.preventDefault(),this.state==="playing"?this.openCase():this.state==="case"&&this.closeCase()),e.code==="Escape"&&(this.state==="case"?this.closeCase():this.state==="shop"?this.closeShop():this.saveUI.isOpen()&&this.saveUI.close()),(e.code==="Space"||e.code==="Enter")&&this.state==="cutscene"&&this.cine.skip()}),this.bindMenus(),this.renderer.domElement.addEventListener("click",()=>{(this.state==="playing"||this.state==="cutscene")&&!this.input.locked&&this.input.lock()}),Ss.quality=this.settings.quality,this.sky=new mg,this.world.add(this.sky.mesh),this.loadEnvironment(),this.loadChapter(1,{phase:"explore",fresh:!1,backdrop:!0}),this.state="title",Qt("loading").classList.add("hidden"),this.refreshTitle(),de.enabled&&de.init().then(()=>this.refreshTitle()).catch(()=>{}),this.loop()}bindMenus(){Qt("btn-start").onclick=()=>this.newGame(),Qt("btn-continue").onclick=()=>this.continueGame(),Qt("btn-load").onclick=()=>this.openSlots("load"),Qt("btn-load2").onclick=()=>this.openSlots("load"),Qt("btn-load3").onclick=()=>this.openSlots("load"),Qt("btn-resume").onclick=()=>this.resume(),Qt("btn-retry").onclick=()=>this.retry(),Qt("btn-title").onclick=()=>location.reload(),Qt("btn-title2").onclick=()=>location.reload(),Qt("btn-again").onclick=()=>location.reload(),document.querySelectorAll(".btn-settings").forEach(i=>i.onclick=()=>this.openSettings()),Qt("btn-settings-close").onclick=()=>this.closeSettings();const t=this.settings,e=(i,n,a=Number)=>{const r=Qt(i);r.type==="checkbox"?r.checked=!!t[n]:r.value=t[n],r.oninput=()=>{t[n]=r.type==="checkbox"?r.checked:a(r.value),this.applySettings()}};e("set-sens","sens"),e("set-vol","volume"),e("set-music","music"),e("set-invert","invertY"),e("set-quality","quality",String),e("set-diff","difficulty",String)}openSettings(){Qt("settings").classList.remove("hidden")}closeSettings(){Qt("settings").classList.add("hidden"),Mr.save(this.settings)}applySettings(){this.audio.setVolume(this.settings.volume),this.audio.setMusicVolume(this.settings.music),this.applyQuality(),Mr.save(this.settings)}applyQuality(){const t=this.settings.quality;this.renderer.setPixelRatio(t==="low"?Math.min(devicePixelRatio,.85):Math.min(devicePixelRatio,t==="high"?1.5:1.15)),this.renderer.shadowMap.enabled=t!=="low",this.postfx.setQuality(t),this.postfx.setSize(innerWidth,innerHeight)}loadEnvironment(){if(this.settings.quality==="low")return;const t=new lo(this.renderer);new lg().load("./hdri/sky_1k.hdr",e=>{e.mapping=fa,this.envMap=t.fromEquirectangular(e).texture,this.skyTex=e,t.dispose(),this.applyEnvironment()},void 0,()=>{})}applyEnvironment(){const t=this.level;if(!t)return;const e=this.settings.quality==="high";t.moon&&t.moon.shadow.mapSize.x!==(e?4096:2048)&&(t.moon.shadow.mapSize.set(e?4096:2048,e?4096:2048),t.moon.shadow.map&&(t.moon.shadow.map.dispose(),t.moon.shadow.map=null)),t.mats.ground.userData.uWet&&(t.mats.ground.userData.uWet.value=t.rain?1:0),this.world.fog&&this.sky.setFog(this.world.fog.color),this.sky.mesh.visible=this.settings.quality!=="low",this.envMap&&(this.world.environment=this.envMap,this.world.environmentIntensity=1.15,t.envApplied||(t.envApplied=!0,t.hemiBase*=.8,t.hemi&&(t.hemi.intensity=t.hemiBase)))}resetProgress(){this.inv=new pr("case_m"),this.inv.add("handgun",1),this.inv.add("ammo_hg",30),this.inv.add("herb",1),this.inv.add("flash",1),this.money=0,this.keyItems={},this.treasures=[],this.flags={},this.stats={kills:0,headshots:0,deaths:0,time:0,shots:0,hits:0},this.grenadeId="flash",this.player.maxHealth=100,this.weapons.currentItem=null,this.weapons.equip(this.inv.weapons()[0])}newGame(){this.audio.init(),this.applySettings(),this.difficulty=Wn[this.settings.difficulty]||Wn.normal,!(ve.load("auto")&&!confirm("开始新游戏会覆盖「自动存档」（手动存档 1–3 不受影响）。继续？"))&&(this.resetProgress(),this.hideScreens(),this.loadChapter(1,{phase:"explore",fresh:!0}),this.autosave(),this.state=this.cine.active?"cutscene":"playing",this.hud.show(!0),this.input.lock())}continueGame(){const t=ve.latest();if(!t){this.newGame();return}this.loadFromSlot(t.id,t.data)}retry(){const t=this.currentSlot??ve.last(),e=t!=null?ve.load(t):null;e?this.loadFromSlot(t,e):this.continueGame()}loadFromSlot(t,e){this.audio.init(),this.applySettings(),this.hideScreens(),Qt("slots").classList.add("hidden"),this.currentSlot=t,ve.setLast(t),this.applySave(e),this.state="playing",this.hud.show(!0),this.input.lock(),this.toast(`已读取：${ua(e).title}`,2.5)}refreshTitle(){const t=ve.latest();Qt("btn-continue").classList.toggle("hidden",!t),Qt("btn-load").classList.toggle("hidden",!ve.any()),Qt("continue-info").textContent=t?ua(t.data).title+"　"+ua(t.data).date:"";const e=Qt("cloud-info");e&&(e.textContent=de.enabled?de.user?`☁ 已登录 ${de.user.email||""}（在「读取存档」里管理云存档）`:"☁ 可在「读取存档」里登录账号，开启云存档":""),Qt("btn-load").classList.toggle("hidden",!ve.any()&&!de.enabled)}openSlots(t,e={}){this.slotReturn=this.state,this.state==="playing"&&(this.state="menu",this.suppressPause=!0,this.input.unlock()),this.saveUI.onClose=()=>{this.state==="menu"&&(this.state="playing",this.input.lock(),this.clock.getDelta())},this.saveUI.open(t,e)}hideScreens(){["title","gameover","victory","pause","settings"].forEach(t=>Qt(t).classList.add("hidden"))}pause(){this.state="paused",Qt("pause").classList.remove("hidden"),this.updatePauseStats()}resume(){Qt("pause").classList.add("hidden"),Qt("settings").classList.add("hidden"),this.state=this.cine.active?"cutscene":"playing",this.input.lock(),this.clock.getDelta()}updatePauseStats(){Qt("pause-stats").textContent=`${this.chapter.title}　难度：${this.difficulty.name}　◈ ${this.money.toLocaleString()}　击杀 ${this.stats.kills}`}snapshot(t){return{v:2,chapter:this.chapter.num,phase:this.chapter.phase,shrineId:t,inv:this.inv.serialize(),equipped:this.inv.items.indexOf(this.weapons.currentItem),money:this.money,keyItems:{...this.keyItems},treasures:[...this.treasures],flags:{...this.flags},stats:{...this.stats,shots:this.weapons.shots,hits:this.weapons.hits,headshotsW:this.weapons.headshots},maxHealth:this.player.maxHealth,health:this.player.health,difficulty:this.settings.difficulty,grenadeId:this.grenadeId}}saveTo(t,e){const i=ve.save(t,this.snapshot(e));return i&&(this.currentSlot=t,this.cloudSync(t)),this.refreshTitle(),i}autosave(){ve.save("auto",this.snapshot(null)),this.currentSlot="auto",this.cloudSync("auto")}cloudSync(t){if(!de.enabled||!de.user||!de.autoSync)return;const e=ve.load(t);e&&de.upload(t,e).then(()=>this.toast("☁ 已同步到云端",1.5)).catch(i=>this.toast("☁ 云同步失败："+(i.message||i),2.5))}applySave(t){this.difficulty=Wn[t.difficulty]||Wn.normal,this.inv=new pr,this.inv.load(t.inv),this.money=t.money,this.keyItems={...t.keyItems},this.treasures=[...t.treasures],this.flags={...t.flags},this.stats={...t.stats},this.weapons.shots=t.stats.shots||0,this.weapons.hits=t.stats.hits||0,this.weapons.headshots=t.stats.headshotsW||0,this.grenadeId=t.grenadeId||"flash",this.player.maxHealth=t.maxHealth||100,this.weapons.currentItem=null,this.loadChapter(t.chapter,{phase:t.phase,shrineId:t.shrineId,fresh:!1}),this.weapons.equip(this.inv.items[t.equipped]||this.inv.weapons()[0]),this.player.health=Math.max(40,t.health||100)}loadChapter(t,e){if(this.level&&this.level.dispose(),this.enemies.forEach(i=>i.dispose&&i.dispose()),this.enemies=[],this.projectiles.forEach(i=>this.world.remove(i.mesh)),this.projectiles=[],this.pickups.items=[],this.effects.clear(),this.qte=null,this.hud.qte(null),this.hud.boss(null),this.hud.timer(null),this.chapterNum=t,this.chapter=new $g[t](this),this.level=this.chapter.createLevel(this.world),this.traders=this.level.traders.map(i=>new B0(this.level,i)),this.weather.setEnabled(this.level.rain),this.applyEnvironment(),this.settings.quality!=="low"&&ug(this.level.mats,this.renderer).then(i=>{this.pbr=i}),e.backdrop){this.player.reset(this.level.points.start);return}this.chapter.start(e)}nextChapter(){this.changing||(this.changing=!0,Qt("fade").classList.add("on"),setTimeout(()=>{this.loadChapter(this.chapterNum+1,{fresh:!0}),this.autosave(),Qt("fade").classList.remove("on"),this.changing=!1},1200))}gameOver(){this.state="over",document.getElementById("chapter-card").classList.remove("show"),this.stats.deaths++;const t=this.currentSlot??ve.last(),e=t!=null?ve.load(t):null;e&&(e.stats.deaths=(e.stats.deaths||0)+1,ve.update(t,e)),this.audio.setMood("silent"),this.input.unlock(),setTimeout(()=>{Qt("gameover").classList.remove("hidden"),this.hud.show(!1)},2400)}victory(){this.state="won",document.getElementById("chapter-card").classList.remove("show"),this.input.unlock();const t=this.weapons,e=t.shots?Math.round(t.hits/t.shots*100):0,i=this.stats.time;let n=0;n+=i<1200?3:i<1800?2:i<2700?1:0,n+=e>=70?3:e>=55?2:e>=40?1:0,n+=this.stats.deaths===0?3:this.stats.deaths<=2?2:this.stats.deaths<=5?1:0,n+=this.settings.difficulty==="pro"?2:this.settings.difficulty==="normal"?1:0;const a=n>=10?"S":n>=8?"A":n>=5?"B":"C";Qt("rank").textContent=a,Qt("victory-stats").textContent=`用时 ${Math.floor(i/60)} 分 ${Math.floor(i%60)} 秒　难度 ${this.difficulty.name}
击杀 ${this.stats.kills}（爆头 ${this.stats.headshots}）
命中率 ${e}%　死亡 ${this.stats.deaths} 次
剩余资金 ◈ ${this.money.toLocaleString()}　宝物 ${this.treasures.length}`,Qt("victory").classList.remove("hidden"),this.hud.show(!1)}setObjective(t,e){this.hud.objective(t),this.objectiveTarget=e||null}toast(t,e){this.hud.toast(t,e)}panFor(t){return new E().setFromMatrixColumn(this.camera.matrixWorld,0).dot(t.clone().sub(this.camera.position).normalize())}get alertAll(){return this._alertAll}set alertAll(t){this._alertAll=t}alertNear(t,e){for(const i of this.enemies)!i.dead&&i.pos.distanceTo(t)<e&&!i.alert&&(i.alert=!0,this.onEnemyAlert(i))}onEnemyAlert(t){this.chapter.onEnemyAlert&&this.chapter.onEnemyAlert(t)}onCineStart(){(this.state==="playing"||this.state==="title")&&(this.state="cutscene"),this.hud.prompt(null),this.weapons.laser.visible=this.weapons.dot.visible=!1}onCineEnd(){this.state==="cutscene"&&(this.state="playing"),this.player.camPos.set(0,0,0)}rayTargetsWithEnemies(){if(this._rtFrame===this.frame)return this._rt;this._rtFrame=this.frame;const t=this.level.rayTargets.slice();for(const e of this.enemies)if(!e.dead)for(const i of e.hitboxes)t.push(i);for(const e of this.projectiles)e.kind==="dynamite"&&t.push(e.mesh);return this._rt=t,t}spawnEnemy(t,e,i=null){const n=new k0(this,e,t,i);return t==="villager"&&(n.mutateChance=this.chapter.mutateChance||0),this.enemies.push(n),n}spawnAtEdge(t="villager",e=null){const i=this.player.pos,n=this.level.spawnPoints,a=n.filter(h=>h.distanceTo(i)>18&&h.distanceTo(i)<70),r=a.length?a:n,o=r[Math.floor(Math.random()*r.length)],l=this.spawnEnemy(t,o.clone().add(new E((Math.random()-.5)*4,0,(Math.random()-.5)*4)),e);return l.alert=!0,l.setState("chase"),l}aliveCount(){return this.enemies.filter(t=>!t.dead&&!t.boss).length}addProjectile(t){return this.world.add(t.mesh),this.projectiles.push(t),t}spawnSickle(t){const e=new F(new Zi(.18,.025,4,10,Math.PI*1.2),new Lt({color:7829367,metalness:.8})),i=t.pos.clone().setY(1.7);e.position.copy(i);const n=this.player.pos.clone().setY(1.2).add(this.player.vel.clone().multiplyScalar(.4));this.addProjectile({kind:"blade",mesh:e,vel:n.sub(i).normalize().multiplyScalar(14),life:2.5,dmg:10,spin:20})}spawnBolt(t){const e=new F(new Dt(.015,.015,.5,4),new Lt({color:5917232})),i=t.pos.clone().setY(1.5);e.position.copy(i);const a=this.player.pos.clone().setY(1.2).sub(i).normalize();e.quaternion.setFromUnitVectors(new E(0,1,0),a),this.audio.whoosh(),this.addProjectile({kind:"blade",mesh:e,vel:a.multiplyScalar(24),life:2,dmg:15})}makeDynamiteMesh(){const t=new St,e=new F(new Dt(.05,.05,.26,6),new Lt({color:10496024,emissive:2097152}));t.add(e);const i=new F(new Te(.05,6,6),new ce({color:16765024}));i.position.y=.16,t.add(i);const n=new F(new Te(.3,6,6),new ce({visible:!1}));return t.add(n),{g:t,hit:n}}throwDynamite(t){const e=t.pos.clone().setY(1.8),i=this.player.pos.clone().add(this.player.vel.clone().multiplyScalar(.6)),n=1.1,a=14,r=new E((i.x-e.x)/n,(i.y-e.y+.5*a*n*n)/n,(i.z-e.z)/n);this.spawnDynamite(e,r,2)}spawnDynamite(t,e,i){const{g:n,hit:a}=this.makeDynamiteMesh();n.position.copy(t);const r={kind:"dynamite",mesh:a,group:n,vel:e.clone(),fuse:i,life:10};return a.userData.dynamite=r,this.world.add(n),this.projectiles.push(r),r.mesh=a,r.root=n,this.audio.fuse(),r}detonate(t){if(t.done)return;t.done=!0;const e=t.root.getWorldPosition(new E);this.world.remove(t.root);const i=this.projectiles.indexOf(t);i>=0&&this.projectiles.splice(i,1),this.explosion(e,4.8,34,12)}explosion(t,e,i,n){this.effects.explosion(t,e/5),this.audio.explosion(),this.player.shake=Math.max(this.player.shake,Math.max(0,1.6-this.player.pos.distanceTo(t)/15));for(const r of this.enemies){if(r.dead)continue;const o=r.pos.distanceTo(t);if(o<e+1){const l=r.pos.clone().sub(t).setY(0).normalize(),h=r.boss?n*.6*(1-o/(e+1))+3:n;r.knock(l,h)&&this.onEnemyKilled(r,!1)}}const a=this.player.pos.distanceTo(t);a<e&&this.player.damage(i*(1-a/e)+8,{pos:t});for(const r of this.level.barrels)r.alive&&r.mesh.position.distanceTo(t)<e&&setTimeout(()=>this.explodeBarrel(r),160);for(const r of this.level.breakables)r.alive&&r.mesh.position.distanceTo(t)<e&&this.breakCrate(r);for(const r of[...this.projectiles])r.kind==="dynamite"&&r.root.position.distanceTo(t)<e&&setTimeout(()=>this.detonate(r),120)}explodeBarrel(t){t.alive&&(t.alive=!1,t.mesh.visible=!1,this.level.removeCircle(t.col),this.level.removeRayTarget(t.mesh),this.explosion(t.mesh.position.clone(),6,45,14))}breakCrate(t){t.alive&&(t.alive=!1,t.mesh.visible=!1,t.col&&this.level.removeCircle(t.col),this.level.removeRayTarget(t.mesh),this.effects.splinters(t.mesh.position.clone()),this.audio.wood(),this.dropLoot(t.mesh.position.clone().setY(0),"crate"))}dropLoot(t,e){const i=Math.random(),n=this.inv.weapons().map(l=>qi[te[l.id].weapon].ammo),a={ammo_hg:[5,10],ammo_sg:[3,5],ammo_rf:[2,4],ammo_mg:[2,3]},r=()=>{const l=n[Math.floor(Math.random()*n.length)],[h,c]=a[l];this.pickups.spawn("item",t.clone(),{id:l,amount:h+Math.floor(Math.random()*(c-h+1))})};if(e==="crate"){i<.35?this.pickups.spawn("money",t,{amount:100+Math.floor(Math.random()*5)*100}):i<.58?r():i<.72?this.pickups.spawn("item",t,{id:"herb"}):i<.77?this.pickups.spawn("item",t,{id:"egg"}):i<.8&&this.pickups.spawn("item",t,{id:"shroom"});return}if(i>.6)return;const o=Math.random();o<.3?this.pickups.spawn("money",t,{amount:100+Math.floor(Math.random()*8)*50}):o<.75?r():o<.88?this.pickups.spawn("item",t,{id:"herb"}):o<.94?this.pickups.spawn("item",t,{id:Math.random()<.5?"flash":"frag"}):this.pickups.spawn("item",t,{id:"shroom"})}onEnemyKilled(t,e){this.stats.kills++,e&&this.stats.headshots++,this.effects.bloodPool(t.pos),t.boss||this.dropLoot(t.pos.clone().setY(0),"enemy"),this.chapter.onEnemyKilled(t,e)}onPlayerHurt(t,e){if(this.postfx.u.damage.value=Math.min(1,.4+t/50),e&&e.pos){const i=e.pos.clone().sub(this.player.pos),n=Math.atan2(i.x,i.z)-Math.atan2(-Math.sin(this.player.yaw),-Math.cos(this.player.yaw));this.hud.damageFrom(-n)}}startQTE(t,e,i,n,a){this.qte||this.player.dead||(this.qte={text:t,dur:e,t:0,ok:i,fail:n,src:a},this.audio.qte())}openCase(){this.state="case",this.suppressPause=!0,this.input.unlock(),this.caseUI.open(),this.hud.prompt(null)}closeCase(){this.caseUI.close(),this.state="playing",this.input.lock(),this.clock.getDelta()}openShop(){this.state="shop",this.suppressPause=!0,this.input.unlock(),this.shopUI.open(),this.prevMood=this.audio.mood,this.audio.setMood("safe")}closeShop(){this.shopUI.close(),this.state="playing",this.input.lock(),this.audio.setMood(this.prevMood||"tension"),this.clock.getDelta()}useHeal(t){const e=te[t.id],i=this.player;return e.maxUp&&(i.maxHealth+=e.maxUp),i.health>=i.maxHealth&&!e.maxUp?(this.toast("体力已满"),!1):(i.heal(e.heal),this.inv.remove(t),this.audio.heal(),this.toast(`使用了 ${e.name}`,1.5),!0)}quickHeal(){const t=["egg","herb","herb2","herbmix","spray"];for(const e of t){const i=this.inv.items.find(n=>n.id===e);if(i){this.player.startAction("heal",.6),this.useHeal(i);return}}this.toast("没有回复道具")}collect(t){const e=this;switch(t.kind){case"money":this.money+=t.amount,this.audio.cash(),this.toast(`◈ +${t.amount}`,1.2);break;case"treasure":this.treasures.push(t.id),t.flag&&(this.flags[t.flag]=!0),this.audio.pickup(),this.toast(`获得宝物：${un[t.id].name}（可卖给商人）`,2.5);break;case"key":this.keyItems[t.id]=!0,t.flag&&(this.flags[t.flag]=!0),this.audio.pickup(),this.toast(`获得关键道具：${Uo[t.id].name}`,3),this.chapter.onPickupKey&&this.chapter.onPickupKey(t.id);break;case"item":{const i=te[t.id],n=this.inv.add(t.id,t.amount);if(n>=t.amount){this.toast("手提箱放不下了（Tab 整理）");return}if(n>0){t.amount=n,t.label=`${i.name} ×${n}`,this.toast("手提箱只放得下一部分"),this.audio.pickup();return}if(t.flag&&(this.flags[t.flag]=!0),i.type==="weapon"){const a=this.inv.items.find(r=>r.id===t.id&&r!==this.weapons.currentItem);e.weapons.equip(a),this.toast(`获得 ${i.name}！按数字键切换武器`,3)}else this.toast(`拾取 ${i.name}${t.amount>1?" ×"+t.amount:""}`,1.4);this.audio.pickup();break}}this.pickups.remove(t)}throwGrenade(){const t=this.player;let e=this.grenadeId&&this.inv.count(this.grenadeId)?this.grenadeId:this.inv.has("flash")?"flash":this.inv.has("frag")?"frag":null;if(!e){this.toast("没有投掷物");return}this.inv.consume(e,1);const i=new F(new Te(.1,8,8),new Lt({color:e==="flash"?14540253:4872762}));i.position.copy(t.pos).setY(1.6);const a=new E(-Math.sin(t.yaw),0,-Math.cos(t.yaw)).multiplyScalar(13).setY(5+t.pitch*8);this.addProjectile({kind:e,mesh:i,vel:a,life:3,fuse:e==="frag"?1.6:99})}detonateFlash(t){this.effects.flashbang(t),this.audio.flash();const e=t.clone().sub(this.camera.position).normalize(),i=new E;this.camera.getWorldDirection(i),i.dot(e)>.5&&t.distanceTo(this.player.pos)<14&&(this.postfx.u.flash.value=.7);for(const n of this.enemies)if(!(n.dead||n.pos.distanceTo(t)>11)){if(n.type==="mutant"){n.hp=0,n.die(null,!1),this.onEnemyKilled(n,!1);continue}if(n.stunFlash){n.stunFlash();continue}n.setState("stagger"),n.staggerKind="head",n.boss||(n.stateT=-1.5),this.player.grabbed===n&&(this.player.grabbed=null)}}updateGameplay(t){const e=this.player,i=this.input;if(this.stats.time+=t,this.qte){const o=this.qte;o.t+=t/Math.max(.3,this.timeScale),this.hud.qte(`${o.text}　[ SPACE ]`,1-o.t/o.dur),i.hit("Space")?(this.qte=null,this.hud.qte(null),o.ok&&o.ok(),this.audio.pickup()):o.t>=o.dur&&(this.qte=null,this.hud.qte(null),o.fail&&o.fail())}this.timeScale=this.qte?.45:1,e.update(t,i,this.camera,this.settings),this.weapons.update(t,i);let n=null;if(e.grabbed){if(n="连按 F 挣脱！",i.hit("KeyF")&&(this.grabMash=(this.grabMash||0)+1,e.shake=.3),this.grabMash>=7){const o=e.grabbed;e.grabbed=null,this.grabMash=0,o.knock(o.pos.clone().sub(e.pos).normalize(),1),this.audio.kick()}}else if(!e.dead&&!e.busy()){const o=e.forward(new E),l=(v,m)=>!v.dead&&v.pos.distanceTo(e.pos)<m&&o.dot(v.pos.clone().sub(e.pos).setY(0).normalize())>.2,h=this.enemies.find(v=>v.state==="stagger"&&l(v,v.boss?3.8:2.6)),c=!h&&this.enemies.find(v=>v.state==="knocked"&&v.stateT>.4&&v.pos.distanceTo(e.pos)<2.2),d=this.chapter.interactions().find(v=>e.pos.distanceTo(v.pos)<v.r),u=this.traders.find(v=>e.pos.distanceTo(v.stall.interact)<2.4),f=this.level.shrines.find(v=>e.pos.distanceTo(v.pos)<2),g=this.pickups.nearest(e.pos);if(h){const v=h.staggerKind==="leg";n=v?"F · 膝撞":"F · 回旋踢",i.hit("KeyF")&&(e.yaw=Math.atan2(-(h.pos.x-e.pos.x),-(h.pos.z-e.pos.z)),e.startAction(v?"knee":"kick",v?.55:.6),this.kickPending={t:.22,knee:v,target:h})}else c?(n="F · 补刀",i.hit("KeyF")&&(e.startAction("stab",.5),this.stabPending={t:.25,target:c})):d?(n=d.label,i.hit("KeyF")&&d.fn()):u?(n="F · 和提灯商人交易",i.hit("KeyF")&&this.openShop()):f?(n="F · 在灯龛前存档",i.hit("KeyF")&&(this.chapter.canSave()?(this.autosave(),this.openSlots("save",{shrineId:f.id})):this.toast("危险尚未解除，现在无法存档"))):g&&g.kind!=="money"&&(n=`F · 拾取 ${g.label}`,i.hit("KeyF")&&this.collect(g));for(const v of[...this.pickups.items])v.kind==="money"&&Math.hypot(v.g.position.x-e.pos.x,v.g.position.z-e.pos.z)<1.1&&this.collect(v);i.hit("KeyV")&&(e.startAction("knife",.38),this.knifePending=.14,this.audio.slash()),i.hit("KeyH")&&this.quickHeal(),i.hit("KeyG")&&this.throwGrenade()}if(this.kickPending&&(this.kickPending.t-=t,this.kickPending.t<=0)){const{knee:o,target:l}=this.kickPending;this.kickPending=null,this.audio.kick(),e.shake=.5;const h=e.forward(new E);for(const c of this.enemies){if(c.dead)continue;const d=c.pos.clone().sub(e.pos).setY(0),u=d.length();if(o?c===l:u<(c.boss?3.8:3)&&h.dot(d.normalize())>0){const g=c.knock(d.normalize(),o?c.boss?8:6:c.boss?6:4);this.effects.blood(c.pos.clone().setY(1.4),6),g&&this.onEnemyKilled(c,!1)}}}if(this.stabPending&&(this.stabPending.t-=t,this.stabPending.t<=0)){const o=this.stabPending.target;this.stabPending=null,o.dead||(this.audio.flesh(),this.effects.blood(o.pos.clone().setY(.3),12),o.knock(new E,6)&&this.onEnemyKilled(o,!1))}if(this.knifePending!=null&&(this.knifePending-=t,this.knifePending<=0)){this.knifePending=null;const o=e.forward(new E);for(const l of this.enemies){if(l.dead)continue;const h=l.pos.clone().sub(e.pos).setY(0);if(h.length()<1.9+l.radius*.5&&o.dot(h.normalize())>.3){this.audio.flesh(),this.effects.blood(l.pos.clone().setY(1.2),5);const d=l.state==="stagger"&&l.staggerKind==="leg"?"head":"body";l.takeHit(1.3,d,o)&&this.onEnemyKilled(l,!1)}}for(const l of this.level.breakables)if(l.alive&&l.mesh.position.distanceTo(e.pos.clone().setY(l.mesh.position.y))<1.7){const h=l.mesh.position.clone().sub(e.pos).setY(0).normalize();o.dot(h)>.2&&this.breakCrate(l)}for(const l of this.level.barrels)l.alive&&l.mesh.position.distanceTo(e.pos.clone().setY(.6))<1.5}this.hud.prompt(this.qte?null:n);const a=t*this.timeScale;for(const o of this.enemies)o.update(a);for(let o=this.enemies.length-1;o>=0;o--){const l=this.enemies[o];l.dead&&l.removeT>9&&!l.boss&&(l.dispose(),this.enemies.splice(o,1))}this.updateProjectiles(a),this.chapter.update(t);for(const o of this.traders)o.update(t,e.pos);const r=this.enemies.some(o=>!o.dead&&o.alert&&o.pos.distanceTo(e.pos)<20);["boss","safe"].includes(this.audio.mood)||this.audio.setMood(r?"combat":this.chapter.phase==="explore"?"calm":"tension"),this.postfx.u.lowHp.value=e.health/e.maxHealth<.3?.6:0,e.dead&&this.state==="playing"&&this.gameOver()}updateProjectiles(t){const e=this.player;for(let i=this.projectiles.length-1;i>=0;i--){const n=this.projectiles[i];if(n.life-=t,n.kind==="dynamite"){const r=n.root;n.vel.y-=14*t,r.position.addScaledVector(n.vel,t),r.position.y<.1&&(r.position.y=.1,n.vel.multiplyScalar(.3),n.vel.y=Math.abs(n.vel.y)*.3),r.rotation.x+=t*8,n.fuse-=t,n.fuse<=0&&this.detonate(n);continue}if(n.kind==="flash"||n.kind==="frag"){n.vel.y-=14*t,n.mesh.position.addScaledVector(n.vel,t),n.fuse-=t;const r=n.mesh.position.y<=.12;if(r&&(n.mesh.position.y=.12,n.vel.multiplyScalar(.4),n.vel.y=Math.abs(n.vel.y)*.3),n.kind==="flash"&&(r||n.life<=0)||n.kind==="frag"&&n.fuse<=0){const o=n.mesh.position.clone();this.world.remove(n.mesh),this.projectiles.splice(i,1),n.kind==="flash"?this.detonateFlash(o):this.explosion(o,6,30,16)}continue}n.mesh.position.addScaledVector(n.vel,t),n.spin&&(n.mesh.rotation.x+=t*n.spin),n.mesh.position.distanceTo(e.pos.clone().setY(1.2))<.7&&!e.dead&&(e.damage(n.dmg,{pos:n.mesh.position.clone().sub(n.vel)})&&this.effects.blood(e.pos.clone().setY(1.3),5),n.life=0),(n.life<=0||n.mesh.position.y<0)&&(this.world.remove(n.mesh),this.projectiles.splice(i,1))}}loop(){requestAnimationFrame(()=>this.loop());const t=Math.min(.05,this.clock.getDelta());this.frame=(this.frame||0)+1;const e=performance.now()/1e3,i=this.state;if(this.hud.show(i==="playing"),i==="playing")this.updateGameplay(t),this.pickups.update(t),this.hud.update(t,this);else if(i==="over"){this.player.update(t,this.input,this.camera,this.settings);for(const n of this.enemies)n.update(t)}else if(i==="cutscene"){this.cine.update(t,this.camera),this.player.rig.neutral(),this.player.rig.apply(t,6),this.player.model.position.copy(this.player.pos),this.player.model.visible=!0;for(const n of this.enemies)n.animate&&(n.animate(t),n.model.position.copy(n.pos));for(const n of this.traders)n.update(t,this.player.pos);this.cine.active&&this.input.hit("Space")&&this.cine.skip()}else if(i==="title"){const n=e*.05;this.camera.position.set(Math.sin(n)*30,9,Math.cos(n)*30+10),this.camera.lookAt(0,2,0)}else if(i==="case"||i==="shop")for(const n of this.traders)n.update(t,this.player.pos);if(this.level){this.level.camPos=this.camera.position,this.level.update(t,e),this.sky.update(t,this.camera.position,this.weather.flash);const n=this.level.moon;n.position.set(this.player.pos.x-40,60,this.player.pos.z-25),n.target.position.copy(this.player.pos),n.target.updateMatrixWorld(),this.weather.update(t,this.camera,this.level,this.level.isIndoors?this.level.isIndoors(this.player.pos):!1)}this.effects.update(t),this.audio.tick(),this.postfx.render(t,this.world,this.camera),this.input.endFrame()}}const Zg=new jg(document.getElementById("game"));window.__game=Zg;
