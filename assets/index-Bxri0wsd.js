(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const s of n)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(n){const s={};return n.integrity&&(s.integrity=n.integrity),n.referrerPolicy&&(s.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?s.credentials="include":n.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(n){if(n.ep)return;n.ep=!0;const s=e(n);fetch(n.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gr="170",Ql=0,Wr=1,th=2,ol=1,ll=2,mi=3,Ui=0,ke=1,Oe=2,vi=0,Zi=1,$e=2,Xr=3,qr=4,eh=5,Yi=100,ih=101,nh=102,sh=103,ah=104,rh=200,oh=201,lh=202,hh=203,Ca=204,Pa=205,ch=206,dh=207,uh=208,fh=209,ph=210,mh=211,gh=212,_h=213,vh=214,La=0,Da=1,Ia=2,wn=3,Ua=4,Na=5,Fa=6,Oa=7,hl=0,xh=1,Mh=2,Ii=0,cl=1,dl=2,ul=3,_r=4,yh=5,fl=6,pl=7,ml=300,bn=301,En=302,ka=303,Ba=304,Os=306,Ds=1e3,ji=1001,za=1002,ii=1003,Sh=1004,es=1005,ri=1006,qs=1007,Ki=1008,yi=1009,gl=1010,_l=1011,Yn=1012,vr=1013,Qi=1014,gi=1015,xi=1016,xr=1017,Mr=1018,Tn=1020,vl=35902,xl=1021,Ml=1022,ei=1023,yl=1024,Sl=1025,yn=1026,An=1027,wl=1028,yr=1029,bl=1030,Sr=1031,wr=1033,Ts=33776,As=33777,Rs=33778,Cs=33779,Ha=35840,Ga=35841,Va=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,$a=37808,ja=37809,Ka=37810,Za=37811,Ja=37812,Qa=37813,tr=37814,er=37815,ir=37816,nr=37817,sr=37818,ar=37819,rr=37820,or=37821,Ps=36492,lr=36494,hr=36495,El=36283,cr=36284,dr=36285,ur=36286,wh=3200,bh=3201,Tl=0,Eh=1,Li="",Ne="srgb",Pn="srgb-linear",ks="linear",te="srgb",en=7680,Yr=519,Th=512,Ah=513,Rh=514,Al=515,Ch=516,Ph=517,Lh=518,Dh=519,$r=35044,jr="300 es",_i=2e3,Is=2001;class Ln{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ys=Math.PI/180,fr=180/Math.PI;function jn(){const a=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Re[a&255]+Re[a>>8&255]+Re[a>>16&255]+Re[a>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]).toLowerCase()}function Fe(a,t,e){return Math.max(t,Math.min(e,a))}function Ih(a,t){return(a%t+t)%t}function $s(a,t,e){return(1-e)*a+e*t}function On(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ue(a,t){switch(t.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}class Tt{constructor(t=0,e=0){Tt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,i,n,s,o,r,l,c){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c)}set(t,e,i,n,s,o,r,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=r,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=n[0],m=n[3],p=n[6],v=n[1],y=n[4],x=n[7],P=n[2],A=n[5],R=n[8];return s[0]=o*_+r*v+l*P,s[3]=o*m+r*y+l*A,s[6]=o*p+r*x+l*R,s[1]=c*_+h*v+d*P,s[4]=c*m+h*y+d*A,s[7]=c*p+h*x+d*R,s[2]=u*_+f*v+g*P,s[5]=u*m+f*y+g*A,s[8]=u*p+f*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*r*c-i*s*h+i*r*l+n*s*c-n*o*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=h*o-r*c,u=r*l-h*s,f=c*s-o*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(r*i-n*o)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*s-r*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*r)+o+t,-n*c,n*l,-n*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(js.makeScale(t,e)),this}rotate(t){return this.premultiply(js.makeRotation(-t)),this}translate(t,e){return this.premultiply(js.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const js=new Ot;function Rl(a){for(let t=a.length-1;t>=0;--t)if(a[t]>=65535)return!0;return!1}function Us(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function Uh(){const a=Us("canvas");return a.style.display="block",a}const Kr={};function Xn(a){a in Kr||(Kr[a]=!0,console.warn(a))}function Nh(a,t,e){return new Promise(function(i,n){function s(){switch(a.clientWaitSync(t,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:n();break;case a.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function Fh(a){const t=a.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Oh(a){const t=a.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qt={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(a,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(a.r=Mi(a.r),a.g=Mi(a.g),a.b=Mi(a.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(a.applyMatrix3(this.spaces[t].toXYZ),a.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(a.r=Sn(a.r),a.g=Sn(a.g),a.b=Sn(a.b))),a},fromWorkingColorSpace:function(a,t){return this.convert(a,this.workingColorSpace,t)},toWorkingColorSpace:function(a,t){return this.convert(a,t,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Li?ks:this.spaces[a].transfer},getLuminanceCoefficients:function(a,t=this.workingColorSpace){return a.fromArray(this.spaces[t].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,t,e){return a.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}};function Mi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function Sn(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}const Zr=[.64,.33,.3,.6,.15,.06],Jr=[.2126,.7152,.0722],Qr=[.3127,.329],to=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eo=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[Pn]:{primaries:Zr,whitePoint:Qr,transfer:ks,toXYZ:to,fromXYZ:eo,luminanceCoefficients:Jr,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:Zr,whitePoint:Qr,transfer:te,toXYZ:to,fromXYZ:eo,luminanceCoefficients:Jr,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let nn;class kh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{nn===void 0&&(nn=Us("canvas")),nn.width=t.width,nn.height=t.height;const i=nn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=nn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Us("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bh=0;class Cl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=jn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,r=n.length;o<r;o++)n[o].isDataTexture?s.push(Ks(n[o].image)):s.push(Ks(n[o]))}else s=Ks(n);i.url=s}return e||(t.images[this.uuid]=i),i}}function Ks(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?kh.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zh=0;class De extends Ln{constructor(t=De.DEFAULT_IMAGE,e=De.DEFAULT_MAPPING,i=ji,n=ji,s=ri,o=Ki,r=ei,l=yi,c=De.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=jn(),this.name="",this.source=new Cl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=ml;De.DEFAULT_ANISOTROPY=1;class ne{constructor(t=0,e=0,i=0,n=1){ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,P=(p+1)/2,A=(h+u)/4,R=(d+_)/4,L=(g+m)/4;return y>x&&y>P?y<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(y),n=A/i,s=R/i):x>P?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=A/n,s=L/n):P<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(P),i=R/s,n=L/s),this.set(i,n,s,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hh extends Ln{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new De(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cl(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Hh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Pl extends De{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ii,this.minFilter=ii,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gh extends De{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ii,this.minFilter=ii,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,r){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3];const u=s[o+0],f=s[o+1],g=s[o+2],_=s[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(r===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-r;const p=l*u+c*f+h*g+d*_,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),A=Math.atan2(P,p*v);m=Math.sin(m*A)/P,r=Math.sin(r*A)/P}const x=r*v;if(l=l*m+u*x,c=c*m+f*x,h=h*m+g*x,d=d*m+_*x,m===1-r){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,o){const r=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=r*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-r*f,t[e+2]=c*g+h*f+r*u-l*d,t[e+3]=h*g-r*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,s=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(i/2),h=r(n/2),d=r(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],r=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+r+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>r&&i>d){const f=2*Math.sqrt(1+i-r-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(r>d){const f=2*Math.sqrt(1+r-i-d);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-r);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,s=t._z,o=t._w,r=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*r+n*c-s*l,this._y=n*h+o*l+s*r-i*c,this._z=s*h+o*c+i*l-n*r,this._w=o*h-i*r-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,s=this._z,o=this._w;let r=o*t._w+i*t._x+n*t._y+s*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,r),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=n*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,i=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(io.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(io.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*n-r*i),h=2*(r*e-s*n),d=2*(s*i-o*e);return this.x=e+l*c+o*d-r*h,this.y=i+l*h+r*c-s*d,this.z=n+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,s=t.z,o=e.x,r=e.y,l=e.z;return this.x=n*l-s*r,this.y=s*o-i*l,this.z=i*r-n*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zs.copy(this).projectOnVector(t),this.sub(Zs)}reflect(t){return this.sub(Zs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Fe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zs=new E,io=new Kn;class Zn{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ze.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ze.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Ze.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Ze):Ze.fromBufferAttribute(s,o),Ze.applyMatrix4(t.matrixWorld),this.expandByPoint(Ze);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),is.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),is.copy(i.boundingBox)),is.applyMatrix4(t.matrixWorld),this.union(is)}const n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ze),Ze.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(kn),ns.subVectors(this.max,kn),sn.subVectors(t.a,kn),an.subVectors(t.b,kn),rn.subVectors(t.c,kn),bi.subVectors(an,sn),Ei.subVectors(rn,an),ki.subVectors(sn,rn);let e=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-ki.z,ki.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-ki.y,ki.x,0];return!Js(e,sn,an,rn,ns)||(e=[1,0,0,0,1,0,0,0,1],!Js(e,sn,an,rn,ns))?!1:(ss.crossVectors(bi,Ei),e=[ss.x,ss.y,ss.z],Js(e,sn,an,rn,ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ze).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ze).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ci=[new E,new E,new E,new E,new E,new E,new E,new E],Ze=new E,is=new Zn,sn=new E,an=new E,rn=new E,bi=new E,Ei=new E,ki=new E,kn=new E,ns=new E,ss=new E,Bi=new E;function Js(a,t,e,i,n){for(let s=0,o=a.length-3;s<=o;s+=3){Bi.fromArray(a,s);const r=n.x*Math.abs(Bi.x)+n.y*Math.abs(Bi.y)+n.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=i.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>r)return!1}return!0}const Vh=new Zn,Bn=new E,Qs=new E;class Bs{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Vh.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bn.subVectors(t,this.center);const e=Bn.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Bn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bn.copy(t.center).add(Qs)),this.expandByPoint(Bn.copy(t.center).sub(Qs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const di=new E,ta=new E,as=new E,Ti=new E,ea=new E,rs=new E,ia=new E;class br{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ta.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(ta);const s=t.distanceTo(e)*.5,o=-this.direction.dot(as),r=Ti.dot(this.direction),l=-Ti.dot(as),c=Ti.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*l-r,u=o*r-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*r)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+r)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+r)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+r)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(ta).addScaledVector(as,u),f}intersectSphere(t,e){di.subVectors(t.center,this.origin);const i=di.dot(this.direction),n=di.dot(di)-i*i,s=t.radius*t.radius;if(n>s)return null;const o=Math.sqrt(s-n),r=i-o,l=i+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,r,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(r=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(r=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||r>n)||((r>i||i!==i)&&(i=r),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,i,n,s){ea.subVectors(e,t),rs.subVectors(i,t),ia.crossVectors(ea,rs);let o=this.direction.dot(ia),r;if(o>0){if(n)return null;r=1}else if(o<0)r=-1,o=-o;else return null;Ti.subVectors(this.origin,t);const l=r*this.direction.dot(rs.crossVectors(Ti,rs));if(l<0)return null;const c=r*this.direction.dot(ea.cross(Ti));if(c<0||l+c>o)return null;const h=-r*Ti.dot(ia);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class de{constructor(t,e,i,n,s,o,r,l,c,h,d,u,f,g,_,m){de.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,r,l,c,h,d,u,f,g,_,m)}set(t,e,i,n,s,o,r,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=r,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/on.setFromMatrixColumn(t,0).length(),s=1/on.setFromMatrixColumn(t,1).length(),o=1/on.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),r=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=o*h,f=o*d,g=r*h,_=r*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-r*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*r,e[4]=g*r-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-r,e[2]=f*r-g,e[6]=_+u*r,e[10]=o*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*r,e[4]=-o*d,e[8]=g+f*r,e[1]=f+g*r,e[5]=o*h,e[9]=_-u*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=r*h,_=r*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const u=o*l,f=o*c,g=r*l,_=r*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-r*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*l,f=o*c,g=r*l,_=r*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=r*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wh,t,Xh)}lookAt(t,e,i){const n=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Ai.crossVectors(i,ze),Ai.lengthSq()===0&&(Math.abs(i.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Ai.crossVectors(i,ze)),Ai.normalize(),os.crossVectors(ze,Ai),n[0]=Ai.x,n[4]=os.x,n[8]=ze.x,n[1]=Ai.y,n[5]=os.y,n[9]=ze.y,n[2]=Ai.z,n[6]=os.z,n[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,s=this.elements,o=i[0],r=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],v=i[3],y=i[7],x=i[11],P=i[15],A=n[0],R=n[4],L=n[8],b=n[12],S=n[1],C=n[5],H=n[9],z=n[13],X=n[2],K=n[6],W=n[10],J=n[14],V=n[3],st=n[7],dt=n[11],wt=n[15];return s[0]=o*A+r*S+l*X+c*V,s[4]=o*R+r*C+l*K+c*st,s[8]=o*L+r*H+l*W+c*dt,s[12]=o*b+r*z+l*J+c*wt,s[1]=h*A+d*S+u*X+f*V,s[5]=h*R+d*C+u*K+f*st,s[9]=h*L+d*H+u*W+f*dt,s[13]=h*b+d*z+u*J+f*wt,s[2]=g*A+_*S+m*X+p*V,s[6]=g*R+_*C+m*K+p*st,s[10]=g*L+_*H+m*W+p*dt,s[14]=g*b+_*z+m*J+p*wt,s[3]=v*A+y*S+x*X+P*V,s[7]=v*R+y*C+x*K+P*st,s[11]=v*L+y*H+x*W+P*dt,s[15]=v*b+y*z+x*J+P*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],r=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+s*l*d-n*c*d-s*r*u+i*c*u+n*r*f-i*l*f)+_*(+e*l*f-e*c*u+s*o*u-n*o*f+n*c*h-s*l*h)+m*(+e*c*d-e*r*f-s*o*d+i*o*f+s*r*h-i*c*h)+p*(-n*r*h-e*l*d+e*r*u+n*o*d-i*o*u+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],r=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],v=d*m*c-_*u*c+_*l*f-r*m*f-d*l*p+r*u*p,y=g*u*c-h*m*c-g*l*f+o*m*f+h*l*p-o*u*p,x=h*_*c-g*d*c+g*r*f-o*_*f-h*r*p+o*d*p,P=g*d*l-h*_*l-g*r*u+o*_*u+h*r*m-o*d*m,A=e*v+i*y+n*x+s*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=v*R,t[1]=(_*u*s-d*m*s-_*n*f+i*m*f+d*n*p-i*u*p)*R,t[2]=(r*m*s-_*l*s+_*n*c-i*m*c-r*n*p+i*l*p)*R,t[3]=(d*l*s-r*u*s-d*n*c+i*u*c+r*n*f-i*l*f)*R,t[4]=y*R,t[5]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*p+e*u*p)*R,t[6]=(g*l*s-o*m*s-g*n*c+e*m*c+o*n*p-e*l*p)*R,t[7]=(o*u*s-h*l*s+h*n*c-e*u*c-o*n*f+e*l*f)*R,t[8]=x*R,t[9]=(g*d*s-h*_*s-g*i*f+e*_*f+h*i*p-e*d*p)*R,t[10]=(o*_*s-g*r*s+g*i*c-e*_*c-o*i*p+e*r*p)*R,t[11]=(h*r*s-o*d*s-h*i*c+e*d*c+o*i*f-e*r*f)*R,t[12]=P*R,t[13]=(h*_*n-g*d*n+g*i*u-e*_*u-h*i*m+e*d*m)*R,t[14]=(g*r*n-o*_*n-g*i*l+e*_*l+o*i*m-e*r*m)*R,t[15]=(o*d*n-h*r*n+h*i*l-e*d*l-o*i*u+e*r*u)*R,this}scale(t){const e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,r=t.y,l=t.z,c=s*o,h=s*r;return this.set(c*o+i,c*r-n*l,c*l+n*r,0,c*r+n*l,h*r+i,h*l-n*o,0,c*l-n*r,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,s=e._x,o=e._y,r=e._z,l=e._w,c=s+s,h=o+o,d=r+r,u=s*c,f=s*h,g=s*d,_=o*h,m=o*d,p=r*d,v=l*c,y=l*h,x=l*d,P=i.x,A=i.y,R=i.z;return n[0]=(1-(_+p))*P,n[1]=(f+x)*P,n[2]=(g-y)*P,n[3]=0,n[4]=(f-x)*A,n[5]=(1-(u+p))*A,n[6]=(m+v)*A,n[7]=0,n[8]=(g+y)*R,n[9]=(m-v)*R,n[10]=(1-(u+_))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let s=on.set(n[0],n[1],n[2]).length();const o=on.set(n[4],n[5],n[6]).length(),r=on.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],Je.copy(this);const c=1/s,h=1/o,d=1/r;return Je.elements[0]*=c,Je.elements[1]*=c,Je.elements[2]*=c,Je.elements[4]*=h,Je.elements[5]*=h,Je.elements[6]*=h,Je.elements[8]*=d,Je.elements[9]*=d,Je.elements[10]*=d,e.setFromRotationMatrix(Je),i.x=s,i.y=o,i.z=r,this}makePerspective(t,e,i,n,s,o,r=_i){const l=this.elements,c=2*s/(e-t),h=2*s/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n);let f,g;if(r===_i)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(r===Is)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,s,o,r=_i){const l=this.elements,c=1/(e-t),h=1/(i-n),d=1/(o-s),u=(e+t)*c,f=(i+n)*h;let g,_;if(r===_i)g=(o+s)*d,_=-2*d;else if(r===Is)g=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const on=new E,Je=new de,Wh=new E(0,0,0),Xh=new E(1,1,1),Ai=new E,os=new E,ze=new E,no=new de,so=new Kn;class oi{constructor(t=0,e=0,i=0,n=oi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,s=n[0],o=n[4],r=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return no.makeRotationFromQuaternion(t),this.setFromRotationMatrix(no,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return so.setFromEuler(this),this.setFromQuaternion(so,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}oi.DEFAULT_ORDER="XYZ";class Er{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qh=0;const ao=new E,ln=new Kn,ui=new de,ls=new E,zn=new E,Yh=new E,$h=new Kn,ro=new E(1,0,0),oo=new E(0,1,0),lo=new E(0,0,1),ho={type:"added"},jh={type:"removed"},hn={type:"childadded",child:null},na={type:"childremoved",child:null};class Me extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new E,e=new oi,i=new Kn,n=new E(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Ot}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ln.setFromAxisAngle(t,e),this.quaternion.multiply(ln),this}rotateOnWorldAxis(t,e){return ln.setFromAxisAngle(t,e),this.quaternion.premultiply(ln),this}rotateX(t){return this.rotateOnAxis(ro,t)}rotateY(t){return this.rotateOnAxis(oo,t)}rotateZ(t){return this.rotateOnAxis(lo,t)}translateOnAxis(t,e){return ao.copy(t).applyQuaternion(this.quaternion),this.position.add(ao.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ro,t)}translateY(t){return this.translateOnAxis(oo,t)}translateZ(t){return this.translateOnAxis(lo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ls.copy(t):ls.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(zn,ls,this.up):ui.lookAt(ls,zn,this.up),this.quaternion.setFromRotationMatrix(ui),n&&(ui.extractRotation(n.matrixWorld),ln.setFromRotationMatrix(ui),this.quaternion.premultiply(ln.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ho),hn.child=t,this.dispatchEvent(hn),hn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jh),na.child=t,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ho),hn.child=t,this.dispatchEvent(hn),hn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,t,Yh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zn,$h,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(t.materials,this.material[l]));n.material=r}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let r=0;r<this.children.length;r++)n.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];n.animations.push(s(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(r){const l=[];for(const c in r){const h=r[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Me.DEFAULT_UP=new E(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qe=new E,fi=new E,sa=new E,pi=new E,cn=new E,dn=new E,co=new E,aa=new E,ra=new E,oa=new E,la=new ne,ha=new ne,ca=new ne;class ti{constructor(t=new E,e=new E,i=new E){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Qe.subVectors(t,e),n.cross(Qe);const s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){Qe.subVectors(n,e),fi.subVectors(i,e),sa.subVectors(t,e);const o=Qe.dot(Qe),r=Qe.dot(fi),l=Qe.dot(sa),c=fi.dot(fi),h=fi.dot(sa),d=o*c-r*r;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-r*h)*u,g=(o*h-r*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,i,n,s,o,r,l){return this.getBarycoord(t,e,i,n,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(r,pi.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return la.setScalar(0),ha.setScalar(0),ca.setScalar(0),la.fromBufferAttribute(t,e),ha.fromBufferAttribute(t,i),ca.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(la,s.x),o.addScaledVector(ha,s.y),o.addScaledVector(ca,s.z),o}static isFrontFacing(t,e,i,n){return Qe.subVectors(i,e),fi.subVectors(t,e),Qe.cross(fi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Qe.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return ti.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,s=this.c;let o,r;cn.subVectors(n,i),dn.subVectors(s,i),aa.subVectors(t,i);const l=cn.dot(aa),c=dn.dot(aa);if(l<=0&&c<=0)return e.copy(i);ra.subVectors(t,n);const h=cn.dot(ra),d=dn.dot(ra);if(h>=0&&d<=h)return e.copy(n);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(cn,o);oa.subVectors(t,s);const f=cn.dot(oa),g=dn.dot(oa);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return r=c/(c-g),e.copy(i).addScaledVector(dn,r);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return co.subVectors(s,n),r=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(co,r);const p=1/(m+_+u);return o=_*p,r=u*p,e.copy(i).addScaledVector(cn,o).addScaledVector(dn,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Ll={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},hs={h:0,s:0,l:0};function da(a,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?a+(t-a)*6*e:e<1/2?t:e<2/3?a+(t-a)*6*(2/3-e):a}class zt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=Ih(t,1),e=Fe(e,0,1),i=Fe(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=da(o,s,t+1/3),this.g=da(o,s,t),this.b=da(o,s,t-1/3)}return qt.toWorkingColorSpace(this,n),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=n[1],r=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=Ll[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return qt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(Fe(Ce.r*255,0,255))*65536+Math.round(Fe(Ce.g*255,0,255))*256+Math.round(Fe(Ce.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Ce.copy(this),e);const i=Ce.r,n=Ce.g,s=Ce.b,o=Math.max(i,n,s),r=Math.min(i,n,s);let l,c;const h=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=h<=.5?d/(o+r):d/(2-o-r),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ne){qt.fromWorkingColorSpace(Ce.copy(this),t);const e=Ce.r,i=Ce.g,n=Ce.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(hs);const i=$s(Ri.h,hs.h,e),n=$s(Ri.s,hs.s,e),s=$s(Ri.l,hs.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ce=new zt;zt.NAMES=Ll;let Kh=0;class Dn extends Ln{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=jn(),this.name="",this.blending=Zi,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=en,this.stencilZFail=en,this.stencilZPass=en,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ca&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==Yi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yr&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==en&&(i.stencilFail=this.stencilFail),this.stencilZFail!==en&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==en&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){const o=[];for(const r in s){const l=s[r];delete l.metadata,o.push(l)}return o}if(e){const s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ae extends Dn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new E,cs=new Tt;class Ve{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$r,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix3(t),this.setXY(e,cs.x,cs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=On(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),i=Ue(i,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$r&&(t.usage=this.usage),t}}class Dl extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Il extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ee extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Zh=0;const qe=new de,ua=new Me,un=new E,He=new Zn,Hn=new Zn,be=new E;class we extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zh++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rl(t)?Il:Dl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ot().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,i){return qe.makeTranslation(t,e,i),this.applyMatrix4(qe),this}scale(t,e,i){return qe.makeScale(t,e,i),this.applyMatrix4(qe),this}lookAt(t){return ua.lookAt(t),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(un).negate(),this.translate(un.x,un.y,un.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{for(let i=0,n=e.count;i<n;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const s=e[i];He.setFromBufferAttribute(s),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,He.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,He.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(He.min),this.boundingBox.expandByPoint(He.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const i=this.boundingSphere.center;if(He.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const r=e[s];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(He.min,Hn.min),He.expandByPoint(be),be.addVectors(He.max,Hn.max),He.expandByPoint(be)):(He.expandByPoint(Hn.min),He.expandByPoint(Hn.max))}He.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)be.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(be));if(e)for(let s=0,o=e.length;s<o;s++){const r=e[s],l=this.morphTargetsRelative;for(let c=0,h=r.count;c<h;c++)be.fromBufferAttribute(r,c),l&&(un.fromBufferAttribute(t,c),be.add(un)),n=Math.max(n,i.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let L=0;L<i.count;L++)r[L]=new E,l[L]=new E;const c=new E,h=new E,d=new E,u=new Tt,f=new Tt,g=new Tt,_=new E,m=new E;function p(L,b,S){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,b),d.fromBufferAttribute(i,S),u.fromBufferAttribute(s,L),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,S),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),r[L].add(_),r[b].add(_),r[S].add(_),l[L].add(m),l[b].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,b=v.length;L<b;++L){const S=v[L],C=S.start,H=S.count;for(let z=C,X=C+H;z<X;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const y=new E,x=new E,P=new E,A=new E;function R(L){P.fromBufferAttribute(n,L),A.copy(P);const b=r[L];y.copy(b),y.sub(P.multiplyScalar(P.dot(b))).normalize(),x.crossVectors(A,b);const C=x.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,b=v.length;L<b;++L){const S=v[L],C=S.start,H=S.count;for(let z=C,X=C+H;z<X;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const n=new E,s=new E,o=new E,r=new E,l=new E,c=new E,h=new E,d=new E;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),r.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),r.add(h),l.add(h),c.add(h),i.setXYZ(g,r.x,r.y,r.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(r,l){const c=r.array,h=r.itemSize,d=r.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){r.isInterleavedBufferAttribute?f=l[_]*r.data.stride+r.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Ve(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,i=this.index.array,n=this.attributes;for(const r in n){const l=n[r],c=t(l,i);e.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const uo=new de,zi=new br,ds=new Bs,fo=new E,us=new E,fs=new E,ps=new E,fa=new E,ms=new E,po=new E,gs=new E;class I extends Me{constructor(t=new we,e=new ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const r=this.morphTargetInfluences;if(s&&r){ms.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=r[l],d=s[l];h!==0&&(fa.fromBufferAttribute(d,t),o?ms.addScaledVector(fa,h):ms.addScaledVector(fa.sub(e),h))}e.add(ms)}return e}raycast(t,e){const i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ds.copy(i.boundingSphere),ds.applyMatrix4(s),zi.copy(t.ray).recast(t.near),!(ds.containsPoint(zi.origin)===!1&&(zi.intersectSphere(ds,fo)===null||zi.origin.distanceToSquared(fo)>(t.far-t.near)**2))&&(uo.copy(s).invert(),zi.copy(t.ray).applyMatrix4(uo),!(i.boundingBox!==null&&zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,i){let n;const s=this.geometry,o=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(r!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(r.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,P=y;x<P;x+=3){const A=r.getX(x),R=r.getX(x+1),L=r.getX(x+2);n=_s(this,p,t,i,c,h,d,A,R,L),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),_=Math.min(r.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=r.getX(m),y=r.getX(m+1),x=r.getX(m+2);n=_s(this,o,t,i,c,h,d,v,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=v,P=y;x<P;x+=3){const A=x,R=x+1,L=x+2;n=_s(this,p,t,i,c,h,d,A,R,L),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const v=m,y=m+1,x=m+2;n=_s(this,o,t,i,c,h,d,v,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function Jh(a,t,e,i,n,s,o,r){let l;if(t.side===ke?l=i.intersectTriangle(o,s,n,!0,r):l=i.intersectTriangle(n,s,o,t.side===Ui,r),l===null)return null;gs.copy(r),gs.applyMatrix4(a.matrixWorld);const c=e.ray.origin.distanceTo(gs);return c<e.near||c>e.far?null:{distance:c,point:gs.clone(),object:a}}function _s(a,t,e,i,n,s,o,r,l,c){a.getVertexPosition(r,us),a.getVertexPosition(l,fs),a.getVertexPosition(c,ps);const h=Jh(a,t,e,i,us,fs,ps,po);if(h){const d=new E;ti.getBarycoord(po,us,fs,ps,d),n&&(h.uv=ti.getInterpolatedAttribute(n,r,l,c,d,new Tt)),s&&(h.uv1=ti.getInterpolatedAttribute(s,r,l,c,d,new Tt)),o&&(h.normal=ti.getInterpolatedAttribute(o,r,l,c,d,new E),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new E,materialIndex:0};ti.getNormal(us,fs,ps,u.normal),h.face=u,h.barycoord=d}return h}class ct extends we{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};const r=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function g(_,m,p,v,y,x,P,A,R,L,b){const S=x/R,C=P/L,H=x/2,z=P/2,X=A/2,K=R+1,W=L+1;let J=0,V=0;const st=new E;for(let dt=0;dt<W;dt++){const wt=dt*C-z;for(let Ht=0;Ht<K;Ht++){const se=Ht*S-H;st[_]=se*v,st[m]=wt*y,st[p]=X,c.push(st.x,st.y,st.z),st[_]=0,st[m]=0,st[p]=A>0?1:-1,h.push(st.x,st.y,st.z),d.push(Ht/R),d.push(1-dt/L),J+=1}}for(let dt=0;dt<L;dt++)for(let wt=0;wt<R;wt++){const Ht=u+wt+K*dt,se=u+wt+K*(dt+1),Y=u+(wt+1)+K*(dt+1),et=u+(wt+1)+K*dt;l.push(Ht,se,et),l.push(se,Y,et),V+=6}r.addGroup(f,V,b),f+=V,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ct(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rn(a){const t={};for(const e in a){t[e]={};for(const i in a[e]){const n=a[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Pe(a){const t={};for(let e=0;e<a.length;e++){const i=Rn(a[e]);for(const n in i)t[n]=i[n]}return t}function Qh(a){const t=[];for(let e=0;e<a.length;e++)t.push(a[e].clone());return t}function Ul(a){const t=a.getRenderTarget();return t===null?a.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const $n={clone:Rn,merge:Pe};var tc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ec=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Le extends Dn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tc,this.fragmentShader=ec,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rn(t.uniforms),this.uniformsGroups=Qh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Nl extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=_i}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new E,mo=new Tt,go=new Tt;class Ge extends Nl{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fr*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,mo,go),e.subVectors(go,mo)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ys*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}const r=this.filmOffset;r!==0&&(s+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fn=-90,pn=1;class ic extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ge(fn,pn,t,e);n.layers=this.layers,this.add(n);const s=new Ge(fn,pn,t,e);s.layers=this.layers,this.add(s);const o=new Ge(fn,pn,t,e);o.layers=this.layers,this.add(o);const r=new Ge(fn,pn,t,e);r.layers=this.layers,this.add(r);const l=new Ge(fn,pn,t,e);l.layers=this.layers,this.add(l);const c=new Ge(fn,pn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,r,l]=e;for(const c of e)this.remove(c);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Is)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,r,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,s),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,r),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Fl extends De{constructor(t,e,i,n,s,o,r,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:bn,super(t,e,i,n,s,o,r,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nc extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Fl(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ri}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ct(5,5,5),s=new Le({name:"CubemapFromEquirect",uniforms:Rn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:vi});s.uniforms.tEquirect.value=e;const o=new I(n,s),r=e.minFilter;return e.minFilter===Ki&&(e.minFilter=ri),new ic(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,n){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}}const pa=new E,sc=new E,ac=new Ot;class Xi{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=pa.subVectors(i,e).cross(sc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(pa),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||ac.getNormalMatrix(t),n=this.coplanarPoint(pa).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new Bs,vs=new E;class Tr{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,s=new Xi,o=new Xi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(i),r[3].copy(n),r[4].copy(s),r[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i){const i=this.planes,n=t.elements,s=n[0],o=n[1],r=n[2],l=n[3],c=n[4],h=n[5],d=n[6],u=n[7],f=n[8],g=n[9],_=n[10],m=n[11],p=n[12],v=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-s,u-c,m-f,x-p).normalize(),i[1].setComponents(l+s,u+c,m+f,x+p).normalize(),i[2].setComponents(l+o,u+h,m+g,x+v).normalize(),i[3].setComponents(l-o,u-h,m-g,x-v).normalize(),i[4].setComponents(l-r,u-d,m-_,x-y).normalize(),e===_i)i[5].setComponents(l+r,u+d,m+_,x+y).normalize();else if(e===Is)i[5].setComponents(r,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(vs.x=n.normal.x>0?t.max.x:t.min.x,vs.y=n.normal.y>0?t.max.y:t.min.y,vs.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ol(){let a=null,t=!1,e=null,i=null;function n(s,o){e(s,o),i=a.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=a.requestAnimationFrame(n),t=!0)},stop:function(){a.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){a=s}}}function rc(a){const t=new WeakMap;function e(r,l){const c=r.array,h=r.usage,d=c.byteLength,u=a.createBuffer();a.bindBuffer(l,u),a.bufferData(l,c,h),r.onUploadCallback();let f;if(c instanceof Float32Array)f=a.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?f=a.HALF_FLOAT:f=a.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=a.SHORT;else if(c instanceof Uint32Array)f=a.UNSIGNED_INT;else if(c instanceof Int32Array)f=a.INT;else if(c instanceof Int8Array)f=a.BYTE;else if(c instanceof Uint8Array)f=a.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function i(r,l,c){const h=l.array,d=l.updateRanges;if(a.bindBuffer(c,r),d.length===0)a.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];a.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(a.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,r,l),c.version=r.version}}return{get:n,remove:s,update:o}}class Ye extends we{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const s=t/2,o=e/2,r=Math.floor(i),l=Math.floor(n),c=r+1,h=l+1,d=t/r,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const v=p*u-o;for(let y=0;y<c;y++){const x=y*d-s;g.push(x,-v,0),_.push(0,0,1),m.push(y/r),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<r;v++){const y=v+c*p,x=v+c*(p+1),P=v+1+c*(p+1),A=v+1+c*p;f.push(y,x,A),f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.width,t.height,t.widthSegments,t.heightSegments)}}var oc=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lc=`#ifdef USE_ALPHAHASH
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
#endif`,hc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fc=`#ifdef USE_AOMAP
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
#endif`,pc=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mc=`#ifdef USE_BATCHING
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
#endif`,gc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_c=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vc=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mc=`#ifdef USE_IRIDESCENCE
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
#endif`,yc=`#ifdef USE_BUMPMAP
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
#endif`,Sc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ec=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ac=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pc=`#define PI 3.141592653589793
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
} // validated`,Lc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dc=`vec3 transformedNormal = objectNormal;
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
#endif`,Ic=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Oc="gl_FragColor = linearToOutputTexel( gl_FragColor );",kc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bc=`#ifdef USE_ENVMAP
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
#endif`,zc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hc=`#ifdef USE_ENVMAP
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
#endif`,Gc=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vc=`#ifdef USE_ENVMAP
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
#endif`,Wc=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xc=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qc=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yc=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$c=`#ifdef USE_GRADIENTMAP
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
}`,jc=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kc=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zc=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jc=`uniform bool receiveShadow;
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
#endif`,Qc=`#ifdef USE_ENVMAP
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
#endif`,td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,id=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sd=`PhysicalMaterial material;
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
#endif`,ad=`struct PhysicalMaterial {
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
}`,rd=`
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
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
#endif`,ld=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ud=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,md=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gd=`#if defined( USE_POINTS_UV )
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
#endif`,_d=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Md=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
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
#endif`,wd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ed=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cd=`#ifdef USE_NORMALMAP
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
#endif`,Pd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ld=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ud=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Od=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xd=`float getShadowMask() {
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
}`,qd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,$d=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jd=`#ifdef USE_SKINNING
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
#endif`,Kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tu=`#ifdef USE_TRANSMISSION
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
#endif`,eu=`#ifdef USE_TRANSMISSION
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
#endif`,iu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,su=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,au=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ru=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ou=`uniform sampler2D t2D;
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
}`,lu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hu=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,du=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uu=`#include <common>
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
}`,fu=`#if DEPTH_PACKING == 3200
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
}`,pu=`#define DISTANCE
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
}`,mu=`#define DISTANCE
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
}`,gu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_u=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vu=`uniform float scale;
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
}`,xu=`uniform vec3 diffuse;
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
}`,Mu=`#include <common>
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
}`,yu=`uniform vec3 diffuse;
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
}`,Su=`#define LAMBERT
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
}`,wu=`#define LAMBERT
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
}`,bu=`#define MATCAP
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
}`,Eu=`#define MATCAP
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
}`,Tu=`#define NORMAL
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
}`,Au=`#define NORMAL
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
}`,Ru=`#define PHONG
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
}`,Cu=`#define PHONG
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
}`,Pu=`#define STANDARD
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
}`,Lu=`#define STANDARD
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
}`,Du=`#define TOON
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
}`,Iu=`#define TOON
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
}`,Uu=`uniform float size;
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
}`,Nu=`uniform vec3 diffuse;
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
}`,Fu=`#include <common>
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
}`,Ou=`uniform vec3 color;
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
}`,ku=`uniform float rotation;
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
}`,Bu=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:oc,alphahash_pars_fragment:lc,alphamap_fragment:hc,alphamap_pars_fragment:cc,alphatest_fragment:dc,alphatest_pars_fragment:uc,aomap_fragment:fc,aomap_pars_fragment:pc,batching_pars_vertex:mc,batching_vertex:gc,begin_vertex:_c,beginnormal_vertex:vc,bsdfs:xc,iridescence_fragment:Mc,bumpmap_pars_fragment:yc,clipping_planes_fragment:Sc,clipping_planes_pars_fragment:wc,clipping_planes_pars_vertex:bc,clipping_planes_vertex:Ec,color_fragment:Tc,color_pars_fragment:Ac,color_pars_vertex:Rc,color_vertex:Cc,common:Pc,cube_uv_reflection_fragment:Lc,defaultnormal_vertex:Dc,displacementmap_pars_vertex:Ic,displacementmap_vertex:Uc,emissivemap_fragment:Nc,emissivemap_pars_fragment:Fc,colorspace_fragment:Oc,colorspace_pars_fragment:kc,envmap_fragment:Bc,envmap_common_pars_fragment:zc,envmap_pars_fragment:Hc,envmap_pars_vertex:Gc,envmap_physical_pars_fragment:Qc,envmap_vertex:Vc,fog_vertex:Wc,fog_pars_vertex:Xc,fog_fragment:qc,fog_pars_fragment:Yc,gradientmap_pars_fragment:$c,lightmap_pars_fragment:jc,lights_lambert_fragment:Kc,lights_lambert_pars_fragment:Zc,lights_pars_begin:Jc,lights_toon_fragment:td,lights_toon_pars_fragment:ed,lights_phong_fragment:id,lights_phong_pars_fragment:nd,lights_physical_fragment:sd,lights_physical_pars_fragment:ad,lights_fragment_begin:rd,lights_fragment_maps:od,lights_fragment_end:ld,logdepthbuf_fragment:hd,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:dd,logdepthbuf_vertex:ud,map_fragment:fd,map_pars_fragment:pd,map_particle_fragment:md,map_particle_pars_fragment:gd,metalnessmap_fragment:_d,metalnessmap_pars_fragment:vd,morphinstance_vertex:xd,morphcolor_vertex:Md,morphnormal_vertex:yd,morphtarget_pars_vertex:Sd,morphtarget_vertex:wd,normal_fragment_begin:bd,normal_fragment_maps:Ed,normal_pars_fragment:Td,normal_pars_vertex:Ad,normal_vertex:Rd,normalmap_pars_fragment:Cd,clearcoat_normal_fragment_begin:Pd,clearcoat_normal_fragment_maps:Ld,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Id,opaque_fragment:Ud,packing:Nd,premultiplied_alpha_fragment:Fd,project_vertex:Od,dithering_fragment:kd,dithering_pars_fragment:Bd,roughnessmap_fragment:zd,roughnessmap_pars_fragment:Hd,shadowmap_pars_fragment:Gd,shadowmap_pars_vertex:Vd,shadowmap_vertex:Wd,shadowmask_pars_fragment:Xd,skinbase_vertex:qd,skinning_pars_vertex:Yd,skinning_vertex:$d,skinnormal_vertex:jd,specularmap_fragment:Kd,specularmap_pars_fragment:Zd,tonemapping_fragment:Jd,tonemapping_pars_fragment:Qd,transmission_fragment:tu,transmission_pars_fragment:eu,uv_pars_fragment:iu,uv_pars_vertex:nu,uv_vertex:su,worldpos_vertex:au,background_vert:ru,background_frag:ou,backgroundCube_vert:lu,backgroundCube_frag:hu,cube_vert:cu,cube_frag:du,depth_vert:uu,depth_frag:fu,distanceRGBA_vert:pu,distanceRGBA_frag:mu,equirect_vert:gu,equirect_frag:_u,linedashed_vert:vu,linedashed_frag:xu,meshbasic_vert:Mu,meshbasic_frag:yu,meshlambert_vert:Su,meshlambert_frag:wu,meshmatcap_vert:bu,meshmatcap_frag:Eu,meshnormal_vert:Tu,meshnormal_frag:Au,meshphong_vert:Ru,meshphong_frag:Cu,meshphysical_vert:Pu,meshphysical_frag:Lu,meshtoon_vert:Du,meshtoon_frag:Iu,points_vert:Uu,points_frag:Nu,shadow_vert:Fu,shadow_frag:Ou,sprite_vert:ku,sprite_frag:Bu},it={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},ai={basic:{uniforms:Pe([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Pe([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new zt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Pe([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Pe([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Pe([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new zt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Pe([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Pe([it.points,it.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Pe([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Pe([it.common,it.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Pe([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Pe([it.sprite,it.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:Pe([it.common,it.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:Pe([it.lights,it.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};ai.physical={uniforms:Pe([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const xs={r:0,b:0,g:0},Gi=new oi,zu=new de;function Hu(a,t,e,i,n,s,o){const r=new zt(0);let l=s===!0?0:1,c,h,d=null,u=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function _(v){let y=!1;const x=g(v);x===null?p(r,l):x&&x.isColor&&(p(x,1),y=!0);const P=a.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(a.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function m(v,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Os)?(h===void 0&&(h=new I(new ct(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Rn(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Gi.copy(y.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zu.makeRotationFromEuler(Gi)),h.material.toneMapped=qt.getTransfer(x.colorSpace)!==te,(d!==x||u!==x.version||f!==a.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=a.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new I(new Ye(2,2),new Le({name:"BackgroundMaterial",uniforms:Rn(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=qt.getTransfer(x.colorSpace)!==te,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==a.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=a.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(xs,Ul(a)),i.buffers.color.setClear(xs.r,xs.g,xs.b,y,o)}return{getClearColor:function(){return r},setClearColor:function(v,y=1){r.set(v),l=y,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(r,l)},render:_,addToRenderList:m}}function Gu(a,t){const e=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},n=u(null);let s=n,o=!1;function r(S,C,H,z,X){let K=!1;const W=d(z,H,C);s!==W&&(s=W,c(s.object)),K=f(S,z,H,X),K&&g(S,z,H,X),X!==null&&t.update(X,a.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,x(S,C,H,z),X!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return a.createVertexArray()}function c(S){return a.bindVertexArray(S)}function h(S){return a.deleteVertexArray(S)}function d(S,C,H){const z=H.wireframe===!0;let X=i[S.id];X===void 0&&(X={},i[S.id]=X);let K=X[C.id];K===void 0&&(K={},X[C.id]=K);let W=K[z];return W===void 0&&(W=u(l()),K[z]=W),W}function u(S){const C=[],H=[],z=[];for(let X=0;X<e;X++)C[X]=0,H[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,C,H,z){const X=s.attributes,K=C.attributes;let W=0;const J=H.getAttributes();for(const V in J)if(J[V].location>=0){const dt=X[V];let wt=K[V];if(wt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(wt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(wt=S.instanceColor)),dt===void 0||dt.attribute!==wt||wt&&dt.data!==wt.data)return!0;W++}return s.attributesNum!==W||s.index!==z}function g(S,C,H,z){const X={},K=C.attributes;let W=0;const J=H.getAttributes();for(const V in J)if(J[V].location>=0){let dt=K[V];dt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(dt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(dt=S.instanceColor));const wt={};wt.attribute=dt,dt&&dt.data&&(wt.data=dt.data),X[V]=wt,W++}s.attributes=X,s.attributesNum=W,s.index=z}function _(){const S=s.newAttributes;for(let C=0,H=S.length;C<H;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const H=s.newAttributes,z=s.enabledAttributes,X=s.attributeDivisors;H[S]=1,z[S]===0&&(a.enableVertexAttribArray(S),z[S]=1),X[S]!==C&&(a.vertexAttribDivisor(S,C),X[S]=C)}function v(){const S=s.newAttributes,C=s.enabledAttributes;for(let H=0,z=C.length;H<z;H++)C[H]!==S[H]&&(a.disableVertexAttribArray(H),C[H]=0)}function y(S,C,H,z,X,K,W){W===!0?a.vertexAttribIPointer(S,C,H,X,K):a.vertexAttribPointer(S,C,H,z,X,K)}function x(S,C,H,z){_();const X=z.attributes,K=H.getAttributes(),W=C.defaultAttributeValues;for(const J in K){const V=K[J];if(V.location>=0){let st=X[J];if(st===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){const dt=st.normalized,wt=st.itemSize,Ht=t.get(st);if(Ht===void 0)continue;const se=Ht.buffer,Y=Ht.type,et=Ht.bytesPerElement,xt=Y===a.INT||Y===a.UNSIGNED_INT||st.gpuType===vr;if(st.isInterleavedBufferAttribute){const at=st.data,Ct=at.stride,It=st.offset;if(at.isInstancedInterleavedBuffer){for(let Gt=0;Gt<V.locationSize;Gt++)p(V.location+Gt,at.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Gt=0;Gt<V.locationSize;Gt++)m(V.location+Gt);a.bindBuffer(a.ARRAY_BUFFER,se);for(let Gt=0;Gt<V.locationSize;Gt++)y(V.location+Gt,wt/V.locationSize,Y,dt,Ct*et,(It+wt/V.locationSize*Gt)*et,xt)}else{if(st.isInstancedBufferAttribute){for(let at=0;at<V.locationSize;at++)p(V.location+at,st.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let at=0;at<V.locationSize;at++)m(V.location+at);a.bindBuffer(a.ARRAY_BUFFER,se);for(let at=0;at<V.locationSize;at++)y(V.location+at,wt/V.locationSize,Y,dt,wt*et,wt/V.locationSize*at*et,xt)}}else if(W!==void 0){const dt=W[J];if(dt!==void 0)switch(dt.length){case 2:a.vertexAttrib2fv(V.location,dt);break;case 3:a.vertexAttrib3fv(V.location,dt);break;case 4:a.vertexAttrib4fv(V.location,dt);break;default:a.vertexAttrib1fv(V.location,dt)}}}}v()}function P(){L();for(const S in i){const C=i[S];for(const H in C){const z=C[H];for(const X in z)h(z[X].object),delete z[X];delete C[H]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const H in C){const z=C[H];for(const X in z)h(z[X].object),delete z[X];delete C[H]}delete i[S.id]}function R(S){for(const C in i){const H=i[C];if(H[S.id]===void 0)continue;const z=H[S.id];for(const X in z)h(z[X].object),delete z[X];delete H[S.id]}}function L(){b(),o=!0,s!==n&&(s=n,c(s.object))}function b(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:r,reset:L,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Vu(a,t,e){let i;function n(c){i=c}function s(c,h){a.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,d){d!==0&&(a.drawArraysInstanced(i,c,h,d),e.update(h,i,d))}function r(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,i,1)}}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Wu(a,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=a.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==ei&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(R){const L=R===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==yi&&i.convert(R)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==gi&&!L)}function l(R){if(R==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),g=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=a.getParameter(a.MAX_TEXTURE_SIZE),m=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),p=a.getParameter(a.MAX_VERTEX_ATTRIBS),v=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),y=a.getParameter(a.MAX_VARYING_VECTORS),x=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,A=a.getParameter(a.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:A}}function Xu(a){const t=this;let e=null,i=0,n=!1,s=!1;const o=new Xi,r=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=a.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{const v=s?0:i,y=v*4;let x=p.clippingState||null;l.value=x,x=h(g,u,y,f);for(let P=0;P!==y;++P)x[P]=e[P];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,v=u.matrixWorldInverse;r.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(d[y]).applyMatrix4(v,r),o.normal.toArray(m,x),m[x+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function qu(a){let t=new WeakMap;function e(o,r){return r===ka?o.mapping=bn:r===Ba&&(o.mapping=En),o}function i(o){if(o&&o.isTexture){const r=o.mapping;if(r===ka||r===Ba)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new nc(l.height);return c.fromEquirectangularTexture(a,o),t.set(o,c),o.addEventListener("dispose",n),e(c.texture,o.mapping)}else return null}}return o}function n(o){const r=o.target;r.removeEventListener("dispose",n);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class Ar extends Nl{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let s=i-t,o=i+t,r=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=h*this.view.offsetY,l=r-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xn=4,_o=[.125,.215,.35,.446,.526,.582],$i=20,ma=new Ar,vo=new zt;let ga=null,_a=0,va=0,xa=!1;const qi=(1+Math.sqrt(5))/2,mn=1/qi,xo=[new E(-qi,mn,0),new E(qi,mn,0),new E(-mn,0,qi),new E(mn,0,qi),new E(0,qi,-mn),new E(0,qi,mn),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class Mo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,n,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=So(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,_a,va),this._renderer.xr.enabled=xa,t.scissorTest=!1,Ms(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bn||t.mapping===En?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:xi,format:ei,colorSpace:Pn,depthBuffer:!1},n=yo(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yo(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yu(s)),this._blurMaterial=$u(s,t,e)}return n}_compileMaterial(t){const e=new I(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,i,n){const r=new Ge(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(vo),h.toneMapping=Ii,h.autoClear=!1;const f=new ae({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new I(new ct,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(vo),_=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(r.up.set(0,l[p],0),r.lookAt(c[p],0,0)):v===1?(r.up.set(0,0,l[p]),r.lookAt(0,c[p],0)):(r.up.set(0,l[p],0),r.lookAt(0,0,c[p]));const y=this._cubeSize;Ms(n,v*y,p>2?y:0,y,y),h.setRenderTarget(n),_&&h.render(g,r),h.render(t,r)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===bn||t.mapping===En;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=wo()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=So());const s=n?this._cubemapMaterial:this._equirectMaterial,o=new I(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=t;const l=this._cubeSize;Ms(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,ma)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let s=1;s<n;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=xo[(n-s-1)%xo.length];this._blur(t,s-1,s,o,r)}e.autoClear=i}_blur(t,e,i,n,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",s),this._halfBlur(o,t,i,i,n,"longitudinal",s)}_halfBlur(t,e,i,n,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new I(this._lodPlanes[n],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*$i-1),_=s/g,m=isFinite(s)?1+Math.floor(h*_):$i;m>$i&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${$i}`);const p=[];let v=0;for(let R=0;R<$i;++R){const L=R/_,b=Math.exp(-L*L/2);p.push(b),R===0?v+=b:R<m&&(v+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",r&&(u.poleAxis.value=r);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;const x=this._sizeLods[n],P=3*x*(n>y-xn?n-y+xn:0),A=4*(this._cubeSize-x);Ms(e,P,A,3*x,2*x),l.setRenderTarget(e),l.render(d,ma)}}function Yu(a){const t=[],e=[],i=[];let n=a;const s=a-xn+1+_o.length;for(let o=0;o<s;o++){const r=Math.pow(2,n);e.push(r);let l=1/r;o>a-xn?l=_o[o-a+xn-1]:o===0&&(l=0),i.push(l);const c=1/(r-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,v=new Float32Array(_*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,b=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];v.set(b,_*g*A),y.set(u,m*g*A);const S=[A,A,A,A,A,A];x.set(S,p*g*A)}const P=new we;P.setAttribute("position",new Ve(v,_)),P.setAttribute("uv",new Ve(y,m)),P.setAttribute("faceIndex",new Ve(x,p)),t.push(P),n>xn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function yo(a,t,e){const i=new ni(a,t,e);return i.texture.mapping=Os,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ms(a,t,e,i,n){a.viewport.set(t,e,i,n),a.scissor.set(t,e,i,n)}function $u(a,t,e){const i=new Float32Array($i),n=new E(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Rr(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function So(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rr(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function wo(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Rr(){return`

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
	`}function ju(a){let t=new WeakMap,e=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===ka||l===Ba,h=l===bn||l===En;if(c||h){let d=t.get(r);const u=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==u)return e===null&&(e=new Mo(a)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const f=r.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new Mo(a)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",s),d.texture):null}}}return r}function n(r){let l=0;const c=6;for(let h=0;h<c;h++)r[h]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ku(a){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=a.getExtension("WEBGL_depth_texture")||a.getExtension("MOZ_WEBGL_depth_texture")||a.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=a.getExtension("EXT_texture_filter_anisotropic")||a.getExtension("MOZ_EXT_texture_filter_anisotropic")||a.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=a.getExtension("WEBGL_compressed_texture_s3tc")||a.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=a.getExtension("WEBGL_compressed_texture_pvrtc")||a.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=a.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Xn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Zu(a,t,e,i){const n={},s=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const _=u.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",o),delete n[u.id];const f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function r(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],a.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],a.ARRAY_BUFFER)}}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){const P=v[y+0],A=v[y+1],R=v[y+2];u.push(P,A,A,R,R,P)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const P=y+0,A=y+1,R=y+2;u.push(P,A,A,R,R,P)}}else return;const m=new(Rl(u)?Il:Dl)(u,1);m.version=_;const p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){const u=s.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:r,update:l,getWireframeAttribute:h}}function Ju(a,t,e){let i;function n(u){i=u}let s,o;function r(u){s=u.type,o=u.bytesPerElement}function l(u,f){a.drawElements(i,f,s,u*o),e.update(f,i,1)}function c(u,f,g){g!==0&&(a.drawElementsInstanced(i,f,s,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,u,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*_[v];e.update(p,i,1)}}this.setMode=n,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qu(a){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,r){switch(e.calls++,o){case a.TRIANGLES:e.triangles+=r*(s/3);break;case a.LINES:e.lines+=r*(s/2);break;case a.LINE_STRIP:e.lines+=r*(s-1);break;case a.LINE_LOOP:e.lines+=r*s;break;case a.POINTS:e.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tf(a,t,e){const i=new WeakMap,n=new ne;function s(o,r,l){const c=o.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(r);if(u===void 0||u.count!==d){let S=function(){L.dispose(),i.delete(r),r.removeEventListener("dispose",S)};var f=S;u!==void 0&&u.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],v=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let P=r.attributes.position.count*x,A=1;P>t.maxTextureSize&&(A=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const R=new Float32Array(P*A*4*d),L=new Pl(R,P,A,d);L.type=gi,L.needsUpdate=!0;const b=x*4;for(let C=0;C<d;C++){const H=p[C],z=v[C],X=y[C],K=P*A*4*C;for(let W=0;W<H.count;W++){const J=W*b;g===!0&&(n.fromBufferAttribute(H,W),R[K+J+0]=n.x,R[K+J+1]=n.y,R[K+J+2]=n.z,R[K+J+3]=0),_===!0&&(n.fromBufferAttribute(z,W),R[K+J+4]=n.x,R[K+J+5]=n.y,R[K+J+6]=n.z,R[K+J+7]=0),m===!0&&(n.fromBufferAttribute(X,W),R[K+J+8]=n.x,R[K+J+9]=n.y,R[K+J+10]=n.z,R[K+J+11]=X.itemSize===4?n.w:1)}}u={count:d,texture:L,size:new Tt(P,A)},i.set(r,u),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(a,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=r.morphTargetsRelative?1:1-g;l.getUniforms().setValue(a,"morphTargetBaseInfluence",_),l.getUniforms().setValue(a,"morphTargetInfluences",c)}l.getUniforms().setValue(a,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}return{update:s}}function ef(a,t,e,i){let n=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),n.get(l)!==c&&(e.update(l.instanceMatrix,a.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,a.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return d}function o(){n=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}class kl extends De{constructor(t,e,i,n,s,o,r,l,c,h=yn){if(h!==yn&&h!==An)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===yn&&(i=Qi),i===void 0&&h===An&&(i=Tn),super(null,n,s,o,r,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:ii,this.minFilter=l!==void 0?l:ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Bl=new De,bo=new kl(1,1),zl=new Pl,Hl=new Gh,Gl=new Fl,Eo=[],To=[],Ao=new Float32Array(16),Ro=new Float32Array(9),Co=new Float32Array(4);function In(a,t,e){const i=a[0];if(i<=0||i>0)return a;const n=t*e;let s=Eo[n];if(s===void 0&&(s=new Float32Array(n),Eo[n]=s),t!==0){i.toArray(s,0);for(let o=1,r=0;o!==t;++o)r+=e,a[o].toArray(s,r)}return s}function ye(a,t){if(a.length!==t.length)return!1;for(let e=0,i=a.length;e<i;e++)if(a[e]!==t[e])return!1;return!0}function Se(a,t){for(let e=0,i=t.length;e<i;e++)a[e]=t[e]}function zs(a,t){let e=To[t];e===void 0&&(e=new Int32Array(t),To[t]=e);for(let i=0;i!==t;++i)e[i]=a.allocateTextureUnit();return e}function nf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1f(this.addr,t),e[0]=t)}function sf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;a.uniform2fv(this.addr,t),Se(e,t)}}function af(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(a.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;a.uniform3fv(this.addr,t),Se(e,t)}}function rf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;a.uniform4fv(this.addr,t),Se(e,t)}}function of(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;a.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;Co.set(i),a.uniformMatrix2fv(this.addr,!1,Co),Se(e,i)}}function lf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;a.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;Ro.set(i),a.uniformMatrix3fv(this.addr,!1,Ro),Se(e,i)}}function hf(a,t){const e=this.cache,i=t.elements;if(i===void 0){if(ye(e,t))return;a.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(ye(e,i))return;Ao.set(i),a.uniformMatrix4fv(this.addr,!1,Ao),Se(e,i)}}function cf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1i(this.addr,t),e[0]=t)}function df(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;a.uniform2iv(this.addr,t),Se(e,t)}}function uf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;a.uniform3iv(this.addr,t),Se(e,t)}}function ff(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;a.uniform4iv(this.addr,t),Se(e,t)}}function pf(a,t){const e=this.cache;e[0]!==t&&(a.uniform1ui(this.addr,t),e[0]=t)}function mf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(a.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;a.uniform2uiv(this.addr,t),Se(e,t)}}function gf(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(a.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;a.uniform3uiv(this.addr,t),Se(e,t)}}function _f(a,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(a.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;a.uniform4uiv(this.addr,t),Se(e,t)}}function vf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n);let s;this.type===a.SAMPLER_2D_SHADOW?(bo.compareFunction=Al,s=bo):s=Bl,e.setTexture2D(t||s,n)}function xf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Hl,n)}function Mf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Gl,n)}function yf(a,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(a.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||zl,n)}function Sf(a){switch(a){case 5126:return nf;case 35664:return sf;case 35665:return af;case 35666:return rf;case 35674:return of;case 35675:return lf;case 35676:return hf;case 5124:case 35670:return cf;case 35667:case 35671:return df;case 35668:case 35672:return uf;case 35669:case 35673:return ff;case 5125:return pf;case 36294:return mf;case 36295:return gf;case 36296:return _f;case 35678:case 36198:case 36298:case 36306:case 35682:return vf;case 35679:case 36299:case 36307:return xf;case 35680:case 36300:case 36308:case 36293:return Mf;case 36289:case 36303:case 36311:case 36292:return yf}}function wf(a,t){a.uniform1fv(this.addr,t)}function bf(a,t){const e=In(t,this.size,2);a.uniform2fv(this.addr,e)}function Ef(a,t){const e=In(t,this.size,3);a.uniform3fv(this.addr,e)}function Tf(a,t){const e=In(t,this.size,4);a.uniform4fv(this.addr,e)}function Af(a,t){const e=In(t,this.size,4);a.uniformMatrix2fv(this.addr,!1,e)}function Rf(a,t){const e=In(t,this.size,9);a.uniformMatrix3fv(this.addr,!1,e)}function Cf(a,t){const e=In(t,this.size,16);a.uniformMatrix4fv(this.addr,!1,e)}function Pf(a,t){a.uniform1iv(this.addr,t)}function Lf(a,t){a.uniform2iv(this.addr,t)}function Df(a,t){a.uniform3iv(this.addr,t)}function If(a,t){a.uniform4iv(this.addr,t)}function Uf(a,t){a.uniform1uiv(this.addr,t)}function Nf(a,t){a.uniform2uiv(this.addr,t)}function Ff(a,t){a.uniform3uiv(this.addr,t)}function Of(a,t){a.uniform4uiv(this.addr,t)}function kf(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Bl,s[o])}function Bf(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Hl,s[o])}function zf(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Gl,s[o])}function Hf(a,t,e){const i=this.cache,n=t.length,s=zs(e,n);ye(i,s)||(a.uniform1iv(this.addr,s),Se(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||zl,s[o])}function Gf(a){switch(a){case 5126:return wf;case 35664:return bf;case 35665:return Ef;case 35666:return Tf;case 35674:return Af;case 35675:return Rf;case 35676:return Cf;case 5124:case 35670:return Pf;case 35667:case 35671:return Lf;case 35668:case 35672:return Df;case 35669:case 35673:return If;case 5125:return Uf;case 36294:return Nf;case 36295:return Ff;case 36296:return Of;case 35678:case 36198:case 36298:case 36306:case 35682:return kf;case 35679:case 36299:case 36307:return Bf;case 35680:case 36300:case 36308:case 36293:return zf;case 36289:case 36303:case 36311:case 36292:return Hf}}class Vf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sf(e.type)}}class Wf{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gf(e.type)}}class Xf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let s=0,o=n.length;s!==o;++s){const r=n[s];r.setValue(t,e[r.id],i)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function Po(a,t){a.seq.push(t),a.map[t.id]=t}function qf(a,t,e){const i=a.name,n=i.length;for(Ma.lastIndex=0;;){const s=Ma.exec(i),o=Ma.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===n){Po(e,c===void 0?new Vf(r,a,t):new Wf(r,a,t));break}else{let d=e.map[r];d===void 0&&(d=new Xf(r),Po(e,d)),e=d}}}class Ls{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const s=t.getActiveUniform(e,n),o=t.getUniformLocation(e,s.name);qf(s,o,this)}}setValue(t,e,i,n){const s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){const r=e[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,s=t.length;n!==s;++n){const o=t[n];o.id in e&&i.push(o)}return i}}function Lo(a,t,e){const i=a.createShader(t);return a.shaderSource(i,e),a.compileShader(i),i}const Yf=37297;let $f=0;function jf(a,t){const e=a.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){const r=o+1;i.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return i.join(`
`)}const Do=new Ot;function Kf(a){qt._getMatrix(Do,qt.workingColorSpace,a);const t=`mat3( ${Do.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(a)){case ks:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",a),[t,"LinearTransferOETF"]}}function Io(a,t,e){const i=a.getShaderParameter(t,a.COMPILE_STATUS),n=a.getShaderInfoLog(t).trim();if(i&&n==="")return"";const s=/ERROR: 0:(\d+)/.exec(n);if(s){const o=parseInt(s[1]);return e.toUpperCase()+`

`+n+`

`+jf(a.getShaderSource(t),o)}else return n}function Zf(a,t){const e=Kf(t);return[`vec4 ${a}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Jf(a,t){let e;switch(t){case cl:e="Linear";break;case dl:e="Reinhard";break;case ul:e="Cineon";break;case _r:e="ACESFilmic";break;case fl:e="AgX";break;case pl:e="Neutral";break;case yh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+a+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ys=new E;function Qf(){qt.getLuminanceCoefficients(ys);const a=ys.x.toFixed(4),t=ys.y.toFixed(4),e=ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tp(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qn).join(`
`)}function ep(a){const t=[];for(const e in a){const i=a[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ip(a,t){const e={},i=a.getProgramParameter(t,a.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const s=a.getActiveAttrib(t,n),o=s.name;let r=1;s.type===a.FLOAT_MAT2&&(r=2),s.type===a.FLOAT_MAT3&&(r=3),s.type===a.FLOAT_MAT4&&(r=4),e[o]={type:s.type,location:a.getAttribLocation(t,o),locationSize:r}}return e}function qn(a){return a!==""}function Uo(a,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function No(a,t){return a.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const np=/^[ \t]*#include +<([\w\d./]+)>/gm;function pr(a){return a.replace(np,ap)}const sp=new Map;function ap(a,t){let e=Bt[t];if(e===void 0){const i=sp.get(t);if(i!==void 0)e=Bt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return pr(e)}const rp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fo(a){return a.replace(rp,op)}function op(a,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Oo(a){let t=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?t+=`
#define HIGH_PRECISION`:a.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function lp(a){let t="SHADOWMAP_TYPE_BASIC";return a.shadowMapType===ol?t="SHADOWMAP_TYPE_PCF":a.shadowMapType===ll?t="SHADOWMAP_TYPE_PCF_SOFT":a.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function hp(a){let t="ENVMAP_TYPE_CUBE";if(a.envMap)switch(a.envMapMode){case bn:case En:t="ENVMAP_TYPE_CUBE";break;case Os:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cp(a){let t="ENVMAP_MODE_REFLECTION";if(a.envMap)switch(a.envMapMode){case En:t="ENVMAP_MODE_REFRACTION";break}return t}function dp(a){let t="ENVMAP_BLENDING_NONE";if(a.envMap)switch(a.combine){case hl:t="ENVMAP_BLENDING_MULTIPLY";break;case xh:t="ENVMAP_BLENDING_MIX";break;case Mh:t="ENVMAP_BLENDING_ADD";break}return t}function up(a){const t=a.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function fp(a,t,e,i){const n=a.getContext(),s=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=lp(e),c=hp(e),h=cp(e),d=dp(e),u=up(e),f=tp(e),g=ep(s),_=n.createProgram();let m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qn).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qn).join(`
`),p.length>0&&(p+=`
`)):(m=[Oo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qn).join(`
`),p=[Oo(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Bt.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Jf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Zf("linearToOutputTexel",e.outputColorSpace),Qf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qn).join(`
`)),o=pr(o),o=Uo(o,e),o=No(o,e),r=pr(r),r=Uo(r,e),r=No(r,e),o=Fo(o),r=Fo(r),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=v+m+o,x=v+p+r,P=Lo(n,n.VERTEX_SHADER,y),A=Lo(n,n.FRAGMENT_SHADER,x);n.attachShader(_,P),n.attachShader(_,A),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function R(C){if(a.debug.checkShaderErrors){const H=n.getProgramInfoLog(_).trim(),z=n.getShaderInfoLog(P).trim(),X=n.getShaderInfoLog(A).trim();let K=!0,W=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(K=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(n,_,P,A);else{const J=Io(n,P,"vertex"),V=Io(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+J+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(z===""||X==="")&&(W=!1);W&&(C.diagnostics={runnable:K,programLog:H,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:p}})}n.deleteShader(P),n.deleteShader(A),L=new Ls(n,_),b=ip(n,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=n.getProgramParameter(_,Yf)),S},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$f++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=A,this}let pp=0;class mp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new gp(t),e.set(t,i)),i}}class gp{constructor(t){this.id=pp++,this.code=t,this.usedTimes=0}}function _p(a,t,e,i,n,s,o){const r=new Er,l=new mp,c=new Set,h=[],d=n.logarithmicDepthBuffer,u=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,C,H,z){const X=H.fog,K=z.geometry,W=b.isMeshStandardMaterial?H.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),V=J&&J.mapping===Os?J.image.height:null,st=g[b.type];b.precision!==null&&(f=n.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const dt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,wt=dt!==void 0?dt.length:0;let Ht=0;K.morphAttributes.position!==void 0&&(Ht=1),K.morphAttributes.normal!==void 0&&(Ht=2),K.morphAttributes.color!==void 0&&(Ht=3);let se,Y,et,xt;if(st){const Qt=ai[st];se=Qt.vertexShader,Y=Qt.fragmentShader}else se=b.vertexShader,Y=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),xt=l.getFragmentShaderID(b);const at=a.getRenderTarget(),Ct=a.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,Gt=z.isBatchedMesh===!0,fe=!!b.map,Yt=!!b.matcap,me=!!J,F=!!b.aoMap,We=!!b.lightMap,Vt=!!b.bumpMap,Wt=!!b.normalMap,Et=!!b.displacementMap,le=!!b.emissiveMap,bt=!!b.metalnessMap,T=!!b.roughnessMap,M=b.anisotropy>0,O=b.clearcoat>0,$=b.dispersion>0,Z=b.iridescence>0,q=b.sheen>0,Mt=b.transmission>0,rt=M&&!!b.anisotropyMap,ut=O&&!!b.clearcoatMap,$t=O&&!!b.clearcoatNormalMap,Q=O&&!!b.clearcoatRoughnessMap,ft=Z&&!!b.iridescenceMap,At=Z&&!!b.iridescenceThicknessMap,Lt=q&&!!b.sheenColorMap,pt=q&&!!b.sheenRoughnessMap,Xt=!!b.specularMap,kt=!!b.specularColorMap,re=!!b.specularIntensityMap,D=Mt&&!!b.transmissionMap,nt=Mt&&!!b.thicknessMap,G=!!b.gradientMap,j=!!b.alphaMap,ht=b.alphaTest>0,ot=!!b.alphaHash,Nt=!!b.extensions;let pe=Ii;b.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(pe=a.toneMapping);const Ae={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:se,fragmentShader:Y,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:xt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Gt,batchingColor:Gt&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?a.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Pn,alphaToCoverage:!!b.alphaToCoverage,map:fe,matcap:Yt,envMap:me,envMapMode:me&&J.mapping,envMapCubeUVHeight:V,aoMap:F,lightMap:We,bumpMap:Vt,normalMap:Wt,displacementMap:u&&Et,emissiveMap:le,normalMapObjectSpace:Wt&&b.normalMapType===Eh,normalMapTangentSpace:Wt&&b.normalMapType===Tl,metalnessMap:bt,roughnessMap:T,anisotropy:M,anisotropyMap:rt,clearcoat:O,clearcoatMap:ut,clearcoatNormalMap:$t,clearcoatRoughnessMap:Q,dispersion:$,iridescence:Z,iridescenceMap:ft,iridescenceThicknessMap:At,sheen:q,sheenColorMap:Lt,sheenRoughnessMap:pt,specularMap:Xt,specularColorMap:kt,specularIntensityMap:re,transmission:Mt,transmissionMap:D,thicknessMap:nt,gradientMap:G,opaque:b.transparent===!1&&b.blending===Zi&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:ht,alphaHash:ot,combine:b.combine,mapUv:fe&&_(b.map.channel),aoMapUv:F&&_(b.aoMap.channel),lightMapUv:We&&_(b.lightMap.channel),bumpMapUv:Vt&&_(b.bumpMap.channel),normalMapUv:Wt&&_(b.normalMap.channel),displacementMapUv:Et&&_(b.displacementMap.channel),emissiveMapUv:le&&_(b.emissiveMap.channel),metalnessMapUv:bt&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:rt&&_(b.anisotropyMap.channel),clearcoatMapUv:ut&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:At&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&_(b.sheenRoughnessMap.channel),specularMapUv:Xt&&_(b.specularMap.channel),specularColorMapUv:kt&&_(b.specularColorMap.channel),specularIntensityMapUv:re&&_(b.specularIntensityMap.channel),transmissionMapUv:D&&_(b.transmissionMap.channel),thicknessMapUv:nt&&_(b.thicknessMap.channel),alphaMapUv:j&&_(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Wt||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(fe||j),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ct,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:a.shadowMap.enabled&&C.length>0,shadowMapType:a.shadowMap.type,toneMapping:pe,decodeVideoTexture:fe&&b.map.isVideoTexture===!0&&qt.getTransfer(b.map.colorSpace)===te,decodeVideoTextureEmissive:le&&b.emissiveMap.isVideoTexture===!0&&qt.getTransfer(b.emissiveMap.colorSpace)===te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Oe,flipSided:b.side===ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Nt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&b.extensions.multiDraw===!0||Gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)S.push(C),S.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(a.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){r.disableAll(),S.supportsVertexTextures&&r.enable(0),S.instancing&&r.enable(1),S.instancingColor&&r.enable(2),S.instancingMorph&&r.enable(3),S.matcap&&r.enable(4),S.envMap&&r.enable(5),S.normalMapObjectSpace&&r.enable(6),S.normalMapTangentSpace&&r.enable(7),S.clearcoat&&r.enable(8),S.iridescence&&r.enable(9),S.alphaTest&&r.enable(10),S.vertexColors&&r.enable(11),S.vertexAlphas&&r.enable(12),S.vertexUv1s&&r.enable(13),S.vertexUv2s&&r.enable(14),S.vertexUv3s&&r.enable(15),S.vertexTangents&&r.enable(16),S.anisotropy&&r.enable(17),S.alphaHash&&r.enable(18),S.batching&&r.enable(19),S.dispersion&&r.enable(20),S.batchingColor&&r.enable(21),b.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reverseDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),b.push(r.mask)}function x(b){const S=g[b.type];let C;if(S){const H=ai[S];C=$n.clone(H.uniforms)}else C=b.uniforms;return C}function P(b,S){let C;for(let H=0,z=h.length;H<z;H++){const X=h[H];if(X.cacheKey===S){C=X,++C.usedTimes;break}}return C===void 0&&(C=new fp(a,S,b,s),h.push(C)),C}function A(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:L}}function vp(){let a=new WeakMap;function t(o){return a.has(o)}function e(o){let r=a.get(o);return r===void 0&&(r={},a.set(o,r)),r}function i(o){a.delete(o)}function n(o,r,l){a.get(o)[r]=l}function s(){a=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function xp(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.material.id!==t.material.id?a.material.id-t.material.id:a.z!==t.z?a.z-t.z:a.id-t.id}function ko(a,t){return a.groupOrder!==t.groupOrder?a.groupOrder-t.groupOrder:a.renderOrder!==t.renderOrder?a.renderOrder-t.renderOrder:a.z!==t.z?t.z-a.z:a.id-t.id}function Bo(){const a=[];let t=0;const e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(d,u,f,g,_,m){let p=a[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},a[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function r(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||xp),i.length>1&&i.sort(u||ko),n.length>1&&n.sort(u||ko)}function h(){for(let d=t,u=a.length;d<u;d++){const f=a[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:r,unshift:l,finish:h,sort:c}}function Mp(){let a=new WeakMap;function t(i,n){const s=a.get(i);let o;return s===void 0?(o=new Bo,a.set(i,[o])):n>=s.length?(o=new Bo,s.push(o)):o=s[n],o}function e(){a=new WeakMap}return{get:t,dispose:e}}function yp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new zt};break;case"SpotLight":e={position:new E,direction:new E,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new E,halfWidth:new E,halfHeight:new E};break}return a[t.id]=e,e}}}function Sp(){const a={};return{get:function(t){if(a[t.id]!==void 0)return a[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[t.id]=e,e}}}let wp=0;function bp(a,t){return(t.castShadow?2:0)-(a.castShadow?2:0)+(t.map?1:0)-(a.map?1:0)}function Ep(a){const t=new yp,e=Sp(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new E);const n=new E,s=new de,o=new de;function r(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,v=0,y=0,x=0,P=0,A=0,R=0;c.sort(bp);for(let b=0,S=c.length;b<S;b++){const C=c[b],H=C.color,z=C.intensity,X=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*z,d+=H.g*z,u+=H.b*z;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],z);R++}else if(C.isDirectionalLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.directionalShadow[f]=V,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=C.shadow.matrix,v++}i.directional[f]=W,f++}else if(C.isSpotLight){const W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(H).multiplyScalar(z),W.distance=X,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[_]=W;const J=C.shadow;if(C.map&&(i.spotLightMap[P]=C.map,P++,J.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[_]=J.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,i.spotShadow[_]=V,i.spotShadowMap[_]=K,x++}_++}else if(C.isRectAreaLight){const W=t.get(C);W.color.copy(H).multiplyScalar(z),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=W,m++}else if(C.isPointLight){const W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){const J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=C.shadow.matrix,y++}i.point[g]=W,g++}else if(C.isHemisphereLight){const W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(z),W.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[p]=W,p++}}m>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==P||L.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+P-A,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=P,L.numLightProbes=R,i.version=wp++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){const y=c[p];if(y.isDirectionalLight){const x=i.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),d++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const x=i.point[u];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const x=i.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:r,setupView:l,state:i}}function zo(a){const t=new Ep(a),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function o(h){i.push(h)}function r(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function Tp(a){let t=new WeakMap;function e(n,s=0){const o=t.get(n);let r;return o===void 0?(r=new zo(a),t.set(n,[r])):s>=o.length?(r=new zo(a),o.push(r)):r=o[s],r}function i(){t=new WeakMap}return{get:e,dispose:i}}class Ap extends Dn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rp extends Dn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Cp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pp=`uniform sampler2D shadow_pass;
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
}`;function Lp(a,t,e){let i=new Tr;const n=new Tt,s=new Tt,o=new ne,r=new Ap({depthPacking:bh}),l=new Rp,c={},h=e.maxTextureSize,d={[Ui]:ke,[ke]:Ui,[Oe]:Oe},u=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Cp,fragmentShader:Pp}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new I(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let p=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=a.getRenderTarget(),S=a.getActiveCubeFace(),C=a.getActiveMipmapLevel(),H=a.state;H.setBlending(vi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=p!==mi&&this.type===mi,X=p===mi&&this.type!==mi;for(let K=0,W=A.length;K<W;K++){const J=A[K],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);const st=V.getFrameExtents();if(n.multiply(st),s.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/st.x),n.x=s.x*st.x,V.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/st.y),n.y=s.y*st.y,V.mapSize.y=s.y)),V.map===null||z===!0||X===!0){const wt=this.type!==mi?{minFilter:ii,magFilter:ii}:{};V.map!==null&&V.map.dispose(),V.map=new ni(n.x,n.y,wt),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}a.setRenderTarget(V.map),a.clear();const dt=V.getViewportCount();for(let wt=0;wt<dt;wt++){const Ht=V.getViewport(wt);o.set(s.x*Ht.x,s.y*Ht.y,s.x*Ht.z,s.y*Ht.w),H.viewport(o),V.updateMatrices(J,wt),i=V.getFrustum(),x(R,L,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===mi&&v(V,L),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,a.setRenderTarget(b,S,C)};function v(A,R){const L=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ni(n.x,n.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,a.setRenderTarget(A.mapPass),a.clear(),a.renderBufferDirect(R,null,L,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,a.setRenderTarget(A.map),a.clear(),a.renderBufferDirect(R,null,L,f,_,null)}function y(A,R,L,b){let S=null;const C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=L.isPointLight===!0?l:r,a.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=S.uuid,z=R.uuid;let X=c[H];X===void 0&&(X={},c[H]=X);let K=X[z];K===void 0&&(K=S.clone(),X[z]=K,R.addEventListener("dispose",P)),S=K}if(S.visible=R.visible,S.wireframe=R.wireframe,b===mi?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const H=a.properties.get(S);H.light=L}return S}function x(A,R,L,b,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===mi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const z=t.update(A),X=A.material;if(Array.isArray(X)){const K=z.groups;for(let W=0,J=K.length;W<J;W++){const V=K[W],st=X[V.materialIndex];if(st&&st.visible){const dt=y(A,st,b,S);A.onBeforeShadow(a,A,R,L,z,dt,V),a.renderBufferDirect(L,null,z,dt,A,V),A.onAfterShadow(a,A,R,L,z,dt,V)}}}else if(X.visible){const K=y(A,X,b,S);A.onBeforeShadow(a,A,R,L,z,K,null),a.renderBufferDirect(L,null,z,K,A,null),A.onAfterShadow(a,A,R,L,z,K,null)}}const H=A.children;for(let z=0,X=H.length;z<X;z++)x(H[z],R,L,b,S)}function P(A){A.target.removeEventListener("dispose",P);for(const L in c){const b=c[L],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Dp={[La]:Da,[Ia]:Fa,[Ua]:Oa,[wn]:Na,[Da]:La,[Fa]:Ia,[Oa]:Ua,[Na]:wn};function Ip(a,t){function e(){let D=!1;const nt=new ne;let G=null;const j=new ne(0,0,0,0);return{setMask:function(ht){G!==ht&&!D&&(a.colorMask(ht,ht,ht,ht),G=ht)},setLocked:function(ht){D=ht},setClear:function(ht,ot,Nt,pe,Ae){Ae===!0&&(ht*=pe,ot*=pe,Nt*=pe),nt.set(ht,ot,Nt,pe),j.equals(nt)===!1&&(a.clearColor(ht,ot,Nt,pe),j.copy(nt))},reset:function(){D=!1,G=null,j.set(-1,0,0,0)}}}function i(){let D=!1,nt=!1,G=null,j=null,ht=null;return{setReversed:function(ot){if(nt!==ot){const Nt=t.get("EXT_clip_control");nt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);const pe=ht;ht=null,this.setClear(pe)}nt=ot},getReversed:function(){return nt},setTest:function(ot){ot?at(a.DEPTH_TEST):Ct(a.DEPTH_TEST)},setMask:function(ot){G!==ot&&!D&&(a.depthMask(ot),G=ot)},setFunc:function(ot){if(nt&&(ot=Dp[ot]),j!==ot){switch(ot){case La:a.depthFunc(a.NEVER);break;case Da:a.depthFunc(a.ALWAYS);break;case Ia:a.depthFunc(a.LESS);break;case wn:a.depthFunc(a.LEQUAL);break;case Ua:a.depthFunc(a.EQUAL);break;case Na:a.depthFunc(a.GEQUAL);break;case Fa:a.depthFunc(a.GREATER);break;case Oa:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}j=ot}},setLocked:function(ot){D=ot},setClear:function(ot){ht!==ot&&(nt&&(ot=1-ot),a.clearDepth(ot),ht=ot)},reset:function(){D=!1,G=null,j=null,ht=null,nt=!1}}}function n(){let D=!1,nt=null,G=null,j=null,ht=null,ot=null,Nt=null,pe=null,Ae=null;return{setTest:function(Qt){D||(Qt?at(a.STENCIL_TEST):Ct(a.STENCIL_TEST))},setMask:function(Qt){nt!==Qt&&!D&&(a.stencilMask(Qt),nt=Qt)},setFunc:function(Qt,je,li){(G!==Qt||j!==je||ht!==li)&&(a.stencilFunc(Qt,je,li),G=Qt,j=je,ht=li)},setOp:function(Qt,je,li){(ot!==Qt||Nt!==je||pe!==li)&&(a.stencilOp(Qt,je,li),ot=Qt,Nt=je,pe=li)},setLocked:function(Qt){D=Qt},setClear:function(Qt){Ae!==Qt&&(a.clearStencil(Qt),Ae=Qt)},reset:function(){D=!1,nt=null,G=null,j=null,ht=null,ot=null,Nt=null,pe=null,Ae=null}}}const s=new e,o=new i,r=new n,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,P=null,A=null,R=new zt(0,0,0),L=0,b=!1,S=null,C=null,H=null,z=null,X=null;const K=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,J=0;const V=a.getParameter(a.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=J>=2);let st=null,dt={};const wt=a.getParameter(a.SCISSOR_BOX),Ht=a.getParameter(a.VIEWPORT),se=new ne().fromArray(wt),Y=new ne().fromArray(Ht);function et(D,nt,G,j){const ht=new Uint8Array(4),ot=a.createTexture();a.bindTexture(D,ot),a.texParameteri(D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(D,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Nt=0;Nt<G;Nt++)D===a.TEXTURE_3D||D===a.TEXTURE_2D_ARRAY?a.texImage3D(nt,0,a.RGBA,1,1,j,0,a.RGBA,a.UNSIGNED_BYTE,ht):a.texImage2D(nt+Nt,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ht);return ot}const xt={};xt[a.TEXTURE_2D]=et(a.TEXTURE_2D,a.TEXTURE_2D,1),xt[a.TEXTURE_CUBE_MAP]=et(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[a.TEXTURE_2D_ARRAY]=et(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),xt[a.TEXTURE_3D]=et(a.TEXTURE_3D,a.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),at(a.DEPTH_TEST),o.setFunc(wn),Vt(!1),Wt(Wr),at(a.CULL_FACE),F(vi);function at(D){h[D]!==!0&&(a.enable(D),h[D]=!0)}function Ct(D){h[D]!==!1&&(a.disable(D),h[D]=!1)}function It(D,nt){return d[D]!==nt?(a.bindFramebuffer(D,nt),d[D]=nt,D===a.DRAW_FRAMEBUFFER&&(d[a.FRAMEBUFFER]=nt),D===a.FRAMEBUFFER&&(d[a.DRAW_FRAMEBUFFER]=nt),!0):!1}function Gt(D,nt){let G=f,j=!1;if(D){G=u.get(nt),G===void 0&&(G=[],u.set(nt,G));const ht=D.textures;if(G.length!==ht.length||G[0]!==a.COLOR_ATTACHMENT0){for(let ot=0,Nt=ht.length;ot<Nt;ot++)G[ot]=a.COLOR_ATTACHMENT0+ot;G.length=ht.length,j=!0}}else G[0]!==a.BACK&&(G[0]=a.BACK,j=!0);j&&a.drawBuffers(G)}function fe(D){return g!==D?(a.useProgram(D),g=D,!0):!1}const Yt={[Yi]:a.FUNC_ADD,[ih]:a.FUNC_SUBTRACT,[nh]:a.FUNC_REVERSE_SUBTRACT};Yt[sh]=a.MIN,Yt[ah]=a.MAX;const me={[rh]:a.ZERO,[oh]:a.ONE,[lh]:a.SRC_COLOR,[Ca]:a.SRC_ALPHA,[ph]:a.SRC_ALPHA_SATURATE,[uh]:a.DST_COLOR,[ch]:a.DST_ALPHA,[hh]:a.ONE_MINUS_SRC_COLOR,[Pa]:a.ONE_MINUS_SRC_ALPHA,[fh]:a.ONE_MINUS_DST_COLOR,[dh]:a.ONE_MINUS_DST_ALPHA,[mh]:a.CONSTANT_COLOR,[gh]:a.ONE_MINUS_CONSTANT_COLOR,[_h]:a.CONSTANT_ALPHA,[vh]:a.ONE_MINUS_CONSTANT_ALPHA};function F(D,nt,G,j,ht,ot,Nt,pe,Ae,Qt){if(D===vi){_===!0&&(Ct(a.BLEND),_=!1);return}if(_===!1&&(at(a.BLEND),_=!0),D!==eh){if(D!==m||Qt!==b){if((p!==Yi||x!==Yi)&&(a.blendEquation(a.FUNC_ADD),p=Yi,x=Yi),Qt)switch(D){case Zi:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $e:a.blendFunc(a.ONE,a.ONE);break;case Xr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case qr:a.blendFuncSeparate(a.ZERO,a.SRC_COLOR,a.ZERO,a.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Zi:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case $e:a.blendFunc(a.SRC_ALPHA,a.ONE);break;case Xr:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case qr:a.blendFunc(a.ZERO,a.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,y=null,P=null,A=null,R.set(0,0,0),L=0,m=D,b=Qt}return}ht=ht||nt,ot=ot||G,Nt=Nt||j,(nt!==p||ht!==x)&&(a.blendEquationSeparate(Yt[nt],Yt[ht]),p=nt,x=ht),(G!==v||j!==y||ot!==P||Nt!==A)&&(a.blendFuncSeparate(me[G],me[j],me[ot],me[Nt]),v=G,y=j,P=ot,A=Nt),(pe.equals(R)===!1||Ae!==L)&&(a.blendColor(pe.r,pe.g,pe.b,Ae),R.copy(pe),L=Ae),m=D,b=!1}function We(D,nt){D.side===Oe?Ct(a.CULL_FACE):at(a.CULL_FACE);let G=D.side===ke;nt&&(G=!G),Vt(G),D.blending===Zi&&D.transparent===!1?F(vi):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const j=D.stencilWrite;r.setTest(j),j&&(r.setMask(D.stencilWriteMask),r.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),r.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?at(a.SAMPLE_ALPHA_TO_COVERAGE):Ct(a.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(D){S!==D&&(D?a.frontFace(a.CW):a.frontFace(a.CCW),S=D)}function Wt(D){D!==Ql?(at(a.CULL_FACE),D!==C&&(D===Wr?a.cullFace(a.BACK):D===th?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Ct(a.CULL_FACE),C=D}function Et(D){D!==H&&(W&&a.lineWidth(D),H=D)}function le(D,nt,G){D?(at(a.POLYGON_OFFSET_FILL),(z!==nt||X!==G)&&(a.polygonOffset(nt,G),z=nt,X=G)):Ct(a.POLYGON_OFFSET_FILL)}function bt(D){D?at(a.SCISSOR_TEST):Ct(a.SCISSOR_TEST)}function T(D){D===void 0&&(D=a.TEXTURE0+K-1),st!==D&&(a.activeTexture(D),st=D)}function M(D,nt,G){G===void 0&&(st===null?G=a.TEXTURE0+K-1:G=st);let j=dt[G];j===void 0&&(j={type:void 0,texture:void 0},dt[G]=j),(j.type!==D||j.texture!==nt)&&(st!==G&&(a.activeTexture(G),st=G),a.bindTexture(D,nt||xt[D]),j.type=D,j.texture=nt)}function O(){const D=dt[st];D!==void 0&&D.type!==void 0&&(a.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{a.compressedTexImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{a.compressedTexImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{a.texSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Mt(){try{a.texSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{a.compressedTexSubImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{a.compressedTexSubImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $t(){try{a.texStorage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{a.texStorage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{a.texImage2D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function At(){try{a.texImage3D.apply(a,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(D){se.equals(D)===!1&&(a.scissor(D.x,D.y,D.z,D.w),se.copy(D))}function pt(D){Y.equals(D)===!1&&(a.viewport(D.x,D.y,D.z,D.w),Y.copy(D))}function Xt(D,nt){let G=c.get(nt);G===void 0&&(G=new WeakMap,c.set(nt,G));let j=G.get(D);j===void 0&&(j=a.getUniformBlockIndex(nt,D.name),G.set(D,j))}function kt(D,nt){const j=c.get(nt).get(D);l.get(nt)!==j&&(a.uniformBlockBinding(nt,j,D.__bindingPointIndex),l.set(nt,j))}function re(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),o.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),h={},st=null,dt={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,v=null,y=null,x=null,P=null,A=null,R=new zt(0,0,0),L=0,b=!1,S=null,C=null,H=null,z=null,X=null,se.set(0,0,a.canvas.width,a.canvas.height),Y.set(0,0,a.canvas.width,a.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:at,disable:Ct,bindFramebuffer:It,drawBuffers:Gt,useProgram:fe,setBlending:F,setMaterial:We,setFlipSided:Vt,setCullFace:Wt,setLineWidth:Et,setPolygonOffset:le,setScissorTest:bt,activeTexture:T,bindTexture:M,unbindTexture:O,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:ft,texImage3D:At,updateUBOMapping:Xt,uniformBlockBinding:kt,texStorage2D:$t,texStorage3D:Q,texSubImage2D:q,texSubImage3D:Mt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ut,scissor:Lt,viewport:pt,reset:re}}function Ho(a,t,e,i){const n=Up(i);switch(e){case xl:return a*t;case yl:return a*t;case Sl:return a*t*2;case wl:return a*t/n.components*n.byteLength;case yr:return a*t/n.components*n.byteLength;case bl:return a*t*2/n.components*n.byteLength;case Sr:return a*t*2/n.components*n.byteLength;case Ml:return a*t*3/n.components*n.byteLength;case ei:return a*t*4/n.components*n.byteLength;case wr:return a*t*4/n.components*n.byteLength;case Ts:case As:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Rs:case Cs:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(a,16)*Math.max(t,8)/4;case Ha:case Va:return Math.max(a,8)*Math.max(t,8)/2;case Xa:case qa:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*8;case Ya:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((a+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((a+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((a+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((a+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((a+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((a+7)/8)*Math.floor((t+4)/5)*16;case tr:return Math.floor((a+7)/8)*Math.floor((t+5)/6)*16;case er:return Math.floor((a+7)/8)*Math.floor((t+7)/8)*16;case ir:return Math.floor((a+9)/10)*Math.floor((t+4)/5)*16;case nr:return Math.floor((a+9)/10)*Math.floor((t+5)/6)*16;case sr:return Math.floor((a+9)/10)*Math.floor((t+7)/8)*16;case ar:return Math.floor((a+9)/10)*Math.floor((t+9)/10)*16;case rr:return Math.floor((a+11)/12)*Math.floor((t+9)/10)*16;case or:return Math.floor((a+11)/12)*Math.floor((t+11)/12)*16;case Ps:case lr:case hr:return Math.ceil(a/4)*Math.ceil(t/4)*16;case El:case cr:return Math.ceil(a/4)*Math.ceil(t/4)*8;case dr:case ur:return Math.ceil(a/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(a){switch(a){case yi:case gl:return{byteLength:1,components:1};case Yn:case _l:case xi:return{byteLength:2,components:1};case xr:case Mr:return{byteLength:2,components:4};case Qi:case vr:case gi:return{byteLength:4,components:1};case vl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}function Np(a,t,e,i,n,s,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return f?new OffscreenCanvas(T,M):Us("canvas")}function _(T,M,O){let $=1;const Z=bt(T);if((Z.width>O||Z.height>O)&&($=O/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const q=Math.floor($*Z.width),Mt=Math.floor($*Z.height);d===void 0&&(d=g(q,Mt));const rt=M?g(q,Mt):d;return rt.width=q,rt.height=Mt,rt.getContext("2d").drawImage(T,0,0,q,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+q+"x"+Mt+")."),rt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){a.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?a.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function y(T,M,O,$,Z=!1){if(T!==null){if(a[T]!==void 0)return a[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=M;if(M===a.RED&&(O===a.FLOAT&&(q=a.R32F),O===a.HALF_FLOAT&&(q=a.R16F),O===a.UNSIGNED_BYTE&&(q=a.R8)),M===a.RED_INTEGER&&(O===a.UNSIGNED_BYTE&&(q=a.R8UI),O===a.UNSIGNED_SHORT&&(q=a.R16UI),O===a.UNSIGNED_INT&&(q=a.R32UI),O===a.BYTE&&(q=a.R8I),O===a.SHORT&&(q=a.R16I),O===a.INT&&(q=a.R32I)),M===a.RG&&(O===a.FLOAT&&(q=a.RG32F),O===a.HALF_FLOAT&&(q=a.RG16F),O===a.UNSIGNED_BYTE&&(q=a.RG8)),M===a.RG_INTEGER&&(O===a.UNSIGNED_BYTE&&(q=a.RG8UI),O===a.UNSIGNED_SHORT&&(q=a.RG16UI),O===a.UNSIGNED_INT&&(q=a.RG32UI),O===a.BYTE&&(q=a.RG8I),O===a.SHORT&&(q=a.RG16I),O===a.INT&&(q=a.RG32I)),M===a.RGB_INTEGER&&(O===a.UNSIGNED_BYTE&&(q=a.RGB8UI),O===a.UNSIGNED_SHORT&&(q=a.RGB16UI),O===a.UNSIGNED_INT&&(q=a.RGB32UI),O===a.BYTE&&(q=a.RGB8I),O===a.SHORT&&(q=a.RGB16I),O===a.INT&&(q=a.RGB32I)),M===a.RGBA_INTEGER&&(O===a.UNSIGNED_BYTE&&(q=a.RGBA8UI),O===a.UNSIGNED_SHORT&&(q=a.RGBA16UI),O===a.UNSIGNED_INT&&(q=a.RGBA32UI),O===a.BYTE&&(q=a.RGBA8I),O===a.SHORT&&(q=a.RGBA16I),O===a.INT&&(q=a.RGBA32I)),M===a.RGB&&O===a.UNSIGNED_INT_5_9_9_9_REV&&(q=a.RGB9_E5),M===a.RGBA){const Mt=Z?ks:qt.getTransfer($);O===a.FLOAT&&(q=a.RGBA32F),O===a.HALF_FLOAT&&(q=a.RGBA16F),O===a.UNSIGNED_BYTE&&(q=Mt===te?a.SRGB8_ALPHA8:a.RGBA8),O===a.UNSIGNED_SHORT_4_4_4_4&&(q=a.RGBA4),O===a.UNSIGNED_SHORT_5_5_5_1&&(q=a.RGB5_A1)}return(q===a.R16F||q===a.R32F||q===a.RG16F||q===a.RG32F||q===a.RGBA16F||q===a.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(T,M){let O;return T?M===null||M===Qi||M===Tn?O=a.DEPTH24_STENCIL8:M===gi?O=a.DEPTH32F_STENCIL8:M===Yn&&(O=a.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===Tn?O=a.DEPTH_COMPONENT24:M===gi?O=a.DEPTH_COMPONENT32F:M===Yn&&(O=a.DEPTH_COMPONENT16),O}function P(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ii&&T.minFilter!==ri?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function A(T){const M=T.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&h.delete(M)}function R(T){const M=T.target;M.removeEventListener("dispose",R),S(M)}function L(T){const M=i.get(T);if(M.__webglInit===void 0)return;const O=T.source,$=u.get(O);if($){const Z=$[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(T),Object.keys($).length===0&&u.delete(O)}i.remove(T)}function b(T){const M=i.get(T);a.deleteTexture(M.__webglTexture);const O=T.source,$=u.get(O);delete $[M.__cacheKey],o.memory.textures--}function S(T){const M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let Z=0;Z<M.__webglFramebuffer[$].length;Z++)a.deleteFramebuffer(M.__webglFramebuffer[$][Z]);else a.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&a.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)a.deleteFramebuffer(M.__webglFramebuffer[$]);else a.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&a.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&a.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&a.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&a.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=T.textures;for(let $=0,Z=O.length;$<Z;$++){const q=i.get(O[$]);q.__webglTexture&&(a.deleteTexture(q.__webglTexture),o.memory.textures--),i.remove(O[$])}i.remove(T)}let C=0;function H(){C=0}function z(){const T=C;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),C+=1,T}function X(T){const M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function K(T,M){const O=i.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,T,M);return}}e.bindTexture(a.TEXTURE_2D,O.__webglTexture,a.TEXTURE0+M)}function W(T,M){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,M);return}e.bindTexture(a.TEXTURE_2D_ARRAY,O.__webglTexture,a.TEXTURE0+M)}function J(T,M){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Y(O,T,M);return}e.bindTexture(a.TEXTURE_3D,O.__webglTexture,a.TEXTURE0+M)}function V(T,M){const O=i.get(T);if(T.version>0&&O.__version!==T.version){et(O,T,M);return}e.bindTexture(a.TEXTURE_CUBE_MAP,O.__webglTexture,a.TEXTURE0+M)}const st={[Ds]:a.REPEAT,[ji]:a.CLAMP_TO_EDGE,[za]:a.MIRRORED_REPEAT},dt={[ii]:a.NEAREST,[Sh]:a.NEAREST_MIPMAP_NEAREST,[es]:a.NEAREST_MIPMAP_LINEAR,[ri]:a.LINEAR,[qs]:a.LINEAR_MIPMAP_NEAREST,[Ki]:a.LINEAR_MIPMAP_LINEAR},wt={[Th]:a.NEVER,[Dh]:a.ALWAYS,[Ah]:a.LESS,[Al]:a.LEQUAL,[Rh]:a.EQUAL,[Lh]:a.GEQUAL,[Ch]:a.GREATER,[Ph]:a.NOTEQUAL};function Ht(T,M){if(M.type===gi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ri||M.magFilter===qs||M.magFilter===es||M.magFilter===Ki||M.minFilter===ri||M.minFilter===qs||M.minFilter===es||M.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(T,a.TEXTURE_WRAP_S,st[M.wrapS]),a.texParameteri(T,a.TEXTURE_WRAP_T,st[M.wrapT]),(T===a.TEXTURE_3D||T===a.TEXTURE_2D_ARRAY)&&a.texParameteri(T,a.TEXTURE_WRAP_R,st[M.wrapR]),a.texParameteri(T,a.TEXTURE_MAG_FILTER,dt[M.magFilter]),a.texParameteri(T,a.TEXTURE_MIN_FILTER,dt[M.minFilter]),M.compareFunction&&(a.texParameteri(T,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(T,a.TEXTURE_COMPARE_FUNC,wt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ii||M.minFilter!==es&&M.minFilter!==Ki||M.type===gi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");a.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function se(T,M){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",A));const $=M.source;let Z=u.get($);Z===void 0&&(Z={},u.set($,Z));const q=X(M);if(q!==T.__cacheKey){Z[q]===void 0&&(Z[q]={texture:a.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Z[q].usedTimes++;const Mt=Z[T.__cacheKey];Mt!==void 0&&(Z[T.__cacheKey].usedTimes--,Mt.usedTimes===0&&b(M)),T.__cacheKey=q,T.__webglTexture=Z[q].texture}return O}function Y(T,M,O){let $=a.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=a.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=a.TEXTURE_3D);const Z=se(T,M),q=M.source;e.bindTexture($,T.__webglTexture,a.TEXTURE0+O);const Mt=i.get(q);if(q.version!==Mt.__version||Z===!0){e.activeTexture(a.TEXTURE0+O);const rt=qt.getPrimaries(qt.workingColorSpace),ut=M.colorSpace===Li?null:qt.getPrimaries(M.colorSpace),$t=M.colorSpace===Li||rt===ut?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let Q=_(M.image,!1,n.maxTextureSize);Q=le(M,Q);const ft=s.convert(M.format,M.colorSpace),At=s.convert(M.type);let Lt=y(M.internalFormat,ft,At,M.colorSpace,M.isVideoTexture);Ht($,M);let pt;const Xt=M.mipmaps,kt=M.isVideoTexture!==!0,re=Mt.__version===void 0||Z===!0,D=q.dataReady,nt=P(M,Q);if(M.isDepthTexture)Lt=x(M.format===An,M.type),re&&(kt?e.texStorage2D(a.TEXTURE_2D,1,Lt,Q.width,Q.height):e.texImage2D(a.TEXTURE_2D,0,Lt,Q.width,Q.height,0,ft,At,null));else if(M.isDataTexture)if(Xt.length>0){kt&&re&&e.texStorage2D(a.TEXTURE_2D,nt,Lt,Xt[0].width,Xt[0].height);for(let G=0,j=Xt.length;G<j;G++)pt=Xt[G],kt?D&&e.texSubImage2D(a.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(a.TEXTURE_2D,G,Lt,pt.width,pt.height,0,ft,At,pt.data);M.generateMipmaps=!1}else kt?(re&&e.texStorage2D(a.TEXTURE_2D,nt,Lt,Q.width,Q.height),D&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,Q.width,Q.height,ft,At,Q.data)):e.texImage2D(a.TEXTURE_2D,0,Lt,Q.width,Q.height,0,ft,At,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){kt&&re&&e.texStorage3D(a.TEXTURE_2D_ARRAY,nt,Lt,Xt[0].width,Xt[0].height,Q.depth);for(let G=0,j=Xt.length;G<j;G++)if(pt=Xt[G],M.format!==ei)if(ft!==null)if(kt){if(D)if(M.layerUpdates.size>0){const ht=Ho(pt.width,pt.height,M.format,M.type);for(const ot of M.layerUpdates){const Nt=pt.data.subarray(ot*ht/pt.data.BYTES_PER_ELEMENT,(ot+1)*ht/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,ot,pt.width,pt.height,1,ft,Nt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,0,pt.width,pt.height,Q.depth,ft,pt.data)}else e.compressedTexImage3D(a.TEXTURE_2D_ARRAY,G,Lt,pt.width,pt.height,Q.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?D&&e.texSubImage3D(a.TEXTURE_2D_ARRAY,G,0,0,0,pt.width,pt.height,Q.depth,ft,At,pt.data):e.texImage3D(a.TEXTURE_2D_ARRAY,G,Lt,pt.width,pt.height,Q.depth,0,ft,At,pt.data)}else{kt&&re&&e.texStorage2D(a.TEXTURE_2D,nt,Lt,Xt[0].width,Xt[0].height);for(let G=0,j=Xt.length;G<j;G++)pt=Xt[G],M.format!==ei?ft!==null?kt?D&&e.compressedTexSubImage2D(a.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,pt.data):e.compressedTexImage2D(a.TEXTURE_2D,G,Lt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?D&&e.texSubImage2D(a.TEXTURE_2D,G,0,0,pt.width,pt.height,ft,At,pt.data):e.texImage2D(a.TEXTURE_2D,G,Lt,pt.width,pt.height,0,ft,At,pt.data)}else if(M.isDataArrayTexture)if(kt){if(re&&e.texStorage3D(a.TEXTURE_2D_ARRAY,nt,Lt,Q.width,Q.height,Q.depth),D)if(M.layerUpdates.size>0){const G=Ho(Q.width,Q.height,M.format,M.type);for(const j of M.layerUpdates){const ht=Q.data.subarray(j*G/Q.data.BYTES_PER_ELEMENT,(j+1)*G/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,j,Q.width,Q.height,1,ft,At,ht)}M.clearLayerUpdates()}else e.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,At,Q.data)}else e.texImage3D(a.TEXTURE_2D_ARRAY,0,Lt,Q.width,Q.height,Q.depth,0,ft,At,Q.data);else if(M.isData3DTexture)kt?(re&&e.texStorage3D(a.TEXTURE_3D,nt,Lt,Q.width,Q.height,Q.depth),D&&e.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,At,Q.data)):e.texImage3D(a.TEXTURE_3D,0,Lt,Q.width,Q.height,Q.depth,0,ft,At,Q.data);else if(M.isFramebufferTexture){if(re)if(kt)e.texStorage2D(a.TEXTURE_2D,nt,Lt,Q.width,Q.height);else{let G=Q.width,j=Q.height;for(let ht=0;ht<nt;ht++)e.texImage2D(a.TEXTURE_2D,ht,Lt,G,j,0,ft,At,null),G>>=1,j>>=1}}else if(Xt.length>0){if(kt&&re){const G=bt(Xt[0]);e.texStorage2D(a.TEXTURE_2D,nt,Lt,G.width,G.height)}for(let G=0,j=Xt.length;G<j;G++)pt=Xt[G],kt?D&&e.texSubImage2D(a.TEXTURE_2D,G,0,0,ft,At,pt):e.texImage2D(a.TEXTURE_2D,G,Lt,ft,At,pt);M.generateMipmaps=!1}else if(kt){if(re){const G=bt(Q);e.texStorage2D(a.TEXTURE_2D,nt,Lt,G.width,G.height)}D&&e.texSubImage2D(a.TEXTURE_2D,0,0,0,ft,At,Q)}else e.texImage2D(a.TEXTURE_2D,0,Lt,ft,At,Q);m(M)&&p($),Mt.__version=q.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function et(T,M,O){if(M.image.length!==6)return;const $=se(T,M),Z=M.source;e.bindTexture(a.TEXTURE_CUBE_MAP,T.__webglTexture,a.TEXTURE0+O);const q=i.get(Z);if(Z.version!==q.__version||$===!0){e.activeTexture(a.TEXTURE0+O);const Mt=qt.getPrimaries(qt.workingColorSpace),rt=M.colorSpace===Li?null:qt.getPrimaries(M.colorSpace),ut=M.colorSpace===Li||Mt===rt?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,M.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,M.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const $t=M.isCompressedTexture||M.image[0].isCompressedTexture,Q=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let j=0;j<6;j++)!$t&&!Q?ft[j]=_(M.image[j],!0,n.maxCubemapSize):ft[j]=Q?M.image[j].image:M.image[j],ft[j]=le(M,ft[j]);const At=ft[0],Lt=s.convert(M.format,M.colorSpace),pt=s.convert(M.type),Xt=y(M.internalFormat,Lt,pt,M.colorSpace),kt=M.isVideoTexture!==!0,re=q.__version===void 0||$===!0,D=Z.dataReady;let nt=P(M,At);Ht(a.TEXTURE_CUBE_MAP,M);let G;if($t){kt&&re&&e.texStorage2D(a.TEXTURE_CUBE_MAP,nt,Xt,At.width,At.height);for(let j=0;j<6;j++){G=ft[j].mipmaps;for(let ht=0;ht<G.length;ht++){const ot=G[ht];M.format!==ei?Lt!==null?kt?D&&e.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,0,0,ot.width,ot.height,Lt,ot.data):e.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,Xt,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?D&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,0,0,ot.width,ot.height,Lt,pt,ot.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht,Xt,ot.width,ot.height,0,Lt,pt,ot.data)}}}else{if(G=M.mipmaps,kt&&re){G.length>0&&nt++;const j=bt(ft[0]);e.texStorage2D(a.TEXTURE_CUBE_MAP,nt,Xt,j.width,j.height)}for(let j=0;j<6;j++)if(Q){kt?D&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ft[j].width,ft[j].height,Lt,pt,ft[j].data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,ft[j].width,ft[j].height,0,Lt,pt,ft[j].data);for(let ht=0;ht<G.length;ht++){const Nt=G[ht].image[j].image;kt?D&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,0,0,Nt.width,Nt.height,Lt,pt,Nt.data):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,Xt,Nt.width,Nt.height,0,Lt,pt,Nt.data)}}else{kt?D&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Lt,pt,ft[j]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Xt,Lt,pt,ft[j]);for(let ht=0;ht<G.length;ht++){const ot=G[ht];kt?D&&e.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,0,0,Lt,pt,ot.image[j]):e.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ht+1,Xt,Lt,pt,ot.image[j])}}}m(M)&&p(a.TEXTURE_CUBE_MAP),q.__version=Z.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function xt(T,M,O,$,Z,q){const Mt=s.convert(O.format,O.colorSpace),rt=s.convert(O.type),ut=y(O.internalFormat,Mt,rt,O.colorSpace),$t=i.get(M),Q=i.get(O);if(Q.__renderTarget=M,!$t.__hasExternalTextures){const ft=Math.max(1,M.width>>q),At=Math.max(1,M.height>>q);Z===a.TEXTURE_3D||Z===a.TEXTURE_2D_ARRAY?e.texImage3D(Z,q,ut,ft,At,M.depth,0,Mt,rt,null):e.texImage2D(Z,q,ut,ft,At,0,Mt,rt,null)}e.bindFramebuffer(a.FRAMEBUFFER,T),Wt(M)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,$,Z,Q.__webglTexture,0,Vt(M)):(Z===a.TEXTURE_2D||Z>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,$,Z,Q.__webglTexture,q),e.bindFramebuffer(a.FRAMEBUFFER,null)}function at(T,M,O){if(a.bindRenderbuffer(a.RENDERBUFFER,T),M.depthBuffer){const $=M.depthTexture,Z=$&&$.isDepthTexture?$.type:null,q=x(M.stencilBuffer,Z),Mt=M.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,rt=Vt(M);Wt(M)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,rt,q,M.width,M.height):O?a.renderbufferStorageMultisample(a.RENDERBUFFER,rt,q,M.width,M.height):a.renderbufferStorage(a.RENDERBUFFER,q,M.width,M.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Mt,a.RENDERBUFFER,T)}else{const $=M.textures;for(let Z=0;Z<$.length;Z++){const q=$[Z],Mt=s.convert(q.format,q.colorSpace),rt=s.convert(q.type),ut=y(q.internalFormat,Mt,rt,q.colorSpace),$t=Vt(M);O&&Wt(M)===!1?a.renderbufferStorageMultisample(a.RENDERBUFFER,$t,ut,M.width,M.height):Wt(M)?r.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,$t,ut,M.width,M.height):a.renderbufferStorage(a.RENDERBUFFER,ut,M.width,M.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function Ct(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(a.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);const Z=$.__webglTexture,q=Vt(M);if(M.depthTexture.format===yn)Wt(M)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Z,0,q):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_ATTACHMENT,a.TEXTURE_2D,Z,0);else if(M.depthTexture.format===An)Wt(M)?r.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Z,0,q):a.framebufferTexture2D(a.FRAMEBUFFER,a.DEPTH_STENCIL_ATTACHMENT,a.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function It(T){const M=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=$}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ct(M.__webglFramebuffer,T)}else if(O){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(a.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=a.createRenderbuffer(),at(M.__webglDepthbuffer[$],T,!1);else{const Z=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[$];a.bindRenderbuffer(a.RENDERBUFFER,q),a.framebufferRenderbuffer(a.FRAMEBUFFER,Z,a.RENDERBUFFER,q)}}else if(e.bindFramebuffer(a.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=a.createRenderbuffer(),at(M.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Z),a.framebufferRenderbuffer(a.FRAMEBUFFER,$,a.RENDERBUFFER,Z)}e.bindFramebuffer(a.FRAMEBUFFER,null)}function Gt(T,M,O){const $=i.get(T);M!==void 0&&xt($.__webglFramebuffer,T,T.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),O!==void 0&&It(T)}function fe(T){const M=T.texture,O=i.get(T),$=i.get(M);T.addEventListener("dispose",R);const Z=T.textures,q=T.isWebGLCubeRenderTarget===!0,Mt=Z.length>1;if(Mt||($.__webglTexture===void 0&&($.__webglTexture=a.createTexture()),$.__version=M.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let ut=0;ut<M.mipmaps.length;ut++)O.__webglFramebuffer[rt][ut]=a.createFramebuffer()}else O.__webglFramebuffer[rt]=a.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)O.__webglFramebuffer[rt]=a.createFramebuffer()}else O.__webglFramebuffer=a.createFramebuffer();if(Mt)for(let rt=0,ut=Z.length;rt<ut;rt++){const $t=i.get(Z[rt]);$t.__webglTexture===void 0&&($t.__webglTexture=a.createTexture(),o.memory.textures++)}if(T.samples>0&&Wt(T)===!1){O.__webglMultisampledFramebuffer=a.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(a.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let rt=0;rt<Z.length;rt++){const ut=Z[rt];O.__webglColorRenderbuffer[rt]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,O.__webglColorRenderbuffer[rt]);const $t=s.convert(ut.format,ut.colorSpace),Q=s.convert(ut.type),ft=y(ut.internalFormat,$t,Q,ut.colorSpace,T.isXRRenderTarget===!0),At=Vt(T);a.renderbufferStorageMultisample(a.RENDERBUFFER,At,ft,T.width,T.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+rt,a.RENDERBUFFER,O.__webglColorRenderbuffer[rt])}a.bindRenderbuffer(a.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=a.createRenderbuffer(),at(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(a.FRAMEBUFFER,null)}}if(q){e.bindTexture(a.TEXTURE_CUBE_MAP,$.__webglTexture),Ht(a.TEXTURE_CUBE_MAP,M);for(let rt=0;rt<6;rt++)if(M.mipmaps&&M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)xt(O.__webglFramebuffer[rt][ut],T,M,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ut);else xt(O.__webglFramebuffer[rt],T,M,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(M)&&p(a.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let rt=0,ut=Z.length;rt<ut;rt++){const $t=Z[rt],Q=i.get($t);e.bindTexture(a.TEXTURE_2D,Q.__webglTexture),Ht(a.TEXTURE_2D,$t),xt(O.__webglFramebuffer,T,$t,a.COLOR_ATTACHMENT0+rt,a.TEXTURE_2D,0),m($t)&&p(a.TEXTURE_2D)}e.unbindTexture()}else{let rt=a.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(rt=T.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),e.bindTexture(rt,$.__webglTexture),Ht(rt,M),M.mipmaps&&M.mipmaps.length>0)for(let ut=0;ut<M.mipmaps.length;ut++)xt(O.__webglFramebuffer[ut],T,M,a.COLOR_ATTACHMENT0,rt,ut);else xt(O.__webglFramebuffer,T,M,a.COLOR_ATTACHMENT0,rt,0);m(M)&&p(rt),e.unbindTexture()}T.depthBuffer&&It(T)}function Yt(T){const M=T.textures;for(let O=0,$=M.length;O<$;O++){const Z=M[O];if(m(Z)){const q=v(T),Mt=i.get(Z).__webglTexture;e.bindTexture(q,Mt),p(q),e.unbindTexture()}}}const me=[],F=[];function We(T){if(T.samples>0){if(Wt(T)===!1){const M=T.textures,O=T.width,$=T.height;let Z=a.COLOR_BUFFER_BIT;const q=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Mt=i.get(T),rt=M.length>1;if(rt)for(let ut=0;ut<M.length;ut++)e.bindFramebuffer(a.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ut,a.RENDERBUFFER,null),e.bindFramebuffer(a.FRAMEBUFFER,Mt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ut,a.TEXTURE_2D,null,0);e.bindFramebuffer(a.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let ut=0;ut<M.length;ut++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=a.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=a.STENCIL_BUFFER_BIT)),rt){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);const $t=i.get(M[ut]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,$t,0)}a.blitFramebuffer(0,0,O,$,0,0,O,$,Z,a.NEAREST),l===!0&&(me.length=0,F.length=0,me.push(a.COLOR_ATTACHMENT0+ut),T.depthBuffer&&T.resolveDepthBuffer===!1&&(me.push(q),F.push(q),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,F)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(a.READ_FRAMEBUFFER,null),e.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),rt)for(let ut=0;ut<M.length;ut++){e.bindFramebuffer(a.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+ut,a.RENDERBUFFER,Mt.__webglColorRenderbuffer[ut]);const $t=i.get(M[ut]).__webglTexture;e.bindFramebuffer(a.FRAMEBUFFER,Mt.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+ut,a.TEXTURE_2D,$t,0)}e.bindFramebuffer(a.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const M=T.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[M])}}}function Vt(T){return Math.min(n.maxSamples,T.samples)}function Wt(T){const M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Et(T){const M=o.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function le(T,M){const O=T.colorSpace,$=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Pn&&O!==Li&&(qt.getTransfer(O)===te?($!==ei||Z!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function bt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Gt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Wt}function Fp(a,t){function e(i,n=Li){let s;const o=qt.getTransfer(n);if(i===yi)return a.UNSIGNED_BYTE;if(i===xr)return a.UNSIGNED_SHORT_4_4_4_4;if(i===Mr)return a.UNSIGNED_SHORT_5_5_5_1;if(i===vl)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===gl)return a.BYTE;if(i===_l)return a.SHORT;if(i===Yn)return a.UNSIGNED_SHORT;if(i===vr)return a.INT;if(i===Qi)return a.UNSIGNED_INT;if(i===gi)return a.FLOAT;if(i===xi)return a.HALF_FLOAT;if(i===xl)return a.ALPHA;if(i===Ml)return a.RGB;if(i===ei)return a.RGBA;if(i===yl)return a.LUMINANCE;if(i===Sl)return a.LUMINANCE_ALPHA;if(i===yn)return a.DEPTH_COMPONENT;if(i===An)return a.DEPTH_STENCIL;if(i===wl)return a.RED;if(i===yr)return a.RED_INTEGER;if(i===bl)return a.RG;if(i===Sr)return a.RG_INTEGER;if(i===wr)return a.RGBA_INTEGER;if(i===Ts||i===As||i===Rs||i===Cs)if(o===te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ts)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===As)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ts)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===As)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Ga||i===Va||i===Wa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ha)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ga)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Va)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xa||i===qa||i===Ya)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Xa||i===qa)return o===te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ya)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$a||i===ja||i===Ka||i===Za||i===Ja||i===Qa||i===tr||i===er||i===ir||i===nr||i===sr||i===ar||i===rr||i===or)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===$a)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Za)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ja)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===tr)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===er)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ir)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nr)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===sr)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ar)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rr)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===or)return o===te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ps||i===lr||i===hr)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ps)return o===te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lr)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hr)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===El||i===cr||i===dr||i===ur)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ps)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ur)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tn?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:e}}class Op extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class vt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kp={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(r.matrix.fromArray(n.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,n.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(n.linearVelocity)):r.hasLinearVelocity=!1,n.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(n.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return r!==null&&(r.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Bp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zp=`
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

}`;class Hp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new De,s=t.properties.get(n);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Le({vertexShader:Bp,fragmentShader:zp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new I(new Ye(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gp extends Ln{constructor(t,e){super();const i=this;let n=null,s=1,o=null,r="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new Hp,m=e.getContextAttributes();let p=null,v=null;const y=[],x=[],P=new Tt;let A=null;const R=new Ge;R.viewport=new ne;const L=new Ge;L.viewport=new ne;const b=[R,L],S=new Op;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=y[Y];return et===void 0&&(et=new ya,y[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=y[Y];return et===void 0&&(et=new ya,y[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=y[Y];return et===void 0&&(et=new ya,y[Y]=et),et.getHandSpace()};function z(Y){const et=x.indexOf(Y.inputSource);if(et===-1)return;const xt=y[et];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,c||o),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",X),n.removeEventListener("inputsourceschange",K);for(let Y=0;Y<y.length;Y++){const et=x[Y];et!==null&&(x[Y]=null,y[Y].disconnect(et))}C=null,H=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,n=null,v=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",X),n.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),n.renderState.layers===void 0){const et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,et),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new ni(f.framebufferWidth,f.framebufferHeight,{format:ei,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,xt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?An:yn,xt=m.stencil?Tn:Qi);const Ct={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:s};d=new XRWebGLBinding(n,e),u=d.createProjectionLayer(Ct),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ni(u.textureWidth,u.textureHeight,{format:ei,type:yi,depthTexture:new kl(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(r),se.setContext(n),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(Y){for(let et=0;et<Y.removed.length;et++){const xt=Y.removed[et],at=x.indexOf(xt);at>=0&&(x[at]=null,y[at].disconnect(xt))}for(let et=0;et<Y.added.length;et++){const xt=Y.added[et];let at=x.indexOf(xt);if(at===-1){for(let It=0;It<y.length;It++)if(It>=x.length){x.push(xt),at=It;break}else if(x[It]===null){x[It]=xt,at=It;break}if(at===-1)break}const Ct=y[at];Ct&&Ct.connect(xt)}}const W=new E,J=new E;function V(Y,et,xt){W.setFromMatrixPosition(et.matrixWorld),J.setFromMatrixPosition(xt.matrixWorld);const at=W.distanceTo(J),Ct=et.projectionMatrix.elements,It=xt.projectionMatrix.elements,Gt=Ct[14]/(Ct[10]-1),fe=Ct[14]/(Ct[10]+1),Yt=(Ct[9]+1)/Ct[5],me=(Ct[9]-1)/Ct[5],F=(Ct[8]-1)/Ct[0],We=(It[8]+1)/It[0],Vt=Gt*F,Wt=Gt*We,Et=at/(-F+We),le=Et*-F;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(le),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ct[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const bt=Gt+Et,T=fe+Et,M=Vt-le,O=Wt+(at-le),$=Yt*fe/T*bt,Z=me*fe/T*bt;Y.projectionMatrix.makePerspective(M,O,$,Z,bt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let et=Y.near,xt=Y.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),S.near=L.near=R.near=et,S.far=L.far=R.far=xt,(C!==S.near||H!==S.far)&&(n.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,H=S.far),R.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,S.layers.mask=R.layers.mask|L.layers.mask;const at=Y.parent,Ct=S.cameras;st(S,at);for(let It=0;It<Ct.length;It++)st(Ct[It],at);Ct.length===2?V(S,R,L):S.projectionMatrix.copy(R.projectionMatrix),dt(Y,S,at)};function dt(Y,et,xt){xt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let wt=null;function Ht(Y,et){if(h=et.getViewerPose(c||o),g=et,h!==null){const xt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let at=!1;xt.length!==S.cameras.length&&(S.cameras.length=0,at=!0);for(let It=0;It<xt.length;It++){const Gt=xt[It];let fe=null;if(f!==null)fe=f.getViewport(Gt);else{const me=d.getViewSubImage(u,Gt);fe=me.viewport,It===0&&(t.setRenderTargetTextures(v,me.colorTexture,u.ignoreDepthValues?void 0:me.depthStencilTexture),t.setRenderTarget(v))}let Yt=b[It];Yt===void 0&&(Yt=new Ge,Yt.layers.enable(It),Yt.viewport=new ne,b[It]=Yt),Yt.matrix.fromArray(Gt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Gt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(fe.x,fe.y,fe.width,fe.height),It===0&&(S.matrix.copy(Yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),at===!0&&S.cameras.push(Yt)}const Ct=n.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const It=d.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&_.init(t,It,n.renderState)}}for(let xt=0;xt<y.length;xt++){const at=x[xt],Ct=y[xt];at!==null&&Ct!==void 0&&Ct.update(at,et,c||o)}wt&&wt(Y,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}const se=new Ol;se.setAnimationLoop(Ht),this.setAnimationLoop=function(Y){wt=Y},this.dispose=function(){}}}const Vi=new oi,Vp=new de;function Wp(a,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ul(a)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,v,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&r(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=t.get(p),y=v.envMap,x=v.envMapRotation;y&&(m.envMap.value=y,Vi.copy(x),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Vp.makeRotationFromEuler(Vi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function r(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Xp(a,t,e,i){let n={},s={},o=[];const r=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;i.uniformBlockBinding(v,x)}function c(v,y){let x=n[v.id];x===void 0&&(g(v),x=h(v),n[v.id]=x,v.addEventListener("dispose",m));const P=y.program;i.updateUBOMapping(v,P);const A=t.render.frame;s[v.id]!==A&&(u(v),s[v.id]=A)}function h(v){const y=d();v.__bindingPointIndex=y;const x=a.createBuffer(),P=v.__size,A=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,x),a.bufferData(a.UNIFORM_BUFFER,P,A),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,y,x),x}function d(){for(let v=0;v<r;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const y=n[v.id],x=v.uniforms,P=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const L=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,S=L.length;b<S;b++){const C=L[b];if(f(C,A,b,P)===!0){const H=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let X=0;for(let K=0;K<z.length;K++){const W=z[K],J=_(W);typeof W=="number"||typeof W=="boolean"?(C.__data[0]=W,a.bufferSubData(a.UNIFORM_BUFFER,H+X,C.__data)):W.isMatrix3?(C.__data[0]=W.elements[0],C.__data[1]=W.elements[1],C.__data[2]=W.elements[2],C.__data[3]=0,C.__data[4]=W.elements[3],C.__data[5]=W.elements[4],C.__data[6]=W.elements[5],C.__data[7]=0,C.__data[8]=W.elements[6],C.__data[9]=W.elements[7],C.__data[10]=W.elements[8],C.__data[11]=0):(W.toArray(C.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,H,C.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function f(v,y,x,P){const A=v.value,R=y+"_"+x;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{const L=P[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return P[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(v){const y=v.uniforms;let x=0;const P=16;for(let R=0,L=y.length;R<L;R++){const b=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,C=b.length;S<C;S++){const H=b[S],z=Array.isArray(H.value)?H.value:[H.value];for(let X=0,K=z.length;X<K;X++){const W=z[X],J=_(W),V=x%P,st=V%J.boundary,dt=V+st;x+=st,dt!==0&&P-dt<J.storage&&(x+=P-dt),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=J.storage}}}const A=x%P;return A>0&&(x+=P-A),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){const y=v.target;y.removeEventListener("dispose",m);const x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),a.deleteBuffer(n[y.id]),delete n[y.id],delete s[y.id]}function p(){for(const v in n)a.deleteBuffer(n[v]);o=[],n={},s={}}return{bind:l,update:c,dispose:p}}class qp{constructor(t={}){const{canvas:e=Uh(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=Ii,this.toneMappingExposure=1;const x=this;let P=!1,A=0,R=0,L=null,b=-1,S=null;const C=new ne,H=new ne;let z=null;const X=new zt(0);let K=0,W=e.width,J=e.height,V=1,st=null,dt=null;const wt=new ne(0,0,W,J),Ht=new ne(0,0,W,J);let se=!1;const Y=new Tr;let et=!1,xt=!1;const at=new de,Ct=new de,It=new E,Gt=new ne,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function me(){return L===null?V:1}let F=i;function We(w,U){return e.getContext(w,U)}try{const w={alpha:!0,depth:n,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gr}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",ot,!1),F===null){const U="webgl2";if(F=We(U,w),F===null)throw We(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Vt,Wt,Et,le,bt,T,M,O,$,Z,q,Mt,rt,ut,$t,Q,ft,At,Lt,pt,Xt,kt,re,D;function nt(){Vt=new Ku(F),Vt.init(),kt=new Fp(F,Vt),Wt=new Wu(F,Vt,t,kt),Et=new Ip(F,Vt),Wt.reverseDepthBuffer&&u&&Et.buffers.depth.setReversed(!0),le=new Qu(F),bt=new vp,T=new Np(F,Vt,Et,bt,Wt,kt,le),M=new qu(x),O=new ju(x),$=new rc(F),re=new Gu(F,$),Z=new Zu(F,$,le,re),q=new ef(F,Z,$,le),Lt=new tf(F,Wt,T),Q=new Xu(bt),Mt=new _p(x,M,O,Vt,Wt,re,Q),rt=new Wp(x,bt),ut=new Mp,$t=new Tp(Vt),At=new Hu(x,M,O,Et,q,f,l),ft=new Lp(x,q,Wt),D=new Xp(F,le,Wt,Et),pt=new Vu(F,Vt,le),Xt=new Ju(F,Vt,le),le.programs=Mt.programs,x.capabilities=Wt,x.extensions=Vt,x.properties=bt,x.renderLists=ut,x.shadowMap=ft,x.state=Et,x.info=le}nt();const G=new Gp(x,F);this.xr=G,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(w){w!==void 0&&(V=w,this.setSize(W,J,!1))},this.getSize=function(w){return w.set(W,J)},this.setSize=function(w,U,k=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,J=U,e.width=Math.floor(w*V),e.height=Math.floor(U*V),k===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(W*V,J*V).floor()},this.setDrawingBufferSize=function(w,U,k){W=w,J=U,V=k,e.width=Math.floor(w*k),e.height=Math.floor(U*k),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(wt)},this.setViewport=function(w,U,k,B){w.isVector4?wt.set(w.x,w.y,w.z,w.w):wt.set(w,U,k,B),Et.viewport(C.copy(wt).multiplyScalar(V).round())},this.getScissor=function(w){return w.copy(Ht)},this.setScissor=function(w,U,k,B){w.isVector4?Ht.set(w.x,w.y,w.z,w.w):Ht.set(w,U,k,B),Et.scissor(H.copy(Ht).multiplyScalar(V).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){Et.setScissorTest(se=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(w=!0,U=!0,k=!0){let B=0;if(w){let N=!1;if(L!==null){const tt=L.texture.format;N=tt===wr||tt===Sr||tt===yr}if(N){const tt=L.texture.type,lt=tt===yi||tt===Qi||tt===Yn||tt===Tn||tt===xr||tt===Mr,mt=At.getClearColor(),gt=At.getClearAlpha(),Dt=mt.r,Ft=mt.g,_t=mt.b;lt?(g[0]=Dt,g[1]=Ft,g[2]=_t,g[3]=gt,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Dt,_[1]=Ft,_[2]=_t,_[3]=gt,F.clearBufferiv(F.COLOR,0,_))}else B|=F.COLOR_BUFFER_BIT}U&&(B|=F.DEPTH_BUFFER_BIT),k&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ut.dispose(),$t.dispose(),bt.dispose(),M.dispose(),O.dispose(),q.dispose(),re.dispose(),D.dispose(),Mt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Fr),G.removeEventListener("sessionend",Or),Oi.stop()};function j(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=le.autoReset,U=ft.enabled,k=ft.autoUpdate,B=ft.needsUpdate,N=ft.type;nt(),le.autoReset=w,ft.enabled=U,ft.autoUpdate=k,ft.needsUpdate=B,ft.type=N}function ot(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){const U=w.target;U.removeEventListener("dispose",Nt),pe(U)}function pe(w){Ae(w),bt.remove(w)}function Ae(w){const U=bt.get(w).programs;U!==void 0&&(U.forEach(function(k){Mt.releaseProgram(k)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,k,B,N,tt){U===null&&(U=fe);const lt=N.isMesh&&N.matrixWorld.determinant()<0,mt=Kl(w,U,k,B,N);Et.setMaterial(B,lt);let gt=k.index,Dt=1;if(B.wireframe===!0){if(gt=Z.getWireframeAttribute(k),gt===void 0)return;Dt=2}const Ft=k.drawRange,_t=k.attributes.position;let jt=Ft.start*Dt,oe=(Ft.start+Ft.count)*Dt;tt!==null&&(jt=Math.max(jt,tt.start*Dt),oe=Math.min(oe,(tt.start+tt.count)*Dt)),gt!==null?(jt=Math.max(jt,0),oe=Math.min(oe,gt.count)):_t!=null&&(jt=Math.max(jt,0),oe=Math.min(oe,_t.count));const he=oe-jt;if(he<0||he===1/0)return;re.setup(N,B,mt,k,gt);let Ie,Zt=pt;if(gt!==null&&(Ie=$.get(gt),Zt=Xt,Zt.setIndex(Ie)),N.isMesh)B.wireframe===!0?(Et.setLineWidth(B.wireframeLinewidth*me()),Zt.setMode(F.LINES)):Zt.setMode(F.TRIANGLES);else if(N.isLine){let yt=B.linewidth;yt===void 0&&(yt=1),Et.setLineWidth(yt*me()),N.isLineSegments?Zt.setMode(F.LINES):N.isLineLoop?Zt.setMode(F.LINE_LOOP):Zt.setMode(F.LINE_STRIP)}else N.isPoints?Zt.setMode(F.POINTS):N.isSprite&&Zt.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Zt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Zt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const yt=N._multiDrawStarts,hi=N._multiDrawCounts,Jt=N._multiDrawCount,Ke=gt?$.get(gt).bytesPerElement:1,tn=bt.get(B).currentProgram.getUniforms();for(let Be=0;Be<Jt;Be++)tn.setValue(F,"_gl_DrawID",Be),Zt.render(yt[Be]/Ke,hi[Be])}else if(N.isInstancedMesh)Zt.renderInstances(jt,he,N.count);else if(k.isInstancedBufferGeometry){const yt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,hi=Math.min(k.instanceCount,yt);Zt.renderInstances(jt,he,hi)}else Zt.render(jt,he)};function Qt(w,U,k){w.transparent===!0&&w.side===Oe&&w.forceSinglePass===!1?(w.side=ke,w.needsUpdate=!0,ts(w,U,k),w.side=Ui,w.needsUpdate=!0,ts(w,U,k),w.side=Oe):ts(w,U,k)}this.compile=function(w,U,k=null){k===null&&(k=w),p=$t.get(k),p.init(U),y.push(p),k.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),w!==k&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const B=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const tt=N.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){const mt=tt[lt];Qt(mt,k,N),B.add(mt)}else Qt(tt,k,N),B.add(tt)}),y.pop(),p=null,B},this.compileAsync=function(w,U,k=null){const B=this.compile(w,U,k);return new Promise(N=>{function tt(){if(B.forEach(function(lt){bt.get(lt).currentProgram.isReady()&&B.delete(lt)}),B.size===0){N(w);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let je=null;function li(w){je&&je(w)}function Fr(){Oi.stop()}function Or(){Oi.start()}const Oi=new Ol;Oi.setAnimationLoop(li),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(w){je=w,G.setAnimationLoop(w),w===null?Oi.stop():Oi.start()},G.addEventListener("sessionstart",Fr),G.addEventListener("sessionend",Or),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,U,L),p=$t.get(w,y.length),p.init(U),y.push(p),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(Ct),xt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,xt),m=ut.get(w,v.length),m.init(),v.push(m),G.enabled===!0&&G.isPresenting===!0){const tt=x.xr.getDepthSensingMesh();tt!==null&&Xs(tt,U,-1/0,x.sortObjects)}Xs(w,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(st,dt),Yt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Yt&&At.addToRenderList(m,w),this.info.render.frame++,et===!0&&Q.beginShadows();const k=p.state.shadowsArray;ft.render(k,w,U),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const tt=U.cameras;if(N.length>0)for(let lt=0,mt=tt.length;lt<mt;lt++){const gt=tt[lt];Br(B,N,w,gt)}Yt&&At.render(w);for(let lt=0,mt=tt.length;lt<mt;lt++){const gt=tt[lt];kr(m,w,gt,gt.viewport)}}else N.length>0&&Br(B,N,w,U),Yt&&At.render(w),kr(m,w,U);L!==null&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(x,w,U),re.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],et===!0&&Q.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Xs(w,U,k,B){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Y.intersectsSprite(w)){B&&Gt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);const lt=q.update(w),mt=w.material;mt.visible&&m.push(w,lt,mt,k,Gt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Y.intersectsObject(w))){const lt=q.update(w),mt=w.material;if(B&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Gt.copy(w.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Gt.copy(lt.boundingSphere.center)),Gt.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(mt)){const gt=lt.groups;for(let Dt=0,Ft=gt.length;Dt<Ft;Dt++){const _t=gt[Dt],jt=mt[_t.materialIndex];jt&&jt.visible&&m.push(w,lt,jt,k,Gt.z,_t)}}else mt.visible&&m.push(w,lt,mt,k,Gt.z,null)}}const tt=w.children;for(let lt=0,mt=tt.length;lt<mt;lt++)Xs(tt[lt],U,k,B)}function kr(w,U,k,B){const N=w.opaque,tt=w.transmissive,lt=w.transparent;p.setupLightsView(k),et===!0&&Q.setGlobalState(x.clippingPlanes,k),B&&Et.viewport(C.copy(B)),N.length>0&&Qn(N,U,k),tt.length>0&&Qn(tt,U,k),lt.length>0&&Qn(lt,U,k),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Br(w,U,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new ni(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?xi:yi,minFilter:Ki,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const tt=p.state.transmissionRenderTarget[B.id],lt=B.viewport||C;tt.setSize(lt.z,lt.w);const mt=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(X),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),Yt&&At.render(k);const gt=x.toneMapping;x.toneMapping=Ii;const Dt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),et===!0&&Q.setGlobalState(x.clippingPlanes,B),Qn(w,k,B),T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let _t=0,jt=U.length;_t<jt;_t++){const oe=U[_t],he=oe.object,Ie=oe.geometry,Zt=oe.material,yt=oe.group;if(Zt.side===Oe&&he.layers.test(B.layers)){const hi=Zt.side;Zt.side=ke,Zt.needsUpdate=!0,zr(he,k,B,Ie,Zt,yt),Zt.side=hi,Zt.needsUpdate=!0,Ft=!0}}Ft===!0&&(T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt))}x.setRenderTarget(mt),x.setClearColor(X,K),Dt!==void 0&&(B.viewport=Dt),x.toneMapping=gt}function Qn(w,U,k){const B=U.isScene===!0?U.overrideMaterial:null;for(let N=0,tt=w.length;N<tt;N++){const lt=w[N],mt=lt.object,gt=lt.geometry,Dt=B===null?lt.material:B,Ft=lt.group;mt.layers.test(k.layers)&&zr(mt,U,k,gt,Dt,Ft)}}function zr(w,U,k,B,N,tt){w.onBeforeRender(x,U,k,B,N,tt),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(x,U,k,B,w,tt),N.transparent===!0&&N.side===Oe&&N.forceSinglePass===!1?(N.side=ke,N.needsUpdate=!0,x.renderBufferDirect(k,U,B,N,w,tt),N.side=Ui,N.needsUpdate=!0,x.renderBufferDirect(k,U,B,N,w,tt),N.side=Oe):x.renderBufferDirect(k,U,B,N,w,tt),w.onAfterRender(x,U,k,B,N,tt)}function ts(w,U,k){U.isScene!==!0&&(U=fe);const B=bt.get(w),N=p.state.lights,tt=p.state.shadowsArray,lt=N.state.version,mt=Mt.getParameters(w,N.state,tt,U,k),gt=Mt.getProgramCacheKey(mt);let Dt=B.programs;B.environment=w.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(w.isMeshStandardMaterial?O:M).get(w.envMap||B.environment),B.envMapRotation=B.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Dt===void 0&&(w.addEventListener("dispose",Nt),Dt=new Map,B.programs=Dt);let Ft=Dt.get(gt);if(Ft!==void 0){if(B.currentProgram===Ft&&B.lightsStateVersion===lt)return Gr(w,mt),Ft}else mt.uniforms=Mt.getUniforms(w),w.onBeforeCompile(mt,x),Ft=Mt.acquireProgram(mt,gt),Dt.set(gt,Ft),B.uniforms=mt.uniforms;const _t=B.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(_t.clippingPlanes=Q.uniform),Gr(w,mt),B.needsLights=Jl(w),B.lightsStateVersion=lt,B.needsLights&&(_t.ambientLightColor.value=N.state.ambient,_t.lightProbe.value=N.state.probe,_t.directionalLights.value=N.state.directional,_t.directionalLightShadows.value=N.state.directionalShadow,_t.spotLights.value=N.state.spot,_t.spotLightShadows.value=N.state.spotShadow,_t.rectAreaLights.value=N.state.rectArea,_t.ltc_1.value=N.state.rectAreaLTC1,_t.ltc_2.value=N.state.rectAreaLTC2,_t.pointLights.value=N.state.point,_t.pointLightShadows.value=N.state.pointShadow,_t.hemisphereLights.value=N.state.hemi,_t.directionalShadowMap.value=N.state.directionalShadowMap,_t.directionalShadowMatrix.value=N.state.directionalShadowMatrix,_t.spotShadowMap.value=N.state.spotShadowMap,_t.spotLightMatrix.value=N.state.spotLightMatrix,_t.spotLightMap.value=N.state.spotLightMap,_t.pointShadowMap.value=N.state.pointShadowMap,_t.pointShadowMatrix.value=N.state.pointShadowMatrix),B.currentProgram=Ft,B.uniformsList=null,Ft}function Hr(w){if(w.uniformsList===null){const U=w.currentProgram.getUniforms();w.uniformsList=Ls.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Gr(w,U){const k=bt.get(w);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Kl(w,U,k,B,N){U.isScene!==!0&&(U=fe),T.resetTextureUnits();const tt=U.fog,lt=B.isMeshStandardMaterial?U.environment:null,mt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Pn,gt=(B.isMeshStandardMaterial?O:M).get(B.envMap||lt),Dt=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ft=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),_t=!!k.morphAttributes.position,jt=!!k.morphAttributes.normal,oe=!!k.morphAttributes.color;let he=Ii;B.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(he=x.toneMapping);const Ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Zt=Ie!==void 0?Ie.length:0,yt=bt.get(B),hi=p.state.lights;if(et===!0&&(xt===!0||w!==S)){const Xe=w===S&&B.id===b;Q.setState(B,w,Xe)}let Jt=!1;B.version===yt.__version?(yt.needsLights&&yt.lightsStateVersion!==hi.state.version||yt.outputColorSpace!==mt||N.isBatchedMesh&&yt.batching===!1||!N.isBatchedMesh&&yt.batching===!0||N.isBatchedMesh&&yt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&yt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&yt.instancing===!1||!N.isInstancedMesh&&yt.instancing===!0||N.isSkinnedMesh&&yt.skinning===!1||!N.isSkinnedMesh&&yt.skinning===!0||N.isInstancedMesh&&yt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&yt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&yt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&yt.instancingMorph===!1&&N.morphTexture!==null||yt.envMap!==gt||B.fog===!0&&yt.fog!==tt||yt.numClippingPlanes!==void 0&&(yt.numClippingPlanes!==Q.numPlanes||yt.numIntersection!==Q.numIntersection)||yt.vertexAlphas!==Dt||yt.vertexTangents!==Ft||yt.morphTargets!==_t||yt.morphNormals!==jt||yt.morphColors!==oe||yt.toneMapping!==he||yt.morphTargetsCount!==Zt)&&(Jt=!0):(Jt=!0,yt.__version=B.version);let Ke=yt.currentProgram;Jt===!0&&(Ke=ts(B,U,N));let tn=!1,Be=!1,Nn=!1;const ce=Ke.getUniforms(),si=yt.uniforms;if(Et.useProgram(Ke.program)&&(tn=!0,Be=!0,Nn=!0),B.id!==b&&(b=B.id,Be=!0),tn||S!==w){Et.buffers.depth.getReversed()?(at.copy(w.projectionMatrix),Fh(at),Oh(at),ce.setValue(F,"projectionMatrix",at)):ce.setValue(F,"projectionMatrix",w.projectionMatrix),ce.setValue(F,"viewMatrix",w.matrixWorldInverse);const Si=ce.map.cameraPosition;Si!==void 0&&Si.setValue(F,It.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ce.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,Be=!0,Nn=!0)}if(N.isSkinnedMesh){ce.setOptional(F,N,"bindMatrix"),ce.setOptional(F,N,"bindMatrixInverse");const Xe=N.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),ce.setValue(F,"boneTexture",Xe.boneTexture,T))}N.isBatchedMesh&&(ce.setOptional(F,N,"batchingTexture"),ce.setValue(F,"batchingTexture",N._matricesTexture,T),ce.setOptional(F,N,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",N._indirectTexture,T),ce.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",N._colorsTexture,T));const Fn=k.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&Lt.update(N,k,Ke),(Be||yt.receiveShadow!==N.receiveShadow)&&(yt.receiveShadow=N.receiveShadow,ce.setValue(F,"receiveShadow",N.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(si.envMap.value=gt,si.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(si.envMapIntensity.value=U.environmentIntensity),Be&&(ce.setValue(F,"toneMappingExposure",x.toneMappingExposure),yt.needsLights&&Zl(si,Nn),tt&&B.fog===!0&&rt.refreshFogUniforms(si,tt),rt.refreshMaterialUniforms(si,B,V,J,p.state.transmissionRenderTarget[w.id]),Ls.upload(F,Hr(yt),si,T)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ls.upload(F,Hr(yt),si,T),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ce.setValue(F,"center",N.center),ce.setValue(F,"modelViewMatrix",N.modelViewMatrix),ce.setValue(F,"normalMatrix",N.normalMatrix),ce.setValue(F,"modelMatrix",N.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Xe=B.uniformsGroups;for(let Si=0,wi=Xe.length;Si<wi;Si++){const Vr=Xe[Si];D.update(Vr,Ke),D.bind(Vr,Ke)}}return Ke}function Zl(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function Jl(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,U,k){bt.get(w.texture).__webglTexture=U,bt.get(w.depthTexture).__webglTexture=k;const B=bt.get(w);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=k===void 0,B.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){const k=bt.get(w);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,k=0){L=w,A=U,R=k;let B=!0,N=null,tt=!1,lt=!1;if(w){const gt=bt.get(w);if(gt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(F.FRAMEBUFFER,null),B=!1;else if(gt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(gt.__hasExternalTextures)T.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const _t=w.depthTexture;if(gt.__boundDepthTexture!==_t){if(_t!==null&&bt.has(_t)&&(w.width!==_t.image.width||w.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const Dt=w.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(lt=!0);const Ft=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ft[U])?N=Ft[U][k]:N=Ft[U],tt=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?N=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ft)?N=Ft[k]:N=Ft,C.copy(w.viewport),H.copy(w.scissor),z=w.scissorTest}else C.copy(wt).multiplyScalar(V).floor(),H.copy(Ht).multiplyScalar(V).floor(),z=se;if(Et.bindFramebuffer(F.FRAMEBUFFER,N)&&B&&Et.drawBuffers(w,N),Et.viewport(C),Et.scissor(H),Et.setScissorTest(z),tt){const gt=bt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,gt.__webglTexture,k)}else if(lt){const gt=bt.get(w.texture),Dt=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,gt.__webglTexture,k||0,Dt)}b=-1},this.readRenderTargetPixels=function(w,U,k,B,N,tt,lt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){Et.bindFramebuffer(F.FRAMEBUFFER,mt);try{const gt=w.texture,Dt=gt.format,Ft=gt.type;if(!Wt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-B&&k>=0&&k<=w.height-N&&F.readPixels(U,k,B,N,kt.convert(Dt),kt.convert(Ft),tt)}finally{const gt=L!==null?bt.get(L).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(w,U,k,B,N,tt,lt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){const gt=w.texture,Dt=gt.format,Ft=gt.type;if(!Wt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-B&&k>=0&&k<=w.height-N){Et.bindFramebuffer(F.FRAMEBUFFER,mt);const _t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.bufferData(F.PIXEL_PACK_BUFFER,tt.byteLength,F.STREAM_READ),F.readPixels(U,k,B,N,kt.convert(Dt),kt.convert(Ft),0);const jt=L!==null?bt.get(L).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,jt);const oe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nh(F,oe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,tt),F.deleteBuffer(_t),F.deleteSync(oe),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,k=0){w.isTexture!==!0&&(Xn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);const B=Math.pow(2,-k),N=Math.floor(w.image.width*B),tt=Math.floor(w.image.height*B),lt=U!==null?U.x:0,mt=U!==null?U.y:0;T.setTexture2D(w,0),F.copyTexSubImage2D(F.TEXTURE_2D,k,0,0,lt,mt,N,tt),Et.unbindTexture()},this.copyTextureToTexture=function(w,U,k=null,B=null,N=0){w.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,k=null);let tt,lt,mt,gt,Dt,Ft,_t,jt,oe;const he=w.isCompressedTexture?w.mipmaps[N]:w.image;k!==null?(tt=k.max.x-k.min.x,lt=k.max.y-k.min.y,mt=k.isBox3?k.max.z-k.min.z:1,gt=k.min.x,Dt=k.min.y,Ft=k.isBox3?k.min.z:0):(tt=he.width,lt=he.height,mt=he.depth||1,gt=0,Dt=0,Ft=0),B!==null?(_t=B.x,jt=B.y,oe=B.z):(_t=0,jt=0,oe=0);const Ie=kt.convert(U.format),Zt=kt.convert(U.type);let yt;U.isData3DTexture?(T.setTexture3D(U,0),yt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),yt=F.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),yt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const hi=F.getParameter(F.UNPACK_ROW_LENGTH),Jt=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ke=F.getParameter(F.UNPACK_SKIP_PIXELS),tn=F.getParameter(F.UNPACK_SKIP_ROWS),Be=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,he.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,he.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,gt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Dt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ft);const Nn=w.isDataArrayTexture||w.isData3DTexture,ce=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const si=bt.get(w),Fn=bt.get(U),Xe=bt.get(si.__renderTarget),Si=bt.get(Fn.__renderTarget);Et.bindFramebuffer(F.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let wi=0;wi<mt;wi++)Nn&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,N,Ft+wi),w.isDepthTexture?(ce&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,bt.get(U).__webglTexture,N,oe+wi),F.blitFramebuffer(gt,Dt,tt,lt,_t,jt,tt,lt,F.DEPTH_BUFFER_BIT,F.NEAREST)):ce?F.copyTexSubImage3D(yt,N,_t,jt,oe+wi,gt,Dt,tt,lt):F.copyTexSubImage2D(yt,N,_t,jt,oe+wi,gt,Dt,tt,lt);Et.bindFramebuffer(F.READ_FRAMEBUFFER,null),Et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ce?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(yt,N,_t,jt,oe,tt,lt,mt,Ie,Zt,he.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(yt,N,_t,jt,oe,tt,lt,mt,Ie,he.data):F.texSubImage3D(yt,N,_t,jt,oe,tt,lt,mt,Ie,Zt,he):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,_t,jt,tt,lt,Ie,Zt,he.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,_t,jt,he.width,he.height,Ie,he.data):F.texSubImage2D(F.TEXTURE_2D,N,_t,jt,tt,lt,Ie,Zt,he);F.pixelStorei(F.UNPACK_ROW_LENGTH,hi),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Jt),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ke),F.pixelStorei(F.UNPACK_SKIP_ROWS,tn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Be),N===0&&U.generateMipmaps&&F.generateMipmap(yt),Et.unbindTexture()},this.copyTextureToTexture3D=function(w,U,k=null,B=null,N=0){return w.isTexture!==!0&&(Xn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,B=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),Xn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,k,B,N)},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Et.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,Et.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}class Cr{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new Cr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yp extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Hs extends Dn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ns=new E,Fs=new E,Go=new de,Gn=new br,Ss=new Bs,Sa=new E,Vo=new E;class Pr extends Me{constructor(t=new we,e=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,s=e.count;n<s;n++)Ns.fromBufferAttribute(e,n-1),Fs.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Ns.distanceTo(Fs);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ss.copy(i.boundingSphere),Ss.applyMatrix4(n),Ss.radius+=s,t.ray.intersectsSphere(Ss)===!1)return;Go.copy(n).invert(),Gn.copy(t.ray).applyMatrix4(Go);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=h.getX(_),v=h.getX(_+1),y=ws(this,t,Gn,l,p,v);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=ws(this,t,Gn,l,_,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){const p=ws(this,t,Gn,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=ws(this,t,Gn,l,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){const r=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function ws(a,t,e,i,n,s){const o=a.geometry.attributes.position;if(Ns.fromBufferAttribute(o,n),Fs.fromBufferAttribute(o,s),e.distanceSqToSegment(Ns,Fs,Sa,Vo)>i)return;Sa.applyMatrix4(a.matrixWorld);const l=t.ray.origin.distanceTo(Sa);if(!(l<t.near||l>t.far))return{distance:l,point:Vo.clone().applyMatrix4(a.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:a}}const Wo=new E,Xo=new E;class $p extends Pr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,s=e.count;n<s;n+=2)Wo.fromBufferAttribute(e,n),Xo.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Wo.distanceTo(Xo);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class jp extends De{constructor(t,e,i,n,s,o,r,l,c){super(t,e,i,n,s,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ni extends we{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const s=[],o=[],r=[],l=[],c=new E,h=new Tt;o.push(0,0,0),r.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),r.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rt extends we{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:l};const c=this;n=Math.floor(n),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=i/2;let p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function v(){const x=new E,P=new E;let A=0;const R=(e-t)/i;for(let L=0;L<=s;L++){const b=[],S=L/s,C=S*(e-t)+t;for(let H=0;H<=n;H++){const z=H/n,X=z*l+r,K=Math.sin(X),W=Math.cos(X);P.x=C*K,P.y=-S*i+m,P.z=C*W,d.push(P.x,P.y,P.z),x.set(K,R,W).normalize(),u.push(x.x,x.y,x.z),f.push(z,1-S),b.push(g++)}_.push(b)}for(let L=0;L<n;L++)for(let b=0;b<s;b++){const S=_[b][L],C=_[b+1][L],H=_[b+1][L+1],z=_[b][L+1];(t>0||b!==0)&&(h.push(S,C,z),A+=3),(e>0||b!==s-1)&&(h.push(C,H,z),A+=3)}c.addGroup(p,A,0),p+=A}function y(x){const P=g,A=new Tt,R=new E;let L=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let H=1;H<=n;H++)d.push(0,m*S,0),u.push(0,S,0),f.push(.5,.5),g++;const C=g;for(let H=0;H<=n;H++){const X=H/n*l+r,K=Math.cos(X),W=Math.sin(X);R.x=b*W,R.y=m*S,R.z=b*K,d.push(R.x,R.y,R.z),u.push(0,S,0),A.x=K*.5+.5,A.y=W*.5*S+.5,f.push(A.x,A.y),g++}for(let H=0;H<n;H++){const z=P+H,X=C+H;x===!0?h.push(X,X+1,z):h.push(X+1,X,z),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ge extends Rt{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,r=Math.PI*2){super(0,t,e,i,n,s,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:r}}static fromJSON(t){return new ge(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gs extends we{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const s=[],o=[];r(n),c(i),h(),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(s.slice(),3)),this.setAttribute("uv",new ee(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function r(v){const y=new E,x=new E,P=new E;for(let A=0;A<e.length;A+=3)f(e[A+0],y),f(e[A+1],x),f(e[A+2],P),l(y,x,P,v)}function l(v,y,x,P){const A=P+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const b=v.clone().lerp(x,L/A),S=y.clone().lerp(x,L/A),C=A-L;for(let H=0;H<=C;H++)H===0&&L===A?R[L][H]=b:R[L][H]=b.clone().lerp(S,H/C)}for(let L=0;L<A;L++)for(let b=0;b<2*(A-L)-1;b++){const S=Math.floor(b/2);b%2===0?(u(R[L][S+1]),u(R[L+1][S]),u(R[L][S])):(u(R[L][S+1]),u(R[L+1][S+1]),u(R[L+1][S]))}}function c(v){const y=new E;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(v),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){const v=new E;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];const x=m(v)/2/Math.PI+.5,P=p(v)/Math.PI+.5;o.push(x,1-P)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){const y=o[v+0],x=o[v+2],P=o[v+4],A=Math.max(y,x,P),R=Math.min(y,x,P);A>.9&&R<.1&&(y<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),P<.2&&(o[v+4]+=1))}}function u(v){s.push(v.x,v.y,v.z)}function f(v,y){const x=v*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const v=new E,y=new E,x=new E,P=new E,A=new Tt,R=new Tt,L=new Tt;for(let b=0,S=0;b<s.length;b+=9,S+=6){v.set(s[b+0],s[b+1],s[b+2]),y.set(s[b+3],s[b+4],s[b+5]),x.set(s[b+6],s[b+7],s[b+8]),A.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),L.set(o[S+4],o[S+5]),P.copy(v).add(y).add(x).divideScalar(3);const C=m(P);_(A,S+0,v,C),_(R,S+2,y,C),_(L,S+4,x,C)}}function _(v,y,x,P){P<0&&v.x===1&&(o[y]=v.x-1),x.x===0&&x.z===0&&(o[y]=P/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.vertices,t.indices,t.radius,t.details)}}class Vs extends Gs{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Vs(t.radius,t.detail)}}class Lr extends Gs{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Lr(t.radius,t.detail)}}class Ws extends we{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);const r=[],l=[],c=[],h=[];let d=t;const u=(e-t)/n,f=new E,g=new Tt;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){const p=s+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<n;_++){const m=_*(i+1);for(let p=0;p<i;p++){const v=p+m,y=v,x=v+i+1,P=v+i+2,A=v+1;r.push(y,x,A),r.push(x,P,A)}}this.setIndex(r),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ee extends we{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+r,Math.PI);let c=0;const h=[],d=new E,u=new E,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const v=[],y=p/i;let x=0;p===0&&o===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){const A=P/e;d.x=-t*Math.cos(n+A*s)*Math.sin(o+y*r),d.y=t*Math.cos(o+y*r),d.z=t*Math.sin(n+A*s)*Math.sin(o+y*r),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+x,1-y),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){const y=h[p][v+1],x=h[p][v],P=h[p+1][v],A=h[p+1][v+1];(p!==0||o>0)&&f.push(y,x,A),(p!==i-1||l<Math.PI)&&f.push(x,P,A)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fi extends we{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);const o=[],r=[],l=[],c=[],h=new E,d=new E,u=new E;for(let f=0;f<=i;f++)for(let g=0;g<=n;g++){const _=g/n*s,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),r.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/n),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=n;g++){const _=(n+1)*f+g-1,m=(n+1)*(f-1)+g-1,p=(n+1)*(f-1)+g,v=(n+1)*f+g;o.push(_,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Kp extends Le{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Pt extends Dn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Dr extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Zp extends Dr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new de,qo=new E,Yo=new E;class Vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;qo.setFromMatrixPosition(t.matrixWorld),e.position.copy(qo),Yo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yo),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const $o=new de,Vn=new E,ba=new E;class Jp extends Vl{constructor(){super(new Ge(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Vn.setFromMatrixPosition(t.matrixWorld),i.position.copy(Vn),ba.copy(i.position),ba.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ba),i.updateMatrixWorld(),n.makeTranslation(-Vn.x,-Vn.y,-Vn.z),$o.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o)}}class Jn extends Dr{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Qp extends Vl{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class tm extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Qp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wl{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=jo(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=jo();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function jo(){return performance.now()}const Ko=new de;class Xl{constructor(t,e,i=0,n=1/0){this.ray=new br(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ko.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ko),this}intersectObject(t,e=!0,i=[]){return mr(t,this,i,e),i.sort(Zo),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)mr(t[n],this,i,e);return i.sort(Zo),i}}function Zo(a,t){return a.distance-t.distance}function mr(a,t,e,i){let n=!0;if(a.layers.test(t.layers)&&a.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const s=a.children;for(let o=0,r=s.length;o<r;o++)mr(s[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gr);class em{constructor(t){this.dom=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.lmb=!1,this.rmb=!1,this.lmbPressed=!1,this.locked=!1,this.onLockChange=null,addEventListener("keydown",e=>{this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),["Space","Tab"].includes(e.code)&&e.preventDefault()}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.lmb=this.rmb=!1}),addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX||0,this.mouseDY+=e.movementY||0)}),addEventListener("mousedown",e=>{this.locked&&(e.button===0&&(this.lmb=!0,this.lmbPressed=!0),e.button===2&&(this.rmb=!0))}),addEventListener("mouseup",e=>{e.button===0&&(this.lmb=!1),e.button===2&&(this.rmb=!1)}),addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,this.locked||(this.lmb=this.rmb=!1,this.keys.clear()),this.onLockChange&&this.onLockChange(this.locked)})}lock(){try{const t=this.dom.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(t){return this.keys.has(t)}hit(t){return this.pressed.has(t)}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.lmbPressed=!1}}class im{constructor(){this.ctx=null,this.master=null,this.sfx=null,this.musicBus=null,this.noiseBuf=null,this.volume=.7,this.musicVolume=.5,this.mood="calm"}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume;const e=this.ctx.createDynamicsCompressor();this.master.connect(e).connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.connect(this.master),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicVolume,this.musicBus.connect(this.master),this.verb=this.ctx.createConvolver();const i=this.ctx.sampleRate*2.2,n=this.ctx.createBuffer(2,i,this.ctx.sampleRate);for(let r=0;r<2;r++){const l=n.getChannelData(r);for(let c=0;c<i;c++)l[c]=(Math.random()*2-1)*Math.pow(1-c/i,2.6)}this.verb.buffer=n,this.verbGain=this.ctx.createGain(),this.verbGain.gain.value=.25,this.verb.connect(this.verbGain).connect(this.master),this.sfx.connect(this.verb);const s=this.ctx.sampleRate*2;this.noiseBuf=this.ctx.createBuffer(1,s,this.ctx.sampleRate);const o=this.noiseBuf.getChannelData(0);for(let r=0;r<s;r++)o[r]=Math.random()*2-1;this.startAmbience(),this.startMusic()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}setMusicVolume(t){this.musicVolume=t,this.musicBus&&(this.musicBus.gain.value=t)}get t(){return this.ctx.currentTime}_noise(t,{freq:e=1e3,q:i=1,type:n="lowpass",gain:s=1,attack:o=.002,decay:r=t,dest:l=this.sfx,when:c=0}={}){if(!this.ctx)return;const h=this.ctx.createBufferSource();h.buffer=this.noiseBuf;const d=this.ctx.createBiquadFilter();d.type=n,d.frequency.value=e,d.Q.value=i;const u=this.ctx.createGain(),f=this.t+c;u.gain.setValueAtTime(1e-4,f),u.gain.exponentialRampToValueAtTime(s,f+o),u.gain.exponentialRampToValueAtTime(1e-4,f+r),h.connect(d).connect(u).connect(l),h.start(f,Math.random()*1.5,t+.05)}_tone(t,e,{type:i="sine",gain:n=.3,slide:s=0,when:o=0,dest:r=this.sfx,attack:l=0}={}){if(!this.ctx)return;const c=this.ctx.createOscillator();c.type=i;const h=this.t+o;c.frequency.setValueAtTime(t,h),s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t+s),h+e);const d=this.ctx.createGain();l?(d.gain.setValueAtTime(1e-4,h),d.gain.exponentialRampToValueAtTime(n,h+l)):d.gain.setValueAtTime(n,h),d.gain.exponentialRampToValueAtTime(1e-4,h+e),c.connect(d).connect(r),c.start(h),c.stop(h+e+.05)}_panned(t){if(!this.ctx)return this.sfx;const e=this.ctx.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.sfx),e}handgun(){this._noise(.25,{freq:2600,gain:.9,decay:.22}),this._tone(140,.12,{type:"square",gain:.25,slide:-90})}shotgun(){this._noise(.5,{freq:1500,gain:1,decay:.45}),this._tone(80,.3,{type:"sawtooth",gain:.35,slide:-50})}rifle(){this._noise(.6,{freq:3200,gain:1,decay:.5}),this._tone(110,.2,{type:"square",gain:.3,slide:-70}),this._noise(.12,{freq:900,type:"bandpass",q:4,gain:.3,when:.55})}magnum(){this._noise(.8,{freq:1800,gain:1,decay:.7}),this._tone(60,.4,{type:"sawtooth",gain:.5,slide:-30})}dryFire(){this._tone(1800,.03,{type:"square",gain:.1})}reload(t=1.3){this._tone(900,.04,{type:"square",gain:.12}),this._tone(600,.05,{type:"square",gain:.12,when:t*.3}),this._tone(1200,.04,{type:"square",gain:.14,when:t*.8})}pump(){this._noise(.12,{freq:900,type:"bandpass",q:3,gain:.5,decay:.1}),this._noise(.1,{freq:1300,type:"bandpass",q:3,gain:.5,decay:.08,when:.14})}impact(){this._noise(.08,{freq:3e3,type:"bandpass",q:2,gain:.25,decay:.07})}wood(){this._noise(.25,{freq:700,type:"bandpass",q:1.5,gain:.8,decay:.2}),this._noise(.4,{freq:300,gain:.3,decay:.35,when:.05})}flesh(){this._noise(.12,{freq:500,q:2,gain:.5,decay:.11})}headshot(){this.flesh(),this._noise(.2,{freq:300,gain:.6,decay:.18})}kick(){this._noise(.15,{freq:400,gain:.9,decay:.14}),this._tone(90,.15,{gain:.5,slide:-40})}slash(){this._noise(.15,{freq:4e3,type:"highpass",gain:.35,decay:.12})}whoosh(){this._noise(.5,{freq:600,type:"bandpass",q:.8,gain:.7,attack:.15,decay:.45})}squelch(){this._noise(.4,{freq:350,q:5,type:"bandpass",gain:.8,decay:.35}),this._tone(120,.4,{type:"sawtooth",gain:.15,slide:80})}bellHit(){this._tone(520,1.2,{type:"triangle",gain:.25}),this._tone(1310,.8,{type:"sine",gain:.1})}explosion(t=1){this._noise(1.6,{freq:600,gain:1*t,decay:1.5,attack:.005}),this._tone(55,1,{gain:.7*t,slide:-30})}flash(){this._noise(.6,{freq:6e3,type:"highpass",gain:.7,decay:.5}),this._tone(3e3,.8,{gain:.08})}fuse(){this._noise(1,{freq:5e3,type:"highpass",gain:.15,decay:1})}pickup(){this._tone(660,.08,{type:"triangle",gain:.2}),this._tone(990,.12,{type:"triangle",gain:.2,when:.08})}cash(){[1320,1760].forEach((t,e)=>this._tone(t,.12,{type:"triangle",gain:.15,when:e*.06}))}heal(){[523,659,784].forEach((t,e)=>this._tone(t,.25,{type:"sine",gain:.15,when:e*.08}))}save(){[392,523,659,784].forEach((t,e)=>this._tone(t,.6,{type:"sine",gain:.12,when:e*.15,attack:.05}))}hurt(){this._noise(.25,{freq:700,gain:.7,decay:.2}),this._tone(180,.25,{type:"sawtooth",gain:.2,slide:-80})}step(t){this._noise(.06,{freq:t?500:350,gain:t?.12:.07,decay:.05})}qte(){this._tone(880,.1,{type:"square",gain:.15}),this._tone(1320,.1,{type:"square",gain:.15,when:.1})}thunder(t=0){this._noise(3.5,{freq:180,gain:.9,attack:.08,decay:3.4,when:t}),this._noise(.4,{freq:1200,gain:.3,decay:.35,when:t})}bell(){[0,1.2,2.4].forEach(t=>{this._tone(220,1.6,{type:"triangle",gain:.25,when:t}),this._tone(331,1.3,{type:"sine",gain:.15,when:t}),this._tone(557,.9,{type:"sine",gain:.06,when:t})})}groan(t=0,e=1){if(!this.ctx)return;const i=this._panned(t),n=this.ctx.createOscillator();n.type="sawtooth";const s=(70+Math.random()*50)*e;n.frequency.setValueAtTime(s,this.t),n.frequency.linearRampToValueAtTime(s*(.7+Math.random()*.5),this.t+.7);const o=this.ctx.createBiquadFilter();o.type="bandpass",o.frequency.value=500+Math.random()*400,o.Q.value=4;const r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,this.t),r.gain.exponentialRampToValueAtTime(.18,this.t+.12),r.gain.exponentialRampToValueAtTime(1e-4,this.t+.8),n.connect(o).connect(r).connect(i),n.start(),n.stop(this.t+.9)}roar(){this._tone(60,1.4,{type:"sawtooth",gain:.5,slide:30}),this._noise(1.3,{freq:400,q:3,type:"bandpass",gain:.6,decay:1.2})}generator(){this._tone(50,1.5,{type:"square",gain:.12}),this._noise(1.5,{freq:200,gain:.2,decay:1.4})}gate(){this._tone(70,2.5,{type:"sawtooth",gain:.3,slide:20}),this._noise(2.5,{freq:300,type:"bandpass",q:2,gain:.4,decay:2.4})}door(){this._tone(90,1.4,{type:"sawtooth",gain:.15,slide:-30}),this._noise(1.2,{freq:500,type:"bandpass",q:3,gain:.3,decay:1.1})}startAmbience(){const t=this.ctx.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=400,e.Q.value=.8;const i=this.ctx.createOscillator();i.frequency.value=.07;const n=this.ctx.createGain();n.gain.value=250,i.connect(n).connect(e.frequency);const s=this.ctx.createGain();s.gain.value=.05,t.connect(e).connect(s).connect(this.master),t.start(),i.start();const o=this.ctx.createBufferSource();o.buffer=this.noiseBuf,o.loop=!0;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=2500,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,o.connect(r).connect(this.rainGain).connect(this.master),o.start()}setRain(t){this.rainGain&&this.rainGain.gain.setTargetAtTime(t*.06,this.t,.5)}startMusic(){const t=this.ctx;this.layers={};const e=()=>{const l=t.createGain();return l.gain.value=0,l.connect(this.musicBus),l},i=e();i.gain.value=.5,[41.2,61.7].forEach(l=>{const c=t.createOscillator();c.type="sine",c.frequency.value=l;const h=t.createGain();h.gain.value=.12,c.connect(h).connect(i),c.start()}),this.layers.drone=i;const n=e(),s=t.createBiquadFilter();s.type="lowpass",s.frequency.value=500,s.Q.value=3,s.connect(n);const o=t.createOscillator();o.frequency.value=.05;const r=t.createGain();r.gain.value=300,o.connect(r).connect(s.frequency),o.start(),[110,116.5,164.8,155.6].forEach(l=>{const c=t.createOscillator();c.type="sawtooth",c.frequency.value=l,c.detune.value=(Math.random()-.5)*14;const h=t.createGain();h.gain.value=.03,c.connect(h).connect(s),c.start()}),this.layers.tension=n,this.layers.combat=e(),this.layers.boss=e(),this.layers.safe=e(),this.seqStep=0,this.nextNote=t.currentTime+.1,this.setMood("calm")}setMood(t){if(!this.layers||this.mood===t){this.mood=t;return}this.mood=t;const e={calm:{tension:.25,combat:0,boss:0,safe:0,drone:.5},tension:{tension:.6,combat:0,boss:0,safe:0,drone:.6},combat:{tension:.5,combat:.9,boss:0,safe:0,drone:.6},boss:{tension:.4,combat:0,boss:1,safe:0,drone:.7},safe:{tension:0,combat:0,boss:0,safe:.8,drone:.15},silent:{tension:0,combat:0,boss:0,safe:0,drone:0}}[t];for(const i in e)this.layers[i].gain.setTargetAtTime(e[i],this.t,1.2)}tick(){if(!this.ctx||!this.layers)return;const t=this.ctx;for(;this.nextNote<t.currentTime+.2;){const e=this.nextNote,i=this.seqStep++,s=60/(this.mood==="boss"?132:112)/2;(i%2===0||i%8===3)&&this._drum(e,i%8===0?70:55,.5,this.layers.combat),i%16===0&&this._stab(e,[146.8,155.6,220],.9,this.layers.combat),i%16===8&&this._stab(e,[130.8,138.6,196],.9,this.layers.combat),this._drum(e,i%4===0?60:45,i%4===0?.7:.35,this.layers.boss),i%32===0&&this._stab(e,[73.4,77.8,110,116.5],2.4,this.layers.boss,"sawtooth");const o=[293.7,349.2,440,523.3,440,349.2,392,466.2,392,329.6,293.7,0];if(i%3===0){const r=o[i/3%o.length|0];r&&this._bell(e,r,this.layers.safe)}this.nextNote+=s}}_drum(t,e,i,n){const s=this.ctx.createOscillator();s.frequency.setValueAtTime(e*2,t),s.frequency.exponentialRampToValueAtTime(e,t+.12);const o=this.ctx.createGain();o.gain.setValueAtTime(i*.4,t),o.gain.exponentialRampToValueAtTime(1e-4,t+.35),s.connect(o).connect(n),s.start(t),s.stop(t+.4)}_stab(t,e,i,n,s="sawtooth"){const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1800,t),o.frequency.exponentialRampToValueAtTime(300,t+i),o.connect(n);for(const r of e){const l=this.ctx.createOscillator();l.type=s,l.frequency.value=r;const c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.exponentialRampToValueAtTime(.05,t+.05),c.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(c).connect(o),l.start(t),l.stop(t+i+.05)}}_bell(t,e,i){[1,2.76].forEach((n,s)=>{const o=this.ctx.createOscillator();o.type="sine",o.frequency.value=e*n;const r=this.ctx.createGain();r.gain.setValueAtTime(s?.03:.08,t),r.gain.exponentialRampToValueAtTime(1e-4,t+1.6),o.connect(r).connect(i),o.start(t),o.stop(t+1.7)})}}const St=(a,t,e,i)=>{const n=new I(new ct(a,t,e),i);return n.castShadow=!0,n.receiveShadow=!1,n};class Ir{constructor(t){const e=t.mats,i=t.heavy?1.25:1;this.owner=t.owner||null,this.hitboxes=[],this.root=new vt,this.body=new vt,this.root.add(this.body);const n=(m,p)=>(p&&this.owner&&(m.userData.owner=this.owner,m.userData.zone=p,this.hitboxes.push(m)),m);this.hipH=.92,this.pelvis=new vt,this.pelvis.position.y=this.hipH,this.body.add(this.pelvis);const s=St(.36*i,.2,.22*i,e.bottom);this.pelvis.add(n(s,"body")),this.spine=new vt,this.spine.position.y=.1,this.pelvis.add(this.spine);const o=St(.34*i,.26,.2*i,e.top);o.position.y=.13,this.spine.add(n(o,"body")),this.chest=new vt,this.chest.position.y=.26,this.spine.add(this.chest);const r=St(.46*i,.34,.25*i,e.top);r.position.y=.17,this.chest.add(n(r,"body")),this.chestMesh=r,this.neck=new vt,this.neck.position.y=.36,this.chest.add(this.neck);const l=St(.1,.08,.1,e.skin);l.position.y=.03,this.neck.add(l),this.head=new vt,this.head.position.y=.08,this.neck.add(this.head);const c=St(.22,.26,.24,e.skin);if(c.position.y=.12,this.head.add(n(c,"head")),this.headMesh=c,e.hair){const m=St(.24,.08,.26,e.hair);m.position.y=.26,this.head.add(m);const p=St(.24,.18,.06,e.hair);p.position.set(0,.17,-.11),this.head.add(p)}const h=m=>{const p=new vt;p.position.set(m*.29*i,.3,0),this.chest.add(p);const v=St(.12*i,.32,.12*i,e.top);v.position.y=-.16,p.add(n(v,"body"));const y=new vt;y.position.y=-.32,p.add(y);const x=St(.1*i,.3,.1*i,e.top);x.position.y=-.15,y.add(n(x,"body"));const P=new vt;P.position.y=-.3,y.add(P);const A=St(.08,.1,.09,e.skin);return A.position.y=-.04,P.add(A),{sh:p,el:y,hand:P}},d=h(-1),u=h(1);this.shL=d.sh,this.elL=d.el,this.handL=d.hand,this.shR=u.sh,this.elR=u.el,this.handR=u.hand;const f=m=>{const p=new vt;p.position.set(m*.11*i,0,0),this.pelvis.add(p);const v=St(.15*i,.44,.16*i,e.bottom);v.position.y=-.22,p.add(n(v,"leg"));const y=new vt;y.position.y=-.44,p.add(y);const x=St(.13*i,.42,.14*i,e.bottom);x.position.y=-.21,y.add(n(x,"leg"));const P=St(.15*i,.1,.27,e.boots);return P.position.set(0,-.44,.05),y.add(P),{hip:p,kn:y}},g=f(-1),_=f(1);this.hipL=g.hip,this.knL=g.kn,this.hipR=_.hip,this.knR=_.kn,this.joints={pelvis:this.pelvis,spine:this.spine,chest:this.chest,neck:this.neck,head:this.head,shL:this.shL,elL:this.elL,handL:this.handL,shR:this.shR,elR:this.elR,handR:this.handR,hipL:this.hipL,knL:this.knL,hipR:this.hipR,knR:this.knR,body:this.body},this.target={};for(const m in this.joints)this.target[m]=[0,0,0];this.pelvisY=this.hipH}neutral(){for(const t in this.target){const e=this.target[t];e[0]=e[1]=e[2]=0}this.pelvisY=this.hipH,this.bodyY=0}set(t,e=0,i=0,n=0){const s=this.target[t];s[0]=e,s[1]=i,s[2]=n}add(t,e=0,i=0,n=0){const s=this.target[t];s[0]+=e,s[1]+=i,s[2]+=n}walk(t,e,i=!1,n=0){const s=(i?.85:.55)*e,o=Math.sin(t),r=Math.cos(t);this.add("hipL",o*s),this.add("hipR",-o*s),this.add("knL",Math.max(0,-r)*s*1.4+.05),this.add("knR",Math.max(0,r)*s*1.4+.05),this.add("shL",-o*s*.7),this.add("shR",o*s*.7),this.add("elL",-.25-e*.3*(i?1.6:1)),this.add("elR",-.25-e*.3*(i?1.6:1)),this.add("chest",0,o*.1*e),this.add("spine",i?.15:.03),this.pelvisY=this.hipH-Math.abs(r)*.04*e-(i?.03:0),n&&(this.add("spine",.25*n),this.add("neck",.25*n,0,Math.sin(t*.5)*.2*n),this.add("chest",0,0,Math.sin(t)*.08*n))}apply(t,e=14){const i=Math.min(1,t*e);for(const n in this.joints){const s=this.joints[n],o=this.target[n];s.rotation.x+=(o[0]-s.rotation.x)*i,s.rotation.y+=(o[1]-s.rotation.y)*i,s.rotation.z+=(o[2]-s.rotation.z)*i}this.pelvis.position.y+=(this.pelvisY-this.pelvis.position.y)*i,this.body.position.y+=((this.bodyY||0)-this.body.position.y)*i}snap(){this.apply(1,1e3)}setEmissive(t){this.root.traverse(e=>{e.isMesh&&e.material&&e.material.emissive&&!e.userData.keepEmissive&&e.material.emissive.setHex(t)})}}function Ut(a,t={}){return new Pt({color:a,roughness:.9,...t})}const Ea=new E(0,1,0);function nm(a){const t=new vt,e=new Pt({color:1776413,roughness:.4,metalness:.8}),i=new Pt({color:4861466,roughness:.8});let n=.24;if(a==="handgun"){const o=St(.045,.06,.24,e);o.position.z=.08,t.add(o);const r=St(.04,.12,.05,e);r.position.set(0,-.07,-.02),r.rotation.x=-.25,t.add(r)}else if(a==="shotgun"){const o=St(.055,.055,.75,e);o.position.z=.3,t.add(o);const r=St(.07,.06,.2,i);r.position.set(0,-.05,.35),t.add(r);const l=St(.06,.12,.35,i);l.position.set(0,-.04,-.2),t.add(l),n=.68}else if(a==="rifle"){const o=St(.04,.04,.95,e);o.position.z=.38,t.add(o);const r=St(.06,.08,.4,i);r.position.set(0,-.03,.05),t.add(r);const l=St(.06,.13,.35,i);l.position.set(0,-.05,-.28),t.add(l);const c=new I(new Rt(.028,.028,.3,8),e);c.rotation.x=Math.PI/2,c.position.set(0,.07,.08),t.add(c),n=.86}else if(a==="magnum"){const o=St(.05,.055,.3,e);o.position.z=.13,t.add(o);const r=new I(new Rt(.045,.045,.08,8),e);r.rotation.x=Math.PI/2,t.add(r);const l=St(.04,.13,.05,i);l.position.set(0,-.08,-.05),l.rotation.x=-.3,t.add(l),n=.3}const s=new Me;return s.position.set(0,.01,n),t.add(s),t.userData.muzzle=s,t.userData.long=a==="shotgun"||a==="rifle",t.rotation.x=Math.PI/2,t.position.y=-.06,t}class sm{constructor(t){this.game=t,this.audio=t.audio,this.pos=new E,this.vel=new E,this.yaw=Math.PI,this.pitch=-.05,this.bodyYaw=Math.PI,this.radius=.45,this.maxHealth=100,this.health=100,this.aiming=!1,this.aimBlend=0,this.walkPhase=0,this.stepTimer=0,this.action=null,this.hurtTimer=0,this.invuln=0,this.grabbed=null,this.dead=!1,this.quickTurn=0,this.recoil=0,this.shake=0,this.scoped=!1,this.camPos=new E,this.camRay=new Xl,this.weaponId="handgun",this.buildModel()}buildModel(){const t=new Ir({mats:{top:Ut(3488322),bottom:Ut(2369324),skin:Ut(13147264,{roughness:.7}),boots:Ut(1315087,{roughness:.7}),hair:Ut(2759186)}});this.rig=t;const e=Ut(3488322);this.coatTail=new vt,this.coatTail.position.y=-.05,t.pelvis.add(this.coatTail);const i=St(.42,.55,.26,e);i.position.y=-.27,this.coatTail.add(i);const n=Ut(8000532),s=St(.3,.1,.28,n);s.position.y=.36,t.chest.add(s),this.scarfTail=new vt,this.scarfTail.position.set(.1,.34,-.14),t.chest.add(this.scarfTail);const o=St(.09,.42,.03,n);o.position.y=-.2,this.scarfTail.add(o);const r=St(.48,.12,.27,e);r.position.y=.3,t.chest.add(r);const l=St(.38,.05,.24,Ut(3811866));l.position.y=.02,t.pelvis.add(l);const c=St(.06,.16,.1,Ut(3811866));c.position.set(.2,-.08,0),t.pelvis.add(c),this.guns={};for(const u of["handgun","shotgun","rifle","magnum"]){const f=nm(u);f.visible=u==="handgun",t.handR.add(f),this.guns[u]=f}this.knife=new vt;const h=St(.02,.04,.24,new Pt({color:13620182,metalness:.9,roughness:.2}));h.position.z=.15,this.knife.add(h);const d=St(.03,.04,.1,Ut(1118481));this.knife.add(d),this.knife.rotation.x=Math.PI/2,this.knife.position.y=-.06,this.knife.visible=!1,t.handL.add(this.knife),this.model=t.root,this.fill=new Jn(13161710,2.2,9,1.4),this.fill.position.set(0,2.4,1.5),this.model.add(this.fill)}attach(t){t.add(this.model)}get muzzle(){return this.guns[this.weaponId].userData.muzzle}setWeaponVisual(t){this.weaponId=t;for(const e in this.guns)this.guns[e].visible=e===t}forward(t=new E){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}busy(){return!!this.action&&["kick","knee","knife","stab","dodge","heal"].includes(this.action.type)}startAction(t,e,i={}){this.action={type:t,t:0,dur:e,...i}}update(t,e,i,n){const s=this.rig;if(this.dead){this.animateDeath(t),s.apply(t,8),this.model.position.copy(this.pos),this.model.visible=!0,this.updateCamera(t,i);return}const o=.0022*(n.sens||1)*(this.aiming?this.scoped?.25:.6:1),r=n.invertY?-1:1;if(this.grabbed?this.yaw-=e.mouseDX*o*.2:(this.yaw-=e.mouseDX*o,this.pitch-=e.mouseDY*o*r),this.pitch=Math.max(-.9,Math.min(.75,this.pitch)),this.quickTurn>0){const v=Math.min(this.quickTurn,t*Math.PI*3.2);this.yaw+=v,this.quickTurn-=v}else e.hit("KeyQ")&&!this.grabbed&&!this.busy()&&(this.quickTurn=Math.PI);this.action&&(this.action.t+=t,this.action.t>=this.action.dur&&(this.action=null)),this.invuln=Math.max(0,this.invuln-t),this.aiming=e.rmb&&!this.grabbed&&!this.busy(),this.aimBlend+=((this.aiming?1:0)-this.aimBlend)*Math.min(1,t*12),this.scoped=this.aiming&&this.aimBlend>.8&&this.weaponId==="rifle";const l=this.forward(new E),c=new E().crossVectors(l,Ea),h=new E;e.down("KeyW")&&h.add(l),e.down("KeyS")&&h.sub(l),e.down("KeyD")&&h.add(c),e.down("KeyA")&&h.sub(c);const d=!this.grabbed&&!this.busy(),u=h.lengthSq()>0&&d,f=u&&e.down("ShiftLeft")&&!this.aiming,g=this.aiming?this.scoped?0:1.5:f?6:3.1;if(u?h.normalize().multiplyScalar(g):h.set(0,0,0),this.action&&this.action.type==="dodge"){const v=1-this.action.t/this.action.dur;h.copy(this.action.dir).multiplyScalar(9*v)}this.vel.lerp(h,Math.min(1,t*10)),this.pos.addScaledVector(this.vel,t),this.game.level.collide(this.pos,this.radius);let _=this.bodyYaw;this.aiming||this.action&&this.action.type!=="dodge"?_=this.yaw:this.vel.lengthSq()>.3&&(_=Math.atan2(-this.vel.x,-this.vel.z));const m=Math.atan2(Math.sin(_-this.bodyYaw),Math.cos(_-this.bodyYaw));this.bodyYaw+=m*Math.min(1,t*(this.aiming?20:10));const p=this.vel.length();this.walkPhase+=t*p*2.3,p>.5&&(this.stepTimer-=t*p,this.stepTimer<=0&&(this.stepTimer=1.6,this.audio.step(f))),this.pose(t,p,f),this.model.position.copy(this.pos),this.model.rotation.y=this.bodyYaw+Math.PI,this.model.visible=!this.scoped,this.updateCamera(t,i)}pose(t,e,i){const n=this.rig,s=this.aimBlend,o=this.action;n.neutral(),n.walk(this.walkPhase,Math.min(1,e/3),i),n.add("chest",Math.sin(performance.now()*.002)*.02);const r=this.guns[this.weaponId].userData.long;if(n.add("shR",-.25,0,0),n.add("elR",-.35),r&&(n.add("shL",-.6,.3,-.2),n.add("elL",-1.1)),this.recoil=Math.max(0,this.recoil-t*6),s>.01){const c=this.pitch,h=-Math.PI/2-c-this.recoil*.5,d=(u,f,g,_)=>{const m=n.target[u];m[0]+=(f-m[0])*s,m[1]+=(g-m[1])*s,m[2]+=(_-m[2])*s};r?(d("shR",h+.25,-.35,0),d("elR",-.5,0,0),d("shL",h+.1,.55,0),d("elL",-.35,0,0),d("chest",0,.25,0),d("head",-c*.6,-.25,0)):(d("shR",h,.05,0),d("elR",0,0,0),d("shL",h+.15,.6,0),d("elL",-.3,0,0),d("head",-c*.6,0,0)),d("spine",.05,0,0)}if(this.knife.visible=!1,o){const c=o.t/o.dur;if(o.type==="knife"){this.knife.visible=!0;const h=Math.sin(Math.min(1,c*1.6)*Math.PI);n.set("shL",-1.4,.9-c*2.2,-.2),n.set("elL",-.4*h),n.set("chest",0,-.5+c*1,0)}else if(o.type==="stab"){this.knife.visible=!0;const h=Math.sin(c*Math.PI);n.set("spine",.6*h),n.set("shL",-1-h*1.2,0,0),n.set("elL",-.3),n.set("knL",.9*h),n.set("knR",.9*h),n.set("hipL",-.7*h),n.set("hipR",-.7*h),n.pelvisY=n.hipH-.3*h}else if(o.type==="kick"){const h=Math.sin(Math.min(1,c*1.4)*Math.PI);n.set("hipR",-1.7*h,0,.7*h),n.set("knR",.3*(1-h)),n.set("pelvis",0,-h*1.3,-.2*h),n.set("hipL",.15*h),n.set("shL",-.5,0,-.6*h),n.set("shR",0,0,.8*h)}else if(o.type==="knee"){const h=Math.sin(Math.min(1,c*1.5)*Math.PI);n.set("hipR",-1.6*h),n.set("knR",1.8*h),n.set("spine",-.2*h),n.set("shL",-1.6*h),n.set("shR",-1.6*h),n.set("elL",-1.2*h),n.set("elR",-1.2*h)}else if(o.type==="dodge"){const h=Math.sin(c*Math.PI);n.pelvisY=n.hipH-.45*h,n.set("spine",.7*h),n.set("knL",1.6*h),n.set("knR",1.6*h),n.set("hipL",-1*h),n.set("hipR",-1*h),n.set("body",0,0,h*.6*(o.side||1))}else o.type==="heal"&&(n.set("shL",-1.2,.3,0),n.set("elL",-1.6),n.set("head",.3))}const l=this.game.weapons;l&&l.reloading>0&&!o&&(n.set("shL",-1,.4,0),n.set("elL",-1.3+Math.sin(performance.now()*.02)*.2),n.set("shR",-.9,-.2,0),n.set("elR",-.6)),this.hurtTimer>0&&(this.hurtTimer-=t,n.add("spine",-Math.sin(this.hurtTimer*20)*.15)),this.grabbed&&(n.set("shL",-1.3),n.set("shR",-1.1),n.set("elL",-.8),n.set("elR",-.8),n.set("spine",.25)),this.coatTail.rotation.x=-Math.min(.6,e*.08)-Math.max(0,-Math.min(n.target.hipL[0],n.target.hipR[0]))*.3,this.scarfTail.rotation.x=.2+e*.1+Math.sin(performance.now()*.005)*.12,n.apply(t,o?22:14)}updateCamera(t,e){const i=this.aimBlend,n=this.forward(new E),s=new E().crossVectors(n,Ea),o=new E(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));if(this.scoped){const p=new E(this.pos.x,this.pos.y+1.62,this.pos.z).addScaledVector(n,.25);this.camPos.copy(p),e.position.copy(p);const v=performance.now();e.lookAt(p.clone().addScaledVector(o,20).add(new E(Math.sin(v*.0013)*.08,Math.cos(v*.0011)*.08,0))),e.fov!==16&&(e.fov=16,e.updateProjectionMatrix());return}const r=3.9-i*1.7,l=.8+i*.1,c=1.7+(1-i)*.1,h=new E(this.pos.x,this.pos.y+c,this.pos.z).addScaledVector(s,l);let d=h.clone().addScaledVector(o,-r);const u=new E(this.pos.x,this.pos.y+c,this.pos.z),f=d.clone().sub(u),g=f.length();this.camRay.set(u,f.normalize()),this.camRay.far=g;const _=this.camRay.intersectObjects(this.game.level.rayTargets,!1);_.length&&(d=u.clone().addScaledVector(f,Math.max(.3,_[0].distance-.25))),d.y<.4&&(d.y=.4),this.camPos.lengthSq()===0&&this.camPos.copy(d),this.camPos.lerp(d,Math.min(1,t*18)),e.position.copy(this.camPos),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),e.position.x+=(Math.random()-.5)*this.shake*.3,e.position.y+=(Math.random()-.5)*this.shake*.3),e.lookAt(h.clone().addScaledVector(o,20));const m=70-i*16;Math.abs(e.fov-m)>.05&&(e.fov+=(m-e.fov)*Math.min(1,t*12),e.updateProjectionMatrix())}damage(t,e){return this.dead||this.invuln>0?!1:(t*=this.game.difficulty.dmgTaken,this.health=Math.max(0,this.health-t),this.hurtTimer=.4,this.shake=Math.max(this.shake,.8),this.audio.hurt(),this.game.onPlayerHurt(t,e),this.health<=0&&(this.dead=!0,this.deathT=0,this.grabbed=null,this.action=null),!0)}heal(t){this.health=Math.min(this.maxHealth,this.health+t)}dodge(t){const e=new E().crossVectors(this.forward(new E),Ea);this.startAction("dodge",.55,{dir:e.multiplyScalar(t),side:t}),this.invuln=.7}animateDeath(t){this.deathT+=t;const e=Math.min(1,this.deathT*1.6),i=this.rig;i.neutral(),i.set("body",-e*Math.PI/2*.95),i.bodyY=.15*e,i.set("shL",-2.5*e),i.set("shR",-2.2*e),i.set("knL",.4*e)}reset(t,e=Math.PI){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.bodyYaw=e,this.pitch=-.05,this.health=this.maxHealth,this.dead=!1,this.grabbed=null,this.action=null,this.quickTurn=0,this.invuln=0,this.hurtTimer=0,this.rig.neutral(),this.rig.snap(),this.camPos.set(0,0,0)}}const Jo=new E,Wn=new E,Qo=[{top:4930090,bottom:2894374,skin:9402984},{top:3817520,bottom:2499616,skin:9073762},{top:5917242,bottom:3158060,skin:8350812},{top:3093304,bottom:2301724,skin:9468518},{top:6303786,bottom:2762274,skin:8810590},{top:4867126,bottom:3813926,skin:9075306}];class am{constructor(t,e,i="villager",n=null){this.game=t,this.level=t.level,this.type=i,this.boss=i==="warden",this.variant=n||this.pickVariant(),this.pos=e.clone(),this.vel=new E,this.yaw=Math.random()*Math.PI*2,this.radius=this.boss?.9:.42;const s=t.difficulty.hpMult,o={villager:5+Math.random()*2,cultist:8+Math.random()*2,mutant:10,warden:70}[i];this.maxHp=o*s,this.hp=this.maxHp,this.state="idle",this.stateT=0,this.speed={villager:2.1+Math.random()*.9,cultist:2.4+Math.random()*.6,mutant:2.6,warden:2.3}[i],this.alert=!1,this.attackCd=1+Math.random(),this.rangedCd=2+Math.random()*3,this.walkPhase=Math.random()*10,this.groanT=2+Math.random()*6,this.dead=!1,this.removeT=0,this.hitFlash=0,this.scale=this.boss?1.75:.95+Math.random()*.12,this.headless=!1,this.shieldHp=this.variant==="shield"?10:0,this.mutateChance=0,this.enraged=!1,this.buildModel(),i==="mutant"&&this.growParasite()}pickVariant(){if(this.type==="villager"){const t=Math.random();return t<.62?"tool":t<.8?"sickle":t<.92?"dynamite":"torch"}if(this.type==="cultist"){const t=Math.random();return t<.5?"flail":t<.75?"shield":"crossbow"}return"none"}get ranged(){return["sickle","dynamite","crossbow"].includes(this.variant)}buildModel(){let t;this.boss?t={top:2760472,bottom:1841172,skin:7035468}:this.type==="cultist"?t={top:4868680,bottom:3815992,skin:8022620}:t=Qo[Math.floor(Math.random()*Qo.length)];const e={top:Ut(t.top),bottom:Ut(t.bottom),skin:Ut(t.skin),boots:Ut(1972242),hair:this.type==="villager"&&Math.random()<.6?Ut(1907223):null};this.mats=e;const i=new Ir({mats:e,heavy:this.boss,owner:this});this.rig=i,this.hitboxes=i.hitboxes;const n=new ae({color:this.boss?16723984:this.type==="cultist"?16760896:16738848}),s=new Pt({color:6974058,metalness:.7,roughness:.5}),o=Ut(5914148);if(this.boss){const c=St(.52,.9,.05,Ut(3877404));c.position.set(0,-.1,.17),i.spine.add(c);const h=St(.62,.06,.34,s);h.position.y=.2,h.rotation.z=.5,i.chest.add(h);const d=St(.26,.3,.06,new Pt({color:3815994,metalness:.7,roughness:.5}));d.position.set(0,.12,.13),i.head.add(d);const u=new I(new ct(.2,.03,.02),n);u.position.set(0,.16,.17),i.head.add(u);const f=St(.3,.2,.3,Ut(1709072));f.position.y=.28,i.head.add(f)}else if(this.type==="cultist"){const c=new I(new Rt(.22,.42,.95,8),e.top);c.position.y=-.45,c.castShadow=!0,i.pelvis.add(c);const h=St(.3,.32,.3,e.top);h.position.y=.14,i.head.add(h);const d=St(.18,.18,.02,Ut(328965));d.position.set(0,.1,.152),i.head.add(d),[-.05,.05].forEach(f=>{const g=new I(new ct(.035,.02,.01),n);g.position.set(f,.12,.16),i.head.add(g)});const u=St(.48,.07,.27,Ut(6953492));u.position.y=.04,i.pelvis.add(u);for(let f=-1;f<=1;f++){const g=new I(new ge(.04,.07,6),new Pt({color:11569722,metalness:.8,roughness:.3}));g.position.set(f*.12,-.04,.14),i.pelvis.add(g)}}else{if([-.055,.055].forEach(c=>{const h=new I(new ct(.035,.022,.02),n);h.position.set(c,.14,.125),i.head.add(h)}),Math.random()<.45){const c=St(.34,.05,.34,Ut(2761240));c.position.y=.28,i.head.add(c);const h=St(.22,.1,.22,Ut(2761240));h.position.y=.34,i.head.add(h)}if(Math.random()<.4){const c=St(.48,.3,.27,Ut(2763298));c.position.y=.17,i.chest.add(c)}if(Math.random()<.3){const c=St(.2,.08,.26,Ut(5909034));c.position.y=.06,i.head.add(c)}}const r=new vt,l=this.variant;if(this.boss){const c=new I(new Rt(.04,.05,1.4,6),o);c.position.y=-.2,r.add(c);const h=new I(new ct(.35,.3,.55),s);h.position.y=-.95,r.add(h)}else if(l==="tool"){const c=Math.random();if(c<.35){const h=new I(new Rt(.025,.025,1.3,5),o);h.position.y=-.3,r.add(h);for(let d=-1;d<=1;d++){const u=new I(new ct(.015,.25,.015),s);u.position.set(d*.06,-1.05,0),r.add(u)}}else if(c<.7){const h=new I(new Rt(.025,.025,.7,5),o);h.position.y=-.15,r.add(h);const d=new I(new ct(.04,.16,.22),s);d.position.set(0,-.45,.07),r.add(d)}else{const h=new I(new Rt(.03,.03,.8,5),o);h.position.y=-.2,r.add(h)}}else if(l==="sickle"){const c=new I(new Rt(.02,.02,.3,5),o);c.position.y=-.05,r.add(c);const h=new I(new Fi(.15,.015,4,10,Math.PI),s);h.position.set(0,-.3,.08),h.rotation.y=Math.PI/2,r.add(h)}else if(l==="dynamite"){this.stick=new vt;const c=new I(new Rt(.035,.035,.22,6),Ut(10496024));this.stick.add(c);const h=new I(new Ee(.03,6,6),new ae({color:16765024}));h.position.y=.13,this.stick.add(h),this.stick.position.y=-.05,this.stick.visible=!1,r.add(this.stick)}else if(l==="torch"){const c=new I(new Rt(.03,.035,.8,5),o);c.position.y=-.25,r.add(c);const h=new I(new ge(.1,.3,6),new ae({color:16748592,transparent:!0,blending:$e,depthWrite:!1}));h.position.y=.25,h.rotation.x=Math.PI,r.add(h),this.torchFlame=h}else if(l==="flail"){const c=new I(new Rt(.025,.025,.5,5),o);c.position.y=-.15,r.add(c);const h=new I(new Vs(.1,0),s);h.position.y=-.6,r.add(h)}else if(l==="crossbow"){const c=St(.05,.05,.55,o);c.position.z=.15,r.add(c);const h=St(.6,.03,.04,s);h.position.z=.38,r.add(h),this.glint=new I(new Ee(.04,6,6),new ae({color:16719904})),this.glint.position.z=.42,this.glint.visible=!1,r.add(this.glint)}if(r.position.y=-.06,r.rotation.x=Math.PI/2,l==="crossbow"&&(r.rotation.x=Math.PI/2),r.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),i.handR.add(r),this.weapon=r,l==="shield"){const c=new vt,h=St(.62,.9,.06,Ut(4863008));h.userData.owner=this,h.userData.zone="shield",c.add(h);const d=new I(new Rt(.1,.1,.05,8),s);d.rotation.x=Math.PI/2,d.position.z=.05,c.add(d),[-.35,.35].forEach(u=>{const f=St(.64,.05,.07,s);f.position.y=u,c.add(f)}),c.position.set(0,-.12,.14),c.rotation.x=-Math.PI/2,i.handL.add(c),this.shield=c,this.shieldPlate=h,this.hitboxes.push(h)}i.root.scale.setScalar(this.scale),i.root.position.copy(this.pos),this.model=i.root,this.game.level.scene.add(this.model)}growParasite(){this.rig.head.visible=!1,this.headless=!0;const t=new vt;t.position.y=.08;const e=new Pt({color:14207152,emissive:16728096,emissiveIntensity:.8,roughness:.4});e.userData={};const i=new I(new Ee(.13,10,8),e);i.position.y=.1,i.userData.owner=this,i.userData.zone="core",i.userData.keepEmissive=!0,t.add(i),this.hitboxes.push(i),this.ribbons=[];const n=new Pt({color:13351072,roughness:.6,emissive:2230789});for(let s=0;s<6;s++){const o=new vt;o.rotation.set(-.3+Math.random()*.6,s/6*Math.PI*2,0);let r=o;const l=[];for(let c=0;c<7;c++){const h=new vt;h.position.y=c===0?.1:.12;const d=new I(new ct(.06-c*.006,.13,.02),n);d.position.y=.06,d.castShadow=!0,h.add(d),r.add(h),r=h,l.push(h)}t.add(o),this.ribbons.push({chain:o,segs:l,ph:Math.random()*6})}this.rig.neck.add(t),this.parasite=t}mutateFromCorpse(){this.type="mutant",this.dead=!1,this.mutateChance=0,this.removeT=0,this.model.position.y=0,this.maxHp=10*this.game.difficulty.hpMult,this.hp=this.maxHp,this.speed=2.6,this.variant="none",this.weapon.visible=!1,this.growParasite(),this.setState("rise"),this.alert=!0,this.game.audio.squelch()}setState(t){this.state=t,this.stateT=0}takeHit(t,e,i,n={}){if(this.dead)return!1;const s=this.game;if(e==="shield"&&this.shield)return this.shieldHp-=t,s.effects.sparks(this.shieldPlate.getWorldPosition(Jo)),s.audio.impact(),this.shieldHp<=0?this.breakShield():n.knock&&this.setState("flinch"),!1;let o=e==="head"?2.2:e==="leg"?.8:e==="core"?3:1;if(this.boss&&e==="head"&&(o=1.6),this.type==="mutant"&&e!=="core"&&(o*=.35),this.hp-=t*o,this.hitFlash=.12,this.alert=!0,this.hp<=0)return this.die(i,e==="head"&&!this.boss&&t*o>=2.5),!0;if(this.state==="windup"&&this.variant==="dynamite"&&this.stick.visible&&this.dropDynamite(),this.type==="mutant")return e==="core"&&this.state!=="stagger"&&(this.setState("stagger"),this.staggerKind="head"),!1;if(!this.boss)e==="head"&&this.state!=="stagger"?(this.setState("stagger"),this.staggerKind="head"):e==="leg"?(this.setState("stagger"),this.staggerKind="leg"):n.knock&&t>=3?this.knock(i,0):this.state!=="stagger"&&this.state!=="knocked"&&this.setState("flinch"),s.player.grabbed===this&&(s.player.grabbed=null);else{const r=t>=6;e==="head"&&(Math.random()<.3||r)&&this.state!=="stagger"?(this.setState("stagger"),this.staggerKind="head"):e==="leg"&&Math.random()<.15&&(this.setState("stagger"),this.staggerKind="leg"),!this.enraged&&this.hp<this.maxHp*.5&&(this.enraged=!0,this.speed*=1.25,s.audio.roar(),s.toast("典狱者暴怒了！",2))}return!1}breakShield(){if(!this.shield)return;const t=this.shield.getWorldPosition(new E);this.rig.handL.remove(this.shield);const e=this.hitboxes.indexOf(this.shieldPlate);e>=0&&this.hitboxes.splice(e,1),this.game.effects.burst(t,4863008,14,4,.8,9,2),this.shield=null,this.variant="flail",this.setState("flinch")}knock(t,e){return this.dead?!1:(this.hp-=e,this.alert=!0,this.hp<=0?(this.die(t,!1),!0):(this.state==="windup"&&this.variant==="dynamite"&&this.stick&&this.stick.visible&&this.dropDynamite(),this.boss?this.setState("flinch"):(this.setState("knocked"),this.knockDir=t.clone().setY(0).normalize(),this.game.player.grabbed===this&&(this.game.player.grabbed=null)),!1))}dropDynamite(){this.stick.visible=!1,this.game.spawnDynamite(this.pos.clone().setY(.2),new E(0,0,0),.9)}die(t,e){this.stick&&this.stick.visible&&(this.stick.visible=!1,this.game.spawnDynamite(this.pos.clone().setY(.2),new E,.9)),this.dead=!0,this.setState("dead"),this.removeT=0,this.fallDir=t?t.clone():new E(0,0,1),e&&(this.rig.head.visible=!1,this.headless=!0),this.parasite&&(this.parasite.visible=!1),this.glint&&(this.glint.visible=!1)}canAttackNow(t){return!t.dead&&!t.grabbed||this.boss}update(t){const e=this.game,i=e.player;if(this.stateT+=t,this.hitFlash>0&&(this.hitFlash-=t,this.rig.setEmissive(this.hitFlash>0?5570560:0)),this.dead){this.animateDead(t);return}const n=Jo.set(i.pos.x-this.pos.x,0,i.pos.z-this.pos.z),s=n.length(),o=s<28&&!this.level.blocked(this.pos.x,this.pos.z,i.pos.x,i.pos.z);e.alertAll&&s<70&&(this.alert=!0),!this.alert&&o&&s<16&&(this.alert=!0,e.onEnemyAlert(this));let r=0,l=null;const c=this.state;this.groanT-=t,this.groanT<=0&&s<30&&(this.groanT=3+Math.random()*7,e.audio.groan(e.panFor(this.pos),this.boss?.6:this.type==="cultist"?1.3:1));const h=()=>Math.atan2(n.x,n.z);if(c==="idle"||c==="wander")this.alert?this.setState("chase"):((!this.wanderTarget||this.pos.distanceTo(this.wanderTarget)<1||this.stateT>8)&&(this.wanderTarget=this.pos.clone().add(new E((Math.random()-.5)*10,0,(Math.random()-.5)*10)),this.stateT=0),Wn.subVectors(this.wanderTarget,this.pos),l=Math.atan2(Wn.x,Wn.z),r=.7);else if(c==="rise")this.stateT>1.6&&this.setState("chase");else if(c==="chase"){l=h(),r=this.speed*(s>12?1.25:1),this.variant==="crossbow"&&(s<8?r=-this.speed*.7:s<16&&(r=0)),this.attackCd-=t,this.rangedCd-=t;const f=this.boss?2.6:this.type==="mutant"?3:this.variant==="flail"?2:1.5;s<f&&this.attackCd<=0&&!i.dead?this.setState(this.type==="mutant"?"lash":"windup"):this.ranged&&s>6&&s<20&&this.rangedCd<=0&&o?this.setState("windup_ranged"):this.boss&&s>7&&s<18&&this.stateT>2.5&&Math.random()<t*(this.enraged?.9:.5)?(this.setState("charge"),this.chargeDir=n.clone().normalize(),e.audio.roar()):this.boss&&s<5&&this.attackCd<=0&&Math.random()<t*1.2&&(this.setState("slam"),e.startQTE("闪避！",.75,()=>{i.dodge(Math.random()<.5?-1:1)},null,this))}else if(c==="windup"){l=h();const f=this.boss?this.enraged?.65:.85:.55;if(this.stateT>f){this.setState("strike");const g=this.boss?3:this.variant==="flail"?2.4:1.9,m=Wn.set(Math.sin(this.yaw),0,Math.cos(this.yaw)).dot(n.clone().normalize());if(s<g&&m>.4&&!i.dead)if(this.type==="villager"&&Math.random()<.28&&!i.grabbed&&!i.busy())i.grabbed=this,this.setState("grab"),e.toast("被抓住了！连按 F 挣脱"),e.grabMash=0;else{const p=this.boss?36:this.variant==="torch"?18:this.variant==="flail"?16:12+Math.random()*5;i.damage(p,this)&&this.boss&&i.pos.add(n.clone().normalize().multiplyScalar(2.2))}}}else if(c==="strike")this.stateT>(this.boss?.7:.4)&&(this.attackCd=this.boss?this.enraged?1.1:1.6:1.4+Math.random(),this.setState("chase"));else if(c==="slam"){if(l=h(),this.stateT>.85&&!this.slammed){this.slammed=!0;const f=this.pos.clone().add(new E(Math.sin(this.yaw),0,Math.cos(this.yaw)).multiplyScalar(2.2));e.effects.burst(f.clone().setY(.1),5918784,30,6,.8,9,2),e.audio.explosion(.5),i.shake=Math.max(i.shake,1.2),i.pos.distanceTo(f)<3.4&&i.damage(48,this)}this.stateT>1.6&&(this.slammed=!1,this.attackCd=1.2,this.setState("chase"))}else if(c==="grab")l=h(),i.grabbed!==this?this.setState("flinch"):this.stateT>2.6&&(i.damage(25,this),i.grabbed=null,this.attackCd=2,this.setState("chase"));else if(c==="windup_ranged"){l=h();const f=this.variant==="crossbow"?1:this.variant==="dynamite"?1.2:.7;this.variant==="dynamite"&&(this.stick.visible=!0),this.glint&&(this.glint.visible=Math.floor(this.stateT*10)%2===0),this.stateT>f&&(this.variant==="sickle"?e.spawnSickle(this):this.variant==="crossbow"?(e.spawnBolt(this),this.glint.visible=!1):this.variant==="dynamite"&&this.stick.visible&&(this.stick.visible=!1,e.throwDynamite(this)),this.rangedCd=this.variant==="crossbow"?3+Math.random()*1.5:4+Math.random()*3,this.setState("throw_follow"))}else c==="throw_follow"?this.stateT>.45&&this.setState("chase"):c==="lash"?(l=h(),this.stateT>.6&&!this.lashed&&(this.lashed=!0,s<3.4&&!i.dead&&i.damage(22,this)),this.stateT>1.1&&(this.lashed=!1,this.attackCd=1.2,this.setState("chase"))):c==="charge"?(r=9,l=Math.atan2(this.chargeDir.x,this.chargeDir.z),s<2&&!this.chargeHit&&(this.chargeHit=!0,i.damage(30,this)&&i.pos.addScaledVector(this.chargeDir,3)),this.stateT>1.6&&(this.chargeHit=!1,this.setState("chase"),this.attackCd=.8)):c==="flinch"?this.stateT>.35&&this.setState("chase"):c==="stagger"?this.stateT>(this.staggerKind==="leg"?2.4:2)&&this.setState("chase"):c==="knocked"&&(this.stateT<.4&&this.pos.addScaledVector(this.knockDir,t*6),this.stateT>2.6&&this.setState("chase"));if(l!==null){const f=Math.atan2(Math.sin(l-this.yaw),Math.cos(l-this.yaw));this.yaw+=f*Math.min(1,t*(c==="charge"?2:6))}const d=Wn.set(Math.sin(this.yaw),0,Math.cos(this.yaw));this.vel.lerp(d.multiplyScalar(r),Math.min(1,t*6)),this.pos.addScaledVector(this.vel,t);for(const f of e.enemies){if(f===this||f.dead)continue;const g=this.pos.x-f.pos.x,_=this.pos.z-f.pos.z,m=this.radius+f.radius,p=g*g+_*_;if(p<m*m&&p>1e-6){const v=Math.sqrt(p),y=(m-v)*.5;this.pos.x+=g/v*y,this.pos.z+=_/v*y}}const u=Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z);if(u<this.radius+i.radius&&u>1e-4){const f=this.radius+i.radius-u;this.pos.x-=(i.pos.x-this.pos.x)/u*f,this.pos.z-=(i.pos.z-this.pos.z)/u*f}this.level.collide(this.pos,this.radius),this.animate(t),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw}animate(t){const e=this.rig,i=this.state,n=this.stateT,s=this.vel.length();this.walkPhase+=t*s*(this.boss?1.6:2.6),e.neutral();const o=this.type==="villager"||this.type==="mutant"?1:.3;if(e.walk(this.walkPhase,Math.min(1,Math.abs(s)/2.2),!1,o),e.add("shR",-.25),e.add("elR",-.3),this.shield&&(e.set("shL",-.9,.4,0),e.set("elL",-1.2)),i==="chase"&&this.type==="villager"&&(e.add("shL",-1),e.add("elL",-.2)),this.type==="mutant"&&(e.add("shL",-.2),e.add("shR",.1),e.add("spine",.2)),this.variant==="crossbow"&&(e.set("shR",-1.45,0,0),e.set("elR",-.2),e.set("shL",-1.4,.5,0),e.set("elL",-.4)),i==="windup"){const r=Math.min(1,n/(this.boss?.85:.55));e.set("shR",-2.6*r,0,0),e.set("spine",-.15*r),e.set("chest",0,.3*r,0),this.type==="villager"&&!this.shield&&e.set("shL",-1.4*r)}if(i==="strike"){const r=Math.min(1,n/.12);e.set("shR",-2.6+3.2*r,0,0),e.set("spine",.35*r),e.set("chest",0,.3-.6*r,0)}if(i==="slam")if(n<.85){const r=Math.min(1,n/.7);e.set("shR",-3*r),e.set("shL",-3*r),e.set("spine",-.3*r)}else e.set("shR",-.6),e.set("shL",-.6),e.set("spine",.7),e.pelvisY=e.hipH-.25,e.set("knL",.6),e.set("knR",.6),e.set("hipL",-.5),e.set("hipR",-.5);if(i==="grab"&&(e.set("shL",-1.5),e.set("shR",-1.5),e.set("elL",-.4),e.set("elR",-.4),e.set("spine",.3+Math.sin(n*20)*.05)),i==="windup_ranged")if(this.variant==="crossbow")e.set("shR",-1.55),e.set("shL",-1.5,.5,0),e.set("head",.05);else{const r=Math.min(1,n/.7);e.set("shR",-2.8*r),e.set("chest",0,.4*r,0)}if(i==="throw_follow"&&this.variant!=="crossbow"&&(e.set("shR",-.6),e.set("spine",.3)),i==="charge"&&(e.set("spine",.5),e.set("shR",-1.2),e.set("shL",-.8),e.walk(this.walkPhase*1.4,1,!0)),i==="flinch"&&e.add("spine",-.4*(1-n/.35)),i==="stagger"&&(this.staggerKind==="head"?(e.set("spine",-.25),e.set("shL",-2.6,0,.5),e.set("shR",-2.4,0,-.5),e.set("elL",-1.6),e.set("elR",-1.6),e.set("neck",.4+Math.sin(n*6)*.1),e.set("pelvis",0,0,Math.sin(n*3)*.15)):(e.pelvisY=e.hipH-.42,e.set("hipL",-1.5),e.set("knL",1.5),e.set("hipR",.2),e.set("knR",1.9),e.set("spine",.4),e.set("shL",-.5))),i==="knocked"||i==="rise"){let r;if(i==="knocked"){const l=Math.min(1,n/.4),c=n>1.8?Math.max(0,1-(n-1.8)/.8):1;r=l*c}else r=Math.max(0,1-n/1.4);e.set("body",-r*Math.PI/2),e.bodyY=.15*r,e.set("shL",-2.4*r),e.set("shR",-2.2*r)}if(i==="lash"){const r=Math.min(1,n/.6);e.set("spine",-.3*r+(n>.6?.6:0))}if(e.apply(t,i==="strike"||i==="slam"?30:12),this.ribbons){const r=performance.now()*.004,l=i==="lash"?Math.min(1,n/.6):0;for(const c of this.ribbons)c.segs.forEach((h,d)=>{h.rotation.x=Math.sin(r*2+c.ph+d*.7)*.35+(i==="lash"&&n>.6?.25:-l*.15),h.rotation.z=Math.cos(r*1.6+c.ph+d*.5)*.3,h.scale.y=1+(i==="lash"&&n>.6&&n<.9?2.4:l*.4)})}this.torchFlame&&(this.torchFlame.scale.y=.8+Math.random()*.5)}animateDead(t){this.removeT+=t;const e=this.rig,i=Math.min(1,this.stateT*2.2);if(e.neutral(),e.set("body",-i*Math.PI/2*.98),e.bodyY=.12*i,e.set("shL",-2.8*i),e.set("shR",-2.5*i),e.set("knL",.3*i),e.apply(t,10),this.mutateChance>0&&this.removeT>1.6&&!this.mutateRolled&&(this.mutateRolled=!0,Math.random()<this.mutateChance)){this.mutateFromCorpse();return}this.removeT>7&&(this.model.position.y-=t*.4)}dispose(){this.game.level.scene.remove(this.model),this.model.traverse(t=>{t.isMesh&&t.geometry.dispose()})}}const gn={greet:["灯还亮着，铺子就开着。","又是你啊，调查员。今天要些什么？","雨夜赶路，总得备点家伙。","慢慢看，这儿的东西都不咬人。"],buy:["好眼光。","拿稳了，别浪费。","这玩意儿会帮你活过今晚。"],sell:["嗯……成色不错，收了。","这东西在山外能换不少。"],upgrade:["我给它上了点油，更趁手了。","改好了，试试看？"],poor:["钱不够啊，朋友。","再去村里转转吧，总能捡到点什么。"]};class rm{constructor(t,e){this.stall=e;const i=new Ir({mats:{top:Ut(4078124),bottom:Ut(2762272),skin:Ut(11045488),boots:Ut(1709586)}});this.rig=i;const n=new I(new Rt(.2,.5,.7,8),Ut(5917232));n.position.y=.05,i.chest.add(n);const s=new I(new Rt(.42,.42,.03,16),Ut(10125392));s.position.y=.27,i.head.add(s);const o=new I(new Rt(.14,.17,.16,12),Ut(10125392));o.position.y=.35,i.head.add(o);const r=St(.2,.12,.05,Ut(11577496));r.position.set(0,.02,.12),i.head.add(r);const l=new ae({color:10473727});[-.05,.05].forEach(m=>{const p=new I(new Fi(.03,.006,4,10),l);p.position.set(m,.14,.125),i.head.add(p)});const c=new vt;c.position.set(0,.15,-.22),i.chest.add(c),[-.2,.2].forEach(m=>{const p=St(.04,.9,.04,Ut(4863008));p.position.set(m,.2,0),c.add(p)}),[.55,0,-.2].forEach(m=>{const p=St(.44,.04,.04,Ut(4863008));p.position.set(0,m,0),c.add(p)});const h=new Pt({color:10132112,metalness:.8,roughness:.3});this.trinkets=[];for(let m=0;m<6;m++){const p=new I(m%2?new ct(.07,.09,.03):new Rt(.03,.03,.1,6),h);p.position.set(-.18+m*.07,.45-m%3*.2,-.05),c.add(p),this.trinkets.push(p)}const d=St(.36,.3,.24,Ut(5909018));d.position.set(0,.25,-.1),c.add(d);const u=new vt,f=new I(new Rt(.025,.03,2,6),Ut(3811864));f.position.y=.4,u.add(f);const g=St(.25,.03,.03,Ut(3811864));g.position.set(.12,1.38,0),u.add(g);const _=new I(new ct(.14,.2,.14),new ae({color:11065599}));_.position.set(.24,1.22,0),u.add(_),this.lantern=_,u.rotation.x=-Math.PI/2+.1,u.position.y=-.06,i.handL.add(u),this.lanternLight=new Jn(10473727,1.2,6,1.6),_.add(this.lanternLight),i.root.position.copy(e.pos),i.root.rotation.y=e.rot,t.scene.add(i.root),this.model=i.root,this.t=Math.random()*10}update(t,e){this.t+=t;const i=this.rig;i.neutral(),i.set("shL",-.5,0,-.1),i.set("elL",-.4),i.set("shR",-.3,0,.1),i.set("elR",-.5),i.add("chest",Math.sin(this.t*1.6)*.03),i.set("spine",.12);const n=e.x-this.model.position.x,s=e.z-this.model.position.z,o=Math.hypot(n,s);if(o<8){const r=Math.atan2(n,s)-this.model.rotation.y,l=Math.atan2(Math.sin(r),Math.cos(r));i.set("head",0,Math.max(-.8,Math.min(.8,l)),0),o<3&&i.set("shR",-1.2,0,.3)}i.apply(t,6);for(let r=0;r<this.trinkets.length;r++)this.trinkets[r].rotation.z=Math.sin(this.t*2+r)*.2;this.lanternLight.intensity=1.1+Math.sin(this.t*7)*.1}}const Kt={handgun:{name:'手枪 · P-9 "麻雀"',type:"weapon",w:3,h:2,weapon:"handgun",price:0,sell:400,desc:"调查局配发的 9mm 手枪，可靠、轻便。"},shotgun:{name:'霰弹枪 · M-12 "犁"',type:"weapon",w:7,h:2,weapon:"shotgun",price:6e3,sell:2500,desc:"近距离威力巨大，可以击退成群敌人。"},rifle:{name:'栓动步枪 · R-7 "苍鹭"',type:"weapon",w:8,h:2,weapon:"rifle",price:11e3,sell:5e3,desc:"带瞄准镜的远程步枪，可贯穿多个目标。右键开镜。"},magnum:{name:'左轮 · .45 "老狼"',type:"weapon",w:4,h:2,weapon:"magnum",price:22e3,sell:9e3,desc:"大口径左轮，几乎一枪一个。"},ammo_hg:{name:"手枪子弹",type:"ammo",w:2,h:1,stack:60,ammoFor:"handgun",sell:0,desc:"9mm 子弹。"},ammo_sg:{name:"霰弹",type:"ammo",w:2,h:1,stack:18,ammoFor:"shotgun",sell:0,desc:"12 号霰弹。"},ammo_rf:{name:"步枪子弹",type:"ammo",w:2,h:1,stack:15,ammoFor:"rifle",sell:0,desc:"步枪用子弹。"},ammo_mg:{name:"马格南子弹",type:"ammo",w:2,h:1,stack:12,ammoFor:"magnum",sell:0,desc:".45 大口径子弹。"},herb:{name:"苦艾草",type:"heal",w:1,h:2,heal:35,sell:60,desc:"山里常见的草药，恢复少量体力。可与其它草药组合。"},shroom:{name:"赤伞菇",type:"mix",w:1,h:2,sell:80,desc:"单独食用无效。与苦艾草组合后能完全恢复体力。"},herb2:{name:"苦艾草 ×2",type:"heal",w:1,h:2,heal:80,sell:150,desc:"两份苦艾草捣在一起，恢复大量体力。"},herbmix:{name:"苦艾赤伞剂",type:"heal",w:1,h:2,heal:100,maxUp:10,sell:300,desc:"完全恢复体力，并永久提升 10 点体力上限。"},spray:{name:"急救喷雾",type:"heal",w:1,h:2,heal:100,price:4e3,sell:1500,desc:"完全恢复体力。"},flash:{name:"闪爆弹",type:"throw",w:1,h:2,price:1500,sell:500,desc:"强光让周围敌人长时间失明；对寄生体致命。"},frag:{name:"破片手雷",type:"throw",w:1,h:2,price:2500,sell:800,desc:"大范围爆炸伤害。"},egg:{name:"野鸡蛋",type:"heal",w:1,h:1,heal:20,sell:30,desc:"……还挺新鲜的。"}},Ur={fuse:{name:"发电机保险丝",desc:"老式陶瓷保险丝，北门发电机用。"},seal:{name:"钟楼印章",desc:"刻着三口钟的铜印，能打开修道院礼拜堂。"}},Ji={pendant:{name:"琥珀吊坠",value:3e3},pocketwatch:{name:"勘测队的银怀表",value:4500},wellring:{name:"井底的金戒指",value:2500},brooch:{name:"珍珠胸针",value:3500},chalice:{name:"镀银圣杯",value:6e3},rosary:{name:"黑曜石念珠",value:5e3},reliquary:{name:"钟形圣物匣",value:9e3},coins:{name:"一袋古银币",value:1500}},Di={handgun:{name:"P-9",mag:[10,13,16,20],damage:[1.5,1.8,2.2,2.7,3.3],rate:[.28,.24,.2],reload:[1.3,1,.8],pellets:1,spread:.004,range:80,sound:"handgun",recoil:.5,ammo:"ammo_hg",pierce:0,costs:{damage:[2500,4e3,7e3,11e3],mag:[2e3,3500,6e3],rate:[3e3,5e3],reload:[2e3,3500]}},shotgun:{name:"M-12",mag:[6,8,10,12],damage:[1.1,1.35,1.6,2,2.5],rate:[.95,.8,.7],reload:[2.4,1.9,1.5],pellets:8,spread:.07,range:22,sound:"shotgun",recoil:1.2,ammo:"ammo_sg",pierce:0,knock:!0,costs:{damage:[4e3,7e3,1e4,15e3],mag:[3e3,5e3,8e3],rate:[4e3,6e3],reload:[3e3,5e3]}},rifle:{name:"R-7",mag:[5,7,10],damage:[8,10,12.5,15,19],rate:[1.3,1.1,.9],reload:[2.6,2.1,1.6],pellets:1,spread:0,range:150,sound:"rifle",recoil:1.4,ammo:"ammo_rf",pierce:3,costs:{damage:[5e3,8e3,12e3,18e3],mag:[4e3,7e3],rate:[5e3,8e3],reload:[4e3,6e3]}},magnum:{name:".45",mag:[6,8],damage:[14,17,21,26],rate:[.8,.65],reload:[2.6,2],pellets:1,spread:.003,range:100,sound:"magnum",recoil:1.8,ammo:"ammo_mg",pierce:3,knock:!0,costs:{damage:[12e3,18e3,25e3],mag:[1e4],rate:[1e4],reload:[8e3]}}},om={damage:"威力",mag:"弹匣容量",rate:"射速",reload:"换弹速度"},tl={1:["shotgun","rifle","spray","flash","frag","case_l"],2:["shotgun","rifle","magnum","spray","flash","frag","case_l","case_xl"]},Mn={case_m:{name:"手提箱 · 中",w:10,h:6},case_l:{name:"手提箱 · 大",w:12,h:7,price:9e3},case_xl:{name:"手提箱 · 特大",w:14,h:8,price:18e3}};class lm{constructor(t){this.game=t,this.currentItem=null,this.cooldown=0,this.reloading=0,this.ray=new Xl,this.shots=0,this.hits=0,this.headshots=0;const e=new we().setFromPoints([new E,new E(0,0,-1)]);this.laser=new Pr(e,new Hs({color:16719904,transparent:!0,opacity:.55,blending:$e,depthWrite:!1})),this.laser.frustumCulled=!1,this.dot=new I(new Ee(.025,6,6),new ae({color:16724016,blending:$e,transparent:!0,depthWrite:!1,depthTest:!1})),this.dot.renderOrder=10,this.laser.visible=this.dot.visible=!1}attach(t){t.add(this.laser,this.dot)}get id(){return this.currentItem?Kt[this.currentItem.id].weapon:"handgun"}get W(){return Di[this.id]}stat(t){const e=this.currentItem;return this.W[t][e?e.upg[t]:0]}get magSize(){return this.stat("mag")}get mag(){return this.currentItem?this.currentItem.mag:0}get reserve(){return this.game.inv.count(this.W.ammo)}equip(t){!t||this.currentItem===t||(this.currentItem=t,this.reloading=0,this.cooldown=.35,this.game.player.setWeaponVisual(this.id),this.id==="shotgun"||this.id==="rifle"?this.game.audio.pump():this.game.audio.reload(.4))}cycle(t){const e=this.game.inv.weapons();t<e.length?this.equip(e[t]):this.game.toast("该栏位没有武器")}startReload(){const t=this.currentItem;!t||this.reloading>0||t.mag>=this.magSize||this.reserve<=0||(this.reloading=this.stat("reload"),this.game.audio.reload(this.reloading))}cast(t,e,i,n=0){this.ray.set(t,e),this.ray.far=i;const s=this.ray.intersectObjects(this.game.rayTargetsWithEnemies(),!1),o=[],r=new Set;for(const l of s){const c=l.object.userData.owner;if(c){if(c.dead||!l.object.visible||l.object.userData.zone==="head"&&c.headless||r.has(c))continue;if(r.add(c),o.push(l),l.object.userData.zone==="shield"||o.length>n)return o;continue}return o.push(l),o}return o}update(t,e){const i=this.game,n=i.player;if(this.cooldown-=t,this.reloading>0&&(this.reloading-=t,this.reloading<=0&&this.currentItem)){const r=i.inv.consume(this.W.ammo,this.magSize-this.currentItem.mag);this.currentItem.mag+=r,this.id==="shotgun"&&i.audio.pump()}for(let r=0;r<4;r++)e.hit("Digit"+(r+1))&&this.cycle(r);e.hit("KeyR")&&this.startReload();const s=n.aimBlend>.6&&!n.dead&&!n.scoped;this.laser.visible=this.dot.visible=s;let o=null;if(s||e.lmbPressed&&n.aiming){this.ray.setFromCamera({x:0,y:0},i.camera);const r=this.ray.ray.origin.clone(),l=this.ray.ray.direction.clone(),c=this.cast(r,l,150,0);if(o=c.length?c[0].point.clone():r.clone().addScaledVector(l,150),s){const h=n.muzzle.getWorldPosition(new E),d=this.laser.geometry.attributes.position;d.setXYZ(0,h.x,h.y,h.z),d.setXYZ(1,o.x,o.y,o.z),d.needsUpdate=!0,this.laser.geometry.computeBoundingSphere();const u=.02*(1+n.vel.length()),f=performance.now();this.dot.position.copy(o).add(new E(Math.sin(f*.003)*u*.3,Math.cos(f*.0023)*u*.3,0))}}e.lmbPressed&&n.aiming&&!n.dead&&o&&this.fire(o)}fire(t){const e=this.game,i=e.player,n=this.W,s=this.currentItem;if(!s||this.cooldown>0||this.reloading>0)return;if(s.mag<=0){e.audio.dryFire(),this.cooldown=.2,this.reserve>0?this.startReload():e.toast("没有弹药了");return}s.mag--,this.cooldown=this.stat("rate"),this.shots++,e.audio[n.sound](),i.recoil=n.recoil,i.shake=Math.max(i.shake,n.recoil*.3);const o=i.muzzle.getWorldPosition(new E),r=i.scoped?e.camera.position.clone():o,l=t.clone().sub(r).normalize();i.scoped||e.effects.muzzle(o,l),e.alertNear(i.pos,30);const c=this.stat("damage"),h={core:4,head:3,leg:2,body:1,armor:0};let d=!1,u=!1;const f=new Map;for(let g=0;g<n.pellets;g++){const _=l.clone(),m=n.spread*(i.vel.length()>.5?1.6:1);_.x+=(Math.random()-.5)*m*2,_.y+=(Math.random()-.5)*m*2,_.z+=(Math.random()-.5)*m*2,_.normalize();const p=this.cast(r,_,n.range,n.pierce),v=p.length?p[p.length-1].point:r.clone().addScaledVector(_,n.range);g<3&&e.effects.tracer(o,v);for(const y of p){const x=y.object.userData,P=x.owner;if(P){const A=x.zone;if(A==="shield"){P.takeHit(c,"shield",l,{knock:n.knock});continue}A!=="armor"&&(d=!0,(A==="head"||A==="core")&&(u=!0),e.effects.blood(y.point,A==="head"?14:8));let R=f.get(P);R||(R={dmg:0,zone:A},f.set(P,R)),R.dmg+=c,(h[A]??1)>(h[R.zone]??1)&&(R.zone=A)}else x.barrel?e.explodeBarrel(x.barrel):x.breakable?e.breakCrate(x.breakable):x.dynamite?e.detonate(x.dynamite):(e.effects.sparks(y.point),y.face&&e.effects.bulletHole(y.point,y.face.normal.clone().transformDirection(y.object.matrixWorld)),e.audio.impact())}}for(const[g,_]of f){const m=g.takeHit(_.dmg,_.zone,l,{knock:n.knock});_.zone==="head"||_.zone==="core"?e.audio.headshot():_.zone!=="armor"&&e.audio.flesh(),m&&e.onEnemyKilled(g,_.zone==="head")}d&&(this.hits++,u&&this.headshots++,e.hud.hitmarker(u))}}class hm{constructor(t){this.scene=t,this.parts=[],this.tracers=[],this.decals=[],this.flashes=[],this.spikes=[],this.pGeo=new ct(.06,.06,.06),this.matCache={},this.flashLight=new Jn(16760944,0,8,2),t.add(this.flashLight),this.flashT=0,this.decalGeo=new Ni(.08,8),this.bloodGeo=new Ni(.5,10)}mat(t,e=!1){const i=t+(e?"a":"");return this.matCache[i]||(this.matCache[i]=new ae({color:t,transparent:!0,depthWrite:!e,blending:e?$e:Zi})),this.matCache[i]}clear(){for(const t of this.parts)this.scene.remove(t.m);for(const t of this.tracers)this.scene.remove(t.l);for(const t of this.decals)this.scene.remove(t);for(const t of this.flashes)this.scene.remove(t.m);for(const t of this.spikes)this.scene.remove(t.m);this.parts=[],this.tracers=[],this.decals=[],this.flashes=[],this.spikes=[]}burst(t,e,i,n=3,s=.6,o=9,r=1,l=!1){for(let c=0;c<i;c++){const h=new I(this.pGeo,this.mat(e,l));h.position.copy(t),h.scale.setScalar(r*(.6+Math.random()*.8));const d=new E(Math.random()-.5,Math.random()*.8+.2,Math.random()-.5).normalize().multiplyScalar(n*(.4+Math.random()));this.scene.add(h),this.parts.push({m:h,v:d,life:s,g:o})}this.parts.length>700&&this.parts.splice(0,this.parts.length-700).forEach(h=>this.scene.remove(h.m))}blood(t,e=10){this.burst(t,6948358,e,3,.7,9,1.2)}sparks(t){this.burst(t,16765562,6,4,.25,6,.6,!0),this.burst(t,7037008,4,1.5,.5,5,1)}splinters(t){this.burst(t,5914148,18,4,.9,10,1.6),this.burst(t,9071172,8,3,.7,10,1)}muzzle(t,e){this.flashLight.position.copy(t),this.flashLight.intensity=6,this.flashT=.06;const i=new I(new ge(.1,.4,6),this.mat(16760928,!0));i.position.copy(t).addScaledVector(e,.18),i.quaternion.setFromUnitVectors(new E(0,1,0),e),this.scene.add(i),this.flashes.push({m:i,life:.05}),this.burst(t.clone().addScaledVector(e,.2),9077880,2,.8,.5,-.5,1.5)}tracer(t,e){const i=new we().setFromPoints([t.clone(),e.clone()]),n=new Pr(i,new Hs({color:16769184,transparent:!0,opacity:.7,blending:$e}));this.scene.add(n),this.tracers.push({l:n,life:.06})}bulletHole(t,e){const i=new I(this.decalGeo,this.mat(657413));i.position.copy(t).addScaledVector(e,.01),i.lookAt(t.clone().add(e)),this.scene.add(i),this.decals.push(i),this.decals.length>140&&this.scene.remove(this.decals.shift())}bloodPool(t){const e=new I(this.bloodGeo,this.mat(3801859));e.rotation.x=-Math.PI/2,e.position.set(t.x,.03+Math.random()*.01,t.z),e.scale.setScalar(.6+Math.random()*.8),this.scene.add(e),this.decals.push(e),this.decals.length>140&&this.scene.remove(this.decals.shift())}explosion(t,e=1){this.burst(t,16747040,40*e,9*e,.6,2,3,!0),this.burst(t,16769152,20*e,6*e,.35,0,2,!0),this.burst(t,2236440,30*e,4,1.4,-1,4),this.flashLight.position.copy(t).setY(2),this.flashLight.intensity=30*e,this.flashLight.distance=30,this.flashT=.25;const i=new I(new Ee(1,12,12),new ae({color:16752704,transparent:!0,opacity:.9,blending:$e,depthWrite:!1}));i.position.copy(t),this.scene.add(i),this.flashes.push({m:i,life:.35,grow:14*e});const n=new I(this.bloodGeo,this.mat(657930));n.rotation.x=-Math.PI/2,n.position.set(t.x,.035,t.z),n.scale.setScalar(5*e),this.scene.add(n),this.decals.push(n)}flashbang(t){this.burst(t,16777215,40,10,.4,0,2,!0),this.flashLight.position.copy(t).setY(1.5),this.flashLight.color.setHex(14544639),this.flashLight.intensity=60,this.flashLight.distance=40,this.flashT=.3}spike(t){const e=new vt;e.position.set(t.x,0,t.z);const i=new Pt({color:14207152,roughness:.5,emissive:3149832});for(let n=0;n<5;n++){const s=new I(new ge(.15,1.6+Math.random(),5),i);s.position.set((Math.random()-.5)*1.2,.8,(Math.random()-.5)*1.2),s.rotation.set((Math.random()-.5)*.5,0,(Math.random()-.5)*.5),e.add(s)}e.scale.y=.01,this.scene.add(e),this.spikes.push({m:e,t:0})}update(t){for(let e=this.parts.length-1;e>=0;e--){const i=this.parts[e];i.life-=t,i.v.y-=i.g*t,i.m.position.addScaledVector(i.v,t),i.m.position.y<.03&&(i.m.position.y=.03,i.v.multiplyScalar(.3)),i.m.scale.multiplyScalar(1-t*.5),i.life<=0&&(this.scene.remove(i.m),this.parts.splice(e,1))}for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life-=t,i.life<=0&&(this.scene.remove(i.l),i.l.geometry.dispose(),i.l.material.dispose(),this.tracers.splice(e,1))}for(let e=this.flashes.length-1;e>=0;e--){const i=this.flashes[e];i.life-=t,i.grow&&(i.m.scale.addScalar(t*i.grow),i.m.material.opacity=Math.max(0,i.life/.35)),i.life<=0&&(this.scene.remove(i.m),i.m.geometry.dispose(),this.flashes.splice(e,1))}for(let e=this.spikes.length-1;e>=0;e--){const i=this.spikes[e];i.t+=t,i.m.scale.y=i.t<.12?i.t/.12:i.t>1.2?Math.max(.01,1-(i.t-1.2)*3):1,i.t>1.55&&(this.scene.remove(i.m),this.spikes.splice(e,1))}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flashLight.intensity=0,this.flashLight.distance=8,this.flashLight.color.setHex(16760944)))}}const cm={ammo:13213760,heal:3115562,mix:11546656,throw:14540253,weapon:4473924};class dm{constructor(t){this.game=t,this.items=[]}get scene(){return this.game.level.scene}spawn(t,e,i={}){const n=new vt;let s,o;if(t==="money"){s=new vt;const c=new Pt({color:14200896,metalness:.9,roughness:.3,emissive:4206608});for(let h=0;h<4;h++){const d=new I(new Rt(.07,.07,.02,10),c);d.position.set((Math.random()-.5)*.12,h*.025,(Math.random()-.5)*.12),s.add(d)}o=`◈ ${i.amount}`}else if(t==="treasure")s=new I(new Lr(.12,0),new Pt({color:16769184,emissive:16760928,emissiveIntensity:.9,metalness:.8,roughness:.2})),o=Ji[i.id].name;else if(t==="key"){s=new vt;const c=new Pt({color:16760896,emissive:16752672,emissiveIntensity:.5,metalness:.6,roughness:.3}),h=new I(i.id==="fuse"?new Rt(.08,.08,.35,10):new Rt(.14,.14,.05,16),c);i.id==="fuse"?h.rotation.z=Math.PI/2:h.rotation.x=Math.PI/2,s.add(h),o=Ur[i.id].name}else{const c=Kt[i.id],h=cm[c.type]||11184810,d=new Pt({color:h,emissive:h,emissiveIntensity:.25,roughness:.5});if(c.type==="weapon"){s=new vt;const u=new I(new ct(.08,.08,c.w*.14),d),f=new I(new ct(.09,.14,.3),new Pt({color:5913120}));f.position.set(0,-.04,-c.w*.07),s.add(u,f)}else if(c.type==="ammo")s=new I(new ct(.32,.18,.22),d);else if(c.type==="throw")s=new I(new Ee(.13,10,10),d);else if(i.id==="egg")s=new I(new Ee(.08,10,8),new Pt({color:15722192}));else{s=new vt;for(let f=0;f<5;f++){const g=new I(new ge(.06,.3,4),d);g.rotation.z=(f-2)*.35,g.position.set((f-2)*.04,.1,0),s.add(g)}const u=new I(new Rt(.1,.08,.12,8),new Pt({color:6965808}));u.position.y=-.05,s.add(u)}o=c.name+(i.amount>1?` ×${i.amount}`:"")}n.add(s);const r=new I(new Ws(.28,.36,20),new ae({color:t==="treasure"?16765024:16771488,transparent:!0,opacity:.35,side:Oe,depthWrite:!1}));r.rotation.x=-Math.PI/2,n.add(r),n.position.copy(e),n.position.y<.4&&(n.position.y=.4),r.position.y=-(n.position.y-.04),this.scene.add(n);const l={kind:t,id:i.id,amount:i.amount||1,g:n,inner:s,label:o,t:Math.random()*6,life:i.life??(t==="item"&&Kt[i.id].type!=="weapon"?90:1/0),flag:i.flag};return this.items.push(l),l}update(t){for(let e=this.items.length-1;e>=0;e--){const i=this.items[e];i.t+=t,i.life-=t,i.inner.rotation.y+=t*1.5,i.inner.position.y=Math.sin(i.t*2.5)*.06,i.life<=0&&this.remove(i)}}nearest(t,e=1.6){let i=null,n=e;for(const s of this.items){const o=Math.hypot(s.g.position.x-t.x,s.g.position.z-t.z);o<n&&(n=o,i=s)}return i}remove(t){this.scene.remove(t.g);const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1)}clear(){[...this.items].forEach(t=>this.remove(t)),this.items=[]}}let el=1;class Ta{constructor(t="case_m"){this.setCase(t),this.items=[]}setCase(t){this.caseId=t,this.w=Mn[t].w,this.h=Mn[t].h}dims(t){const e=Kt[t.id];return t.rot?[e.h,e.w]:[e.w,e.h]}fits(t,e,i,n,s=null){const o=Kt[t],r=e?o.h:o.w,l=e?o.w:o.h;if(i<0||n<0||i+r>this.w||n+l>this.h)return!1;for(const c of this.items){if(c===s)continue;const[h,d]=this.dims(c);if(i<c.x+h&&i+r>c.x&&n<c.y+d&&n+l>c.y)return!1}return!0}findSpot(t){for(const e of[!1,!0])for(let i=0;i<this.h;i++)for(let n=0;n<this.w;n++)if(this.fits(t,e,n,i))return{x:n,y:i,rot:e};return null}make(t,e=1){const i={uid:el++,id:t,x:0,y:0,rot:!1,count:e},n=Kt[t];if(n.type==="weapon"){const s=Di[n.weapon];i.upg={damage:0,mag:0,rate:0,reload:0},i.mag=s.mag[0]}return i}add(t,e=1,i=null){const n=Kt[t];if(n.stack){for(const o of this.items){if(o.id!==t||o.count>=n.stack)continue;const r=Math.min(n.stack-o.count,e);if(o.count+=r,e-=r,e<=0)return 0}for(;e>0;){const o=this.findSpot(t);if(!o)return e;const r=this.make(t,Math.min(n.stack,e));Object.assign(r,o),this.items.push(r),e-=r.count}return 0}let s=e;for(;s>0;){const o=this.findSpot(t);if(!o)return s;const r=i||this.make(t,1);Object.assign(r,o),this.items.push(r),s--}return 0}canAdd(t,e=1){const i=Kt[t];if(i.stack){let n=0;for(const s of this.items)s.id===t&&(n+=i.stack-s.count);if(n>=e)return!0}return!!this.findSpot(t)}count(t){let e=0;for(const i of this.items)i.id===t&&(e+=i.count);return e}has(t){return this.items.some(e=>e.id===t)}consume(t,e){let i=e;const n=this.items.filter(s=>s.id===t).sort((s,o)=>s.count-o.count);for(const s of n){const o=Math.min(s.count,i);if(s.count-=o,i-=o,s.count<=0&&this.remove(s),i<=0)break}return e-i}remove(t){const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1)}weapons(){const t=["handgun","shotgun","rifle","magnum"];return this.items.filter(e=>Kt[e.id].type==="weapon").sort((e,i)=>t.indexOf(Kt[e.id].weapon)-t.indexOf(Kt[i.id].weapon))}firstOf(t){return this.items.find(e=>Kt[e.id].type===t)}repack(){const t=this.items.slice().sort((i,n)=>{const s=Kt[i.id],o=Kt[n.id];return o.w*o.h-s.w*s.h});this.items=[];const e=[];for(const i of t){const n=this.findSpot(i.id);if(!n){e.push(i);continue}Object.assign(i,n),this.items.push(i)}return e}serialize(){return{caseId:this.caseId,items:this.items.map(t=>({...t,upg:t.upg?{...t.upg}:void 0}))}}load(t){this.setCase(t.caseId||"case_m"),this.items=(t.items||[]).map(e=>({...e,uid:el++}))}}class um{constructor(t){this.game=t,this.active=null,this.bars=document.getElementById("letterbox"),this.sub=document.getElementById("subtitle"),this.skipEl=document.getElementById("skip-hint")}play(t,e){this.active={shots:t,i:0,t:0,onDone:e},this.game.onCineStart(),this.bars.classList.add("on"),this.skipEl.classList.remove("hidden"),this.startShot()}startShot(){const t=this.active.shots[this.active.i];t.onStart&&t.onStart(),t.text?(this.sub.innerHTML=(t.speaker?`<span class="spk">${t.speaker}</span>`:"")+t.text,this.sub.classList.add("show")):this.sub.classList.remove("show")}skip(){this.active&&this.finish()}finish(){const t=this.active.onDone;this.active=null,this.bars.classList.remove("on"),this.sub.classList.remove("show"),this.skipEl.classList.add("hidden"),this.game.onCineEnd(),t&&t()}update(t,e){const i=this.active;if(!i)return!1;const n=i.shots[i.i];i.t+=t;const s=Math.min(1,i.t/n.dur),o=s*s*(3-2*s),r=new E(...n.from),l=new E(...n.to||n.from);e.position.copy(r.lerp(l,o));const c=new E(...n.look),h=new E(...n.lookTo||n.look);if(e.lookAt(c.lerp(h,o)),e.fov!==(n.fov||50)&&(e.fov=n.fov||50,e.updateProjectionMatrix()),i.t>=n.dur){if(i.i++,i.t=0,i.i>=i.shots.length)return this.finish(),!0;this.startShot()}return!0}}class fm{constructor(t,e){this.scene=t,this.audio=e;const i=2600,n=new Float32Array(i*6);this.drops=[];for(let o=0;o<i;o++)this.drops.push({x:(Math.random()-.5)*50,y:Math.random()*25,z:(Math.random()-.5)*50,s:18+Math.random()*8});const s=new we;s.setAttribute("position",new Ve(n,3)),this.lines=new $p(s,new Hs({color:9083568,transparent:!0,opacity:.35,depthWrite:!1})),this.lines.frustumCulled=!1,t.add(this.lines),this.enabled=!1,this.lightningT=8+Math.random()*10,this.flash=0}setEnabled(t){this.enabled=t,this.lines.visible=t,this.audio.setRain(t?1:0)}update(t,e,i,n){const s=this.enabled&&!n;if(this.lines.visible=s,this.audio.setRain(s?1:this.enabled?.35:0),s){const o=this.lines.geometry.attributes.position.array,r=e.position.x,l=e.position.y,c=e.position.z;for(let h=0;h<this.drops.length;h++){const d=this.drops[h];d.y-=d.s*t,d.y<-2&&(d.y=20+Math.random()*5,d.x=(Math.random()-.5)*50,d.z=(Math.random()-.5)*50);const u=r+d.x,f=l+d.y-6,g=c+d.z;o[h*6]=u,o[h*6+1]=f,o[h*6+2]=g,o[h*6+3]=u+.05,o[h*6+4]=f+.45,o[h*6+5]=g+.02}this.lines.geometry.attributes.position.needsUpdate=!0}if(this.enabled&&i.hemi)if(this.lightningT-=t,this.lightningT<=0&&(this.lightningT=12+Math.random()*18,this.flash=1,this.audio.thunder(.6+Math.random()*1.5)),this.flash>0){this.flash=Math.max(0,this.flash-t*2.5);const o=this.flash>.6||this.flash>.2&&this.flash<.35?this.flash:0;i.hemi.intensity=i.hemiBase+o*(n?1:4)}else i.hemi.intensity=i.hemiBase}}const ql={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Un{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pm=new Ar(-1,1,1,-1,0,1);class mm extends we{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const gm=new mm;class Nr{constructor(t){this._mesh=new I(gm,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pm)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Yl extends Un{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Le?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=$n.clone(t.uniforms),this.material=new Le({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Nr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class il extends Un{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,r;this.inverse?(o=0,r=1):(o=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class _m extends Un{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vm{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new Tt);this._width=i.width,this._height=i.height,e=new ni(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yl(ql),this.copyPass.material.blending=vi,this.clock=new Wl}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}il!==void 0&&(o instanceof il?i=!0:o instanceof _m&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xm extends Un{constructor(t,e,i=null,n=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new zt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}}const Mm={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new zt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Cn extends Un{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Tt(t.x,t.y):new Tt(256,256),this.clearColor=new zt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ni(s,o,{type:xi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new ni(s,o,{type:xi});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new ni(s,o,{type:xi});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const r=Mm;this.highPassUniforms=$n.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Le({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Tt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ql;this.copyUniforms=$n.clone(h.uniforms),this.blendMaterial=new Le({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:$e,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new zt,this.oldClearAlpha=1,this.basic=new ae,this.fsQuad=new Nr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Tt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=Cn.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Cn.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),r=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Le({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Tt(.5,.5)},direction:{value:new Tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new Le({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Cn.BlurDirectionX=new Tt(1,0);Cn.BlurDirectionY=new Tt(0,1);const ym={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Sm extends Un{constructor(){super();const t=ym;this.uniforms=$n.clone(t.uniforms),this.material=new Kp({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Nr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},qt.getTransfer(this._outputColorSpace)===te&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_r?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===pl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const wm={uniforms:{tDiffuse:{value:null},time:{value:0},grain:{value:.06},vignette:{value:1},flash:{value:0},damage:{value:0},sat:{value:.78},aberr:{value:.0015},lowHp:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`};class bm{constructor(t,e,i){this.renderer=t,this.composer=new vm(t),this.renderPass=new xm(e,i),this.composer.addPass(this.renderPass),this.bloom=new Cn(new Tt(innerWidth/2,innerHeight/2),.55,.6,.82),this.composer.addPass(this.bloom),this.output=new Sm,this.composer.addPass(this.output),this.grade=new Yl(wm),this.composer.addPass(this.grade),this.u=this.grade.uniforms,this.enabled=!0}setQuality(t){this.enabled=t!=="low",this.bloom.enabled=t==="high"}setSize(t,e){this.composer.setSize(t,e),this.bloom.setSize(t/2,e/2)}render(t,e,i){this.u.time.value=(this.u.time.value+t)%100,this.u.flash.value=Math.max(0,this.u.flash.value-t*1.2),this.u.damage.value=Math.max(0,this.u.damage.value-t*1.5),this.enabled?(this.renderPass.scene=e,this.renderPass.camera=i,this.composer.render(t)):this.renderer.render(e,i)}}const ie=a=>document.getElementById(a);class Em{constructor(){this.el={hud:ie("hud"),cross:ie("crosshair"),obj:ie("objective-text"),timer:ie("timer"),bossBar:ie("boss-bar"),bossName:ie("boss-name"),bossFill:ie("boss-fill"),ecg:ie("ecg-line"),htext:ie("health-text"),wname:ie("weapon-name"),mag:ie("ammo-mag"),res:ie("ammo-res"),gren:ie("inv-grenade"),herb:ie("inv-herb"),money:ie("hud-money"),prompt:ie("prompt"),toast:ie("toast"),hit:ie("hitmarker"),mini:ie("minimap"),qte:ie("qte"),qteText:ie("qte-text"),qteBar:ie("qte-bar"),scope:ie("scope"),card:ie("chapter-card"),cardT:ie("card-title"),cardS:ie("card-sub"),dmgDir:ie("dmg-dir"),saveMsg:ie("save-msg")},this.ecgT=0,this.toastT=0,this.hitT=0,this.cardT=0,this.dirT=0,this.miniCtx=this.el.mini.getContext("2d")}show(t){this.el.hud.classList.toggle("hidden",!t)}objective(t){this._obj!==t&&(this._obj=t,this.el.obj.textContent=t,this.el.obj.parentElement.classList.remove("flash"),this.el.obj.offsetWidth,this.el.obj.parentElement.classList.add("flash"))}toast(t,e=2.5){this.el.toast.textContent=t,this.el.toast.classList.add("show"),this.toastT=e}prompt(t){t?(this.el.prompt.textContent=t,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")}hitmarker(t){this.el.hit.classList.toggle("head",t),this.el.hit.style.opacity=1,this.hitT=.15}timer(t){t==null?this.el.timer.classList.add("hidden"):(this.el.timer.classList.remove("hidden"),this.el.timer.textContent=`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`)}boss(t,e){t==null?this.el.bossBar.classList.add("hidden"):(this.el.bossBar.classList.remove("hidden"),e&&(this.el.bossName.textContent=e),this.el.bossFill.style.width=`${Math.max(0,t)*100}%`)}qte(t,e){if(t==null){this.el.qte.classList.add("hidden");return}this.el.qte.classList.remove("hidden"),this.el.qteText.textContent=t,this.el.qteBar.style.width=`${e*100}%`}chapterCard(t,e,i=4){this.el.cardT.textContent=t,this.el.cardS.textContent=e,this.el.card.classList.add("show"),this.cardT=i}damageFrom(t){this.el.dmgDir.style.transform=`translate(-50%,-50%) rotate(${t}rad)`,this.el.dmgDir.style.opacity=1,this.dirT=.8}saved(){this.el.saveMsg.classList.add("show"),setTimeout(()=>this.el.saveMsg.classList.remove("show"),1800)}update(t,e){const i=e.player,n=e.weapons,s=i.health/i.maxHealth,o=s>.6?"#6f6":s>.3?"#fc4":"#f44",r=s>.6?"FINE":s>.3?"CAUTION":"DANGER";this.el.htext.textContent=r,this.el.htext.style.color=o,this.el.ecg.style.stroke=o,this.ecgT+=t*(s>.3?1:1.8);const l=[];for(let u=0;u<=60;u++){const f=(u/60+this.ecgT*.6)%1;let g=15;f>.45&&f<.48?g=15-12*(s+.2):f>=.48&&f<.51?g=23:f>.6&&f<.66&&(g=12),l.push(`${u*2},${g}`)}this.el.ecg.setAttribute("points",l.join(" "));const c=n.currentItem;this.el.wname.textContent=(c?Kt[c.id].name:"")+(n.reloading>0?" · 装填中":""),this.el.mag.textContent=n.mag,this.el.res.textContent=n.reserve,this.el.money.textContent=`◈ ${e.money.toLocaleString()}`;const h=e.grenadeId&&e.inv.count(e.grenadeId)?e.grenadeId:e.inv.has("flash")?"flash":e.inv.has("frag")?"frag":null;this.el.gren.textContent=h?`${h==="flash"?"✸ 闪爆":"✹ 手雷"} ×${e.inv.count(h)}`:"✸ —";const d=e.inv.items.filter(u=>Kt[u.id].type==="heal").length;this.el.herb.textContent=`✚ ×${d}`,this.el.cross.classList.toggle("aim",i.aimBlend>.5),this.el.scope.classList.toggle("hidden",!i.scoped),this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el.toast.classList.remove("show")),this.hitT>0&&(this.hitT-=t,this.hitT<=0&&(this.el.hit.style.opacity=0)),this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.el.card.classList.remove("show")),this.dirT>0&&(this.dirT-=t,this.el.dmgDir.style.opacity=Math.max(0,this.dirT/.8)),this.drawMinimap(e)}drawMinimap(t){const e=this.miniCtx,i=160,n=1.6,s=t.player;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(i/2,i/2,i/2-1,0,Math.PI*2),e.clip(),e.translate(i/2,i/2),e.rotate(s.yaw-Math.PI),e.translate(-s.pos.x*n,-s.pos.z*n),e.fillStyle="rgba(180,160,120,0.35)";for(const r of t.level.boxes)r.active&&e.fillRect(r.minX*n,r.minZ*n,(r.maxX-r.minX)*n,(r.maxZ-r.minZ)*n);const o=t.objectiveTarget;o&&(e.fillStyle="#ffd060",e.beginPath(),e.arc(o.x*n,o.z*n,4,0,Math.PI*2),e.fill()),e.fillStyle="#8ec4ff";for(const r of t.level.traders)e.fillRect(r.pos.x*n-3,r.pos.z*n-3,6,6);e.fillStyle="#ffcf80";for(const r of t.level.shrines)e.beginPath(),e.arc(r.pos.x*n,r.pos.z*n,2.5,0,7),e.fill();for(const r of t.enemies)r.dead||(e.fillStyle=r.boss?"#ff2020":"rgba(255,80,60,0.9)",e.beginPath(),e.arc(r.pos.x*n,r.pos.z*n,r.boss?4:2.5,0,Math.PI*2),e.fill());e.restore(),e.fillStyle="#9ef",e.beginPath(),e.moveTo(i/2,i/2-6),e.lineTo(i/2-4,i/2+4),e.lineTo(i/2+4,i/2+4),e.fill()}}const Aa=new Map;function $l(a,t,e,i=44){const n=`${a}:${t}x${e}`;if(Aa.has(n))return Aa.get(n);const s=t*i,o=e*i,r=document.createElement("canvas");r.width=s,r.height=o;const l=r.getContext("2d"),c=e>t&&["handgun","shotgun","rifle","magnum","ammo_hg","ammo_sg","ammo_rf","ammo_mg"].includes(a);c&&(l.translate(s,0),l.rotate(Math.PI/2));const h=c?o:s,d=c?s:o;l.lineJoin="round";const u="#2a2c30",f="#6a6e74",g="#6a4426",_=(p,v,y,x,P,A)=>{l.beginPath(),l.roundRect(p,v,y,x,P),l.fillStyle=A,l.fill()};switch(a){case"handgun":_(h*.1,d*.3,h*.75,d*.18,3,u),_(h*.1,d*.3,h*.75,3,1,f),l.fillStyle=u,l.beginPath(),l.moveTo(h*.15,d*.45),l.lineTo(h*.36,d*.45),l.lineTo(h*.3,d*.85),l.lineTo(h*.12,d*.85),l.fill();break;case"magnum":_(h*.3,d*.33,h*.6,d*.12,2,u),_(h*.22,d*.28,h*.22,d*.24,4,"#3a3c40"),l.fillStyle=g,l.beginPath(),l.moveTo(h*.12,d*.45),l.lineTo(h*.3,d*.45),l.lineTo(h*.26,d*.88),l.lineTo(h*.06,d*.84),l.fill();break;case"shotgun":_(h*.32,d*.32,h*.64,d*.12,2,u),_(h*.5,d*.44,h*.2,d*.12,2,g),l.fillStyle=g,l.beginPath(),l.moveTo(h*.04,d*.42),l.lineTo(h*.34,d*.32),l.lineTo(h*.34,d*.5),l.lineTo(h*.06,d*.72),l.fill();break;case"rifle":_(h*.35,d*.38,h*.62,d*.08,2,u),_(h*.25,d*.38,h*.32,d*.16,3,g),_(h*.3,d*.18,h*.25,d*.12,4,u),l.fillStyle=g,l.beginPath(),l.moveTo(h*.03,d*.45),l.lineTo(h*.27,d*.4),l.lineTo(h*.27,d*.56),l.lineTo(h*.05,d*.75),l.fill();break;case"ammo_hg":case"ammo_sg":case"ammo_rf":case"ammo_mg":{const p={ammo_hg:"#8a7a3a",ammo_sg:"#8a2a1a",ammo_rf:"#4a5a3a",ammo_mg:"#3a3a5a"}[a];_(h*.08,d*.15,h*.84,d*.7,4,p),l.fillStyle="#d8c070";for(let v=0;v<4;v++)l.fillRect(h*(.16+v*.18),d*.28,h*.1,d*.44);break}case"herb":case"herb2":case"herbmix":case"shroom":{_(h*.2,d*.62,h*.6,d*.3,4,"#6a4a30");const p=a==="shroom"?null:"#3f8a34";if(p){l.fillStyle=p;for(let v=0;v<(a==="herb"?3:5);v++)l.beginPath(),l.ellipse(h*(.3+v*.1),d*(.42-v%2*.1),h*.1,d*.16,(v-2)*.4,0,7),l.fill()}(a==="shroom"||a==="herbmix")&&(l.fillStyle="#c02a1a",l.beginPath(),l.ellipse(h*.55,d*.36,h*.28,d*.12,0,Math.PI,0),l.fill(),l.fillStyle="#e8d8c0",l.fillRect(h*.5,d*.36,h*.1,d*.26));break}case"spray":_(h*.3,d*.2,h*.4,d*.72,6,"#d8d8d0"),_(h*.3,d*.45,h*.4,d*.12,2,"#2a8a3a"),_(h*.4,d*.08,h*.2,d*.12,2,"#555");break;case"flash":case"frag":{l.fillStyle=a==="flash"?"#c8c8c0":"#4a5a3a",l.beginPath(),l.ellipse(h*.5,d*.58,h*.3,d*.28,0,0,7),l.fill(),_(h*.4,d*.18,h*.2,d*.16,2,"#555"),l.strokeStyle="#999",l.lineWidth=2,l.beginPath(),l.arc(h*.66,d*.24,h*.08,0,7),l.stroke();break}case"egg":l.fillStyle="#efe6d0",l.beginPath(),l.ellipse(h*.5,d*.55,h*.25,d*.32,0,0,7),l.fill();break;default:_(h*.2,d*.2,h*.6,d*.6,6,"#777")}const m=r.toDataURL();return Aa.set(n,m),m}const ve=44,Tm=[[["herb","herb"],"herb2"],[["herb","shroom"],"herbmix"],[["herb2","shroom"],"herbmix"]];class Am{constructor(t){this.game=t,this.root=document.getElementById("case"),this.gridEl=document.getElementById("case-grid"),this.infoEl=document.getElementById("case-info"),this.keyEl=document.getElementById("case-keys"),this.btns=document.getElementById("case-btns"),this.sel=null,this.combineFrom=null,this.drag=null,addEventListener("mousemove",e=>this.onMove(e)),addEventListener("mouseup",e=>this.onUp(e)),addEventListener("keydown",e=>{this.isOpen()&&e.code==="KeyR"&&this.drag&&(this.drag.rot=!this.drag.rot,this.updateGhost(e))})}isOpen(){return!this.root.classList.contains("hidden")}open(){this.root.classList.remove("hidden"),this.sel=null,this.combineFrom=null,this.render()}close(){this.root.classList.add("hidden"),this.drag=null}render(){const t=this.game.inv,e=this.gridEl;e.innerHTML="",e.style.width=`${t.w*ve}px`,e.style.height=`${t.h*ve}px`,e.style.backgroundSize=`${ve}px ${ve}px`;const i=this.game.weapons.currentItem;for(const r of t.items){const[l,c]=t.dims(r),h=Kt[r.id],d=document.createElement("div");d.className="case-item"+(r===this.sel?" sel":"")+(r===i?" eq":"")+(this.combineFrom&&r!==this.combineFrom?" combinable":""),d.style.left=`${r.x*ve}px`,d.style.top=`${r.y*ve}px`,d.style.width=`${l*ve-2}px`,d.style.height=`${c*ve-2}px`,d.style.backgroundImage=`url(${$l(r.id,l,c,ve)})`;let u="";if(h.stack?u=`${r.count}`:h.type==="weapon"&&(u=`${r.mag}`),u){const f=document.createElement("span");f.className="cnt",f.textContent=u,d.appendChild(f)}if(r===i){const f=document.createElement("span");f.className="eqtag",f.textContent="E",d.appendChild(f)}d.onmousedown=f=>{f.preventDefault(),this.onDown(f,r)},e.appendChild(d)}this.renderInfo();const n=this.game,s=Object.keys(n.keyItems).filter(r=>n.keyItems[r]).map(r=>`<div class="key">◆ ${Ur[r].name}</div>`).join("")||'<div class="dim">（无）</div>',o=n.treasures.map(r=>`<div class="tre">✦ ${Ji[r].name} <span class="dim">${Ji[r].value}</span></div>`).join("")||'<div class="dim">（无）</div>';this.keyEl.innerHTML=`<div class="money">◈ ${n.money.toLocaleString()}</div><h4>关键道具</h4>${s}<h4>宝物</h4>${o}`}renderInfo(){const t=this.sel,e=this.btns;if(e.innerHTML="",!t){this.infoEl.innerHTML='<div class="dim">左键选择物品，拖动来整理（拖动时按 R 旋转）。<br/>Tab / Esc 关闭。</div>';return}const i=Kt[t.id];let n="";if(i.type==="weapon"){const o=Di[i.weapon],r=t.upg;n=`<div class="stats">威力 ${o.damage[r.damage]}　弹匣 ${o.mag[r.mag]}<br/>射速 ${o.rate[r.rate]}s　换弹 ${o.reload[r.reload]}s</div>`}this.infoEl.innerHTML=`<div class="name">${i.name}${i.stack?" ×"+t.count:""}</div><div class="desc">${i.desc||""}</div>${n}`;const s=(o,r)=>{const l=document.createElement("button");l.textContent=o,l.onclick=r,e.appendChild(l)};i.type==="weapon"&&s("装备",()=>{this.game.weapons.equip(t),this.render()}),i.type==="heal"&&s("使用",()=>{this.game.useHeal(t),this.sel=null,this.render()}),i.type==="throw"&&s(this.game.grenadeId===t.id?"已设为投掷物":"设为投掷物 (G)",()=>{this.game.grenadeId=t.id,this.render()}),["heal","mix"].includes(i.type)&&["herb","herb2","shroom"].includes(t.id)&&s("组合",()=>{this.combineFrom=t,this.infoEl.innerHTML+='<div class="hint">选择另一个草药进行组合</div>',this.render()}),s("旋转",()=>{const o=!t.rot;this.game.inv.fits(t.id,o,t.x,t.y,t)?(t.rot=o,this.render()):this.flash("空间不足")}),(i.type!=="weapon"||this.game.inv.weapons().length>1)&&s("丢弃",()=>{confirm(`丢弃 ${i.name}？`)&&(this.game.weapons.currentItem===t&&this.game.weapons.equip(this.game.inv.weapons().find(o=>o!==t)),this.game.inv.remove(t),this.sel=null,this.render())})}flash(t){this.infoEl.insertAdjacentHTML("beforeend",`<div class="hint">${t}</div>`)}tryCombine(t,e){const i=[t.id,e.id];for(const[n,s]of Tm)if(n[0]===i[0]&&n[1]===i[1]||n[0]===i[1]&&n[1]===i[0]){const o=this.game.inv;o.remove(t),o.remove(e);const r=o.make(s),l=o.findSpot(s);return l&&(Object.assign(r,l),o.items.push(r)),this.sel=r,this.game.audio.pickup(),!0}return!1}onDown(t,e){if(this.combineFrom){const n=this.combineFrom;this.combineFrom=null,e!==n&&!this.tryCombine(n,e)&&this.flash("无法组合"),this.render();return}this.sel=e;const i=this.gridEl.getBoundingClientRect();this.drag={it:e,rot:e.rot,startX:t.clientX,startY:t.clientY,offX:t.clientX-i.left-e.x*ve,offY:t.clientY-i.top-e.y*ve,moved:!1},this.render()}onMove(t){!this.drag||!this.isOpen()||(Math.abs(t.clientX-this.drag.startX)+Math.abs(t.clientY-this.drag.startY)>6&&(this.drag.moved=!0),this.drag.moved&&this.updateGhost(t))}cellAt(t){const e=this.gridEl.getBoundingClientRect();return{x:Math.round((t.clientX-e.left-this.drag.offX)/ve),y:Math.round((t.clientY-e.top-this.drag.offY)/ve)}}updateGhost(t){let e=document.getElementById("case-ghost");e||(e=document.createElement("div"),e.id="case-ghost",this.gridEl.appendChild(e));const i=Kt[this.drag.it.id],n=this.drag.rot?i.h:i.w,s=this.drag.rot?i.w:i.h,o=this.cellAt(t),r=this.game.inv.fits(this.drag.it.id,this.drag.rot,o.x,o.y,this.drag.it);e.style.left=`${o.x*ve}px`,e.style.top=`${o.y*ve}px`,e.style.width=`${n*ve-2}px`,e.style.height=`${s*ve-2}px`,e.className=r?"ok":"bad"}onUp(t){if(!this.drag)return;const e=this.drag;if(this.drag=null,e.moved){const i=this.gridEl.getBoundingClientRect(),n={x:Math.round((t.clientX-i.left-e.offX)/ve),y:Math.round((t.clientY-i.top-e.offY)/ve)};this.game.inv.fits(e.it.id,e.rot,n.x,n.y,e.it)&&(e.it.x=n.x,e.it.y=n.y,e.it.rot=e.rot)}this.render()}}const _n=a=>a[Math.floor(Math.random()*a.length)];class Rm{constructor(t){this.game=t,this.root=document.getElementById("shop"),this.body=document.getElementById("shop-body"),this.lineEl=document.getElementById("shop-line"),this.moneyEl=document.getElementById("shop-money"),this.tab="buy",document.querySelectorAll("#shop-tabs button").forEach(e=>{e.onclick=()=>{this.tab=e.dataset.tab,this.render()}}),document.getElementById("shop-close").onclick=()=>this.game.closeShop()}isOpen(){return!this.root.classList.contains("hidden")}open(){this.root.classList.remove("hidden"),this.tab="buy",this.say(_n(gn.greet)),this.render()}close(){this.root.classList.add("hidden")}say(t){this.lineEl.textContent=`「${t}」`}render(){const t=this.game;this.moneyEl.textContent=`◈ ${t.money.toLocaleString()}`,document.querySelectorAll("#shop-tabs button").forEach(n=>n.classList.toggle("active",n.dataset.tab===this.tab));const e=[],i=(n,s,o,r,l,c,h=!1)=>{e.push({icon:n,name:s,sub:o,price:r,btn:l,fn:c,disabled:h})};if(this.tab==="buy")for(const n of tl[t.chapterNum]||tl[1]){if(Mn[n]){const l=Mn[n],c=Mn[t.inv.caseId].w>=l.w;i(null,l.name,`${l.w} × ${l.h} 格`,l.price,c?"已拥有":"购买",()=>this.buyCase(n),c);continue}const s=Kt[n],r=s.type==="weapon"&&t.inv.weapons().some(l=>l.id===n);i(n,s.name,s.desc,s.price,r?"已拥有":"购买",()=>this.buy(n),r)}else if(this.tab==="sell"){for(const n of t.inv.items){const s=Kt[n.id];if(!s.sell||s.type==="weapon"&&t.inv.weapons().length<=1)continue;const o=this.sellValue(n);i(n.id,s.name+(s.stack?" ×"+n.count:""),s.type==="weapon"?"改造越多，售价越高":"",o,"出售",()=>this.sell(n))}t.treasures.forEach((n,s)=>i(null,"✦ "+Ji[n].name,"宝物",Ji[n].value,"出售",()=>this.sellTreasure(s))),e.length||e.push({empty:"没有可以出售的东西。"})}else if(this.tab==="upgrade")for(const n of t.inv.weapons()){const s=Kt[n.id],o=Di[s.weapon];e.push({header:s.name});for(const r of["damage","mag","rate","reload"]){const l=n.upg[r],c=o[r].length-1,h=o[r][l],d=l<c?o[r][l+1]:null,u=l<c?o.costs[r][l]:null,f="■".repeat(l+1)+"□".repeat(c-l);i(null,`${om[r]}　${f}`,d!=null?`${h} → ${d}`:`${h}（满级）`,u,d!=null?"改造":"满级",()=>this.upgrade(n,r),d==null)}}this.body.innerHTML="";for(const n of e){if(n.header){const l=document.createElement("div");l.className="shop-h",l.textContent=n.header,this.body.appendChild(l);continue}if(n.empty){const l=document.createElement("div");l.className="dim",l.textContent=n.empty,this.body.appendChild(l);continue}const s=document.createElement("div");s.className="shop-row";const o=n.icon?`<div class="ic" style="background-image:url(${$l(n.icon,Math.min(Kt[n.icon].w,4),Math.min(Kt[n.icon].h,2),26)})"></div>`:'<div class="ic"></div>';s.innerHTML=`${o}<div class="nm">${n.name}<div class="sub">${n.sub||""}</div></div><div class="pr">${n.price!=null?"◈ "+n.price.toLocaleString():""}</div>`;const r=document.createElement("button");r.textContent=n.btn,r.disabled=n.disabled,r.onclick=n.fn,s.appendChild(r),this.body.appendChild(s)}}pay(t){return this.game.money<t?(this.say(_n(gn.poor)),this.game.audio.dryFire(),!1):(this.game.money-=t,this.game.audio.cash(),!0)}buy(t){const e=Kt[t],i=this.game;if(!i.inv.canAdd(t)){this.say("你的箱子装不下了。先整理一下，或者买个大点的箱子。");return}if(this.pay(e.price)){if(i.inv.add(t,1),e.type==="weapon"){const n=i.inv.items.find(o=>o.id===t),s=Di[e.weapon].ammo;i.inv.add(s,{ammo_sg:6,ammo_rf:5,ammo_mg:4}[s]||0),i.weapons.equip(n)}this.say(_n(gn.buy)),this.render()}}buyCase(t){const e=this.game;this.pay(Mn[t].price)&&(e.inv.setCase(t),e.inv.repack(),this.say("新箱子，皮子是好皮子。"),this.render())}sellValue(t){const e=Kt[t.id];if(e.type==="weapon"){const i=t.upg,n=Di[e.weapon];let s=0;for(const o in i)for(let r=0;r<i[o];r++)s+=n.costs[o][r];return e.sell+Math.floor(s*.5)}return e.sell*(e.stack,1)}sell(t){const e=this.game;confirm(`出售 ${Kt[t.id].name}？`)&&(e.money+=this.sellValue(t),e.weapons.currentItem===t&&e.weapons.equip(e.inv.weapons().find(i=>i!==t)),e.inv.remove(t),e.audio.cash(),this.say(_n(gn.sell)),this.render())}sellTreasure(t){const e=this.game;e.money+=Ji[e.treasures[t]].value,e.treasures.splice(t,1),e.audio.cash(),this.say(_n(gn.sell)),this.render()}upgrade(t,e){const i=Di[Kt[t.id].weapon],n=i.costs[e][t.upg[e]];this.pay(n)&&(t.upg[e]++,e==="mag"&&(t.mag=i.mag[t.upg.mag]),this.say(_n(gn.upgrade)),this.render())}}function Cm(a,t=!1){const e=a[0].index!==null,i=new Set(Object.keys(a[0].attributes)),n=new Set(Object.keys(a[0].morphAttributes)),s={},o={},r=a[0].morphTargetsRelative,l=new we;let c=0;for(let h=0;h<a.length;++h){const d=a[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<a.length;++u){const f=a[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=a[u].attributes.position.count}l.setIndex(d)}for(const h in s){const d=nl(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][u]);const g=nl(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function nl(a){let t,e,i,n=-1,s=0;for(let c=0;c<a.length;++c){const h=a[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}const o=new t(s),r=new Ve(o,e,i);let l=0;for(let c=0;c<a.length;++c){const h=a[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);r.setComponent(u+d,g,_)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(r.gpuType=n),r}function Wi(a,t,e,i=1){const n=document.createElement("canvas");n.width=a,n.height=t,e(n.getContext("2d"),a,t);const s=new jp(n);return s.wrapS=s.wrapT=Ds,s.repeat.set(i,i),s.colorSpace=Ne,s.anisotropy=4,s}function Pm(a){let t=a>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}let bs=null;function Lm(){if(bs)return bs;const a=Wi(512,512,(r,l,c)=>{r.fillStyle="#2d2a20",r.fillRect(0,0,l,c);for(let h=0;h<9e3;h++){const d=30+Math.random()*40;r.fillStyle=`rgba(${d+10},${d+8},${d-5},${Math.random()*.5})`,r.fillRect(Math.random()*l,Math.random()*c,2+Math.random()*3,2+Math.random()*3)}for(let h=0;h<1400;h++){r.strokeStyle=`rgba(${40+Math.random()*30},${55+Math.random()*30},25,0.6)`;const d=Math.random()*l,u=Math.random()*c;r.beginPath(),r.moveTo(d,u),r.lineTo(d+(Math.random()-.5)*4,u-4-Math.random()*6),r.stroke()}},40),t=Wi(256,256,(r,l,c)=>{r.fillStyle="#4a3624",r.fillRect(0,0,l,c);for(let h=0;h<c;h+=32){r.fillStyle=`rgb(${60+Math.random()*20},${42+Math.random()*14},${26+Math.random()*10})`,r.fillRect(0,h+1,l,30);for(let d=0;d<40;d++){r.strokeStyle="rgba(20,12,6,0.35)",r.beginPath();const u=h+Math.random()*30;r.moveTo(0,u),r.bezierCurveTo(l/3,u+3,2*l/3,u-3,l,u),r.stroke()}r.fillStyle="rgba(0,0,0,.6)",r.fillRect(0,h,l,2)}}),e=Wi(256,256,(r,l,c)=>{r.fillStyle="#5a564e",r.fillRect(0,0,l,c);for(let h=0;h<c;h+=28)for(let d=h/28%2?-20:0;d<l;d+=48){const u=70+Math.random()*30;r.fillStyle=`rgb(${u},${u-4},${u-10})`,r.fillRect(d+2,h+2,44,24)}for(let h=0;h<3e3;h++)r.fillStyle=`rgba(0,0,0,${Math.random()*.15})`,r.fillRect(Math.random()*l,Math.random()*c,2,2);for(let h=0;h<40;h++)r.fillStyle=`rgba(40,60,30,${Math.random()*.3})`,r.beginPath(),r.arc(Math.random()*l,Math.random()*c,3+Math.random()*10,0,7),r.fill()}),i=Wi(256,256,(r,l,c)=>{r.fillStyle="#3a2a22",r.fillRect(0,0,l,c);for(let h=0;h<c;h+=16)for(let d=h/16%2?-12:0;d<l;d+=24){const u=40+Math.random()*25;r.fillStyle=`rgb(${u+20},${u},${u-8})`,r.fillRect(d+1,h+1,22,14)}}),n=Wi(256,256,(r,l,c)=>{r.fillStyle="#3d3326",r.fillRect(0,0,l,c);for(let h=0;h<5e3;h++){const d=45+Math.random()*35;r.fillStyle=`rgba(${d+8},${d},${d-10},0.6)`,r.fillRect(Math.random()*l,Math.random()*c,2,2)}},1),s=Wi(256,256,(r,l,c)=>{r.fillStyle="#4a4740",r.fillRect(0,0,l,c);for(let h=0;h<c;h+=64)for(let d=0;d<l;d+=64){const u=55+Math.random()*25;r.fillStyle=`rgb(${u},${u-2},${u-6})`,r.fillRect(d+2,h+2,60,60)}for(let h=0;h<2500;h++)r.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,r.fillRect(Math.random()*l,Math.random()*c,2,2)},1),o=Wi(256,256,(r,l,c)=>{r.fillStyle="#6d6455",r.fillRect(0,0,l,c);for(let h=0;h<6e3;h++){const d=85+Math.random()*30;r.fillStyle=`rgba(${d},${d-6},${d-16},0.35)`,r.fillRect(Math.random()*l,Math.random()*c,3,3)}for(let h=0;h<30;h++)r.fillStyle=`rgba(30,25,20,${Math.random()*.25})`,r.beginPath(),r.ellipse(Math.random()*l,Math.random()*c,10+Math.random()*30,5+Math.random()*20,Math.random()*3,0,7),r.fill()});return bs={ground:new Pt({map:a,roughness:1}),wood:new Pt({map:t,roughness:.95}),stone:new Pt({map:e,roughness:.95}),roof:new Pt({map:i,roughness:.9}),dirt:new Pt({map:n,roughness:1}),flag:new Pt({map:s,roughness:.9}),plaster:new Pt({map:o,roughness:1}),dark:new Pt({color:657414,roughness:1}),trunk:new Pt({color:2826006,roughness:1}),leaves:new Pt({color:1845786,roughness:1,flatShading:!0}),metal:new Pt({color:5593180,roughness:.5,metalness:.7}),rust:new Pt({color:5978918,roughness:.8,metalness:.4}),red:new Pt({color:9050642,roughness:.6,metalness:.3}),window:new Pt({color:0,emissive:16752704,emissiveIntensity:.6}),rock:new Pt({color:4867904,roughness:1,flatShading:!0}),hay:new Pt({color:9073728,roughness:1}),candle:new Pt({color:15260864,emissive:3351057,roughness:.8}),cloth:new Pt({color:4853776,roughness:1,side:Oe}),glass:new Pt({color:2241348,emissive:3364266,emissiveIntensity:.5,roughness:.3})},bs}class jl{constructor(t,e=1337){this.world=t,this.scene=new vt,t.add(this.scene),this.boxes=[],this.circles=[],this.rayTargets=[],this.barrels=[],this.breakables=[],this.lights=[],this.flames=[],this.shrines=[],this.traders=[],this.treasureSpots=[],this.doors=[],this.bounds=95,this.boundsCenter=new Tt(0,0),this.rand=Pm(e),this.spawnPoints=[],this.points={},this.mats=Lm(),this.rain=!1}dispose(){this.world.remove(this.scene),this.scene.traverse(t=>{(t.isMesh||t.isLine)&&t.geometry&&t.geometry.dispose(),t.isLight&&t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}setupSky({bg:t=1382946,fog:e=1909291,density:i=.02,hemiSky:n=9082538,hemiGround:s=2760726,hemi:o=1,moonColor:r=11122902,moon:l=1.4}={}){this.world.background=new zt(t),this.world.fog=new Cr(e,i),this.baseFog=i;const c=new Zp(n,s,o);this.scene.add(c),this.hemi=c,this.hemiBase=o;const h=new tm(r,l);h.position.set(-40,60,-25),h.castShadow=!0,h.shadow.mapSize.set(2048,2048);const d=h.shadow.camera;d.left=-45,d.right=45,d.top=45,d.bottom=-45,d.near=1,d.far=200,h.shadow.bias=-8e-4,this.scene.add(h),this.scene.add(h.target),this.moon=h,this.moonBase=l}addBoxCollider(t,e,i,n){const s={minX:t,maxX:e,minZ:i,maxZ:n,active:!0};return this.boxes.push(s),s}addRotatedBoxCollider(t,e,i,n,s){const o=Math.abs(Math.cos(s)),r=Math.abs(Math.sin(s)),l=(i*o+n*r)/2,c=(i*r+n*o)/2;return this.addBoxCollider(t-l,t+l,e-c,e+c)}addPostCollider(t,e,i){const n={x:t,z:e,r:i};return this.circles.push(n),n}removeCircle(t){const e=this.circles.indexOf(t);e>=0&&this.circles.splice(e,1)}removeRayTarget(t){const e=this.rayTargets.indexOf(t);e>=0&&this.rayTargets.splice(e,1)}addBox(t,e,i,n,s,o,r,l=0,c=!0){const h=new I(new ct(n,s,o),r);return h.position.set(t,e,i),h.rotation.y=l,h.castShadow=!0,h.receiveShadow=!0,this.scene.add(h),this.rayTargets.push(h),c&&(h.userData.collider=this.addRotatedBoxCollider(t,i,n,o,l)),h}addGroundPlane(t,e,i=80,n=85){const s=new Ye(t,t,i,i),o=s.attributes.position;for(let l=0;l<o.count;l++){const c=o.getX(l),h=o.getY(l),d=Math.hypot(c,h),u=Math.max(0,d-n)*.35;o.setZ(l,u*u*.08+Math.sin(c*.15)*Math.cos(h*.13)*(.15+u*.5))}s.computeVertexNormals();const r=new I(s,e);return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,this.scene.add(r),this.ground=r,r}addHouse(t,e,i,n,s,o={}){const r=new vt;r.position.set(t,0,e),r.rotation.y=s;const l=o.h||4.2,c=new I(new ct(i,l,n),o.mat||(this.rand()<.5?this.mats.stone:this.rand()<.5?this.mats.wood:this.mats.plaster));if(c.position.y=l/2,c.castShadow=c.receiveShadow=!0,r.add(c),this.rayTargets.push(c),c.material===this.mats.plaster){for(const m of[-i/2+.1,i/2-.1]){const p=new I(new ct(.2,l,.2),this.mats.trunk);p.position.set(m,l/2,n/2+.02),r.add(p)}const _=new I(new ct(i,.2,.2),this.mats.trunk);_.position.set(0,l*.55,n/2+.02),r.add(_)}const h=new Rt(.01,Math.max(i,n)/2*1.05,2.6,4,1),d=new I(h,this.mats.roof);d.rotation.y=Math.PI/4,d.scale.set(i/Math.max(i,n)*1.1,1,n/Math.max(i,n)*1.1),d.position.y=l+1.3,d.castShadow=!0,r.add(d),this.rayTargets.push(d);const u=new I(new ct(1.3,2.4,.1),this.mats.dark);u.position.set(0,1.2,n/2+.03),r.add(u);const f=this.rand()<.45;for(const _ of[-i/3,i/3]){const m=new I(new ct(.9,.9,.1),f?this.mats.window:this.mats.dark);m.position.set(_,2.6,n/2+.03),r.add(m);const p=new I(new ct(1.2,.15,.08),this.mats.wood);p.position.set(_,2.6,n/2+.1),p.rotation.z=.5+this.rand()*.3,r.add(p)}const g=new I(new ct(.8,2.5,.8),this.mats.stone);if(g.position.set(i/4,l+1.6,-n/5),g.castShadow=!0,r.add(g),this.rand()<.4){const _=new I(new Ye(.8,1.2),this.mats.cloth);_.position.set(i/2-.6,2.6,n/2+.12),r.add(_)}return this.scene.add(r),this.addRotatedBoxCollider(t,e,i,n,s),r}addPost(t,e,i,n){const s=new I(new Rt(n*.8,n,i,6),this.mats.wood);s.position.set(t,i/2,e),s.rotation.y=this.rand()*3,s.rotation.z=(this.rand()-.5)*.08,s.castShadow=!0,this.scene.add(s),this.rayTargets.push(s);const o=new I(new ge(n*.8,.6,6),this.mats.wood);o.position.set(t,i+.3,e),this.scene.add(o),this.circles.push({x:t,z:e,r:n+.25})}addFence(t,e,i,n){const s=new vt;s.position.set(t,0,e),s.rotation.y=n;for(let o=0;o<=i;o+=2.5){const r=new I(new ct(.2,1.4,.2),this.mats.wood);r.position.set(o-i/2,.7,0),r.castShadow=!0,s.add(r)}[.5,1.1].forEach(o=>{const r=new I(new ct(i,.12,.08),this.mats.wood);r.position.y=o,r.rotation.z=(this.rand()-.5)*.05,r.castShadow=!0,s.add(r),this.rayTargets.push(r)}),this.scene.add(s),this.addRotatedBoxCollider(t,e,i,.35,n)}addTree(t,e,i,n){const s=new vt;s.position.set(t,0,e);const o=new I(new Rt(.2*i,.35*i,4*i,6),this.mats.trunk);if(o.position.y=2*i,o.castShadow=!0,s.add(o),this.rand()>=.3)for(let r=0;r<3;r++){const l=new I(new ge((2.4-r*.6)*i,3*i,7),this.mats.leaves);l.position.y=(3.5+r*1.6)*i,l.rotation.y=this.rand()*3,l.castShadow=!0,s.add(l)}else{for(let r=0;r<4;r++){const l=new I(new Rt(.04*i,.1*i,2*i,4),this.mats.trunk);l.position.y=(2.5+r*.6)*i,l.rotation.z=(this.rand()-.5)*2,l.rotation.y=this.rand()*6,s.add(l)}o.scale.y=1.3}this.scene.add(s),this.rayTargets.push(o),n&&this.circles.push({x:t,z:e,r:.45*i})}addRock(t,e,i){const n=new I(new Vs(i,0),this.mats.rock);n.position.set(t,i*.4,e),n.rotation.set(this.rand()*3,this.rand()*3,0),n.scale.y=.6,n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.rayTargets.push(n),this.circles.push({x:t,z:e,r:i*.9})}addCrate(t,e,i="random",n=0){const o=new I(new ct(.95,.95,.95),this.mats.wood);o.position.set(t,n+.95/2,e),o.rotation.y=this.rand()*.6,o.castShadow=o.receiveShadow=!0;const r=new I(new ct(.95*1.02,.1,.06),this.mats.trunk);r.rotation.z=.78,r.position.z=.95/2+.01,o.add(r);const l=r.clone();l.position.z=-.95/2-.01,o.add(l),this.scene.add(o),this.rayTargets.push(o);const c=n===0?{x:t,z:e,r:.6}:null;o.userData.dynamic=!0,c&&this.circles.push(c);const h={mesh:o,col:c,loot:i,alive:!0};return o.userData.breakable=h,this.breakables.push(h),h}addCrateStack(t,e){const i=1+Math.floor(this.rand()*3);for(let n=0;n<i;n++)n===2?this.addCrate(t+.5,e,"random",.95):this.addCrate(t+n*1.1,e,"random")}addBarrel(t,e,i){const n=new I(new Rt(.5,.5,1.2,12),i?this.mats.red:this.mats.rust);n.position.set(t,.6,e),n.castShadow=!0,n.receiveShadow=!0,this.scene.add(n),this.rayTargets.push(n);const s={x:t,z:e,r:.7};if(n.userData.dynamic=!0,this.circles.push(s),i){const o=new I(new Fi(.51,.04,4,16),this.mats.metal);o.rotation.x=Math.PI/2,o.position.y=.3,n.add(o);const r=new I(new Ye(.4,.4),new ae({color:15777824}));r.position.set(0,.1,.51),n.add(r),n.userData.barrel={mesh:n,col:s,alive:!0},this.barrels.push(n.userData.barrel)}return n}addWell(t,e){const i=new vt;i.position.set(t,0,e);const n=this.mats.stone.clone();n.side=Oe;const s=new I(new Rt(1.3,1.4,1,14,1,!0),n);s.position.y=.5,s.castShadow=!0,i.add(s);const o=new I(new Ni(1.25,14),this.mats.dark);o.rotation.x=-Math.PI/2,o.position.y=.4,i.add(o),[-1.2,1.2].forEach(l=>{const c=new I(new ct(.2,2.6,.2),this.mats.wood);c.position.set(l,1.3,0),c.castShadow=!0,i.add(c)});const r=new I(new ge(1.9,1,4),this.mats.roof);r.position.y=3,r.rotation.y=Math.PI/4,r.castShadow=!0,i.add(r),this.scene.add(i),this.rayTargets.push(s),this.circles.push({x:t,z:e,r:1.6})}addTorch(t,e,i=2.6,n=!0){const s=new I(new Rt(.08,.1,i,6),this.mats.trunk);s.position.set(t,i/2,e),s.castShadow=!0,this.scene.add(s);const o=new I(new ge(.18,.5,6),new ae({color:16752704,blending:$e,transparent:!0,depthWrite:!1}));o.position.set(t,i+.25,e),this.scene.add(o),this.flames.push(o),n&&this.addFlickerLight(t,i+.4,e,16751168,2,14,!1),this.circles.push({x:t,z:e,r:.3})}addFlickerLight(t,e,i,n,s,o,r){const l=new Jn(n,s,o,1.6);return l.position.set(t,e,i),r&&(l.castShadow=!0,l.shadow.mapSize.set(512,512),l.shadow.bias=-.004),this.scene.add(l),this.lights.push({l,base:s,seed:Math.random()*100}),l}addBonfire(t,e){const i=new vt;i.position.set(t,0,e);for(let o=0;o<7;o++){const r=new I(new Rt(.15,.18,2.2,6),this.mats.trunk);r.rotation.z=Math.PI/2.6,r.rotation.y=o/7*Math.PI*2,r.position.y=.6,i.add(r)}const n=new I(new Fi(1.4,.3,6,14),this.mats.rock);n.rotation.x=Math.PI/2,n.position.y=.15,i.add(n);const s=new ae({color:16742938,transparent:!0,opacity:.85,blending:$e,depthWrite:!1});for(let o=0;o<6;o++){const r=new I(new ge(.35+Math.random()*.2,1.4+Math.random(),6),s);r.position.set((Math.random()-.5)*.7,1.1,(Math.random()-.5)*.7),i.add(r),this.flames.push(r)}return this.scene.add(i),this.circles.push({x:t,z:e,r:1.8}),this.addFlickerLight(t,2.4,e,16742954,3.5,22,!0),i}addShrine(t,e,i=0,n="shrine"){const s=new vt;s.position.set(t,0,e),s.rotation.y=i;const o=new I(new ct(1,1.1,.6),this.mats.stone);o.position.y=.55,o.castShadow=!0,s.add(o);const r=new I(new ct(.9,.9,.55),this.mats.stone);r.position.y=1.55,s.add(r);const l=new I(new ct(.6,.6,.1),this.mats.dark);l.position.set(0,1.55,.25),s.add(l);const c=new I(new ge(.75,.5,4),this.mats.roof);c.position.y=2.25,c.rotation.y=Math.PI/4,s.add(c);for(let d=-1;d<=1;d++){const u=new I(new Rt(.035,.035,.18+Math.abs(d)*-.05+.05,6),this.mats.candle);u.position.set(d*.15,1.18,.3),s.add(u);const f=new I(new Ee(.03,6,6),new ae({color:16765056}));f.position.set(d*.15,1.3,.3),s.add(f),this.flames.push(f)}this.scene.add(s),this.addRotatedBoxCollider(t,e,1,.6,i);const h={id:n,pos:new E(t+Math.sin(i)*1.2,0,e+Math.cos(i)*1.2),group:s};return this.shrines.push(h),h}addTraderStall(t,e,i=0,n="trader"){const s=new vt;s.position.set(t,0,e),s.rotation.y=i;const o=new I(new ct(2.2,.9,.8),this.mats.wood);o.position.set(0,.45,.9),o.castShadow=!0,s.add(o);const r=new I(new ct(2.25,.02,.85),this.mats.cloth);r.position.set(0,.91,.9),s.add(r);for(const u of[-1.3,1.3]){const f=new I(new ct(.12,2.6,.12),this.mats.trunk);f.position.set(u,1.3,.5),f.castShadow=!0,s.add(f)}const l=new I(new ct(3,.06,1.8),this.mats.cloth);l.position.set(0,2.6,.4),l.rotation.x=-.2,l.castShadow=!0,s.add(l);for(let u=0;u<4;u++){const f=new I(new ct(.25,.15,.2),u%2?this.mats.metal:this.mats.rust);f.position.set(-.7+u*.45,.98,.85),s.add(f)}const c=new I(new ct(.18,.25,.18),new ae({color:10473727}));c.position.set(1.25,2.2,.6),s.add(c),this.scene.add(s);const h=new E(0,0,.9).applyAxisAngle(new E(0,1,0),i).add(new E(t,0,e));this.addRotatedBoxCollider(h.x,h.z,2.4,.9,i);const d={id:n,pos:new E(t,0,e),rot:i,interact:new E(0,0,2.2).applyAxisAngle(new E(0,1,0),i).add(new E(t,0,e))};return this.traders.push(d),d}addTreasure(t,e,i,n){this.treasureSpots.push({pos:new E(t,e,i),id:n})}finalize(){this.scene.updateMatrixWorld(!0);const t=new Set(this.flames),e=new Map,i=[],n=r=>{for(let l=r;l&&l!==this.scene;l=l.parent)if(l.userData.dynamic)return!0;return!1};this.scene.traverse(r=>{if(!r.isMesh||t.has(r)||n(r)||r.material.transparent||Array.isArray(r.material)||r===this.ground)return;const l=r.material.uuid+(r.castShadow?"s":"n");let c=e.get(l);c||(c={mat:r.material,cast:r.castShadow,geos:[]},e.set(l,c));let h=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();h.applyMatrix4(r.matrixWorld);for(const d of Object.keys(h.attributes))["position","normal","uv"].includes(d)||h.deleteAttribute(d);h.attributes.uv||h.setAttribute("uv",new Ve(new Float32Array(h.attributes.position.count*2),2)),c.geos.push(h),i.push(r)});for(const r of i)r.parent.remove(r);const s=[];this.scene.traverse(r=>{r.isGroup&&r!==this.scene&&r.children.length===0&&s.push(r)});for(const r of s)r.parent&&r.parent.remove(r);let o=0;for(const r of e.values()){const l=Cm(r.geos,!1);if(r.geos.forEach(h=>h.dispose()),!l)continue;const c=new I(l,r.mat);c.castShadow=r.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,this.scene.add(c),o++}this.batchStats={merged:i.length,drawCalls:o}}update(t,e){for(const i of this.lights)i.l.intensity=i.base*(.8+.2*Math.sin(e*9+i.seed)*Math.sin(e*13.7+i.seed*2)+Math.random()*.08);for(const i of this.flames)i.scale.y=.8+Math.random()*.45,i.rotation.y+=t*2;for(const i of this.doors)i.opening&&i.open<1&&(i.open=Math.min(1,i.open+t*(i.speed||.25)),i.apply(i.open),i.open>.6&&i.collider&&(i.collider.active=!1))}collide(t,e){for(const i of this.boxes){if(!i.active)continue;const n=Math.max(i.minX,Math.min(t.x,i.maxX)),s=Math.max(i.minZ,Math.min(t.z,i.maxZ)),o=t.x-n,r=t.z-s,l=o*o+r*r;if(l<e*e)if(l>1e-8){const c=Math.sqrt(l);t.x=n+o/c*e,t.z=s+r/c*e}else{const c=t.x-i.minX,h=i.maxX-t.x,d=t.z-i.minZ,u=i.maxZ-t.z,f=Math.min(c,h,d,u);f===c?t.x=i.minX-e:f===h?t.x=i.maxX+e:f===d?t.z=i.minZ-e:t.z=i.maxZ+e}}for(const i of this.circles){const n=t.x-i.x,s=t.z-i.z,o=e+i.r,r=n*n+s*s;if(r<o*o&&r>1e-8){const l=Math.sqrt(r);t.x=i.x+n/l*o,t.z=i.z+s/l*o}}return this.clampBounds(t),t}clampBounds(t){const e=this.boundsCenter.x,i=this.boundsCenter.y,n=t.x-e,s=t.z-i,o=Math.hypot(n,s),r=this.bounds-9;o>r&&(t.x=e+n*r/o,t.z=i+s*r/o)}blocked(t,e,i,n){for(const s of this.boxes)if(s.active&&Dm(t,e,i,n,s))return!0;return!1}}function Dm(a,t,e,i,n){let s=0,o=1;const r=e-a,l=i-t,c=[-r,r,-l,l],h=[a-n.minX,n.maxX-a,t-n.minZ,n.maxZ-t];for(let d=0;d<4;d++)if(c[d]===0){if(h[d]<0)return!1}else{const u=h[d]/c[d];if(c[d]<0){if(u>o)return!1;u>s&&(s=u)}else{if(u<s)return!1;u<o&&(o=u)}}return!0}class Im extends jl{constructor(t){super(t,1337),this.chapter=1,this.build()}build(){this.setupSky({bg:1382946,fog:1909291,density:.02}),this.rain=!0;const t=this.rand;this.addGroundPlane(260,this.mats.ground);const e=new I(new Ye(7,170),this.mats.dirt.clone());e.material.map=this.mats.dirt.map.clone(),e.material.map.repeat.set(2,40),e.material.map.needsUpdate=!0,e.rotation.x=-Math.PI/2,e.position.y=.02,e.receiveShadow=!0,this.scene.add(e);const i=new I(new Ni(19,40),this.mats.dirt);i.rotation.x=-Math.PI/2,i.position.y=.025,i.receiveShadow=!0,this.scene.add(i),this.points={start:new E(0,0,78),square:new E(0,0,0),shotgun:new E(-30,1.15,18),fuse:new E(34,1,-24),generator:new E(9,0,-66),gate:new E(0,0,-82),exit:new E(0,0,-92),bossSpawn:new E(-20,0,-60)},[[-24,-6,9,8,.1],[22,8,8,9,-.05],[-22,30,10,8,0],[24,34,9,8,.05],[-40,-30,10,9,.2],[-12,-40,8,8,-.1],[20,-46,9,8,0],[-36,52,9,8,-.1],[38,58,8,8,.1],[46,10,8,10,0],[-50,8,9,9,.05]].forEach(([u,f,g,_,m])=>this.addHouse(u,f,g,_,m)),this.addShed(-30,18,7,6,Math.PI/2),this.addBarn(34,-24,12,10);const n=88;for(let u=0;u<Math.PI*2;u+=.045){const f=Math.sin(u)*n,g=Math.cos(u)*n;Math.abs(f)<5||this.addPost(f,g,3.5+t()*1.2,.35)}this.addBox(0,.9,n+1,8,1.8,2.2,this.mats.wood,.2),this.addBarrel(-3,n-1.5,!1),this.addBarrel(3.2,n-1.8,!1),this.buildGate(n),this.buildGenerator(),this.addBonfire(0,0);const s=new I(new Rt(.18,.22,5,8),this.mats.dark);s.position.y=2.5,this.scene.add(s),[[-5,50,1],[5,30,0],[-5,-22,1],[5,-45,0],[-6,-78,1],[6,-78,0],[28,-20,1],[-26,22,0],[-4,70,1]].forEach(([u,f,g])=>this.addTorch(u,f,2.6,!!g)),this.addWell(12,-14),[[8,16],[-10,12],[14,-8],[-14,-12],[6,-30],[-8,-55],[16,-60],[-18,40],[10,44],[-6,66],[28,-32],[40,-18],[-28,10],[-44,-18],[44,26]].forEach(([u,f])=>{t()<.65?this.addCrateStack(u,f):this.addBarrel(u,f,!1)}),[[-7,-7],[9,5],[-3,-48],[12,-70],[-10,-72],[30,-16],[-16,26],[4,26]].forEach(([u,f])=>this.addBarrel(u,f,!0));for(let u=60;u>-70;u-=22)Math.abs(u)<22||(this.addFence(-8.5,u,10,Math.PI/2),this.addFence(8.5,u+8,10,Math.PI/2));for(let u=0;u<260;u++){const f=t()*Math.PI*2,g=58+t()*75,_=Math.sin(f)*g,m=Math.cos(f)*g;Math.abs(_)<8||this.addTree(_,m,.8+t()*.8,g<n-2)}for(let u=0;u<40;u++){const f=(t()-.5)*150,g=(t()-.5)*150;Math.abs(f)<9||Math.hypot(f,g)<22||Math.hypot(f,g)>84||this.addRock(f,g,.5+t()*1.2)}const o=new ae({color:856085,fog:!1});for(let u=0;u<18;u++){const f=u/18*Math.PI*2,g=new I(new ge(30+t()*30,30+t()*40,5),o);g.position.set(Math.sin(f)*190,0,Math.cos(f)*190),this.scene.add(g)}const r=new vt;r.position.set(25,0,-175);const l=new I(new ct(18,14,30),o);l.position.y=22,r.add(l);const c=new I(new ct(7,34,7),o);c.position.set(0,32,16),r.add(c);const h=new I(new ge(5,14,4),o);h.position.set(0,56,16),r.add(h);const d=new I(new ct(2,3,.2),new ae({color:16734752,fog:!1}));d.position.set(0,44,19.6),r.add(d),this.scene.add(r),this.addShrine(-6,74,Math.PI/2,"v_start"),this.addTraderStall(-14,-24,Math.PI/2*.9,"v_trader"),this.addShrine(-12,-30,Math.PI/2,"v_mid"),this.addTreasure(-30,1.2,15.8,"pendant"),this.addTreasure(30.5,.4,-27.5,"pocketwatch"),this.addTreasure(12,.55,-14,"wellring"),this.addTreasure(44,.4,32,"brooch"),this.spawnPoints=[[-45,-12],[45,-2],[-42,40],[42,44],[-30,-55],[30,-58],[-55,25],[55,24],[0,-60],[-20,-70],[22,-72],[-60,-10],[60,-30]].map(([u,f])=>new E(u,0,f)),this.finalize()}buildGate(t){const e=new vt;e.position.set(0,0,-t);const i=new I(new ct(1.2,7,1.2),this.mats.stone);i.position.set(-5.5,3.5,0);const n=i.clone();n.position.x=5.5;const s=new I(new ct(12.5,.8,1),this.mats.wood);s.position.y=7,[i,n,s].forEach(l=>{l.castShadow=!0,l.receiveShadow=!0,e.add(l),this.rayTargets.push(l)});const o=new vt;o.userData.dynamic=!0;for(let l=-2;l<=2;l++){const c=new I(new ct(.35,6,.35),this.mats.rust);c.position.set(l*2.2,3,0),c.castShadow=!0,o.add(c),this.rayTargets.push(c)}[1.2,4.6].forEach(l=>{const c=new I(new ct(10,.4,.3),this.mats.rust);c.position.y=l,o.add(c),this.rayTargets.push(c)}),e.add(o);const r=new I(new Ee(.4,8,6),new Pt({color:12432284}));r.position.set(0,7.8,.3),e.add(r),this.scene.add(e),this.addPostCollider(-5.5,-t,.9),this.addPostCollider(5.5,-t,.9),this.gate={group:e,doors:o,collider:this.addBoxCollider(-5,5,-t-.5,-t+.5),open:0,opening:!1,apply:l=>{o.position.y=l*6.2}},this.doors.push(this.gate)}buildGenerator(){const t=this.points.generator,e=new vt;e.position.copy(t);const i=new I(new ct(2.4,1.6,1.4),this.mats.rust);i.position.y=.8;const n=new I(new Rt(.45,.45,2.2,12),this.mats.red);n.rotation.z=Math.PI/2,n.position.y=1.85;const s=new I(new Ee(.15,8,8),new Pt({color:2228224,emissive:16711680,emissiveIntensity:.2}));s.position.set(.9,1.7,.72),s.userData.keepEmissive=!0,[i,n].forEach(r=>{r.castShadow=!0,e.add(r),this.rayTargets.push(r)}),e.add(s),this.scene.add(e),this.generator={group:e,lamp:s},this.addBoxCollider(t.x-1.3,t.x+1.3,t.z-.8,t.z+.8);const o=new I(new Rt(.05,.05,18,6),this.mats.dark);o.rotation.x=Math.PI/2,o.rotation.z=.5,o.position.set(5,.05,-74),this.scene.add(o)}addShed(t,e,i,n,s){const l=new vt;l.position.set(t,0,e),l.rotation.y=s;const c=[[0,3.2/2,-n/2,i,3.2,.3],[-i/2,3.2/2,0,.3,3.2,n],[i/2,3.2/2,0,.3,3.2,n]];c.forEach(([f,g,_,m,p,v])=>{const y=new I(new ct(m,p,v),this.mats.wood);y.position.set(f,g,_),y.castShadow=y.receiveShadow=!0,l.add(y),this.rayTargets.push(y)});const h=new I(new ct(i+.8,.25,n+1),this.mats.roof);h.position.y=3.2+.1,h.rotation.x=.12,h.castShadow=!0,l.add(h),this.rayTargets.push(h);const d=new I(new ct(2.2,.1,1),this.mats.wood);d.position.set(0,1,-n/2+.9),l.add(d),this.scene.add(l),l.updateMatrixWorld(!0),c.forEach(([f,,g,_,,m])=>{const p=new E(f,0,g).applyMatrix4(l.matrixWorld);this.addRotatedBoxCollider(p.x,p.z,_,m,s)});const u=new E(0,1.15,-n/2+.9).applyMatrix4(l.matrixWorld);this.points.shotgun.set(u.x,1.15,u.z)}addBarn(t,e,i,n){[[t,e-n/2,i,.4],[t-i/2,e,.4,n],[t+i/2,e,.4,n],[t-i/2+2.5,e+n/2,5,.4],[t+i/2-2.5,e+n/2,5,.4]].forEach(([h,d,u,f])=>this.addBox(h,6/2,d,u,6,f,this.mats.wood));const r=new I(new ct(i/2+1.5,.3,n+1.5),this.mats.roof);r.position.set(t-i/4,6+1.6,e),r.rotation.z=.5,r.castShadow=!0,this.scene.add(r);const l=r.clone();l.position.x=t+i/4,l.rotation.z=-.5,this.scene.add(l),this.rayTargets.push(r,l),[[-3,-2.5],[-3,-1],[3.5,-3]].forEach(([h,d])=>this.addBox(t+h,.6,e+d,1.8,1.2,1.2,this.mats.hay)),this.addBox(t-3,1.8,e-1.8,1.8,1.2,1.2,this.mats.hay,.2,!1),this.points.fuse.set(t+1,1,e-3.2);const c=new I(new ct(2.4,.9,1),this.mats.wood);c.position.set(t+1,.45,e-3.4),c.castShadow=!0,this.scene.add(c),this.addCrate(t+4,e+2),this.addCrate(t-4,e+2.5),this.addFlickerLight(t,4,e,16756832,1.6,14,!1)}collide(t,e){return super.collide(t,e),t}clampBounds(t){const e=Math.hypot(t.x,t.z),i=this.gate.open>.6&&Math.abs(t.x)<4.5?200:this.bounds-9;e>i&&(t.x*=i/e,t.z*=i/e)}}const Te=(a,t,e)=>new E(a,t,e),Um=50;class Nm{constructor(t){this.game=t,this.num=1,this.title="第一章 · 空洞教区",this.sub="CHAPTER 1 · HOLLOW PARISH"}createLevel(t){return new Im(t)}canSave(){return["explore","fuse","generator","escape"].includes(this.phase)}get mutateChance(){return["explore","ambush"].includes(this.phase)?0:.18}start(t){const e=this.game,i=e.level;this.phase=t.phase||"explore",this.ambushKills=0,this.ambushSpawned=0,this.spawnT=0,this.defendT=0;const n=i.shrines.find(l=>l.id===t.shrineId),s=n?n.pos:i.points.start;e.player.reset(s,Math.PI),e.alertAll=!1,e.flags.shotgun||e.pickups.spawn("item",i.points.shotgun.clone(),{id:"shotgun",flag:"shotgun"});const o={pendant:0,pocketwatch:0,wellring:0,brooch:0};for(const l of i.treasureSpots)!e.flags["t_"+l.id]&&l.id in o&&e.pickups.spawn("treasure",l.pos.clone(),{id:l.id,flag:"t_"+l.id});const r=[["ammo_hg",Te(2,0,60),10],["herb",Te(-14,0,22),1],["ammo_hg",Te(18,0,-2),10],["flash",Te(-18,0,-18),1],["herb",Te(28,0,-30),1],["ammo_sg",Te(-26,0,16),6],["shroom",Te(-30,0,-36),1],["ammo_hg",Te(6,0,-58),10],["herb",Te(-5,0,-62),1],["ammo_sg",Te(14,0,-64),4],["frag",Te(-14,0,-66),1],["egg",Te(26,0,30),1]];for(const[l,c,h]of r)e.pickups.spawn("item",c,{id:l,amount:h});if(e.pickups.spawn("money",Te(-20,0,46),{amount:800}),e.pickups.spawn("money",Te(40,0,-10),{amount:1200}),this.phase==="explore")[[-4,4],[5,3],[3,-5],[-6,-3],[0,7],[-3,34],[4,52],[14,-4],[-12,8]].forEach(([l,c])=>e.spawnEnemy("villager",Te(l,0,c),"tool")),e.spawnEnemy("villager",Te(10,0,12),"sickle"),this.setObj(),t.fresh?this.intro():e.hud.chapterCard(this.title,this.sub);else if(this.phase==="fuse"){e.flags.fuse||e.pickups.spawn("key",i.points.fuse.clone(),{id:"fuse",flag:"fuse"});for(let l=0;l<3;l++)e.spawnAtEdge("villager");this.setObj()}else if(this.phase==="generator"){for(let l=0;l<4;l++)e.spawnAtEdge("villager");this.setObj()}else this.phase==="escape"&&(i.gate.open=1,i.gate.apply(1),i.gate.collider.active=!1,this.setObj());e.audio.setMood(this.phase==="explore"?"calm":"tension")}setObj(){const t=this.game,e=t.level.points,i={explore:["沿着土路进村，调查失踪的勘测队。",e.square],ambush:["在广场上活下来：击倒被侵蚀的村民",null],fuse:["北门被锁住了。去东边谷仓找发电机保险丝。（广场西侧有提灯商人）",e.fuse],generator:["把保险丝装进北门旁的发电机。",e.generator],defend:["守住发电机，直到闸门马达预热完成。",e.generator],boss:["击倒「典狱者」。",null],escape:["穿过北门，前往山上的修道院。",e.exit]}[this.phase];t.setObjective(i[0],i[1])}intro(){const t=this.game;t.cine.play([{from:[38,16,62],to:[22,10,44],look:[0,1,10],lookTo:[0,1,0],dur:5,text:"深秋，北境山区。一支地质勘测队在名为「空洞教区」的山村失去联络，已经三天了。"},{from:[6,2.2,66],to:[2.5,1.8,72],look:[0,1.4,78],lookTo:[0,1.6,78],dur:4.5,text:"调查局派来的只有一个人。",onStart:()=>{t.player.pos.set(0,0,78),t.player.bodyYaw=Math.PI,t.player.model.rotation.y=0}},{from:[-2,1.8,74],to:[-1,1.7,70],look:[0,1.5,40],lookTo:[0,2,10],dur:4.5,speaker:"黑尔",text:"……没有狗叫，没有炊烟。这村子安静得不正常。"},{from:[10,6,22],to:[6,4,16],look:[0,1.5,0],dur:4.5,text:"广场上的篝火还烧着。火堆边站着的人，一动不动地望着火。"}],()=>{t.hud.chapterCard(this.title,this.sub)})}bossIntro(){const t=this.game,e=this.boss;t.cine.play([{from:[-10,2,-50],to:[-13,1.6,-55],look:[e.pos.x,2,e.pos.z],lookTo:[e.pos.x,2.6,e.pos.z],dur:3.2,text:"树林里传来铁链拖地的声音。",onStart:()=>t.audio.roar()},{from:[e.pos.x+2.5,1.2,e.pos.z+3.5],to:[e.pos.x+1.8,1.5,e.pos.z+2.6],look:[e.pos.x,3,e.pos.z],dur:2.8,text:"「典狱者」—— 村子的刽子手。",fov:40}],()=>{t.hud.boss(1,"THE WARDEN · 典狱者"),t.audio.setMood("boss")})}onEnemyAlert(){this.phase==="explore"&&this.triggerAmbush()}triggerAmbush(){const t=this.game;this.phase="ambush",t.alertAll=!0,t.audio.bell(),t.audio.setMood("combat"),t.toast("远处教堂的钟声响起……他们发现你了！",3.5),this.setObj()}onEnemyKilled(t){if(t.boss){this.onBossKilled();return}this.phase==="ambush"&&this.ambushKills++}onBossKilled(){const t=this.game,e=t.level;this.phase="escape",t.hud.boss(null),t.toast("典狱者倒下了。闸门正在开启！",4),e.gate.opening=!0,t.audio.gate(),t.audio.setMood("calm"),t.alertAll=!1,this.setObj(),t.pickups.spawn("treasure",this.boss.pos.clone().setY(.4),{id:"coins"}),t.pickups.spawn("money",this.boss.pos.clone().add(Te(1,0,0)),{amount:5e3}),t.flags.ch1boss=!0}interactions(){const t=this.game,e=t.level.points,i=[];return this.phase==="generator"&&t.keyItems.fuse&&i.push({pos:e.generator,r:3,label:"F · 安装保险丝",fn:()=>this.startDefend()}),i}startDefend(){const t=this.game;this.phase="defend",t.keyItems.fuse=!1,this.defendT=Um,t.audio.generator(),t.level.generator.lamp.material.emissiveIntensity=2,t.audio.setMood("combat"),t.toast("发电机启动 —— 闸门马达需要时间预热。守住！",4),t.alertAll=!0,this.setObj()}onPickupKey(t){if(t==="fuse"&&this.phase==="fuse"){this.phase="generator",this.game.toast("拿到保险丝。去北门旁的发电机。",3.5);for(let e=0;e<4;e++)this.game.spawnAtEdge("villager");this.setObj()}}update(t){const e=this.game,i=e.player,n=e.level.points;if(this.phase==="explore")i.pos.distanceTo(n.square)<24&&this.triggerAmbush();else if(this.phase==="ambush"){this.spawnT-=t;const s=12;this.spawnT<=0&&e.aliveCount()<7&&this.ambushSpawned<10&&(this.spawnT=2.2,e.spawnAtEdge("villager"),this.ambushSpawned++),e.hud.objective(`在广场上活下来：击倒被侵蚀的村民（${Math.min(this.ambushKills,s)}/${s}）`),this.ambushKills>=s&&(this.phase="fuse",e.alertAll=!1,e.audio.setMood("tension"),e.toast("北门由发电机驱动，保险丝不见了。",4),e.flags.fuse||e.pickups.spawn("key",n.fuse.clone(),{id:"fuse",flag:"fuse"}),this.setObj())}else this.phase==="fuse"||this.phase==="generator"?(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<4&&(this.spawnT=8,e.spawnAtEdge("villager"))):this.phase==="defend"?(this.defendT-=t,e.hud.timer(Math.max(0,this.defendT)),this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<9&&(this.spawnT=1.7,e.spawnAtEdge("villager",Math.random()<.15?"dynamite":null)),this.defendT<=0&&(this.phase="boss",e.hud.timer(null),this.boss=e.spawnEnemy("warden",n.bossSpawn.clone()),this.boss.alert=!0,this.boss.setState("chase"),this.setObj(),this.bossIntro())):this.phase==="boss"?(this.boss&&!this.boss.dead&&e.hud.boss(this.boss.hp/this.boss.maxHp),this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<3&&(this.spawnT=10,e.spawnAtEdge("villager"))):this.phase==="escape"&&i.pos.z<-91&&e.nextChapter()}}class Fm extends jl{constructor(t){super(t,4242),this.chapter=2,this.build()}build(){this.setupSky({bg:1185312,fog:1843241,density:.02,hemiSky:9082544,hemiGround:2760728,hemi:1.3,moon:1.4}),this.rain=!0;const t=this.rand,e=this.mats;this.addGroundPlane(260,e.ground,80,90),this.points={start:new E(0,0,62),gateIn:new E(0,0,36),courtyard:new E(0,0,14),crypt:new E(48,0,2),seal:new E(48,1.1,-1.5),chapelDoor:new E(0,0,-8),altar:new E(0,0,-40),bossSpawn:new E(0,0,-36),rearDoor:new E(0,0,-47),exit:new E(0,0,-72)};const i=new I(new Ye(50,50),e.flag.clone());i.material.map=e.flag.map.clone(),i.material.map.repeat.set(12,12),i.material.map.needsUpdate=!0,i.rotation.x=-Math.PI/2,i.position.set(0,.02,15),i.receiveShadow=!0,this.scene.add(i);const n=new I(new Ye(5,30),e.dirt);n.rotation.x=-Math.PI/2,n.position.set(0,.021,55),n.receiveShadow=!0,this.scene.add(n);const s=6,o=1,r=(v,y,x,P)=>{const A=Math.abs(x-v)||o,R=Math.abs(P-y)||o;this.addBox((v+x)/2,s/2,(y+P)/2,A,s,R,e.stone)};r(-25,40,-3.5,40),r(3.5,40,25,40),r(-25,-10,-25,40),r(25,18,25,40),r(25,-10,25,8);const l=new I(new ct(8,1.4,1.4),e.stone);l.position.set(0,s+.4,40),l.castShadow=!0,this.scene.add(l);const c=new I(new Fi(.6,.12,6,12),e.metal);c.position.set(0,s+1.6,40),this.scene.add(c);for(let v=-21;v<=21;v+=6)this.addColumn(v,36),this.addColumn(v,-6);for(let v=0;v<=30;v+=6)this.addColumn(-21,v),this.addColumn(21,v);const h=new vt;h.position.set(0,0,15);const d=new I(new Rt(3.2,3.4,.9,20),e.stone);d.position.y=.45,d.castShadow=!0,h.add(d);const u=new I(new Ni(2.9,20),new Pt({color:791576,roughness:.1,metalness:.4}));u.rotation.x=-Math.PI/2,u.position.y=.8,h.add(u);const f=new I(new Rt(.6,.8,2,8),e.stone);f.position.y=1.5,h.add(f);const g=new I(new ge(.8,2.6,8),e.stone);g.position.y=3.8,h.add(g);const _=new I(new Ee(.4,8,6),e.stone);_.position.y=5.2,h.add(_);const m=new I(new ge(.35,.5,8,1,!0),e.metal);m.position.set(.6,4.2,.4),h.add(m),this.scene.add(h),this.rayTargets.push(d,g),this.circles.push({x:0,z:15,r:3.6}),[[-12,30,1],[12,30,0],[-12,2,0],[12,2,1]].forEach(([v,y,x])=>this.addBrazier(v,y,!!x)),[[-17,22],[16,24],[-8,6],[9,33],[-18,6],[18,10]].forEach(([v,y])=>this.addCrateStack(v,y)),[[-6,26],[7,8],[-15,14],[15,18]].forEach(([v,y])=>this.addBarrel(v,y,!0)),this.buildChapel(),this.buildGraveyard();for(let v=0;v<220;v++){const y=t()*Math.PI*2,x=50+t()*80,P=Math.sin(y)*x,A=Math.cos(y)*x+5;P>-30&&P<64&&A>-52&&A<44||Math.abs(P)<6&&A>40||Math.abs(P)<6&&A<-46||this.addTree(P,A,.8+t()*.9,!1)}for(let v=0;v<60;v++){const y=-36+t()*104,x=t()<.5?70+t()*6:-78-t()*4;Math.abs(y)<5||this.addRock(y,x,1+t()*2)}const p=new ae({color:790292,fog:!1});for(let v=0;v<16;v++){const y=v/16*Math.PI*2,x=new I(new ge(30+t()*30,40+t()*40,5),p);x.position.set(Math.sin(y)*190,0,Math.cos(y)*190),this.scene.add(x)}[[-4,52,1],[4,46,0],[-4,66,0]].forEach(([v,y,x])=>this.addTorch(v,y,2.6,!!x)),this.addShrine(-6,58,Math.PI/2,"a_start"),this.addTraderStall(7,54,-Math.PI/2,"a_trader"),this.addShrine(18,-4,-Math.PI/2,"a_mid"),this.addTreasure(-20.5,.4,30,"chalice"),this.addTreasure(56,.5,26,"rosary"),this.addTreasure(0,1,-43,"reliquary"),this.spawnPoints=[[-20,34],[20,34],[-20,-2],[20,-2],[0,38],[22,13],[-22,15]].map(([v,y])=>new E(v,0,y)),this.graveSpawns=[[40,30],[58,28],[36,-6],[58,-6],[46,14]].map(([v,y])=>new E(v,0,y)),this.chapelSpawns=[[-11,-14],[11,-14],[-11,-40],[11,-40]].map(([v,y])=>new E(v,0,y)),this.finalize()}addColumn(t,e){const i=new I(new Rt(.42,.5,5,10),this.mats.stone);i.position.set(t,2.5,e),i.castShadow=i.receiveShadow=!0;const n=new I(new ct(1.2,.4,1.2),this.mats.stone);n.position.set(t,5.2,e),n.castShadow=!0,this.scene.add(i,n),this.rayTargets.push(i),this.circles.push({x:t,z:e,r:.6})}addBrazier(t,e,i=!0){const n=new I(new Rt(.55,.3,.6,8),this.mats.metal);n.position.set(t,1.3,e);const s=new I(new Rt(.08,.12,1.1,6),this.mats.metal);s.position.set(t,.55,e),this.scene.add(n,s),this.rayTargets.push(n);const o=new ae({color:16744496,transparent:!0,blending:$e,depthWrite:!1});for(let r=0;r<3;r++){const l=new I(new ge(.22,.8,6),o);l.position.set(t+(r-1)*.15,1.9,e),this.scene.add(l),this.flames.push(l)}i&&this.addFlickerLight(t,2.4,e,16747066,2.6,16,!1),this.circles.push({x:t,z:e,r:.6})}buildChapel(){const t=this.mats,e=11,i=(f,g,_,m)=>{const p=Math.abs(_-f)||1.2,v=Math.abs(m-g)||1.2;this.addBox((f+_)/2,e/2,(g+m)/2,p,e,v,t.stone)};i(-14,-10,-3,-10),i(3,-10,14,-10),i(-14,-46,-3,-46),i(3,-46,14,-46),i(-14,-46,-14,-10),i(14,-46,14,-10),this.addBox(-19.5,3,-10,11,6,1,t.stone),this.addBox(19.5,3,-10,11,6,1,t.stone);const n=new I(new ct(30,6,1.4),t.stone);n.position.set(0,e+3,-10),n.castShadow=!0,this.scene.add(n);const s=new I(new ct(6,26,6),t.stone);s.position.set(0,13,-49.5),s.castShadow=!0,this.scene.add(s),this.addBoxCollider(-3,3,-52.5,-46.6);const o=new I(new ge(4.4,10,4),t.roof);o.position.set(0,31,-49.5),o.rotation.y=Math.PI/4,this.scene.add(o);const r=new I(new ct(17,.4,38),t.roof);r.position.set(-7,e+3.5,-28),r.rotation.z=.45,r.castShadow=!0;const l=r.clone();l.position.x=7,l.rotation.z=-.45,this.scene.add(r,l);for(let f=-16;f>=-40;f-=8)for(const g of[-13.35,13.35]){const _=new I(new ct(.1,4,1.6),t.glass);_.position.set(g,6.5,f),this.scene.add(_)}const c=new I(new Ni(2.2,16),new ae({color:10103595}));c.position.set(0,8.5,-45.3),this.scene.add(c);for(let f=-16;f>=-40;f-=8)for(const g of[-7,7]){const _=new I(new Rt(.7,.8,e,10),t.stone);_.position.set(g,e/2,f),_.castShadow=!0,this.scene.add(_),this.rayTargets.push(_),this.circles.push({x:g,z:f,r:.95})}for(let f=-16;f>=-32;f-=4)for(const g of[-10.5,10.5])this.addBox(g,.45,f,4,.9,.8,t.wood);this.addBox(0,.6,-42.5,5,1.2,1.6,t.stone);const h=new I(new ct(5.1,.05,1.7),t.cloth);h.position.set(0,1.23,-42.5),this.scene.add(h);for(let f=-2;f<=2;f++){const g=new I(new Rt(.05,.05,.4,6),t.candle);g.position.set(f*.9,1.45,-42.2),this.scene.add(g)}[[-8,-18],[8,-30],[0,-41]].forEach(([f,g])=>this.addFlickerLight(f,5,g,16756848,4,24,!1)),this.addFlickerLight(0,9,-26,16752736,3,30,!0);const d=new I(new Ye(28,36),t.flag);d.rotation.x=-Math.PI/2,d.position.set(0,.03,-28),d.receiveShadow=!0,this.scene.add(d);const u=new I(new Ye(3,30),t.cloth);u.rotation.x=-Math.PI/2,u.position.set(0,.04,-27),this.scene.add(u),this.chapelDoor=this.makeDoor(0,-10,6,7),this.rearDoor=this.makeDoor(0,-46,6,7)}makeDoor(t,e,i,n){const s=new vt;s.position.set(t,0,e),s.userData.dynamic=!0;const o=new I(new ct(i/2,n,.35),this.mats.wood);o.position.set(-i/4,n/2,0),o.castShadow=!0;const r=o.clone();r.position.x=i/4;const l=new vt;l.position.x=-i/2,o.position.x=i/4,l.add(o);const c=new vt;c.position.x=i/2,r.position.x=-i/4,c.add(r);for(const d of[o,r]){for(const u of[1.5,4.5]){const f=new I(new ct(i/2,.15,.4),this.mats.metal);f.position.y=u-n/2,d.add(f)}this.rayTargets.push(d)}s.add(l,c),this.scene.add(s);const h={group:s,collider:this.addBoxCollider(t-i/2,t+i/2,e-.4,e+.4),open:0,opening:!1,speed:.8,apply:d=>{l.rotation.y=-d*1.6,c.rotation.y=d*1.6}};return this.doors.push(h),h}buildGraveyard(){const t=this.mats,e=(c,h,d,u)=>{const f=Math.abs(d-c)||.5,g=Math.abs(u-h)||.5;this.addBox((c+d)/2,.6,(h+u)/2,f,1.2,g,t.stone)};e(62,-12,62,36),e(26,-12,62,-12),e(26,36,62,36);for(let c=32;c<=58;c+=4)for(let h=-6;h<=32;h+=5){if(Math.abs(h-2)<5&&c>42&&c<55||Math.abs(h-13)<3||this.rand()<.3)continue;const d=new I(new ct(.8,1+this.rand()*.5,.2),t.stone);if(d.position.set(c+(this.rand()-.5),.5,h),d.rotation.set((this.rand()-.5)*.2,(this.rand()-.5)*.3,(this.rand()-.5)*.2),d.castShadow=!0,this.scene.add(d),this.rayTargets.push(d),this.circles.push({x:d.position.x,z:h,r:.45}),this.rand()<.3){const u=new I(new ct(.9,.25,1.8),t.dirt);u.position.set(d.position.x,.12,h+1.1),this.scene.add(u)}}[[30,28],[60,6],[34,-9]].forEach(([c,h])=>this.addTree(c,h,1.2,!0));const i=48,n=2,s=4.5;this.addBox(i,s/2,n-5,10,s,.8,t.stone),this.addBox(i,s/2,n+5,10,s,.8,t.stone),this.addBox(i+5,s/2,n,.8,s,10,t.stone),this.addBox(i-5,s/2,n-3.4,.8,s,3.2,t.stone),this.addBox(i-5,s/2,n+3.4,.8,s,3.2,t.stone);const o=new I(new ct(11,.6,11),t.stone);o.position.set(i,s+.3,n),o.castShadow=!0,this.scene.add(o);const r=new I(new ge(7,2,4),t.stone);r.position.set(i,s+1.6,n),r.rotation.y=Math.PI/4,this.scene.add(r);const l=this.addBox(i,.5,n-3.5,1,1,1,t.stone);l.position.z=n-3.5,this.points.seal.set(i,1.2,n-3.5),this.addBox(i+2,.5,n+2,2.4,1,1.1,t.stone),this.addBox(i-1.5,.5,n+2.8,2.4,1,1.1,t.stone),this.addFlickerLight(i,3,n,8429823,1.2,10,!1),this.addTorch(i-6.5,n-2.2,2.6,!0),this.addTorch(i-6.5,n+2.2,2.6,!1);for(let c=0;c<3;c++)this.addCrate(56-c*1.1,30)}clampBounds(t){const e=this.rearDoor&&this.rearDoor.open>.6;t.x=Math.max(-34,Math.min(66,t.x)),t.z=Math.min(70,t.z);const i=e&&Math.abs(t.x)<6?-80:-48;t.z<i&&(t.z=i)}isIndoors(t){return t.x>-14&&t.x<14&&t.z<-10&&t.z>-46}}const sl=new E;class Om{constructor(t,e){this.game=t,this.boss=!0,this.type="bellwether",this.pos=e.clone(),this.vel=new E,this.yaw=0,this.radius=1.6,this.maxHp=160*t.difficulty.hpMult,this.hp=this.maxHp,this.state="idle",this.stateT=0,this.dead=!1,this.removeT=0,this.alert=!0,this.hitFlash=0,this.attackCd=2,this.summonCd=14,this.spikeCd=8,this.phase2=!1,this.headless=!1,this.hitboxes=[],this.telegraphs=[],this.build()}build(){const t=new vt,e=Ut(2762274),i=Ut(10127992),n=new Pt({color:8018474,metalness:.85,roughness:.35}),s=(m,p)=>(m.userData.owner=this,m.userData.zone=p,this.hitboxes.push(m),m);this.mats=[e,i,n];const o=new I(new Rt(.8,1.6,3.2,10),e);o.position.y=1.6,o.castShadow=!0,t.add(s(o,"body")),this.bell=new vt,this.bell.position.y=3.2,t.add(this.bell);const r=new I(new Rt(.75,1.35,2.2,14,1,!0),n);r.material.side=Oe,r.position.y=1.1,r.castShadow=!0,this.bell.add(s(r,"armor"));const l=new I(new Ee(.78,12,6,0,Math.PI*2,0,Math.PI/2),n);l.position.y=2.2,this.bell.add(s(l,"armor"));const c=new Pt({color:16765088,emissive:16726544,emissiveIntensity:1.4,roughness:.3});this.heart=new I(new Ee(.42,14,10),c),this.heart.position.set(0,.95,.35),this.heart.userData.keepEmissive=!0,this.bell.add(s(this.heart,"core")),this.heartLight=new Jn(16732192,2.5,10,1.6),this.heartLight.position.set(0,1,1),this.bell.add(this.heartLight),this.shutters=[];for(const m of[-1,1]){const p=new vt;p.position.set(m*.55,1,.95);const v=new I(new ct(.6,1.4,.08),n);v.position.x=-m*.3,p.add(s(v,"armor")),this.bell.add(p),this.shutters.push({pivot:p,side:m})}const h=new I(new Rt(.15,.2,.6,8),i);h.position.y=2.9,this.bell.add(h),this.head=new vt,this.head.position.y=3.35,this.bell.add(this.head);const d=St(.5,.62,.5,i);this.head.add(s(d,"head"));const u=St(.64,.7,.62,e);u.position.set(0,.08,-.06),this.head.add(u);const f=new ae({color:16756800});[-.11,.11].forEach(m=>{const p=new I(new ct(.08,.04,.02),f);p.position.set(m,.05,.26),this.head.add(p)});const g=St(.2,.06,.02,Ut(1048576));g.position.set(0,-.15,.26),this.head.add(g),this.arms=[];const _=new Pt({color:12363918,roughness:.6,emissive:2099716});for(const m of[-1,1]){const p=new vt;p.position.set(m*1.1,2.2,0),this.bell.add(p);const v=[];let y=p;for(let x=0;x<12;x++){const P=new vt;P.position.y=x===0?0:-.42;const A=new I(new ct(.22-x*.012,.44,.12),_);A.position.y=-.21,A.castShadow=!0,P.add(A),x>6&&s(A,"body"),y.add(P),y=P,v.push(P)}this.arms.push({root:p,segs:v,side:m})}t.position.copy(this.pos),this.model=t,this.game.level.scene.add(t),this.heartOpen=1}setState(t){this.state=t,this.stateT=0}takeHit(t,e,i){if(this.dead)return!1;const n=this.game;let s=.2;return e==="core"?s=this.heartOpen>.5?3:0:e==="head"?s=.7:e==="armor"&&(s=0,n.effects.sparks(this.heart.getWorldPosition(sl).add(new E((Math.random()-.5)*1.5,Math.random()-.5,1))),n.audio.bellHit()),s===0?!1:(this.hp-=t*s,this.hitFlash=.12,e==="core"&&t*s>=6&&this.state!=="stagger"&&(this.setState("stagger"),n.audio.roar()),!this.phase2&&this.hp<this.maxHp*.5&&(this.phase2=!0,n.toast("钟鸣者的钟壳裂开了！",2.5),n.audio.bell(),this.summonCd=2),this.hp<=0?(this.die(),!0):!1)}knock(t,e){return this.takeHit(e,"body",t)}stunFlash(){this.dead||(this.setState("stagger"),this.heartOpen=1)}die(){this.dead=!0,this.setState("dead"),this.clearTelegraphs(),this.game.audio.roar(),this.game.audio.bell()}clearTelegraphs(){for(const t of this.telegraphs)this.game.level.scene.remove(t.mesh);this.telegraphs=[]}spawnSpikes(t){const e=this.game.player.pos;for(let i=0;i<t;i++){const n=i===0?e.clone():e.clone().add(new E((Math.random()-.5)*9,0,(Math.random()-.5)*9)),s=new I(new Ws(1,1.25,24),new ae({color:16722448,transparent:!0,opacity:.7,side:Oe,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(n.x,.06,n.z),this.game.level.scene.add(s),this.telegraphs.push({mesh:s,pos:n,t:0,fire:1.1+i*.12,done:!1})}}update(t){const e=this.game,i=e.player;if(this.stateT+=t,this.hitFlash>0){this.hitFlash-=t;const d=this.hitFlash>0;this.mats[0].emissive.setHex(d?4456448:0),this.mats[1].emissive.setHex(d?4456448:0)}for(let d=this.telegraphs.length-1;d>=0;d--){const u=this.telegraphs[d];u.t+=t,u.mesh.material.opacity=.4+.4*Math.sin(u.t*20),!u.done&&u.t>u.fire&&(u.done=!0,e.effects.burst(u.pos.clone().setY(.2),14207152,18,7,.6,12,2),e.effects.spike(u.pos),e.audio.squelch(),i.pos.distanceTo(u.pos)<1.3&&i.damage(26,this)),u.t>u.fire+.6&&(e.level.scene.remove(u.mesh),this.telegraphs.splice(d,1))}if(this.dead){this.removeT+=t;const d=Math.min(1,this.stateT/2.5);this.model.rotation.x=-d*.4,this.model.position.y=-d*1.5,this.bell.rotation.z=Math.sin(this.stateT*8)*.1*(1-d),this.heartLight.intensity=2.5*(1-d);return}const n=sl.set(i.pos.x-this.pos.x,0,i.pos.z-this.pos.z),s=n.length(),o=Math.atan2(n.x,n.z);let r=0;const l=this.state;this.attackCd-=t,this.summonCd-=t,this.spikeCd-=t;let c=l==="sweep"&&this.stateT>.5||l==="stagger"||l==="summon"||this.phase2&&Math.sin(performance.now()*.0012)>.2?1:0;l==="intro"&&(c=0),this.heartOpen+=(c-this.heartOpen)*Math.min(1,t*4);for(const d of this.shutters)d.pivot.rotation.y=d.side*this.heartOpen*1.4;if(this.heartLight.intensity=.6+this.heartOpen*2.2,l==="idle"||l==="stalk")r=s>5?this.phase2?2:1.5:0,this.attackCd<=0&&s<7.5?(this.setState("sweep"),e.startQTE("下蹲闪避！",.8,()=>i.dodge(Math.random()<.5?-1:1),null,this)):this.spikeCd<=0?this.setState("spikes"):this.summonCd<=0?this.setState("summon"):this.state==="idle"&&this.setState("stalk");else if(l==="sweep"){if(this.stateT>.9&&!this.swept){this.swept=!0,e.audio.whoosh();const d=new E(Math.sin(this.yaw),0,Math.cos(this.yaw));s<8&&d.dot(n.clone().normalize())>-.1&&i.damage(34,this)}this.stateT>1.8&&(this.swept=!1,this.attackCd=this.phase2?2.2:3.2,this.setState("stalk"))}else l==="spikes"?(this.stateT>.5&&!this.spiked&&(this.spiked=!0,this.spawnSpikes(this.phase2?6:3),e.audio.bell()),this.stateT>1.6&&(this.spiked=!1,this.spikeCd=this.phase2?6:9,this.setState("stalk"))):l==="summon"?(this.stateT>.8&&!this.summoned&&(this.summoned=!0,e.chapter.summonFollowers(this.phase2?3:2),e.audio.bell()),this.stateT>2.4&&(this.summoned=!1,this.summonCd=this.phase2?18:24,this.setState("stalk"))):l==="stagger"?this.stateT>3&&(this.setState("stalk"),this.attackCd=1.5):l==="intro"&&this.stateT>3&&this.setState("stalk");if(l!=="stagger"&&l!=="intro"){const d=Math.atan2(Math.sin(o-this.yaw),Math.cos(o-this.yaw));this.yaw+=d*Math.min(1,t*1.8)}const h=new E(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.vel.lerp(h.multiplyScalar(r),Math.min(1,t*3)),this.pos.addScaledVector(this.vel,t),e.level.collide(this.pos,this.radius),s<this.radius+i.radius&&s>1e-4){const d=this.radius+i.radius-s;i.pos.x+=n.x/s*d,i.pos.z+=n.z/s*d}this.animate(t),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw}animate(t){const e=this.state,i=this.stateT,n=performance.now()*.001;this.bell.rotation.x=e==="stagger"?-.25+Math.sin(i*6)*.05:Math.sin(n*1.3)*.04,this.bell.rotation.z=Math.sin(n*.9)*.05,this.head.rotation.x=e==="stagger"?.4:Math.sin(n)*.1;for(const s of this.arms)s.segs.forEach((o,r)=>{let l=Math.sin(n*2+r*.4+s.side)*.12,c=s.side*(.08+Math.sin(n*1.5+r*.5)*.06);if(e==="sweep")if(i<.9)l=-.18*Math.min(1,i/.9)*(r<3?3:1),c=s.side*.3;else{const h=Math.min(1,(i-.9)/.25);l=.28*h,c=-s.side*.35*h}else e==="spikes"?(l=.25,c=s.side*.05):e==="summon"&&(l=-.15,c=s.side*.25);o.rotation.x+=(l-o.rotation.x)*Math.min(1,t*10),o.rotation.z+=(c-o.rotation.z)*Math.min(1,t*10)})}dispose(){this.clearTelegraphs(),this.game.level.scene.remove(this.model)}}const xe=(a,t,e)=>new E(a,t,e);class km{constructor(t){this.game=t,this.num=2,this.title="第二章 · 低钟修道院",this.sub="CHAPTER 2 · ABBEY OF LOW BELLS"}createLevel(t){return new Fm(t)}canSave(){return["arrive","crypt","chapel","finale"].includes(this.phase)}get mutateChance(){return this.phase==="arrive"?0:.3}start(t){const e=this.game,i=e.level;this.phase=t.phase||"arrive",this.kills=0,this.spawned=0,this.spawnT=0;const n=i.shrines.find(o=>o.id===t.shrineId);e.player.reset(n?n.pos:i.points.start,Math.PI),e.alertAll=!1;for(const o of i.treasureSpots)e.flags["t_"+o.id]||e.pickups.spawn("treasure",o.pos.clone(),{id:o.id,flag:"t_"+o.id});const s=[["ammo_hg",xe(-3,0,48),12],["herb",xe(-18,0,30),1],["ammo_sg",xe(18,0,28),6],["ammo_rf",xe(-18,0,4),5],["shroom",xe(20,0,4),1],["flash",xe(52,0,30),1],["ammo_hg",xe(36,0,20),12],["herb",xe(58,0,-8),1],["ammo_mg",xe(44,0,8),4],["frag",xe(-10,0,-40),1],["ammo_sg",xe(10,0,-40),6],["herb",xe(-10,0,-20),1]];for(const[o,r,l]of s)e.pickups.spawn("item",r,{id:o,amount:l});if(e.pickups.spawn("money",xe(-22,0,20),{amount:1500}),e.pickups.spawn("money",xe(40,0,-8),{amount:2e3}),this.phase==="arrive")[[-8,24],[8,20],[0,28],[-14,10],[14,12],[6,4]].forEach(([o,r],l)=>e.spawnEnemy("cultist",xe(o,0,r),l%3===0?"shield":"flail")),e.spawnEnemy("cultist",xe(-18,0,30),"crossbow"),e.spawnEnemy("cultist",xe(18,0,32),"crossbow"),this.intro(t.fresh);else if(this.phase==="crypt"){e.flags.seal||e.pickups.spawn("key",i.points.seal.clone(),{id:"seal",flag:"seal"});for(let o=0;o<3;o++)e.spawnEnemy("cultist",i.graveSpawns[o].clone())}else if(this.phase==="chapel")for(let o=0;o<3;o++)e.spawnEnemy("cultist",i.spawnPoints[o].clone());else this.phase==="finale"&&(i.chapelDoor.open=1,i.chapelDoor.apply(1),i.chapelDoor.collider.active=!1,i.rearDoor.open=1,i.rearDoor.apply(1),i.rearDoor.collider.active=!1);this.phase!=="arrive"&&e.hud.chapterCard(this.title,this.sub),this.setObj(),e.audio.setMood(this.phase==="finale"?"calm":"tension")}setObj(){const t=this.game,e=t.level.points,i={arrive:["进入修道院的回廊庭院。（门口有提灯商人和灯龛）",e.gateIn],courtyard:["肃清庭院里的低钟会信徒",null],crypt:["礼拜堂的门被封住了。去东侧墓园的地下墓室找「钟楼印章」。",e.crypt],chapel:["用钟楼印章打开礼拜堂大门。",e.chapelDoor],boss:["击败「钟鸣者」—— 只有打开的钟壳里露出的心脏才是弱点。",null],finale:["从礼拜堂后门离开，沿山路逃离。",e.exit]}[this.phase];t.setObjective(i[0],i[1])}intro(t){const e=this.game,i=[{from:[0,25,110],to:[0,16,80],look:[0,6,0],dur:4.5,text:"翻过山脊，钟声的来源出现在雨幕里 —— 低钟修道院。"},{from:[8,3,48],to:[4,2.2,44],look:[0,2,20],lookTo:[0,3,10],dur:4,speaker:"黑尔",text:"勘测队的车辙一直延伸到这里。他们进去了……然后呢？"}];if(!t){e.hud.chapterCard(this.title,this.sub);return}e.cine.play(i,()=>e.hud.chapterCard(this.title,this.sub))}bossIntro(){const t=this.game;t.cine.play([{from:[0,2,-14],to:[0,3,-20],look:[0,4,-36],lookTo:[0,6,-36],dur:3.5,text:"礼拜堂深处，有什么东西随着钟声一起呼吸。",onStart:()=>t.audio.bell()},{from:[3,3,-30],to:[2,5,-31],look:[0,6,-36],lookTo:[0,7.5,-36],dur:3.5,text:"「钟鸣者」—— 修道院长与寄生体的结合。",fov:40,onStart:()=>t.audio.roar()},{from:[0,2,-14],to:[0,2,-14],look:[0,5,-36],dur:1.6,speaker:"黑尔",text:"钟壳里有光……那就是它的心脏。"}],()=>{t.hud.boss(1,"THE BELLWETHER · 钟鸣者"),t.audio.setMood("boss"),this.boss.setState("stalk")})}ending(){const t=this.game;t.audio.setMood("safe"),t.cine.play([{from:[0,3,-60],to:[0,6,-80],look:[0,1.5,-72],lookTo:[0,4,-110],dur:5,text:"雨停了。山路尽头，天边泛起了灰白。"},{from:[-3,1.8,-70],to:[-2,1.7,-74],look:[0,1.6,-78],dur:4.5,speaker:"黑尔",text:"勘测队没能等到我。但钟声，终于停了。"},{from:[20,30,-40],to:[40,50,-10],look:[0,0,-30],dur:5,text:"—— 空洞教区事件调查报告，第一卷，完。"}],()=>t.victory())}summonFollowers(t){const e=this.game,i=e.level;for(let n=0;n<t;n++){const s=i.chapelSpawns[Math.floor(Math.random()*i.chapelSpawns.length)],o=e.spawnEnemy("cultist",s.clone().add(xe((Math.random()-.5)*2,0,(Math.random()-.5)*2)),Math.random()<.3?"crossbow":"flail");o.alert=!0,o.setState("chase")}}onEnemyAlert(){this.phase==="arrive"&&this.startCourtyard()}startCourtyard(){const t=this.game;this.phase="courtyard",t.alertAll=!0,t.audio.bell(),t.audio.setMood("combat"),t.toast("铜铃声四起 —— 低钟会发现了你！",3),this.setObj()}onEnemyKilled(t){if(t===this.boss){this.onBossKilled();return}this.phase==="courtyard"&&this.kills++}onPickupKey(t){const e=this.game,i=e.level;t==="seal"&&(this.phase="chapel",e.toast("拿到钟楼印章……身后的墓穴传来了动静！",3.5),e.audio.setMood("combat"),i.graveSpawns.forEach((n,s)=>{const o=e.spawnEnemy(s<3?"mutant":"cultist",n.clone());o.alert=!0,o.setState(s<3?"rise":"chase")}),this.setObj())}interactions(){const t=this.game,e=t.level.points,i=[];return this.phase==="chapel"&&t.keyItems.seal&&i.push({pos:e.chapelDoor.clone().setZ(-7.5),r:3,label:"F · 使用钟楼印章",fn:()=>this.openChapel()}),this.phase==="finale_door"&&i.push({pos:e.rearDoor.clone().setZ(-44),r:3,label:"F · 打开后门",fn:()=>this.openRear()}),i}openChapel(){const t=this.game,e=t.level;t.keyItems.seal=!1,e.chapelDoor.opening=!0,t.audio.door(),this.phase="boss",t.alertAll=!1;for(const i of t.enemies)!i.dead&&i.type!=="bellwether"&&(i.hp=0,i.die(null,!1));this.boss=new Om(t,e.points.bossSpawn.clone()),this.boss.setState("intro"),this.boss.yaw=0,t.enemies.push(this.boss),this.lockIn=!0,this.setObj(),setTimeout(()=>this.bossIntro(),900)}onBossKilled(){const t=this.game;t.hud.boss(null),t.audio.setMood("calm"),t.toast("钟鸣者沉入了地面。后门的锁链断开了。",4),this.phase="finale_door",t.pickups.spawn("money",this.boss.pos.clone().setY(.4).add(xe(0,0,3)),{amount:1e4});for(const e of t.enemies)!e.dead&&e!==this.boss&&e.die(null,!1);t.setObjective("打开礼拜堂后门。",t.level.points.rearDoor)}openRear(){const t=this.game;t.level.rearDoor.opening=!0,t.audio.door(),this.phase="finale",this.setObj()}update(t){const e=this.game,i=e.player;e.level.points;const n=e.level;if(this.phase==="arrive")i.pos.z<38&&Math.abs(i.pos.x)<24&&this.startCourtyard();else if(this.phase==="courtyard"){if(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<7&&this.spawned<9){this.spawnT=2.6,this.spawned++;const o=Math.random();e.spawnAtEdge(o<.5?"cultist":"villager",o<.2?"shield":o<.35?"crossbow":o>.85?"dynamite":null)}e.hud.objective(`肃清庭院里的低钟会信徒（${Math.min(this.kills,14)}/14）`),this.kills>=14&&(this.phase="crypt",e.alertAll=!1,e.audio.setMood("tension"),e.toast("礼拜堂大门上刻着三口钟的凹槽……需要一枚印章。",4),e.flags.seal||e.pickups.spawn("key",n.points.seal.clone(),{id:"seal",flag:"seal"}),this.setObj())}else this.phase==="crypt"||this.phase==="chapel"?(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<4&&(this.spawnT=9,e.spawnAtEdge(Math.random()<.6?"cultist":"villager"))):this.phase==="boss"?(this.boss&&!this.boss.dead&&e.hud.boss(this.boss.hp/this.boss.maxHp),this.lockIn&&i.pos.z<-14&&n.chapelDoor.open>=1&&(this.lockIn=!1,n.chapelDoor.opening=!1,n.chapelDoor.open=0,n.chapelDoor.apply(0),n.chapelDoor.collider.active=!0,e.audio.door())):this.phase==="finale"&&i.pos.z<-70&&!this.ended&&(this.ended=!0,this.ending())}}const al="hollow-parish-settings-v2",Es="hollow-parish-save-v2",rl={sens:1,volume:.7,music:.5,invertY:!1,quality:"high",difficulty:"normal"},Ra={load(){try{return{...rl,...JSON.parse(localStorage.getItem(al)||"{}")}}catch{return{...rl}}},save(a){try{localStorage.setItem(al,JSON.stringify(a))}catch{}}},Pi={exists(){try{return!!localStorage.getItem(Es)}catch{return!1}},load(){try{return JSON.parse(localStorage.getItem(Es))}catch{return null}},save(a){try{localStorage.setItem(Es,JSON.stringify(a))}catch{}},clear(){try{localStorage.removeItem(Es)}catch{}}},ue=a=>document.getElementById(a),vn={easy:{name:"简单",dmgTaken:.6,hpMult:.8},normal:{name:"普通",dmgTaken:1,hpMult:1},pro:{name:"专家",dmgTaken:1.6,hpMult:1.3}},Bm={1:Nm,2:km};class zm{constructor(t){this.settings=Ra.load(),this.renderer=new qp({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(innerWidth,innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ll,this.renderer.toneMapping=_r,this.renderer.toneMappingExposure=1.6,this.renderer.outputColorSpace=Ne,t.appendChild(this.renderer.domElement),this.world=new Yp,this.camera=new Ge(70,innerWidth/innerHeight,.05,420),this.postfx=new bm(this.renderer,this.world,this.camera),this.applyQuality(),this.input=new em(this.renderer.domElement),this.audio=new im,this.hud=new Em,this.cine=new um(this),this.effects=new hm(this.world),this.pickups=new dm(this),this.player=new sm(this),this.player.attach(this.world),this.weapons=new lm(this),this.weapons.attach(this.world),this.weather=new fm(this.world,this.audio),this.caseUI=new Am(this),this.shopUI=new Rm(this),this.inv=new Ta,this.enemies=[],this.projectiles=[],this.traders=[],this.level=null,this.chapter=null,this.state="title",this.clock=new Wl,this.everLocked=!1,this.timeScale=1,this.difficulty=vn[this.settings.difficulty]||vn.normal,this.resetProgress(),addEventListener("resize",()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.postfx.setSize(innerWidth,innerHeight)}),this.input.onLockChange=e=>{e&&(this.everLocked=!0),!e&&(this.state==="playing"||this.state==="cutscene")&&this.everLocked&&!this.suppressPause&&this.pause(),this.suppressPause=!1},addEventListener("keydown",e=>{e.code==="Tab"&&(e.preventDefault(),this.state==="playing"?this.openCase():this.state==="case"&&this.closeCase()),e.code==="Escape"&&(this.state==="case"?this.closeCase():this.state==="shop"&&this.closeShop()),(e.code==="Space"||e.code==="Enter")&&this.state==="cutscene"&&this.cine.skip()}),this.bindMenus(),this.renderer.domElement.addEventListener("click",()=>{(this.state==="playing"||this.state==="cutscene")&&!this.input.locked&&this.input.lock()}),this.loadChapter(1,{phase:"explore",fresh:!1,backdrop:!0}),this.state="title",ue("loading").classList.add("hidden"),ue("btn-continue").classList.toggle("hidden",!Pi.exists()),this.loop()}bindMenus(){ue("btn-start").onclick=()=>this.newGame(),ue("btn-continue").onclick=()=>this.continueGame(),ue("btn-resume").onclick=()=>this.resume(),ue("btn-retry").onclick=()=>this.continueGame(),ue("btn-title").onclick=()=>location.reload(),ue("btn-title2").onclick=()=>location.reload(),ue("btn-again").onclick=()=>{Pi.clear(),location.reload()},document.querySelectorAll(".btn-settings").forEach(i=>i.onclick=()=>this.openSettings()),ue("btn-settings-close").onclick=()=>this.closeSettings();const t=this.settings,e=(i,n,s=Number)=>{const o=ue(i);o.type==="checkbox"?o.checked=!!t[n]:o.value=t[n],o.oninput=()=>{t[n]=o.type==="checkbox"?o.checked:s(o.value),this.applySettings()}};e("set-sens","sens"),e("set-vol","volume"),e("set-music","music"),e("set-invert","invertY"),e("set-quality","quality",String),e("set-diff","difficulty",String)}openSettings(){ue("settings").classList.remove("hidden")}closeSettings(){ue("settings").classList.add("hidden"),Ra.save(this.settings)}applySettings(){this.audio.setVolume(this.settings.volume),this.audio.setMusicVolume(this.settings.music),this.applyQuality(),Ra.save(this.settings)}applyQuality(){const t=this.settings.quality;this.renderer.setPixelRatio(t==="low"?Math.min(devicePixelRatio,.85):Math.min(devicePixelRatio,t==="high"?1.5:1.15)),this.renderer.shadowMap.enabled=t!=="low",this.postfx.setQuality(t),this.postfx.setSize(innerWidth,innerHeight)}resetProgress(){this.inv=new Ta("case_m"),this.inv.add("handgun",1),this.inv.add("ammo_hg",30),this.inv.add("herb",1),this.inv.add("flash",1),this.money=0,this.keyItems={},this.treasures=[],this.flags={},this.stats={kills:0,headshots:0,deaths:0,time:0,shots:0,hits:0},this.grenadeId="flash",this.player.maxHealth=100,this.weapons.currentItem=null,this.weapons.equip(this.inv.weapons()[0])}newGame(){this.audio.init(),this.applySettings(),this.difficulty=vn[this.settings.difficulty]||vn.normal,Pi.clear(),this.resetProgress(),this.hideScreens(),this.loadChapter(1,{phase:"explore",fresh:!0}),this.autosave(),this.state=this.cine.active?"cutscene":"playing",this.hud.show(!0),this.input.lock()}continueGame(){const t=Pi.load();if(!t){this.newGame();return}this.audio.init(),this.applySettings(),this.hideScreens(),this.applySave(t),this.state="playing",this.hud.show(!0),this.input.lock()}hideScreens(){["title","gameover","victory","pause","settings"].forEach(t=>ue(t).classList.add("hidden"))}pause(){this.state="paused",ue("pause").classList.remove("hidden"),this.updatePauseStats()}resume(){ue("pause").classList.add("hidden"),ue("settings").classList.add("hidden"),this.state=this.cine.active?"cutscene":"playing",this.input.lock(),this.clock.getDelta()}updatePauseStats(){ue("pause-stats").textContent=`${this.chapter.title}　难度：${this.difficulty.name}　◈ ${this.money.toLocaleString()}　击杀 ${this.stats.kills}`}snapshot(t){return{v:2,chapter:this.chapter.num,phase:this.chapter.phase,shrineId:t,inv:this.inv.serialize(),equipped:this.inv.items.indexOf(this.weapons.currentItem),money:this.money,keyItems:{...this.keyItems},treasures:[...this.treasures],flags:{...this.flags},stats:{...this.stats,shots:this.weapons.shots,hits:this.weapons.hits,headshotsW:this.weapons.headshots},maxHealth:this.player.maxHealth,health:this.player.health,difficulty:this.settings.difficulty,grenadeId:this.grenadeId}}save(t){Pi.save(this.snapshot(t))}autosave(){this.save(null)}applySave(t){this.difficulty=vn[t.difficulty]||vn.normal,this.inv=new Ta,this.inv.load(t.inv),this.money=t.money,this.keyItems={...t.keyItems},this.treasures=[...t.treasures],this.flags={...t.flags},this.stats={...t.stats},this.weapons.shots=t.stats.shots||0,this.weapons.hits=t.stats.hits||0,this.weapons.headshots=t.stats.headshotsW||0,this.grenadeId=t.grenadeId||"flash",this.player.maxHealth=t.maxHealth||100,this.weapons.currentItem=null,this.loadChapter(t.chapter,{phase:t.phase,shrineId:t.shrineId,fresh:!1}),this.weapons.equip(this.inv.items[t.equipped]||this.inv.weapons()[0]),this.player.health=Math.max(40,t.health||100)}loadChapter(t,e){if(this.level&&this.level.dispose(),this.enemies.forEach(i=>i.dispose&&i.dispose()),this.enemies=[],this.projectiles.forEach(i=>this.world.remove(i.mesh)),this.projectiles=[],this.pickups.items=[],this.effects.clear(),this.qte=null,this.hud.qte(null),this.hud.boss(null),this.hud.timer(null),this.chapterNum=t,this.chapter=new Bm[t](this),this.level=this.chapter.createLevel(this.world),this.traders=this.level.traders.map(i=>new rm(this.level,i)),this.weather.setEnabled(this.level.rain),e.backdrop){this.player.reset(this.level.points.start);return}this.chapter.start(e)}nextChapter(){this.changing||(this.changing=!0,ue("fade").classList.add("on"),setTimeout(()=>{this.loadChapter(this.chapterNum+1,{fresh:!0}),this.autosave(),ue("fade").classList.remove("on"),this.changing=!1},1200))}gameOver(){this.state="over",document.getElementById("chapter-card").classList.remove("show"),this.stats.deaths++;const t=Pi.load();t&&(t.stats.deaths=(t.stats.deaths||0)+1,Pi.save(t)),this.audio.setMood("silent"),this.input.unlock(),setTimeout(()=>{ue("gameover").classList.remove("hidden"),this.hud.show(!1)},2400)}victory(){this.state="won",document.getElementById("chapter-card").classList.remove("show"),this.input.unlock();const t=this.weapons,e=t.shots?Math.round(t.hits/t.shots*100):0,i=this.stats.time;let n=0;n+=i<1200?3:i<1800?2:i<2700?1:0,n+=e>=70?3:e>=55?2:e>=40?1:0,n+=this.stats.deaths===0?3:this.stats.deaths<=2?2:this.stats.deaths<=5?1:0,n+=this.settings.difficulty==="pro"?2:this.settings.difficulty==="normal"?1:0;const s=n>=10?"S":n>=8?"A":n>=5?"B":"C";ue("rank").textContent=s,ue("victory-stats").textContent=`用时 ${Math.floor(i/60)} 分 ${Math.floor(i%60)} 秒　难度 ${this.difficulty.name}
击杀 ${this.stats.kills}（爆头 ${this.stats.headshots}）
命中率 ${e}%　死亡 ${this.stats.deaths} 次
剩余资金 ◈ ${this.money.toLocaleString()}　宝物 ${this.treasures.length}`,ue("victory").classList.remove("hidden"),this.hud.show(!1),Pi.clear()}setObjective(t,e){this.hud.objective(t),this.objectiveTarget=e||null}toast(t,e){this.hud.toast(t,e)}panFor(t){return new E().setFromMatrixColumn(this.camera.matrixWorld,0).dot(t.clone().sub(this.camera.position).normalize())}get alertAll(){return this._alertAll}set alertAll(t){this._alertAll=t}alertNear(t,e){for(const i of this.enemies)!i.dead&&i.pos.distanceTo(t)<e&&!i.alert&&(i.alert=!0,this.onEnemyAlert(i))}onEnemyAlert(t){this.chapter.onEnemyAlert&&this.chapter.onEnemyAlert(t)}onCineStart(){(this.state==="playing"||this.state==="title")&&(this.state="cutscene"),this.hud.prompt(null),this.weapons.laser.visible=this.weapons.dot.visible=!1}onCineEnd(){this.state==="cutscene"&&(this.state="playing"),this.player.camPos.set(0,0,0)}rayTargetsWithEnemies(){if(this._rtFrame===this.frame)return this._rt;this._rtFrame=this.frame;const t=this.level.rayTargets.slice();for(const e of this.enemies)if(!e.dead)for(const i of e.hitboxes)t.push(i);for(const e of this.projectiles)e.kind==="dynamite"&&t.push(e.mesh);return this._rt=t,t}spawnEnemy(t,e,i=null){const n=new am(this,e,t,i);return t==="villager"&&(n.mutateChance=this.chapter.mutateChance||0),this.enemies.push(n),n}spawnAtEdge(t="villager",e=null){const i=this.player.pos,n=this.level.spawnPoints,s=n.filter(c=>c.distanceTo(i)>18&&c.distanceTo(i)<70),o=s.length?s:n,r=o[Math.floor(Math.random()*o.length)],l=this.spawnEnemy(t,r.clone().add(new E((Math.random()-.5)*4,0,(Math.random()-.5)*4)),e);return l.alert=!0,l.setState("chase"),l}aliveCount(){return this.enemies.filter(t=>!t.dead&&!t.boss).length}addProjectile(t){return this.world.add(t.mesh),this.projectiles.push(t),t}spawnSickle(t){const e=new I(new Fi(.18,.025,4,10,Math.PI*1.2),new Pt({color:7829367,metalness:.8})),i=t.pos.clone().setY(1.7);e.position.copy(i);const n=this.player.pos.clone().setY(1.2).add(this.player.vel.clone().multiplyScalar(.4));this.addProjectile({kind:"blade",mesh:e,vel:n.sub(i).normalize().multiplyScalar(14),life:2.5,dmg:10,spin:20})}spawnBolt(t){const e=new I(new Rt(.015,.015,.5,4),new Pt({color:5917232})),i=t.pos.clone().setY(1.5);e.position.copy(i);const s=this.player.pos.clone().setY(1.2).sub(i).normalize();e.quaternion.setFromUnitVectors(new E(0,1,0),s),this.audio.whoosh(),this.addProjectile({kind:"blade",mesh:e,vel:s.multiplyScalar(24),life:2,dmg:15})}makeDynamiteMesh(){const t=new vt,e=new I(new Rt(.05,.05,.26,6),new Pt({color:10496024,emissive:2097152}));t.add(e);const i=new I(new Ee(.05,6,6),new ae({color:16765024}));i.position.y=.16,t.add(i);const n=new I(new Ee(.3,6,6),new ae({visible:!1}));return t.add(n),{g:t,hit:n}}throwDynamite(t){const e=t.pos.clone().setY(1.8),i=this.player.pos.clone().add(this.player.vel.clone().multiplyScalar(.6)),n=1.1,s=14,o=new E((i.x-e.x)/n,(i.y-e.y+.5*s*n*n)/n,(i.z-e.z)/n);this.spawnDynamite(e,o,2)}spawnDynamite(t,e,i){const{g:n,hit:s}=this.makeDynamiteMesh();n.position.copy(t);const o={kind:"dynamite",mesh:s,group:n,vel:e.clone(),fuse:i,life:10};return s.userData.dynamite=o,this.world.add(n),this.projectiles.push(o),o.mesh=s,o.root=n,this.audio.fuse(),o}detonate(t){if(t.done)return;t.done=!0;const e=t.root.getWorldPosition(new E);this.world.remove(t.root);const i=this.projectiles.indexOf(t);i>=0&&this.projectiles.splice(i,1),this.explosion(e,4.8,34,12)}explosion(t,e,i,n){this.effects.explosion(t,e/5),this.audio.explosion(),this.player.shake=Math.max(this.player.shake,Math.max(0,1.6-this.player.pos.distanceTo(t)/15));for(const o of this.enemies){if(o.dead)continue;const r=o.pos.distanceTo(t);if(r<e+1){const l=o.pos.clone().sub(t).setY(0).normalize(),c=o.boss?n*.6*(1-r/(e+1))+3:n;o.knock(l,c)&&this.onEnemyKilled(o,!1)}}const s=this.player.pos.distanceTo(t);s<e&&this.player.damage(i*(1-s/e)+8,{pos:t});for(const o of this.level.barrels)o.alive&&o.mesh.position.distanceTo(t)<e&&setTimeout(()=>this.explodeBarrel(o),160);for(const o of this.level.breakables)o.alive&&o.mesh.position.distanceTo(t)<e&&this.breakCrate(o);for(const o of[...this.projectiles])o.kind==="dynamite"&&o.root.position.distanceTo(t)<e&&setTimeout(()=>this.detonate(o),120)}explodeBarrel(t){t.alive&&(t.alive=!1,t.mesh.visible=!1,this.level.removeCircle(t.col),this.level.removeRayTarget(t.mesh),this.explosion(t.mesh.position.clone(),6,45,14))}breakCrate(t){t.alive&&(t.alive=!1,t.mesh.visible=!1,t.col&&this.level.removeCircle(t.col),this.level.removeRayTarget(t.mesh),this.effects.splinters(t.mesh.position.clone()),this.audio.wood(),this.dropLoot(t.mesh.position.clone().setY(0),"crate"))}dropLoot(t,e){const i=Math.random(),n=this.inv.weapons().map(l=>Di[Kt[l.id].weapon].ammo),s={ammo_hg:[5,10],ammo_sg:[3,5],ammo_rf:[2,4],ammo_mg:[2,3]},o=()=>{const l=n[Math.floor(Math.random()*n.length)],[c,h]=s[l];this.pickups.spawn("item",t.clone(),{id:l,amount:c+Math.floor(Math.random()*(h-c+1))})};if(e==="crate"){i<.35?this.pickups.spawn("money",t,{amount:100+Math.floor(Math.random()*5)*100}):i<.58?o():i<.72?this.pickups.spawn("item",t,{id:"herb"}):i<.77?this.pickups.spawn("item",t,{id:"egg"}):i<.8&&this.pickups.spawn("item",t,{id:"shroom"});return}if(i>.6)return;const r=Math.random();r<.3?this.pickups.spawn("money",t,{amount:100+Math.floor(Math.random()*8)*50}):r<.75?o():r<.88?this.pickups.spawn("item",t,{id:"herb"}):r<.94?this.pickups.spawn("item",t,{id:Math.random()<.5?"flash":"frag"}):this.pickups.spawn("item",t,{id:"shroom"})}onEnemyKilled(t,e){this.stats.kills++,e&&this.stats.headshots++,this.effects.bloodPool(t.pos),t.boss||this.dropLoot(t.pos.clone().setY(0),"enemy"),this.chapter.onEnemyKilled(t,e)}onPlayerHurt(t,e){if(this.postfx.u.damage.value=Math.min(1,.4+t/50),e&&e.pos){const i=e.pos.clone().sub(this.player.pos),n=Math.atan2(i.x,i.z)-Math.atan2(-Math.sin(this.player.yaw),-Math.cos(this.player.yaw));this.hud.damageFrom(-n)}}startQTE(t,e,i,n,s){this.qte||this.player.dead||(this.qte={text:t,dur:e,t:0,ok:i,fail:n,src:s},this.audio.qte())}openCase(){this.state="case",this.suppressPause=!0,this.input.unlock(),this.caseUI.open(),this.hud.prompt(null)}closeCase(){this.caseUI.close(),this.state="playing",this.input.lock(),this.clock.getDelta()}openShop(){this.state="shop",this.suppressPause=!0,this.input.unlock(),this.shopUI.open(),this.prevMood=this.audio.mood,this.audio.setMood("safe")}closeShop(){this.shopUI.close(),this.state="playing",this.input.lock(),this.audio.setMood(this.prevMood||"tension"),this.clock.getDelta()}useHeal(t){const e=Kt[t.id],i=this.player;return e.maxUp&&(i.maxHealth+=e.maxUp),i.health>=i.maxHealth&&!e.maxUp?(this.toast("体力已满"),!1):(i.heal(e.heal),this.inv.remove(t),this.audio.heal(),this.toast(`使用了 ${e.name}`,1.5),!0)}quickHeal(){const t=["egg","herb","herb2","herbmix","spray"];for(const e of t){const i=this.inv.items.find(n=>n.id===e);if(i){this.player.startAction("heal",.6),this.useHeal(i);return}}this.toast("没有回复道具")}collect(t){const e=this;switch(t.kind){case"money":this.money+=t.amount,this.audio.cash(),this.toast(`◈ +${t.amount}`,1.2);break;case"treasure":this.treasures.push(t.id),t.flag&&(this.flags[t.flag]=!0),this.audio.pickup(),this.toast(`获得宝物：${Ji[t.id].name}（可卖给商人）`,2.5);break;case"key":this.keyItems[t.id]=!0,t.flag&&(this.flags[t.flag]=!0),this.audio.pickup(),this.toast(`获得关键道具：${Ur[t.id].name}`,3),this.chapter.onPickupKey&&this.chapter.onPickupKey(t.id);break;case"item":{const i=Kt[t.id],n=this.inv.add(t.id,t.amount);if(n>=t.amount){this.toast("手提箱放不下了（Tab 整理）");return}if(n>0){t.amount=n,t.label=`${i.name} ×${n}`,this.toast("手提箱只放得下一部分"),this.audio.pickup();return}if(t.flag&&(this.flags[t.flag]=!0),i.type==="weapon"){const s=this.inv.items.find(o=>o.id===t.id&&o!==this.weapons.currentItem);e.weapons.equip(s),this.toast(`获得 ${i.name}！按数字键切换武器`,3)}else this.toast(`拾取 ${i.name}${t.amount>1?" ×"+t.amount:""}`,1.4);this.audio.pickup();break}}this.pickups.remove(t)}throwGrenade(){const t=this.player;let e=this.grenadeId&&this.inv.count(this.grenadeId)?this.grenadeId:this.inv.has("flash")?"flash":this.inv.has("frag")?"frag":null;if(!e){this.toast("没有投掷物");return}this.inv.consume(e,1);const i=new I(new Ee(.1,8,8),new Pt({color:e==="flash"?14540253:4872762}));i.position.copy(t.pos).setY(1.6);const s=new E(-Math.sin(t.yaw),0,-Math.cos(t.yaw)).multiplyScalar(13).setY(5+t.pitch*8);this.addProjectile({kind:e,mesh:i,vel:s,life:3,fuse:e==="frag"?1.6:99})}detonateFlash(t){this.effects.flashbang(t),this.audio.flash();const e=t.clone().sub(this.camera.position).normalize(),i=new E;this.camera.getWorldDirection(i),i.dot(e)>.5&&t.distanceTo(this.player.pos)<14&&(this.postfx.u.flash.value=.7);for(const n of this.enemies)if(!(n.dead||n.pos.distanceTo(t)>11)){if(n.type==="mutant"){n.hp=0,n.die(null,!1),this.onEnemyKilled(n,!1);continue}if(n.stunFlash){n.stunFlash();continue}n.setState("stagger"),n.staggerKind="head",n.boss||(n.stateT=-1.5),this.player.grabbed===n&&(this.player.grabbed=null)}}updateGameplay(t){const e=this.player,i=this.input;if(this.stats.time+=t,this.qte){const r=this.qte;r.t+=t/Math.max(.3,this.timeScale),this.hud.qte(`${r.text}　[ SPACE ]`,1-r.t/r.dur),i.hit("Space")?(this.qte=null,this.hud.qte(null),r.ok&&r.ok(),this.audio.pickup()):r.t>=r.dur&&(this.qte=null,this.hud.qte(null),r.fail&&r.fail())}this.timeScale=this.qte?.45:1,e.update(t,i,this.camera,this.settings),this.weapons.update(t,i);let n=null;if(e.grabbed){if(n="连按 F 挣脱！",i.hit("KeyF")&&(this.grabMash=(this.grabMash||0)+1,e.shake=.3),this.grabMash>=7){const r=e.grabbed;e.grabbed=null,this.grabMash=0,r.knock(r.pos.clone().sub(e.pos).normalize(),1),this.audio.kick()}}else if(!e.dead&&!e.busy()){const r=e.forward(new E),l=(_,m)=>!_.dead&&_.pos.distanceTo(e.pos)<m&&r.dot(_.pos.clone().sub(e.pos).setY(0).normalize())>.2,c=this.enemies.find(_=>_.state==="stagger"&&l(_,_.boss?3.8:2.6)),h=!c&&this.enemies.find(_=>_.state==="knocked"&&_.stateT>.4&&_.pos.distanceTo(e.pos)<2.2),d=this.chapter.interactions().find(_=>e.pos.distanceTo(_.pos)<_.r),u=this.traders.find(_=>e.pos.distanceTo(_.stall.interact)<2.4),f=this.level.shrines.find(_=>e.pos.distanceTo(_.pos)<2),g=this.pickups.nearest(e.pos);if(c){const _=c.staggerKind==="leg";n=_?"F · 膝撞":"F · 回旋踢",i.hit("KeyF")&&(e.yaw=Math.atan2(-(c.pos.x-e.pos.x),-(c.pos.z-e.pos.z)),e.startAction(_?"knee":"kick",_?.55:.6),this.kickPending={t:.22,knee:_,target:c})}else h?(n="F · 补刀",i.hit("KeyF")&&(e.startAction("stab",.5),this.stabPending={t:.25,target:h})):d?(n=d.label,i.hit("KeyF")&&d.fn()):u?(n="F · 和提灯商人交易",i.hit("KeyF")&&this.openShop()):f?(n="F · 在灯龛前存档",i.hit("KeyF")&&(this.chapter.canSave()?(this.save(f.id),this.audio.save(),this.hud.saved(),e.heal(0)):this.toast("危险尚未解除，现在无法存档"))):g&&g.kind!=="money"&&(n=`F · 拾取 ${g.label}`,i.hit("KeyF")&&this.collect(g));for(const _ of[...this.pickups.items])_.kind==="money"&&Math.hypot(_.g.position.x-e.pos.x,_.g.position.z-e.pos.z)<1.1&&this.collect(_);i.hit("KeyV")&&(e.startAction("knife",.38),this.knifePending=.14,this.audio.slash()),i.hit("KeyH")&&this.quickHeal(),i.hit("KeyG")&&this.throwGrenade()}if(this.kickPending&&(this.kickPending.t-=t,this.kickPending.t<=0)){const{knee:r,target:l}=this.kickPending;this.kickPending=null,this.audio.kick(),e.shake=.5;const c=e.forward(new E);for(const h of this.enemies){if(h.dead)continue;const d=h.pos.clone().sub(e.pos).setY(0),u=d.length();if(r?h===l:u<(h.boss?3.8:3)&&c.dot(d.normalize())>0){const g=h.knock(d.normalize(),r?h.boss?8:6:h.boss?6:4);this.effects.blood(h.pos.clone().setY(1.4),6),g&&this.onEnemyKilled(h,!1)}}}if(this.stabPending&&(this.stabPending.t-=t,this.stabPending.t<=0)){const r=this.stabPending.target;this.stabPending=null,r.dead||(this.audio.flesh(),this.effects.blood(r.pos.clone().setY(.3),12),r.knock(new E,6)&&this.onEnemyKilled(r,!1))}if(this.knifePending!=null&&(this.knifePending-=t,this.knifePending<=0)){this.knifePending=null;const r=e.forward(new E);for(const l of this.enemies){if(l.dead)continue;const c=l.pos.clone().sub(e.pos).setY(0);if(c.length()<1.9+l.radius*.5&&r.dot(c.normalize())>.3){this.audio.flesh(),this.effects.blood(l.pos.clone().setY(1.2),5);const d=l.state==="stagger"&&l.staggerKind==="leg"?"head":"body";l.takeHit(1.3,d,r)&&this.onEnemyKilled(l,!1)}}for(const l of this.level.breakables)if(l.alive&&l.mesh.position.distanceTo(e.pos.clone().setY(l.mesh.position.y))<1.7){const c=l.mesh.position.clone().sub(e.pos).setY(0).normalize();r.dot(c)>.2&&this.breakCrate(l)}for(const l of this.level.barrels)l.alive&&l.mesh.position.distanceTo(e.pos.clone().setY(.6))<1.5}this.hud.prompt(this.qte?null:n);const s=t*this.timeScale;for(const r of this.enemies)r.update(s);for(let r=this.enemies.length-1;r>=0;r--){const l=this.enemies[r];l.dead&&l.removeT>9&&!l.boss&&(l.dispose(),this.enemies.splice(r,1))}this.updateProjectiles(s),this.chapter.update(t);for(const r of this.traders)r.update(t,e.pos);const o=this.enemies.some(r=>!r.dead&&r.alert&&r.pos.distanceTo(e.pos)<20);["boss","safe"].includes(this.audio.mood)||this.audio.setMood(o?"combat":this.chapter.phase==="explore"?"calm":"tension"),this.postfx.u.lowHp.value=e.health/e.maxHealth<.3?.6:0,e.dead&&this.state==="playing"&&this.gameOver()}updateProjectiles(t){const e=this.player;for(let i=this.projectiles.length-1;i>=0;i--){const n=this.projectiles[i];if(n.life-=t,n.kind==="dynamite"){const o=n.root;n.vel.y-=14*t,o.position.addScaledVector(n.vel,t),o.position.y<.1&&(o.position.y=.1,n.vel.multiplyScalar(.3),n.vel.y=Math.abs(n.vel.y)*.3),o.rotation.x+=t*8,n.fuse-=t,n.fuse<=0&&this.detonate(n);continue}if(n.kind==="flash"||n.kind==="frag"){n.vel.y-=14*t,n.mesh.position.addScaledVector(n.vel,t),n.fuse-=t;const o=n.mesh.position.y<=.12;if(o&&(n.mesh.position.y=.12,n.vel.multiplyScalar(.4),n.vel.y=Math.abs(n.vel.y)*.3),n.kind==="flash"&&(o||n.life<=0)||n.kind==="frag"&&n.fuse<=0){const r=n.mesh.position.clone();this.world.remove(n.mesh),this.projectiles.splice(i,1),n.kind==="flash"?this.detonateFlash(r):this.explosion(r,6,30,16)}continue}n.mesh.position.addScaledVector(n.vel,t),n.spin&&(n.mesh.rotation.x+=t*n.spin),n.mesh.position.distanceTo(e.pos.clone().setY(1.2))<.7&&!e.dead&&(e.damage(n.dmg,{pos:n.mesh.position.clone().sub(n.vel)})&&this.effects.blood(e.pos.clone().setY(1.3),5),n.life=0),(n.life<=0||n.mesh.position.y<0)&&(this.world.remove(n.mesh),this.projectiles.splice(i,1))}}loop(){requestAnimationFrame(()=>this.loop());const t=Math.min(.05,this.clock.getDelta());this.frame=(this.frame||0)+1;const e=performance.now()/1e3,i=this.state;if(this.hud.show(i==="playing"),i==="playing")this.updateGameplay(t),this.pickups.update(t),this.hud.update(t,this);else if(i==="over"){this.player.update(t,this.input,this.camera,this.settings);for(const n of this.enemies)n.update(t)}else if(i==="cutscene"){this.cine.update(t,this.camera),this.player.rig.neutral(),this.player.rig.apply(t,6),this.player.model.position.copy(this.player.pos),this.player.model.visible=!0;for(const n of this.enemies)n.animate&&(n.animate(t),n.model.position.copy(n.pos));for(const n of this.traders)n.update(t,this.player.pos);this.cine.active&&this.input.hit("Space")&&this.cine.skip()}else if(i==="title"){const n=e*.05;this.camera.position.set(Math.sin(n)*30,9,Math.cos(n)*30+10),this.camera.lookAt(0,2,0)}else if(i==="case"||i==="shop")for(const n of this.traders)n.update(t,this.player.pos);if(this.level){this.level.update(t,e);const n=this.level.moon;n.position.set(this.player.pos.x-40,60,this.player.pos.z-25),n.target.position.copy(this.player.pos),n.target.updateMatrixWorld(),this.weather.update(t,this.camera,this.level,this.level.isIndoors?this.level.isIndoors(this.player.pos):!1)}this.effects.update(t),this.audio.tick(),this.postfx.render(t,this.world,this.camera),this.input.endFrame()}}const Hm=new zm(document.getElementById("game"));window.__game=Hm;
