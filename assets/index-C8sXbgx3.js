var Su=Object.defineProperty;var bu=(s,t,e)=>t in s?Su(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var El=(s,t,e)=>bu(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wo="170",Eu=0,Tl=1,Tu=2,pc=1,mc=2,Fi=3,tn=0,$e=1,Ae=2,Fe=0,gn=1,Je=2,Al=3,Cl=4,gc=5,gi=100,Au=101,Cu=102,Ru=103,Pu=104,As=200,Lu=201,Du=202,Iu=203,Yr=204,$r=205,jr=206,Uu=207,Zr=208,Nu=209,Fu=210,Ou=211,ku=212,Bu=213,zu=214,Kr=0,Jr=1,Qr=2,ss=3,to=4,eo=5,io=6,no=7,Xo=0,Hu=1,Vu=2,Qi=0,vc=1,xc=2,_c=3,qo=4,Gu=5,yc=6,Mc=7,wc=300,as=301,rs=302,Ua=303,so=304,Va=306,vi=1e3,ki=1001,ao=1002,je=1003,Wu=1004,Xs=1005,qe=1006,nr=1007,Ki=1008,Si=1009,Sc=1010,bc=1011,Ns=1012,Yo=1013,xn=1014,si=1015,Ye=1016,$o=1017,jo=1018,_n=1020,Ec=35902,Tc=1021,Ac=1022,hi=1023,Cc=1024,Rc=1025,es=1026,yn=1027,Zo=1028,Ko=1029,Pc=1030,Jo=1031,Qo=1033,Aa=33776,Ca=33777,Ra=33778,Pa=33779,ro=35840,oo=35841,lo=35842,ho=35843,co=36196,uo=37492,fo=37496,po=37808,mo=37809,go=37810,vo=37811,xo=37812,_o=37813,yo=37814,Mo=37815,wo=37816,So=37817,bo=37818,Eo=37819,To=37820,Ao=37821,La=36492,Co=36494,Ro=36495,Lc=36283,Po=36284,Lo=36285,Do=36286,Xu=3200,Dc=3201,Ga=0,qu=1,Zi="",Ie="srgb",wn="srgb-linear",Wa="linear",le="srgb",Cn=7680,Rl=519,Yu=512,$u=513,ju=514,Ic=515,Zu=516,Ku=517,Ju=518,Qu=519,Io=35044,Pl="300 es",Bi=2e3,Na=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const n=this._listeners[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sr=Math.PI/180,Uo=180/Math.PI;function zi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function Ue(s,t,e){return Math.max(t,Math.min(e,s))}function td(s,t){return(s%t+t)%t}function ar(s,t,e){return(1-e)*s+e*t}function Mi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class K{constructor(t=0,e=0){K.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,n,a,r,o,l,h){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h)}set(t,e,i,n,a,r,o,l,h){const c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=a,c[5]=l,c[6]=i,c[7]=r,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=n[0],m=n[3],p=n[6],_=n[1],y=n[4],x=n[7],L=n[2],A=n[5],R=n[8];return a[0]=r*v+o*_+l*L,a[3]=r*m+o*y+l*A,a[6]=r*p+o*x+l*R,a[1]=h*v+c*_+u*L,a[4]=h*m+c*y+u*A,a[7]=h*p+c*x+u*R,a[2]=f*v+d*_+g*L,a[5]=f*m+d*y+g*A,a[8]=f*p+d*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*r*c-e*o*h-i*a*c+i*o*l+n*a*h-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*r-o*h,f=o*l-c*a,d=h*a-r*l,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*r)*v,t[3]=f*v,t[4]=(c*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=d*v,t[7]=(i*l-h*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),h=Math.sin(a);return this.set(i*l,i*h,-i*(l*r+h*o)+r+t,-n*h,n*l,-n*(-h*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(rr.makeScale(t,e)),this}rotate(t){return this.premultiply(rr.makeRotation(-t)),this}translate(t,e){return this.premultiply(rr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const rr=new Yt;function Uc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ed(){const s=Fs("canvas");return s.style.display="block",s}const Ll={};function Cs(s){s in Ll||(Ll[s]=!0,console.warn(s))}function id(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function nd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sd(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const te={enabled:!0,workingColorSpace:wn,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Wa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Dl=[.64,.33,.3,.6,.15,.06],Il=[.2126,.7152,.0722],Ul=[.3127,.329],Nl=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);te.define({[wn]:{primaries:Dl,whitePoint:Ul,transfer:Wa,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:Il,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:Dl,whitePoint:Ul,transfer:le,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:Il,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}});let Rn;class ad{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Rn===void 0&&(Rn=Fs("canvas")),Rn.width=t.width,Rn.height=t.height;const i=Rn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Rn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=Hi(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hi(e[i]/255)*255):e[i]=Hi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rd=0;class Nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(or(n[r].image)):a.push(or(n[r]))}else a=or(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function or(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ad.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let od=0;class Oe extends cs{constructor(t=Oe.DEFAULT_IMAGE,e=Oe.DEFAULT_MAPPING,i=ki,n=ki,a=qe,r=Ki,o=hi,l=Si,h=Oe.DEFAULT_ANISOTROPY,c=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=zi(),this.name="",this.source=new Nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=wc;Oe.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,n=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(h+1)/2,x=(d+1)/2,L=(p+1)/2,A=(c+f)/4,R=(u+v)/4,T=(g+m)/4;return y>x&&y>L?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=A/i,a=R/i):x>L?x<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(x),i=A/n,a=T/n):L<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(L),i=R/a,n=T/a),this.set(i,n,a,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-c)*(f-c));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-c)/_,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ld extends cs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Oe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ai extends ld{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Fc extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class hd extends Oe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=je,this.minFilter=je,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sn{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3];const f=a[r+0],d=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||h!==d||c!==g){let m=1-o;const p=l*f+h*d+c*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const L=Math.sqrt(y),A=Math.atan2(L,p*_);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}const x=o*_;if(l=l*m+f*x,h=h*m+d*x,c=c*m+g*x,u=u*m+v*x,m===1-o){const L=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=L,h*=L,c*=L,u*=L}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=a[r],f=a[r+1],d=a[r+2],g=a[r+3];return t[e]=o*g+c*u+l*d-h*f,t[e+1]=l*g+c*f+h*u-o*d,t[e+2]=h*g+c*d+o*f-l*u,t[e+3]=c*g-o*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(a/2),f=l(i/2),d=l(n/2),g=l(a/2);switch(r){case"XYZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"YXZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"ZXY":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"ZYX":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"YZX":this._x=f*c*u+h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u-f*d*g;break;case"XZY":this._x=f*c*u-h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(a-h)*d,this._z=(r-n)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(n+r)/d,this._z=(a+h)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(a-h)/d,this._x=(n+r)/d,this._y=.25*d,this._z=(l+c)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(r-n)/d,this._x=(a+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+r*o+n*h-a*l,this._y=n*c+r*l+a*o-i*h,this._z=a*c+r*h+i*l-n*o,this._w=r*c-i*o-n*l-a*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=r*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=a*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{constructor(t=0,e=0,i=0){b.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,h=2*(r*n-o*i),c=2*(o*e-a*n),u=2*(a*i-r*e);return this.x=e+l*h+r*u-o*c,this.y=i+l*c+o*h-a*u,this.z=n+l*u+a*c-r*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return lr.copy(this).projectOnVector(t),this.sub(lr)}reflect(t){return this.sub(lr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lr=new b,Ol=new Sn;class bn{constructor(t=new b(1/0,1/0,1/0),e=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,di):di.fromBufferAttribute(a,r),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qs.copy(i.boundingBox)),qs.applyMatrix4(t.matrixWorld),this.union(qs)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ps),Ys.subVectors(this.max,ps),Pn.subVectors(t.a,ps),Ln.subVectors(t.b,ps),Dn.subVectors(t.c,ps),Wi.subVectors(Ln,Pn),Xi.subVectors(Dn,Ln),sn.subVectors(Pn,Dn);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-sn.z,sn.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,sn.z,0,-sn.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-sn.y,sn.x,0];return!hr(e,Pn,Ln,Dn,Ys)||(e=[1,0,0,0,1,0,0,0,1],!hr(e,Pn,Ln,Dn,Ys))?!1:($s.crossVectors(Wi,Xi),e=[$s.x,$s.y,$s.z],hr(e,Pn,Ln,Dn,Ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ri=[new b,new b,new b,new b,new b,new b,new b,new b],di=new b,qs=new bn,Pn=new b,Ln=new b,Dn=new b,Wi=new b,Xi=new b,sn=new b,ps=new b,Ys=new b,$s=new b,an=new b;function hr(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){an.fromArray(s,a);const o=n.x*Math.abs(an.x)+n.y*Math.abs(an.y)+n.z*Math.abs(an.z),l=t.dot(an),h=e.dot(an),c=i.dot(an);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const cd=new bn,ms=new b,cr=new b;class En{constructor(t=new b,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):cd.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ms.subVectors(t,this.center);const e=ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(ms,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ms.copy(t.center).add(cr)),this.expandByPoint(ms.copy(t.center).sub(cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Pi=new b,ur=new b,js=new b,qi=new b,dr=new b,Zs=new b,fr=new b;class Xa{constructor(t=new b,e=new b(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){ur.copy(t).add(e).multiplyScalar(.5),js.copy(e).sub(t).normalize(),qi.copy(this.origin).sub(ur);const a=t.distanceTo(e)*.5,r=-this.direction.dot(js),o=qi.dot(this.direction),l=-qi.dot(js),h=qi.lengthSq(),c=Math.abs(1-r*r);let u,f,d,g;if(c>0)if(u=r*l-o,f=r*o-l,g=a*c,u>=0)if(f>=-g)if(f<=g){const v=1/c;u*=v,f*=v,d=u*(u+r*f+2*o)+f*(r*u+f+2*l)+h}else f=a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+h;else f=-a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-g?(u=Math.max(0,-(-r*a+o)),f=u>0?-a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+h):f<=g?(u=0,f=Math.min(Math.max(-a,-l),a),d=f*(f+2*l)+h):(u=Math.max(0,-(r*a+o)),f=u>0?a:Math.min(Math.max(-a,-l),a),d=-u*u+f*(f+2*l)+h);else f=r>0?-a:a,u=Math.max(0,-(r*f+o)),d=-u*u+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(ur).addScaledVector(js,f),d}intersectSphere(t,e){Pi.subVectors(t.center,this.origin);const i=Pi.dot(this.direction),n=Pi.dot(Pi)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,n=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,n=(t.min.x-f.x)*h),c>=0?(a=(t.min.y-f.y)*c,r=(t.max.y-f.y)*c):(a=(t.max.y-f.y)*c,r=(t.min.y-f.y)*c),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,i,n,a){dr.subVectors(e,t),Zs.subVectors(i,t),fr.crossVectors(dr,Zs);let r=this.direction.dot(fr),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;qi.subVectors(this.origin,t);const l=o*this.direction.dot(Zs.crossVectors(qi,Zs));if(l<0)return null;const h=o*this.direction.dot(dr.cross(qi));if(h<0||l+h>r)return null;const c=-o*qi.dot(fr);return c<0?null:this.at(c/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,i,n,a,r,o,l,h,c,u,f,d,g,v,m){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,h,c,u,f,d,g,v,m)}set(t,e,i,n,a,r,o,l,h,c,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/In.setFromMatrixColumn(t,0).length(),a=1/In.setFromMatrixColumn(t,1).length(),r=1/In.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const f=r*c,d=r*u,g=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+g*h,e[5]=f-v*h,e[9]=-o*l,e[2]=v-f*h,e[6]=g+d*h,e[10]=r*l}else if(t.order==="YXZ"){const f=l*c,d=l*u,g=h*c,v=h*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=r*h,e[1]=r*u,e[5]=r*c,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*c,d=l*u,g=h*c,v=h*u;e[0]=f-v*o,e[4]=-r*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*c,e[9]=v-f*o,e[2]=-r*h,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*c,d=r*u,g=o*c,v=o*u;e[0]=l*c,e[4]=g*h-d,e[8]=f*h+v,e[1]=l*u,e[5]=v*h+f,e[9]=d*h-g,e[2]=-h,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*h,g=o*l,v=o*h;e[0]=l*c,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=r*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*l,d=r*h,g=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+v,e[5]=r*c,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*c,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ud,t,dd)}lookAt(t,e,i){const n=this.elements;return ei.subVectors(t,e),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Yi.crossVectors(i,ei),Yi.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Yi.crossVectors(i,ei)),Yi.normalize(),Ks.crossVectors(ei,Yi),n[0]=Yi.x,n[4]=Ks.x,n[8]=ei.x,n[1]=Yi.y,n[5]=Ks.y,n[9]=ei.y,n[2]=Yi.z,n[6]=Ks.z,n[10]=ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],y=i[7],x=i[11],L=i[15],A=n[0],R=n[4],T=n[8],w=n[12],M=n[1],P=n[5],U=n[9],I=n[13],O=n[2],V=n[6],k=n[10],Z=n[14],X=n[3],et=n[7],ot=n[11],ft=n[15];return a[0]=r*A+o*M+l*O+h*X,a[4]=r*R+o*P+l*V+h*et,a[8]=r*T+o*U+l*k+h*ot,a[12]=r*w+o*I+l*Z+h*ft,a[1]=c*A+u*M+f*O+d*X,a[5]=c*R+u*P+f*V+d*et,a[9]=c*T+u*U+f*k+d*ot,a[13]=c*w+u*I+f*Z+d*ft,a[2]=g*A+v*M+m*O+p*X,a[6]=g*R+v*P+m*V+p*et,a[10]=g*T+v*U+m*k+p*ot,a[14]=g*w+v*I+m*Z+p*ft,a[3]=_*A+y*M+x*O+L*X,a[7]=_*R+y*P+x*V+L*et,a[11]=_*T+y*U+x*k+L*ot,a[15]=_*w+y*I+x*Z+L*ft,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*u-n*h*u-a*o*f+i*h*f+n*o*d-i*l*d)+v*(+e*l*d-e*h*f+a*r*f-n*r*d+n*h*c-a*l*c)+m*(+e*h*u-e*o*d-a*r*u+i*r*d+a*o*c-i*h*c)+p*(-n*o*c-e*l*u+e*o*f+n*r*u-i*r*f+i*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=u*m*h-v*f*h+v*l*d-o*m*d-u*l*p+o*f*p,y=g*f*h-c*m*h-g*l*d+r*m*d+c*l*p-r*f*p,x=c*v*h-g*u*h+g*o*d-r*v*d-c*o*p+r*u*p,L=g*u*l-c*v*l-g*o*f+r*v*f+c*o*m-r*u*m,A=e*_+i*y+n*x+a*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=_*R,t[1]=(v*f*a-u*m*a-v*n*d+i*m*d+u*n*p-i*f*p)*R,t[2]=(o*m*a-v*l*a+v*n*h-i*m*h-o*n*p+i*l*p)*R,t[3]=(u*l*a-o*f*a-u*n*h+i*f*h+o*n*d-i*l*d)*R,t[4]=y*R,t[5]=(c*m*a-g*f*a+g*n*d-e*m*d-c*n*p+e*f*p)*R,t[6]=(g*l*a-r*m*a-g*n*h+e*m*h+r*n*p-e*l*p)*R,t[7]=(r*f*a-c*l*a+c*n*h-e*f*h-r*n*d+e*l*d)*R,t[8]=x*R,t[9]=(g*u*a-c*v*a-g*i*d+e*v*d+c*i*p-e*u*p)*R,t[10]=(r*v*a-g*o*a+g*i*h-e*v*h-r*i*p+e*o*p)*R,t[11]=(c*o*a-r*u*a-c*i*h+e*u*h+r*i*d-e*o*d)*R,t[12]=L*R,t[13]=(c*v*n-g*u*n+g*i*f-e*v*f-c*i*m+e*u*m)*R,t[14]=(g*o*n-r*v*n-g*i*l+e*v*l+r*i*m-e*o*m)*R,t[15]=(r*u*n-c*o*n+c*i*l-e*u*l-r*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,h=a*r,c=a*o;return this.set(h*r+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*r,0,h*l-n*o,c*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,h=a+a,c=r+r,u=o+o,f=a*h,d=a*c,g=a*u,v=r*c,m=r*u,p=o*u,_=l*h,y=l*c,x=l*u,L=i.x,A=i.y,R=i.z;return n[0]=(1-(v+p))*L,n[1]=(d+x)*L,n[2]=(g-y)*L,n[3]=0,n[4]=(d-x)*A,n[5]=(1-(f+p))*A,n[6]=(m+_)*A,n[7]=0,n[8]=(g+y)*R,n[9]=(m-_)*R,n[10]=(1-(f+v))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=In.set(n[0],n[1],n[2]).length();const r=In.set(n[4],n[5],n[6]).length(),o=In.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],fi.copy(this);const h=1/a,c=1/r,u=1/o;return fi.elements[0]*=h,fi.elements[1]*=h,fi.elements[2]*=h,fi.elements[4]*=c,fi.elements[5]*=c,fi.elements[6]*=c,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=Bi){const l=this.elements,h=2*a/(e-t),c=2*a/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n);let d,g;if(o===Bi)d=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===Na)d=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=Bi){const l=this.elements,h=1/(e-t),c=1/(i-n),u=1/(r-a),f=(e+t)*h,d=(i+n)*c;let g,v;if(o===Bi)g=(r+a)*u,v=-2*u;else if(o===Na)g=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const In=new b,fi=new Zt,ud=new b(0,0,0),dd=new b(1,1,1),Yi=new b,Ks=new b,ei=new b,kl=new Zt,Bl=new Sn;class xi{constructor(t=0,e=0,i=0,n=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,h)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,h));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bl.setFromEuler(this),this.setFromQuaternion(Bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class tl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let fd=0;const zl=new b,Un=new Sn,Li=new Zt,Js=new b,gs=new b,pd=new b,md=new Sn,Hl=new b(1,0,0),Vl=new b(0,1,0),Gl=new b(0,0,1),Wl={type:"added"},gd={type:"removed"},Nn={type:"childadded",child:null},pr={type:"childremoved",child:null};class Ee extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new b,e=new xi,i=new Sn,n=new b(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Yt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Un.setFromAxisAngle(t,e),this.quaternion.multiply(Un),this}rotateOnWorldAxis(t,e){return Un.setFromAxisAngle(t,e),this.quaternion.premultiply(Un),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Vl,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return zl.copy(t).applyQuaternion(this.quaternion),this.position.add(zl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Vl,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Js.copy(t):Js.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(gs,Js,this.up):Li.lookAt(Js,gs,this.up),this.quaternion.setFromRotationMatrix(Li),n&&(Li.extractRotation(n.matrixWorld),Un.setFromRotationMatrix(Li),this.quaternion.premultiply(Un.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wl),Nn.child=t,this.dispatchEvent(Nn),Nn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),pr.child=t,this.dispatchEvent(pr),pr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wl),Nn.child=t,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,t,pd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),h=r(t.textures),c=r(t.images),u=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}Ee.DEFAULT_UP=new b(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const pi=new b,Di=new b,mr=new b,Ii=new b,Fn=new b,On=new b,Xl=new b,gr=new b,vr=new b,xr=new b,_r=new de,yr=new de,Mr=new de;class li{constructor(t=new b,e=new b,i=new b){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),pi.subVectors(t,e),n.cross(pi);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){pi.subVectors(n,e),Di.subVectors(i,e),mr.subVectors(t,e);const r=pi.dot(pi),o=pi.dot(Di),l=pi.dot(mr),h=Di.dot(Di),c=Di.dot(mr),u=r*h-o*o;if(u===0)return a.set(0,0,0),null;const f=1/u,d=(h*l-o*c)*f,g=(r*c-o*l)*f;return a.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ii.x),l.addScaledVector(r,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return _r.setScalar(0),yr.setScalar(0),Mr.setScalar(0),_r.fromBufferAttribute(t,e),yr.fromBufferAttribute(t,i),Mr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(_r,a.x),r.addScaledVector(yr,a.y),r.addScaledVector(Mr,a.z),r}static isFrontFacing(t,e,i,n){return pi.subVectors(i,e),Di.subVectors(t,e),pi.cross(Di).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),pi.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return li.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return li.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return li.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return li.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return li.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Fn.subVectors(n,i),On.subVectors(a,i),gr.subVectors(t,i);const l=Fn.dot(gr),h=On.dot(gr);if(l<=0&&h<=0)return e.copy(i);vr.subVectors(t,n);const c=Fn.dot(vr),u=On.dot(vr);if(c>=0&&u<=c)return e.copy(n);const f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return r=l/(l-c),e.copy(i).addScaledVector(Fn,r);xr.subVectors(t,a);const d=Fn.dot(xr),g=On.dot(xr);if(g>=0&&d<=g)return e.copy(a);const v=d*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(On,o);const m=c*g-d*u;if(m<=0&&u-c>=0&&d-g>=0)return Xl.subVectors(a,n),o=(u-c)/(u-c+(d-g)),e.copy(n).addScaledVector(Xl,o);const p=1/(m+v+f);return r=v*p,o=f*p,e.copy(i).addScaledVector(Fn,r).addScaledVector(On,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function wr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Bt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=td(t,1),e=Ue(e,0,1),i=Ue(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=wr(r,a,t+1/3),this.g=wr(r,a,t),this.b=wr(r,a,t-1/3)}return te.toWorkingColorSpace(this,n),this}setStyle(t,e=Ie){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){const i=Oc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return te.fromWorkingColorSpace(He.copy(this),t),Math.round(Ue(He.r*255,0,255))*65536+Math.round(Ue(He.g*255,0,255))*256+Math.round(Ue(He.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(He.copy(this),e);const i=He.r,n=He.g,a=He.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,h;const c=(o+r)/2;if(o===r)l=0,h=0;else{const u=r-o;switch(h=c<=.5?u/(r+o):u/(2-r-o),r){case i:l=(n-a)/u+(n<a?6:0);break;case n:l=(a-i)/u+2;break;case a:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ie){te.fromWorkingColorSpace(He.copy(this),t);const e=He.r,i=He.g,n=He.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(Qs);const i=ar($i.h,Qs.h,e),n=ar($i.s,Qs.s,e),a=ar($i.l,Qs.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Bt;Bt.NAMES=Oc;let vd=0;class Ei extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=zi(),this.name="",this.blending=gn,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yr,this.blendDst=$r,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cn,this.stencilZFail=Cn,this.stencilZPass=Cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gn&&(i.blending=this.blending),this.side!==tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Yr&&(i.blendSrc=this.blendSrc),this.blendDst!==$r&&(i.blendDst=this.blendDst),this.blendEquation!==gi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class he extends Ei{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Oi=xd();function xd(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){const h=l-127;h<-27?(i[l]=0,i[l|256]=32768,n[l]=24,n[l|256]=24):h<-14?(i[l]=1024>>-h-14,i[l|256]=1024>>-h-14|32768,n[l]=-h-1,n[l|256]=-h-1):h<=15?(i[l]=h+15<<10,i[l|256]=h+15<<10|32768,n[l]=13,n[l|256]=13):h<128?(i[l]=31744,i[l|256]=64512,n[l]=24,n[l|256]=24):(i[l]=31744,i[l|256]=64512,n[l]=13,n[l|256]=13)}const a=new Uint32Array(2048),r=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(h&8388608);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,a[l]=h|c}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)r[l]=l<<23;r[31]=1199570944,r[32]=2147483648;for(let l=33;l<63;++l)r[l]=2147483648+(l-32<<23);r[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:n,mantissaTable:a,exponentTable:r,offsetTable:o}}function _d(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Ue(s,-65504,65504),Oi.floatView[0]=s;const t=Oi.uint32View[0],e=t>>23&511;return Oi.baseTable[e]+((t&8388607)>>Oi.shiftTable[e])}function yd(s){const t=s>>10;return Oi.uint32View[0]=Oi.mantissaTable[Oi.offsetTable[t]+(s&1023)]+Oi.exponentTable[t],Oi.floatView[0]}const ta={toHalfFloat:_d,fromHalfFloat:yd},Te=new b,ea=new K;class ke{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Io,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array),a=ue(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Io&&(t.usage=this.usage),t}}class kc extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Bc extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ee extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Md=0;const oi=new Zt,Sr=new Ee,kn=new b,ii=new bn,vs=new bn,De=new b;class _e extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uc(t)?Bc:kc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Yt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return Sr.lookAt(t),Sr.updateMatrix(),this.applyMatrix4(Sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kn).negate(),this.translate(kn.x,kn.y,kn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ee(i,3))}else{for(let i=0,n=e.count;i<n;i++){const a=t[i];e.setXYZ(i,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];ii.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(t){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(ii.min,vs.min),ii.expandByPoint(De),De.addVectors(ii.max,vs.max),ii.expandByPoint(De)):(ii.expandByPoint(vs.min),ii.expandByPoint(vs.max))}ii.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)De.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(De));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)De.fromBufferAttribute(o,h),l&&(kn.fromBufferAttribute(t,h),De.add(kn)),n=Math.max(n,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new b,l[T]=new b;const h=new b,c=new b,u=new b,f=new K,d=new K,g=new K,v=new b,m=new b;function p(T,w,M){h.fromBufferAttribute(i,T),c.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),f.fromBufferAttribute(a,T),d.fromBufferAttribute(a,w),g.fromBufferAttribute(a,M),c.sub(h),u.sub(h),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(P),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(P),o[T].add(v),o[w].add(v),o[M].add(v),l[T].add(m),l[w].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,w=_.length;T<w;++T){const M=_[T],P=M.start,U=M.count;for(let I=P,O=P+U;I<O;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new b,x=new b,L=new b,A=new b;function R(T){L.fromBufferAttribute(n,T),A.copy(L);const w=o[T];y.copy(w),y.sub(L.multiplyScalar(L.dot(w))).normalize(),x.crossVectors(A,w);const P=x.dot(l[T])<0?-1:1;r.setXYZW(T,y.x,y.y,y.z,P)}for(let T=0,w=_.length;T<w;++T){const M=_[T],P=M.start,U=M.count;for(let I=P,O=P+U;I<O;I+=3)R(t.getX(I+0)),R(t.getX(I+1)),R(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const n=new b,a=new b,r=new b,o=new b,l=new b,h=new b,c=new b,u=new b;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),c.subVectors(r,a),u.subVectors(n,a),c.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),c.subVectors(r,a),u.subVectors(n,a),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*c;for(let p=0;p<c;p++)f[g++]=h[d++]}return new ke(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],h=t(l,i);e.setAttribute(o,h)}const a=this.morphAttributes;for(const o in a){const l=[],h=a[o];for(let c=0,u=h.length;c<u;c++){const f=h[c],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const h=r[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){const d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(n[l]=c,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const n=t.attributes;for(const h in n){const c=n[h];this.setAttribute(h,c.clone(e))}const a=t.morphAttributes;for(const h in a){const c=[],u=a[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let h=0,c=r.length;h<c;h++){const u=r[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ql=new Zt,rn=new Xa,ia=new En,Yl=new b,na=new b,sa=new b,aa=new b,br=new b,ra=new b,$l=new b,oa=new b;class F extends Ee{constructor(t=new _e,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){ra.set(0,0,0);for(let l=0,h=a.length;l<h;l++){const c=o[l],u=a[l];c!==0&&(br.fromBufferAttribute(u,t),r?ra.addScaledVector(br,c):ra.addScaledVector(br.sub(e),c))}e.add(ra)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(a),rn.copy(t.ray).recast(t.near),!(ia.containsPoint(rn.origin)===!1&&(rn.intersectSphere(ia,Yl)===null||rn.origin.distanceToSquared(Yl)>(t.far-t.near)**2))&&(ql.copy(a).invert(),rn.copy(t.ray).applyMatrix4(ql),!(i.boundingBox!==null&&rn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rn)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,h=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,f=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,L=y;x<L;x+=3){const A=o.getX(x),R=o.getX(x+1),T=o.getX(x+2);n=la(this,p,t,i,h,c,u,A,R,T),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);n=la(this,r,t,i,h,c,u,_,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],_=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=_,L=y;x<L;x+=3){const A=x,R=x+1,T=x+2;n=la(this,p,t,i,h,c,u,A,R,T),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const _=m,y=m+1,x=m+2;n=la(this,r,t,i,h,c,u,_,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function wd(s,t,e,i,n,a,r,o){let l;if(t.side===$e?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===tn,o),l===null)return null;oa.copy(o),oa.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(oa);return h<e.near||h>e.far?null:{distance:h,point:oa.clone(),object:s}}function la(s,t,e,i,n,a,r,o,l,h){s.getVertexPosition(o,na),s.getVertexPosition(l,sa),s.getVertexPosition(h,aa);const c=wd(s,t,e,i,na,sa,aa,$l);if(c){const u=new b;li.getBarycoord($l,na,sa,aa,u),n&&(c.uv=li.getInterpolatedAttribute(n,o,l,h,u,new K)),a&&(c.uv1=li.getInterpolatedAttribute(a,o,l,h,u,new K)),r&&(c.normal=li.getInterpolatedAttribute(r,o,l,h,u,new b),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new b,materialIndex:0};li.getNormal(na,sa,aa,f.normal),c.face=f,c.barycoord=u}return c}class Et extends _e{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],h=[],c=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,a,4),g("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(u,2));function g(v,m,p,_,y,x,L,A,R,T,w){const M=x/R,P=L/T,U=x/2,I=L/2,O=A/2,V=R+1,k=T+1;let Z=0,X=0;const et=new b;for(let ot=0;ot<k;ot++){const ft=ot*P-I;for(let yt=0;yt<V;yt++){const Vt=yt*M-U;et[v]=Vt*_,et[m]=ft*y,et[p]=O,h.push(et.x,et.y,et.z),et[v]=0,et[m]=0,et[p]=A>0?1:-1,c.push(et.x,et.y,et.z),u.push(yt/R),u.push(1-ot/T),Z+=1}}for(let ot=0;ot<T;ot++)for(let ft=0;ft<R;ft++){const yt=f+ft+V*ot,Vt=f+ft+V*(ot+1),Y=f+(ft+1)+V*(ot+1),st=f+(ft+1)+V*ot;l.push(yt,Vt,st),l.push(Vt,Y,st),X+=6}o.addGroup(d,X,w),d+=X,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Et(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function os(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Xe(s){const t={};for(let e=0;e<s.length;e++){const i=os(s[e]);for(const n in i)t[n]=i[n]}return t}function Sd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}const wi={clone:os,merge:Xe};var bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends Ei{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Hc extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Bi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ji=new b,jl=new K,Zl=new K;class ni extends Hc{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,jl,Zl),e.subVectors(Zl,jl)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,h=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/h,n*=r.width/l,i*=r.height/h}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bn=-90,zn=1;class Td extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new ni(Bn,zn,t,e);n.layers=this.layers,this.add(n);const a=new ni(Bn,zn,t,e);a.layers=this.layers,this.add(a);const r=new ni(Bn,zn,t,e);r.layers=this.layers,this.add(r);const o=new ni(Bn,zn,t,e);o.layers=this.layers,this.add(o);const l=new ni(Bn,zn,t,e);l.layers=this.layers,this.add(l);const h=new ni(Bn,zn,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const h of e)this.remove(h);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Vc extends Oe{constructor(t,e,i,n,a,r,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,i,n,a,r,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ad extends ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Vc(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Et(5,5,5),a=new be({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Fe});a.uniforms.tEquirect.value=e;const r=new F(n,a),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=qe),new Td(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,n){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}const Er=new b,Cd=new b,Rd=new Yt;class fn{constructor(t=new b(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Er.subVectors(i,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Er),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Rd.getNormalMatrix(t),n=this.coplanarPoint(Er).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const on=new En,ha=new b;class el{constructor(t=new fn,e=new fn,i=new fn,n=new fn,a=new fn,r=new fn){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],h=n[4],c=n[5],u=n[6],f=n[7],d=n[8],g=n[9],v=n[10],m=n[11],p=n[12],_=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-a,f-h,m-d,x-p).normalize(),i[1].setComponents(l+a,f+h,m+d,x+p).normalize(),i[2].setComponents(l+r,f+c,m+g,x+_).normalize(),i[3].setComponents(l-r,f-c,m-g,x-_).normalize(),i[4].setComponents(l-o,f-u,m-v,x-y).normalize(),e===Bi)i[5].setComponents(l+o,f+u,m+v,x+y).normalize();else if(e===Na)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),on.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),on.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(on)}intersectsSprite(t){return on.center.set(0,0,0),on.radius=.7071067811865476,on.applyMatrix4(t.matrixWorld),this.intersectsSphere(on)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(ha.x=n.normal.x>0?t.max.x:t.min.x,ha.y=n.normal.y>0?t.max.y:t.min.y,ha.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gc(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Pd(s){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,u=h.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,h,c),o.onUploadCallback();let d;if(h instanceof Float32Array)d=s.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=s.SHORT;else if(h instanceof Uint32Array)d=s.UNSIGNED_INT;else if(h instanceof Int32Array)d=s.INT;else if(h instanceof Int8Array)d=s.BYTE;else if(h instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){const c=l.array,u=l.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,c);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:a,update:r}}class Qe extends _e{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<c;p++){const _=p*f-r;for(let y=0;y<h;y++){const x=y*u-a;g.push(x,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const y=_+h*p,x=_+h*(p+1),L=_+1+h*(p+1),A=_+1+h*p;d.push(y,x,A),d.push(x,L,A)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qe(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ld=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Od=`#ifdef USE_AOMAP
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
#endif`,kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wd=`#ifdef USE_IRIDESCENCE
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
#endif`,Xd=`#ifdef USE_BUMPMAP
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tf=`#define PI 3.141592653589793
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
} // validated`,ef=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nf=`vec3 transformedNormal = objectNormal;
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
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",hf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_f=`#ifdef USE_GRADIENTMAP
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
}`,yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sf=`uniform bool receiveShadow;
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
#endif`,bf=`#ifdef USE_ENVMAP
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
#endif`,Ef=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rf=`PhysicalMaterial material;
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
#endif`,Pf=`struct PhysicalMaterial {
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
}`,Lf=`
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
#endif`,Df=`#if defined( RE_IndirectDiffuse )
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Of=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hf=`#if defined( USE_POINTS_UV )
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
#endif`,Vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`#ifdef USE_MORPHTARGETS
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
#endif`,$f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tp=`#ifdef USE_NORMALMAP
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
#endif`,ep=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ap=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,up=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gp=`float getShadowMask() {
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
}`,vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ep=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Up=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Bp=`#define DISTANCE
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
}`,zp=`#define DISTANCE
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`uniform float scale;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Xp=`#include <common>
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,jp=`#define MATCAP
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
}`,Zp=`#define MATCAP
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
}`,Kp=`#define NORMAL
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
}`,Jp=`#define NORMAL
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
}`,Qp=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,s0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,l0=`uniform vec3 color;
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
}`,h0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Ld,alphahash_pars_fragment:Dd,alphamap_fragment:Id,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:Fd,aomap_fragment:Od,aomap_pars_fragment:kd,batching_pars_vertex:Bd,batching_vertex:zd,begin_vertex:Hd,beginnormal_vertex:Vd,bsdfs:Gd,iridescence_fragment:Wd,bumpmap_pars_fragment:Xd,clipping_planes_fragment:qd,clipping_planes_pars_fragment:Yd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:jd,color_fragment:Zd,color_pars_fragment:Kd,color_pars_vertex:Jd,color_vertex:Qd,common:tf,cube_uv_reflection_fragment:ef,defaultnormal_vertex:nf,displacementmap_pars_vertex:sf,displacementmap_vertex:af,emissivemap_fragment:rf,emissivemap_pars_fragment:of,colorspace_fragment:lf,colorspace_pars_fragment:hf,envmap_fragment:cf,envmap_common_pars_fragment:uf,envmap_pars_fragment:df,envmap_pars_vertex:ff,envmap_physical_pars_fragment:bf,envmap_vertex:pf,fog_vertex:mf,fog_pars_vertex:gf,fog_fragment:vf,fog_pars_fragment:xf,gradientmap_pars_fragment:_f,lightmap_pars_fragment:yf,lights_lambert_fragment:Mf,lights_lambert_pars_fragment:wf,lights_pars_begin:Sf,lights_toon_fragment:Ef,lights_toon_pars_fragment:Tf,lights_phong_fragment:Af,lights_phong_pars_fragment:Cf,lights_physical_fragment:Rf,lights_physical_pars_fragment:Pf,lights_fragment_begin:Lf,lights_fragment_maps:Df,lights_fragment_end:If,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:Nf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Of,map_fragment:kf,map_pars_fragment:Bf,map_particle_fragment:zf,map_particle_pars_fragment:Hf,metalnessmap_fragment:Vf,metalnessmap_pars_fragment:Gf,morphinstance_vertex:Wf,morphcolor_vertex:Xf,morphnormal_vertex:qf,morphtarget_pars_vertex:Yf,morphtarget_vertex:$f,normal_fragment_begin:jf,normal_fragment_maps:Zf,normal_pars_fragment:Kf,normal_pars_vertex:Jf,normal_vertex:Qf,normalmap_pars_fragment:tp,clearcoat_normal_fragment_begin:ep,clearcoat_normal_fragment_maps:ip,clearcoat_pars_fragment:np,iridescence_pars_fragment:sp,opaque_fragment:ap,packing:rp,premultiplied_alpha_fragment:op,project_vertex:lp,dithering_fragment:hp,dithering_pars_fragment:cp,roughnessmap_fragment:up,roughnessmap_pars_fragment:dp,shadowmap_pars_fragment:fp,shadowmap_pars_vertex:pp,shadowmap_vertex:mp,shadowmask_pars_fragment:gp,skinbase_vertex:vp,skinning_pars_vertex:xp,skinning_vertex:_p,skinnormal_vertex:yp,specularmap_fragment:Mp,specularmap_pars_fragment:wp,tonemapping_fragment:Sp,tonemapping_pars_fragment:bp,transmission_fragment:Ep,transmission_pars_fragment:Tp,uv_pars_fragment:Ap,uv_pars_vertex:Cp,uv_vertex:Rp,worldpos_vertex:Pp,background_vert:Lp,background_frag:Dp,backgroundCube_vert:Ip,backgroundCube_frag:Up,cube_vert:Np,cube_frag:Fp,depth_vert:Op,depth_frag:kp,distanceRGBA_vert:Bp,distanceRGBA_frag:zp,equirect_vert:Hp,equirect_frag:Vp,linedashed_vert:Gp,linedashed_frag:Wp,meshbasic_vert:Xp,meshbasic_frag:qp,meshlambert_vert:Yp,meshlambert_frag:$p,meshmatcap_vert:jp,meshmatcap_frag:Zp,meshnormal_vert:Kp,meshnormal_frag:Jp,meshphong_vert:Qp,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:i0,meshtoon_vert:n0,meshtoon_frag:s0,points_vert:a0,points_frag:r0,shadow_vert:o0,shadow_frag:l0,sprite_vert:h0,sprite_frag:c0},dt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},yi={basic:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Xe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Xe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Xe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Xe([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Xe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Xe([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Xe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Xe([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Xe([dt.common,dt.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Xe([dt.lights,dt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};yi.physical={uniforms:Xe([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const ca={r:0,b:0,g:0},ln=new xi,u0=new Zt;function d0(s,t,e,i,n,a,r){const o=new Bt(0);let l=a===!0?0:1,h,c,u=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function v(_){let y=!1;const x=g(_);x===null?p(o,l):x&&x.isColor&&(p(x,1),y=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(_,y){const x=g(y);x&&(x.isCubeTexture||x.mapping===Va)?(c===void 0&&(c=new F(new Et(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:os(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),ln.copy(y.backgroundRotation),ln.x*=-1,ln.y*=-1,ln.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ln.y*=-1,ln.z*=-1),c.material.uniforms.envMap.value=x,c.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(u0.makeRotationFromEuler(ln)),c.material.toneMapped=te.getTransfer(x.colorSpace)!==le,(u!==x||f!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new F(new Qe(2,2),new be({name:"BackgroundMaterial",uniforms:os(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=te.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function p(_,y){_.getRGB(ca,zc(s)),i.buffers.color.setClear(ca.r,ca.g,ca.b,y,r)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(o,l)},render:v,addToRenderList:m}}function f0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null);let a=n,r=!1;function o(M,P,U,I,O){let V=!1;const k=u(I,U,P);a!==k&&(a=k,h(a.object)),V=d(M,I,U,O),V&&g(M,I,U,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,x(M,P,U,I),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function h(M){return s.bindVertexArray(M)}function c(M){return s.deleteVertexArray(M)}function u(M,P,U){const I=U.wireframe===!0;let O=i[M.id];O===void 0&&(O={},i[M.id]=O);let V=O[P.id];V===void 0&&(V={},O[P.id]=V);let k=V[I];return k===void 0&&(k=f(l()),V[I]=k),k}function f(M){const P=[],U=[],I=[];for(let O=0;O<e;O++)P[O]=0,U[O]=0,I[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,P,U,I){const O=a.attributes,V=P.attributes;let k=0;const Z=U.getAttributes();for(const X in Z)if(Z[X].location>=0){const ot=O[X];let ft=V[X];if(ft===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;k++}return a.attributesNum!==k||a.index!==I}function g(M,P,U,I){const O={},V=P.attributes;let k=0;const Z=U.getAttributes();for(const X in Z)if(Z[X].location>=0){let ot=V[X];ot===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));const ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),O[X]=ft,k++}a.attributes=O,a.attributesNum=k,a.index=I}function v(){const M=a.newAttributes;for(let P=0,U=M.length;P<U;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const U=a.newAttributes,I=a.enabledAttributes,O=a.attributeDivisors;U[M]=1,I[M]===0&&(s.enableVertexAttribArray(M),I[M]=1),O[M]!==P&&(s.vertexAttribDivisor(M,P),O[M]=P)}function _(){const M=a.newAttributes,P=a.enabledAttributes;for(let U=0,I=P.length;U<I;U++)P[U]!==M[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function y(M,P,U,I,O,V,k){k===!0?s.vertexAttribIPointer(M,P,U,O,V):s.vertexAttribPointer(M,P,U,I,O,V)}function x(M,P,U,I){v();const O=I.attributes,V=U.getAttributes(),k=P.defaultAttributeValues;for(const Z in V){const X=V[Z];if(X.location>=0){let et=O[Z];if(et===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){const ot=et.normalized,ft=et.itemSize,yt=t.get(et);if(yt===void 0)continue;const Vt=yt.buffer,Y=yt.type,st=yt.bytesPerElement,Mt=Y===s.INT||Y===s.UNSIGNED_INT||et.gpuType===Yo;if(et.isInterleavedBufferAttribute){const at=et.data,Tt=at.stride,Ft=et.offset;if(at.isInstancedInterleavedBuffer){for(let Ut=0;Ut<X.locationSize;Ut++)p(X.location+Ut,at.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ut=0;Ut<X.locationSize;Ut++)m(X.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let Ut=0;Ut<X.locationSize;Ut++)y(X.location+Ut,ft/X.locationSize,Y,ot,Tt*st,(Ft+ft/X.locationSize*Ut)*st,Mt)}else{if(et.isInstancedBufferAttribute){for(let at=0;at<X.locationSize;at++)p(X.location+at,et.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let at=0;at<X.locationSize;at++)m(X.location+at);s.bindBuffer(s.ARRAY_BUFFER,Vt);for(let at=0;at<X.locationSize;at++)y(X.location+at,ft/X.locationSize,Y,ot,ft*st,ft/X.locationSize*at*st,Mt)}}else if(k!==void 0){const ot=k[Z];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(X.location,ot);break;case 3:s.vertexAttrib3fv(X.location,ot);break;case 4:s.vertexAttrib4fv(X.location,ot);break;default:s.vertexAttrib1fv(X.location,ot)}}}}_()}function L(){T();for(const M in i){const P=i[M];for(const U in P){const I=P[U];for(const O in I)c(I[O].object),delete I[O];delete P[U]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const U in P){const I=P[U];for(const O in I)c(I[O].object),delete I[O];delete P[U]}delete i[M.id]}function R(M){for(const P in i){const U=i[P];if(U[M.id]===void 0)continue;const I=U[M.id];for(const O in I)c(I[O].object),delete I[O];delete U[M.id]}}function T(){w(),r=!0,a!==n&&(a=n,h(a.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:T,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function p0(s,t,e){let i;function n(h){i=h}function a(h,c){s.drawArrays(i,h,c),e.update(c,i,1)}function r(h,c,u){u!==0&&(s.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];e.update(d,i,1)}function l(h,c,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)r(h[g],c[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,c,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*f[v];e.update(g,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function m0(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){return!(R!==hi&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const T=R===Ye&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Si&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==si&&!T)}function l(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:L,maxSamples:A}}function g0(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new fn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||a&&!m)a?c(null):h();else{const _=a?0:i,y=_*4;let x=p.clippingState||null;l.value=x,x=c(g,f,y,d);for(let L=0;L!==y;++L)x[L]=e[L];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)r.copy(u[y]).applyMatrix4(_,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function v0(s){let t=new WeakMap;function e(r,o){return o===Ua?r.mapping=as:o===so&&(r.mapping=rs),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ua||o===so)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const h=new Ad(l.height);return h.fromEquirectangularTexture(s,r),t.set(r,h),r.addEventListener("dispose",n),e(h.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}class il extends Hc{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,r=a+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Jn=4,Kl=[.125,.215,.35,.446,.526,.582],mn=20,Tr=new il,Jl=new Bt;let Ar=null,Cr=0,Rr=0,Pr=!1;const pn=(1+Math.sqrt(5))/2,Hn=1/pn,Ql=[new b(-pn,Hn,0),new b(pn,Hn,0),new b(-Hn,0,pn),new b(Hn,0,pn),new b(0,pn,-Hn),new b(0,pn,Hn),new b(-1,1,-1),new b(1,1,-1),new b(-1,1,1),new b(1,1,1)];class No{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Ar=this._renderer.getRenderTarget(),Cr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,i,n,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ar,Cr,Rr),this._renderer.xr.enabled=Pr,t.scissorTest=!1,ua(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===rs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ar=this._renderer.getRenderTarget(),Cr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Ye,format:hi,colorSpace:wn,depthBuffer:!1},n=th(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=x0(a)),this._blurMaterial=_0(a,t,e)}return n}_compileMaterial(t){const e=new F(this._lodPlanes[0],t);this._renderer.compile(e,Tr)}_sceneToCubeUV(t,e,i,n){const o=new ni(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(Jl),c.toneMapping=Qi,c.autoClear=!1;const d=new he({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new F(new Et,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(Jl),v=!0);for(let p=0;p<6;p++){const _=p%3;_===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):_===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));const y=this._cubeSize;ua(n,_*y,p>2?y:0,y,y),c.setRenderTarget(n),v&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===as||t.mapping===rs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new F(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;ua(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Tr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=Ql[(n-a-1)%Ql.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const l=this._renderer,h=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new F(this._lodPlanes[n],h),f=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*mn-1),v=a/g,m=isFinite(a)?1+Math.floor(c*v):mn;m>mn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${mn}`);const p=[];let _=0;for(let R=0;R<mn;++R){const T=R/v,w=Math.exp(-T*T/2);p.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;const x=this._sizeLods[n],L=3*x*(n>y-Jn?n-y+Jn:0),A=4*(this._cubeSize-x);ua(e,L,A,3*x,2*x),l.setRenderTarget(e),l.render(u,Tr)}}function x0(s){const t=[],e=[],i=[];let n=s;const a=s-Jn+1+Kl.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>s-Jn?l=Kl[r-s+Jn-1]:r===0&&(l=0),i.push(l);const h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*d),y=new Float32Array(m*g*d),x=new Float32Array(p*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,T=A>2?0:-1,w=[R,T,0,R+2/3,T,0,R+2/3,T+1,0,R,T,0,R+2/3,T+1,0,R,T+1,0];_.set(w,v*g*A),y.set(f,m*g*A);const M=[A,A,A,A,A,A];x.set(M,p*g*A)}const L=new _e;L.setAttribute("position",new ke(_,v)),L.setAttribute("uv",new ke(y,m)),L.setAttribute("faceIndex",new ke(x,p)),t.push(L),n>Jn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function th(s,t,e){const i=new ai(s,t,e);return i.texture.mapping=Va,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ua(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function _0(s,t,e){const i=new Float32Array(mn),n=new b(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:mn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:nl(),fragmentShader:`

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
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function eh(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nl(),fragmentShader:`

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
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function ih(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fe,depthTest:!1,depthWrite:!1})}function nl(){return`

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
	`}function y0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,h=l===Ua||l===so,c=l===as||l===rs;if(h||c){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new No(s)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return h&&d&&d.height>0||c&&d&&n(d)?(e===null&&(e=new No(s)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function n(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function a(o){const l=o.target;l.removeEventListener("dispose",a);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function M0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Cs("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function w0(s,t,e,i){const n={},a=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",r),delete n[f.id];const d=a.get(f);d&&(t.remove(d),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return n[f.id]===!0||(f.addEventListener("dispose",r),n[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function h(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){const L=_[y+0],A=_[y+1],R=_[y+2];f.push(L,A,A,R,R,L)}}else if(g!==void 0){const _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){const L=y+0,A=y+1,R=y+2;f.push(L,A,A,R,R,L)}}else return;const m=new(Uc(f)?Bc:kc)(f,1);m.version=v;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function c(u){const f=a.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function S0(s,t,e){let i;function n(f){i=f}let a,r;function o(f){a=f.type,r=f.bytesPerElement}function l(f,d){s.drawElements(i,d,a,f*r),e.update(d,i,1)}function h(f,d,g){g!==0&&(s.drawElementsInstanced(i,d,a,f*r,g),e.update(d,i,g))}function c(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)h(f[p]/r,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,a,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=d[_]*v[_];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function b0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function E0(s,t,e){const i=new WeakMap,n=new de;function a(r,o,l){const h=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=o.attributes.position.count*y,L=1;x>t.maxTextureSize&&(L=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const A=new Float32Array(x*L*4*u),R=new Fc(A,x,L,u);R.type=si,R.needsUpdate=!0;const T=y*4;for(let M=0;M<u;M++){const P=m[M],U=p[M],I=_[M],O=x*L*4*M;for(let V=0;V<P.count;V++){const k=V*T;d===!0&&(n.fromBufferAttribute(P,V),A[O+k+0]=n.x,A[O+k+1]=n.y,A[O+k+2]=n.z,A[O+k+3]=0),g===!0&&(n.fromBufferAttribute(U,V),A[O+k+4]=n.x,A[O+k+5]=n.y,A[O+k+6]=n.z,A[O+k+7]=0),v===!0&&(n.fromBufferAttribute(I,V),A[O+k+8]=n.x,A[O+k+9]=n.y,A[O+k+10]=n.z,A[O+k+11]=I.itemSize===4?n.w:1)}}f={count:u,texture:R,size:new K(x,L)},i.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];const g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:a}}function T0(s,t,e,i){let n=new WeakMap;function a(l){const h=i.render.frame,c=l.geometry,u=t.get(l,c);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;n.get(f)!==h&&(f.update(),n.set(f,h))}return u}function r(){n=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:r}}class sl extends Oe{constructor(t,e,i,n,a,r,o,l,h,c=es){if(c!==es&&c!==yn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===es&&(i=xn),i===void 0&&c===yn&&(i=_n),super(null,n,a,r,o,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wc=new Oe,nh=new sl(1,1),Xc=new Fc,qc=new hd,Yc=new Vc,sh=[],ah=[],rh=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function us(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=sh[n];if(a===void 0&&(a=new Float32Array(n),sh[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function qa(s,t){let e=ah[t];e===void 0&&(e=new Int32Array(t),ah[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function A0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function L0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;lh.set(i),s.uniformMatrix2fv(this.addr,!1,lh),Le(e,i)}}function D0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;oh.set(i),s.uniformMatrix3fv(this.addr,!1,oh),Le(e,i)}}function I0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;rh.set(i),s.uniformMatrix4fv(this.addr,!1,rh),Le(e,i)}}function U0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function k0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function H0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function V0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(nh.compareFunction=Ic,a=nh):a=Wc,e.setTexture2D(t||a,n)}function G0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||qc,n)}function W0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Yc,n)}function X0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Xc,n)}function q0(s){switch(s){case 5126:return A0;case 35664:return C0;case 35665:return R0;case 35666:return P0;case 35674:return L0;case 35675:return D0;case 35676:return I0;case 5124:case 35670:return U0;case 35667:case 35671:return N0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return k0;case 36294:return B0;case 36295:return z0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return G0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function Y0(s,t){s.uniform1fv(this.addr,t)}function $0(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function j0(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function Z0(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function K0(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function J0(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Q0(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tm(s,t){s.uniform1iv(this.addr,t)}function em(s,t){s.uniform2iv(this.addr,t)}function im(s,t){s.uniform3iv(this.addr,t)}function nm(s,t){s.uniform4iv(this.addr,t)}function sm(s,t){s.uniform1uiv(this.addr,t)}function am(s,t){s.uniform2uiv(this.addr,t)}function rm(s,t){s.uniform3uiv(this.addr,t)}function om(s,t){s.uniform4uiv(this.addr,t)}function lm(s,t,e){const i=this.cache,n=t.length,a=qa(e,n);Pe(i,a)||(s.uniform1iv(this.addr,a),Le(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Wc,a[r])}function hm(s,t,e){const i=this.cache,n=t.length,a=qa(e,n);Pe(i,a)||(s.uniform1iv(this.addr,a),Le(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||qc,a[r])}function cm(s,t,e){const i=this.cache,n=t.length,a=qa(e,n);Pe(i,a)||(s.uniform1iv(this.addr,a),Le(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||Yc,a[r])}function um(s,t,e){const i=this.cache,n=t.length,a=qa(e,n);Pe(i,a)||(s.uniform1iv(this.addr,a),Le(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Xc,a[r])}function dm(s){switch(s){case 5126:return Y0;case 35664:return $0;case 35665:return j0;case 35666:return Z0;case 35674:return K0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tm;case 35667:case 35671:return em;case 35668:case 35672:return im;case 35669:case 35673:return nm;case 5125:return sm;case 36294:return am;case 36295:return rm;case 36296:return om;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return um}}class fm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=q0(e.type)}}class pm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dm(e.type)}}class mm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const Lr=/(\w+)(\])?(\[|\.)?/g;function hh(s,t){s.seq.push(t),s.map[t.id]=t}function gm(s,t,e){const i=s.name,n=i.length;for(Lr.lastIndex=0;;){const a=Lr.exec(i),r=Lr.lastIndex;let o=a[1];const l=a[2]==="]",h=a[3];if(l&&(o=o|0),h===void 0||h==="["&&r+2===n){hh(e,h===void 0?new fm(o,s,t):new pm(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new mm(o),hh(e,u)),e=u}}}class Da{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);gm(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function ch(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const vm=37297;let xm=0;function _m(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const uh=new Yt;function ym(s){te._getMatrix(uh,te.workingColorSpace,s);const t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Wa:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function dh(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+_m(s.getShaderSource(t),r)}else return n}function Mm(s,t){const e=ym(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wm(s,t){let e;switch(t){case vc:e="Linear";break;case xc:e="Reinhard";break;case _c:e="Cineon";break;case qo:e="ACESFilmic";break;case yc:e="AgX";break;case Mc:e="Neutral";break;case Gu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const da=new b;function Sm(){te.getLuminanceCoefficients(da);const s=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Em(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tm(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Rs(s){return s!==""}function fh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ph(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Am=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(s){return s.replace(Am,Rm)}const Cm=new Map;function Rm(s,t){let e=$t[t];if(e===void 0){const i=Cm.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fo(e)}const Pm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(s){return s.replace(Pm,Lm)}function Lm(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function gh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Dm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===pc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===mc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Im(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case as:case rs:t="ENVMAP_TYPE_CUBE";break;case Va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Um(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case rs:t="ENVMAP_MODE_REFRACTION";break}return t}function Nm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Xo:t="ENVMAP_BLENDING_MULTIPLY";break;case Hu:t="ENVMAP_BLENDING_MIX";break;case Vu:t="ENVMAP_BLENDING_ADD";break}return t}function Fm(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Om(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Dm(e),h=Im(e),c=Um(e),u=Nm(e),f=Fm(e),d=bm(e),g=Em(a),v=n.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?$t.tonemapping_pars_fragment:"",e.toneMapping!==Qi?wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Mm("linearToOutputTexel",e.outputColorSpace),Sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),r=Fo(r),r=fh(r,e),r=ph(r,e),o=Fo(o),o=fh(o,e),o=ph(o,e),r=mh(r),o=mh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=_+m+r,x=_+p+o,L=ch(n,n.VERTEX_SHADER,y),A=ch(n,n.FRAGMENT_SHADER,x);n.attachShader(v,L),n.attachShader(v,A),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function R(P){if(s.debug.checkShaderErrors){const U=n.getProgramInfoLog(v).trim(),I=n.getShaderInfoLog(L).trim(),O=n.getShaderInfoLog(A).trim();let V=!0,k=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,L,A);else{const Z=dh(n,L,"vertex"),X=dh(n,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+Z+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||O==="")&&(k=!1);k&&(P.diagnostics={runnable:V,programLog:U,vertexShader:{log:I,prefix:m},fragmentShader:{log:O,prefix:p}})}n.deleteShader(L),n.deleteShader(A),T=new Da(n,v),w=Tm(n,v)}let T;this.getUniforms=function(){return T===void 0&&R(this),T};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,vm)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=xm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}let km=0;class Bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new zm(t),e.set(t,i)),i}}class zm{constructor(t){this.id=km++,this.code=t,this.usedTimes=0}}function Hm(s,t,e,i,n,a,r){const o=new tl,l=new Bm,h=new Set,c=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures;let d=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,M,P,U,I){const O=U.fog,V=I.geometry,k=w.isMeshStandardMaterial?U.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),X=Z&&Z.mapping===Va?Z.image.height:null,et=g[w.type];w.precision!==null&&(d=n.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));const ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ft=ot!==void 0?ot.length:0;let yt=0;V.morphAttributes.position!==void 0&&(yt=1),V.morphAttributes.normal!==void 0&&(yt=2),V.morphAttributes.color!==void 0&&(yt=3);let Vt,Y,st,Mt;if(et){const oe=yi[et];Vt=oe.vertexShader,Y=oe.fragmentShader}else Vt=w.vertexShader,Y=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),Mt=l.getFragmentShaderID(w);const at=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Ft=I.isInstancedMesh===!0,Ut=I.isBatchedMesh===!0,Kt=!!w.map,J=!!w.matcap,rt=!!Z,D=!!w.aoMap,At=!!w.lightMap,it=!!w.bumpMap,xt=!!w.normalMap,ht=!!w.displacementMap,Ot=!!w.emissiveMap,mt=!!w.metalnessMap,C=!!w.roughnessMap,S=w.anisotropy>0,H=w.clearcoat>0,$=w.dispersion>0,tt=w.iridescence>0,j=w.sheen>0,bt=w.transmission>0,ct=S&&!!w.anisotropyMap,pt=H&&!!w.clearcoatMap,Wt=H&&!!w.clearcoatNormalMap,nt=H&&!!w.clearcoatRoughnessMap,wt=tt&&!!w.iridescenceMap,kt=tt&&!!w.iridescenceThicknessMap,zt=j&&!!w.sheenColorMap,St=j&&!!w.sheenRoughnessMap,Jt=!!w.specularMap,Ht=!!w.specularColorMap,ie=!!w.specularIntensityMap,N=bt&&!!w.transmissionMap,ut=bt&&!!w.thicknessMap,q=!!w.gradientMap,Q=!!w.alphaMap,_t=w.alphaTest>0,gt=!!w.alphaHash,Xt=!!w.extensions;let Me=Qi;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Me=s.toneMapping);const Be={shaderID:et,shaderType:w.type,shaderName:w.name,vertexShader:Vt,fragmentShader:Y,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:Mt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&I._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&I.instanceColor!==null,instancingMorph:Ft&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:wn,alphaToCoverage:!!w.alphaToCoverage,map:Kt,matcap:J,envMap:rt,envMapMode:rt&&Z.mapping,envMapCubeUVHeight:X,aoMap:D,lightMap:At,bumpMap:it,normalMap:xt,displacementMap:f&&ht,emissiveMap:Ot,normalMapObjectSpace:xt&&w.normalMapType===qu,normalMapTangentSpace:xt&&w.normalMapType===Ga,metalnessMap:mt,roughnessMap:C,anisotropy:S,anisotropyMap:ct,clearcoat:H,clearcoatMap:pt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:nt,dispersion:$,iridescence:tt,iridescenceMap:wt,iridescenceThicknessMap:kt,sheen:j,sheenColorMap:zt,sheenRoughnessMap:St,specularMap:Jt,specularColorMap:Ht,specularIntensityMap:ie,transmission:bt,transmissionMap:N,thicknessMap:ut,gradientMap:q,opaque:w.transparent===!1&&w.blending===gn&&w.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:gt,combine:w.combine,mapUv:Kt&&v(w.map.channel),aoMapUv:D&&v(w.aoMap.channel),lightMapUv:At&&v(w.lightMap.channel),bumpMapUv:it&&v(w.bumpMap.channel),normalMapUv:xt&&v(w.normalMap.channel),displacementMapUv:ht&&v(w.displacementMap.channel),emissiveMapUv:Ot&&v(w.emissiveMap.channel),metalnessMapUv:mt&&v(w.metalnessMap.channel),roughnessMapUv:C&&v(w.roughnessMap.channel),anisotropyMapUv:ct&&v(w.anisotropyMap.channel),clearcoatMapUv:pt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(w.sheenRoughnessMap.channel),specularMapUv:Jt&&v(w.specularMap.channel),specularColorMapUv:Ht&&v(w.specularColorMap.channel),specularIntensityMapUv:ie&&v(w.specularIntensityMap.channel),transmissionMapUv:N&&v(w.transmissionMap.channel),thicknessMapUv:ut&&v(w.thicknessMap.channel),alphaMapUv:Q&&v(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(xt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(Kt||Q),fog:!!O,useFog:w.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:I.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Me,decodeVideoTexture:Kt&&w.map.isVideoTexture===!0&&te.getTransfer(w.map.colorSpace)===le,decodeVideoTextureEmissive:Ot&&w.emissiveMap.isVideoTexture===!0&&te.getTransfer(w.emissiveMap.colorSpace)===le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ae,flipSided:w.side===$e,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||Ut)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Be.vertexUv1s=h.has(1),Be.vertexUv2s=h.has(2),Be.vertexUv3s=h.has(3),h.clear(),Be}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)M.push(P),M.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const M=g[w.type];let P;if(M){const U=yi[M];P=wi.clone(U.uniforms)}else P=w.uniforms;return P}function L(w,M){let P;for(let U=0,I=c.length;U<I;U++){const O=c[U];if(O.cacheKey===M){P=O,++P.usedTimes;break}}return P===void 0&&(P=new Om(s,M,w,a),c.push(P)),P}function A(w){if(--w.usedTimes===0){const M=c.indexOf(w);c[M]=c[c.length-1],c.pop(),w.destroy()}}function R(w){l.remove(w)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:T}}function Vm(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function Gm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function vh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function xh(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u,f,d,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=r(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function h(u,f){e.length>1&&e.sort(u||Gm),i.length>1&&i.sort(f||vh),n.length>1&&n.sort(f||vh)}function c(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:c,sort:h}}function Wm(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new xh,s.set(i,[r])):n>=a.length?(r=new xh,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new b,color:new Bt};break;case"SpotLight":e={position:new b,direction:new b,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new b,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new b,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new b,halfWidth:new b,halfHeight:new b};break}return s[t.id]=e,e}}}function qm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Ym=0;function $m(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jm(s){const t=new Xm,e=qm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new b);const n=new b,a=new Zt,r=new Zt;function o(h){let c=0,u=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,L=0,A=0,R=0;h.sort($m);for(let w=0,M=h.length;w<M;w++){const P=h[w],U=P.color,I=P.intensity,O=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=U.r*I,u+=U.g*I,f+=U.b*I;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],I);R++}else if(P.isDirectionalLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const Z=P.shadow,X=e.get(P);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,i.directionalShadow[d]=X,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=k,d++}else if(P.isSpotLight){const k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(U).multiplyScalar(I),k.distance=O,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[v]=k;const Z=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,Z.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=Z.matrix,P.castShadow){const X=e.get(P);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=V,x++}v++}else if(P.isRectAreaLight){const k=t.get(P);k.color.copy(U).multiplyScalar(I),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=k,m++}else if(P.isPointLight){const k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){const Z=P.shadow,X=e.get(P);X.shadowIntensity=Z.intensity,X.shadowBias=Z.bias,X.shadowNormalBias=Z.normalBias,X.shadowRadius=Z.radius,X.shadowMapSize=Z.mapSize,X.shadowCameraNear=Z.camera.near,X.shadowCameraFar=Z.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=P.shadow.matrix,y++}i.point[g]=k,g++}else if(P.isHemisphereLight){const k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(I),k.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[p]=k,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;const T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==x||T.numSpotMaps!==L||T.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+L-A,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,T.directionalLength=d,T.pointLength=g,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=x,T.numSpotMaps=L,T.numLightProbes=R,i.version=Ym++)}function l(h,c){let u=0,f=0,d=0,g=0,v=0;const m=c.matrixWorldInverse;for(let p=0,_=h.length;p<_;p++){const y=h[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const x=i.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function _h(s){const t=new jm(s),e=[],i=[];function n(c){h.camera=c,e.length=0,i.length=0}function a(c){e.push(c)}function r(c){i.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:h,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function Zm(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new _h(s),t.set(n,[o])):a>=r.length?(o=new _h(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class $c extends Ei{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Km extends Ei{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`;function tg(s,t,e){let i=new el;const n=new K,a=new K,r=new de,o=new $c({depthPacking:Dc}),l=new Km,h={},c=e.maxTextureSize,u={[tn]:$e,[$e]:tn,[Ae]:Ae},f=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:Jm,fragmentShader:Qm}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new F(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let p=this.type;this.render=function(A,R,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Fe),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=p!==Fi&&this.type===Fi,O=p===Fi&&this.type!==Fi;for(let V=0,k=A.length;V<k;V++){const Z=A[V],X=Z.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;n.copy(X.mapSize);const et=X.getFrameExtents();if(n.multiply(et),a.copy(X.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(a.x=Math.floor(c/et.x),n.x=a.x*et.x,X.mapSize.x=a.x),n.y>c&&(a.y=Math.floor(c/et.y),n.y=a.y*et.y,X.mapSize.y=a.y)),X.map===null||I===!0||O===!0){const ft=this.type!==Fi?{minFilter:je,magFilter:je}:{};X.map!==null&&X.map.dispose(),X.map=new ai(n.x,n.y,ft),X.map.texture.name=Z.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const ot=X.getViewportCount();for(let ft=0;ft<ot;ft++){const yt=X.getViewport(ft);r.set(a.x*yt.x,a.y*yt.y,a.x*yt.z,a.y*yt.w),U.viewport(r),X.updateMatrices(Z,ft),i=X.getFrustum(),x(R,T,X.camera,Z,this.type)}X.isPointLightShadow!==!0&&this.type===Fi&&_(X,T),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,P)};function _(A,R){const T=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ai(n.x,n.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(R,null,T,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(R,null,T,d,v,null)}function y(A,R,T,w){let M=null;const P=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=T.isPointLight===!0?l:o,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const U=M.uuid,I=R.uuid;let O=h[U];O===void 0&&(O={},h[U]=O);let V=O[I];V===void 0&&(V=M.clone(),O[I]=V,R.addEventListener("dispose",L)),M=V}if(M.visible=R.visible,M.wireframe=R.wireframe,w===Fi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=T}return M}function x(A,R,T,w,M){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const I=t.update(A),O=A.material;if(Array.isArray(O)){const V=I.groups;for(let k=0,Z=V.length;k<Z;k++){const X=V[k],et=O[X.materialIndex];if(et&&et.visible){const ot=y(A,et,w,M);A.onBeforeShadow(s,A,R,T,I,ot,X),s.renderBufferDirect(T,null,I,ot,A,X),A.onAfterShadow(s,A,R,T,I,ot,X)}}}else if(O.visible){const V=y(A,O,w,M);A.onBeforeShadow(s,A,R,T,I,V,null),s.renderBufferDirect(T,null,I,V,A,null),A.onAfterShadow(s,A,R,T,I,V,null)}}const U=A.children;for(let I=0,O=U.length;I<O;I++)x(U[I],R,T,w,M)}function L(A){A.target.removeEventListener("dispose",L);for(const T in h){const w=h[T],M=A.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const eg={[Kr]:Jr,[Qr]:io,[to]:no,[ss]:eo,[Jr]:Kr,[io]:Qr,[no]:to,[eo]:ss};function ig(s,t){function e(){let N=!1;const ut=new de;let q=null;const Q=new de(0,0,0,0);return{setMask:function(_t){q!==_t&&!N&&(s.colorMask(_t,_t,_t,_t),q=_t)},setLocked:function(_t){N=_t},setClear:function(_t,gt,Xt,Me,Be){Be===!0&&(_t*=Me,gt*=Me,Xt*=Me),ut.set(_t,gt,Xt,Me),Q.equals(ut)===!1&&(s.clearColor(_t,gt,Xt,Me),Q.copy(ut))},reset:function(){N=!1,q=null,Q.set(-1,0,0,0)}}}function i(){let N=!1,ut=!1,q=null,Q=null,_t=null;return{setReversed:function(gt){if(ut!==gt){const Xt=t.get("EXT_clip_control");ut?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const Me=_t;_t=null,this.setClear(Me)}ut=gt},getReversed:function(){return ut},setTest:function(gt){gt?at(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(gt){q!==gt&&!N&&(s.depthMask(gt),q=gt)},setFunc:function(gt){if(ut&&(gt=eg[gt]),Q!==gt){switch(gt){case Kr:s.depthFunc(s.NEVER);break;case Jr:s.depthFunc(s.ALWAYS);break;case Qr:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case to:s.depthFunc(s.EQUAL);break;case eo:s.depthFunc(s.GEQUAL);break;case io:s.depthFunc(s.GREATER);break;case no:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=gt}},setLocked:function(gt){N=gt},setClear:function(gt){_t!==gt&&(ut&&(gt=1-gt),s.clearDepth(gt),_t=gt)},reset:function(){N=!1,q=null,Q=null,_t=null,ut=!1}}}function n(){let N=!1,ut=null,q=null,Q=null,_t=null,gt=null,Xt=null,Me=null,Be=null;return{setTest:function(oe){N||(oe?at(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(oe){ut!==oe&&!N&&(s.stencilMask(oe),ut=oe)},setFunc:function(oe,ci,Ai){(q!==oe||Q!==ci||_t!==Ai)&&(s.stencilFunc(oe,ci,Ai),q=oe,Q=ci,_t=Ai)},setOp:function(oe,ci,Ai){(gt!==oe||Xt!==ci||Me!==Ai)&&(s.stencilOp(oe,ci,Ai),gt=oe,Xt=ci,Me=Ai)},setLocked:function(oe){N=oe},setClear:function(oe){Be!==oe&&(s.clearStencil(oe),Be=oe)},reset:function(){N=!1,ut=null,q=null,Q=null,_t=null,gt=null,Xt=null,Me=null,Be=null}}}const a=new e,r=new i,o=new n,l=new WeakMap,h=new WeakMap;let c={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,L=null,A=null,R=new Bt(0,0,0),T=0,w=!1,M=null,P=null,U=null,I=null,O=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=Z>=2);let et=null,ot={};const ft=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),Vt=new de().fromArray(ft),Y=new de().fromArray(yt);function st(N,ut,q,Q){const _t=new Uint8Array(4),gt=s.createTexture();s.bindTexture(N,gt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<q;Xt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,_t):s.texImage2D(ut+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_t);return gt}const Mt={};Mt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),Mt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Mt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),at(s.DEPTH_TEST),r.setFunc(ss),it(!1),xt(Tl),at(s.CULL_FACE),D(Fe);function at(N){c[N]!==!0&&(s.enable(N),c[N]=!0)}function Tt(N){c[N]!==!1&&(s.disable(N),c[N]=!1)}function Ft(N,ut){return u[N]!==ut?(s.bindFramebuffer(N,ut),u[N]=ut,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Ut(N,ut){let q=d,Q=!1;if(N){q=f.get(ut),q===void 0&&(q=[],f.set(ut,q));const _t=N.textures;if(q.length!==_t.length||q[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Xt=_t.length;gt<Xt;gt++)q[gt]=s.COLOR_ATTACHMENT0+gt;q.length=_t.length,Q=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,Q=!0);Q&&s.drawBuffers(q)}function Kt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const J={[gi]:s.FUNC_ADD,[Au]:s.FUNC_SUBTRACT,[Cu]:s.FUNC_REVERSE_SUBTRACT};J[Ru]=s.MIN,J[Pu]=s.MAX;const rt={[As]:s.ZERO,[Lu]:s.ONE,[Du]:s.SRC_COLOR,[Yr]:s.SRC_ALPHA,[Fu]:s.SRC_ALPHA_SATURATE,[Zr]:s.DST_COLOR,[jr]:s.DST_ALPHA,[Iu]:s.ONE_MINUS_SRC_COLOR,[$r]:s.ONE_MINUS_SRC_ALPHA,[Nu]:s.ONE_MINUS_DST_COLOR,[Uu]:s.ONE_MINUS_DST_ALPHA,[Ou]:s.CONSTANT_COLOR,[ku]:s.ONE_MINUS_CONSTANT_COLOR,[Bu]:s.CONSTANT_ALPHA,[zu]:s.ONE_MINUS_CONSTANT_ALPHA};function D(N,ut,q,Q,_t,gt,Xt,Me,Be,oe){if(N===Fe){v===!0&&(Tt(s.BLEND),v=!1);return}if(v===!1&&(at(s.BLEND),v=!0),N!==gc){if(N!==m||oe!==w){if((p!==gi||x!==gi)&&(s.blendEquation(s.FUNC_ADD),p=gi,x=gi),oe)switch(N){case gn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Je:s.blendFunc(s.ONE,s.ONE);break;case Al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case gn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Je:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Al:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,y=null,L=null,A=null,R.set(0,0,0),T=0,m=N,w=oe}return}_t=_t||ut,gt=gt||q,Xt=Xt||Q,(ut!==p||_t!==x)&&(s.blendEquationSeparate(J[ut],J[_t]),p=ut,x=_t),(q!==_||Q!==y||gt!==L||Xt!==A)&&(s.blendFuncSeparate(rt[q],rt[Q],rt[gt],rt[Xt]),_=q,y=Q,L=gt,A=Xt),(Me.equals(R)===!1||Be!==T)&&(s.blendColor(Me.r,Me.g,Me.b,Be),R.copy(Me),T=Be),m=N,w=!1}function At(N,ut){N.side===Ae?Tt(s.CULL_FACE):at(s.CULL_FACE);let q=N.side===$e;ut&&(q=!q),it(q),N.blending===gn&&N.transparent===!1?D(Fe):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);const Q=N.stencilWrite;o.setTest(Q),Q&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ot(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function it(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function xt(N){N!==Eu?(at(s.CULL_FACE),N!==P&&(N===Tl?s.cullFace(s.BACK):N===Tu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),P=N}function ht(N){N!==U&&(k&&s.lineWidth(N),U=N)}function Ot(N,ut,q){N?(at(s.POLYGON_OFFSET_FILL),(I!==ut||O!==q)&&(s.polygonOffset(ut,q),I=ut,O=q)):Tt(s.POLYGON_OFFSET_FILL)}function mt(N){N?at(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function C(N){N===void 0&&(N=s.TEXTURE0+V-1),et!==N&&(s.activeTexture(N),et=N)}function S(N,ut,q){q===void 0&&(et===null?q=s.TEXTURE0+V-1:q=et);let Q=ot[q];Q===void 0&&(Q={type:void 0,texture:void 0},ot[q]=Q),(Q.type!==N||Q.texture!==ut)&&(et!==q&&(s.activeTexture(q),et=q),s.bindTexture(N,ut||Mt[N]),Q.type=N,Q.texture=ut)}function H(){const N=ot[et];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function nt(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(N){Vt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Vt.copy(N))}function St(N){Y.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function Jt(N,ut){let q=h.get(ut);q===void 0&&(q=new WeakMap,h.set(ut,q));let Q=q.get(N);Q===void 0&&(Q=s.getUniformBlockIndex(ut,N.name),q.set(N,Q))}function Ht(N,ut){const Q=h.get(ut).get(N);l.get(ut)!==Q&&(s.uniformBlockBinding(ut,Q,N.__bindingPointIndex),l.set(ut,Q))}function ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},et=null,ot={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,L=null,A=null,R=new Bt(0,0,0),T=0,w=!1,M=null,P=null,U=null,I=null,O=null,Vt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:at,disable:Tt,bindFramebuffer:Ft,drawBuffers:Ut,useProgram:Kt,setBlending:D,setMaterial:At,setFlipSided:it,setCullFace:xt,setLineWidth:ht,setPolygonOffset:Ot,setScissorTest:mt,activeTexture:C,bindTexture:S,unbindTexture:H,compressedTexImage2D:$,compressedTexImage3D:tt,texImage2D:wt,texImage3D:kt,updateUBOMapping:Jt,uniformBlockBinding:Ht,texStorage2D:Wt,texStorage3D:nt,texSubImage2D:j,texSubImage3D:bt,compressedTexSubImage2D:ct,compressedTexSubImage3D:pt,scissor:zt,viewport:St,reset:ie}}function yh(s,t,e,i){const n=ng(i);switch(e){case Tc:return s*t;case Cc:return s*t;case Rc:return s*t*2;case Zo:return s*t/n.components*n.byteLength;case Ko:return s*t/n.components*n.byteLength;case Pc:return s*t*2/n.components*n.byteLength;case Jo:return s*t*2/n.components*n.byteLength;case Ac:return s*t*3/n.components*n.byteLength;case hi:return s*t*4/n.components*n.byteLength;case Qo:return s*t*4/n.components*n.byteLength;case Aa:case Ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ra:case Pa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case oo:case ho:return Math.max(s,16)*Math.max(t,8)/4;case ro:case lo:return Math.max(s,8)*Math.max(t,8)/2;case co:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case La:case Co:case Ro:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lc:case Po:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Lo:case Do:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ng(s){switch(s){case Si:case Sc:return{byteLength:1,components:1};case Ns:case bc:case Ye:return{byteLength:2,components:1};case $o:case jo:return{byteLength:2,components:4};case xn:case Yo:case si:return{byteLength:4,components:1};case Ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function sg(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new K,c=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return d?new OffscreenCanvas(C,S):Fs("canvas")}function v(C,S,H){let $=1;const tt=mt(C);if((tt.width>H||tt.height>H)&&($=H/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const j=Math.floor($*tt.width),bt=Math.floor($*tt.height);u===void 0&&(u=g(j,bt));const ct=S?g(j,bt):u;return ct.width=j,ct.height=bt,ct.getContext("2d").drawImage(C,0,0,j,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+j+"x"+bt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,S,H,$,tt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=S;if(S===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8)),S===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),S===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8)),S===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),S===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),S===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),S===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),S===s.RGBA){const bt=tt?Wa:te.getTransfer($);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=bt===le?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(C,S){let H;return C?S===null||S===xn||S===_n?H=s.DEPTH24_STENCIL8:S===si?H=s.DEPTH32F_STENCIL8:S===Ns&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xn||S===_n?H=s.DEPTH_COMPONENT24:S===si?H=s.DEPTH_COMPONENT32F:S===Ns&&(H=s.DEPTH_COMPONENT16),H}function L(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==qe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function A(C){const S=C.target;S.removeEventListener("dispose",A),T(S),S.isVideoTexture&&c.delete(S)}function R(C){const S=C.target;S.removeEventListener("dispose",R),M(S)}function T(C){const S=i.get(C);if(S.__webglInit===void 0)return;const H=C.source,$=f.get(H);if($){const tt=$[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(C),Object.keys($).length===0&&f.delete(H)}i.remove(C)}function w(C){const S=i.get(C);s.deleteTexture(S.__webglTexture);const H=C.source,$=f.get(H);delete $[S.__cacheKey],r.memory.textures--}function M(C){const S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let tt=0;tt<S.__webglFramebuffer[$].length;tt++)s.deleteFramebuffer(S.__webglFramebuffer[$][tt]);else s.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)s.deleteFramebuffer(S.__webglFramebuffer[$]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=C.textures;for(let $=0,tt=H.length;$<tt;$++){const j=i.get(H[$]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove(H[$])}i.remove(C)}let P=0;function U(){P=0}function I(){const C=P;return C>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+n.maxTextures),P+=1,C}function O(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){const H=i.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(H,C,S);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+S)}function k(C,S){const H=i.get(C);if(C.version>0&&H.__version!==C.version){Y(H,C,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+S)}function Z(C,S){const H=i.get(C);if(C.version>0&&H.__version!==C.version){Y(H,C,S);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+S)}function X(C,S){const H=i.get(C);if(C.version>0&&H.__version!==C.version){st(H,C,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+S)}const et={[vi]:s.REPEAT,[ki]:s.CLAMP_TO_EDGE,[ao]:s.MIRRORED_REPEAT},ot={[je]:s.NEAREST,[Wu]:s.NEAREST_MIPMAP_NEAREST,[Xs]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[nr]:s.LINEAR_MIPMAP_NEAREST,[Ki]:s.LINEAR_MIPMAP_LINEAR},ft={[Yu]:s.NEVER,[Qu]:s.ALWAYS,[$u]:s.LESS,[Ic]:s.LEQUAL,[ju]:s.EQUAL,[Ju]:s.GEQUAL,[Zu]:s.GREATER,[Ku]:s.NOTEQUAL};function yt(C,S){if(S.type===si&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===qe||S.magFilter===nr||S.magFilter===Xs||S.magFilter===Ki||S.minFilter===qe||S.minFilter===nr||S.minFilter===Xs||S.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,et[S.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,et[S.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,et[S.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ot[S.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ft[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===je||S.minFilter!==Xs&&S.minFilter!==Ki||S.type===si&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Vt(C,S){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",A));const $=S.source;let tt=f.get($);tt===void 0&&(tt={},f.set($,tt));const j=O(S);if(j!==C.__cacheKey){tt[j]===void 0&&(tt[j]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,H=!0),tt[j].usedTimes++;const bt=tt[C.__cacheKey];bt!==void 0&&(tt[C.__cacheKey].usedTimes--,bt.usedTimes===0&&w(S)),C.__cacheKey=j,C.__webglTexture=tt[j].texture}return H}function Y(C,S,H){let $=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=s.TEXTURE_3D);const tt=Vt(C,S),j=S.source;e.bindTexture($,C.__webglTexture,s.TEXTURE0+H);const bt=i.get(j);if(j.version!==bt.__version||tt===!0){e.activeTexture(s.TEXTURE0+H);const ct=te.getPrimaries(te.workingColorSpace),pt=S.colorSpace===Zi?null:te.getPrimaries(S.colorSpace),Wt=S.colorSpace===Zi||ct===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let nt=v(S.image,!1,n.maxTextureSize);nt=Ot(S,nt);const wt=a.convert(S.format,S.colorSpace),kt=a.convert(S.type);let zt=y(S.internalFormat,wt,kt,S.colorSpace,S.isVideoTexture);yt($,S);let St;const Jt=S.mipmaps,Ht=S.isVideoTexture!==!0,ie=bt.__version===void 0||tt===!0,N=j.dataReady,ut=L(S,nt);if(S.isDepthTexture)zt=x(S.format===yn,S.type),ie&&(Ht?e.texStorage2D(s.TEXTURE_2D,1,zt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,zt,nt.width,nt.height,0,wt,kt,null));else if(S.isDataTexture)if(Jt.length>0){Ht&&ie&&e.texStorage2D(s.TEXTURE_2D,ut,zt,Jt[0].width,Jt[0].height);for(let q=0,Q=Jt.length;q<Q;q++)St=Jt[q],Ht?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,St.width,St.height,wt,kt,St.data):e.texImage2D(s.TEXTURE_2D,q,zt,St.width,St.height,0,wt,kt,St.data);S.generateMipmaps=!1}else Ht?(ie&&e.texStorage2D(s.TEXTURE_2D,ut,zt,nt.width,nt.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,wt,kt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,zt,nt.width,nt.height,0,wt,kt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,zt,Jt[0].width,Jt[0].height,nt.depth);for(let q=0,Q=Jt.length;q<Q;q++)if(St=Jt[q],S.format!==hi)if(wt!==null)if(Ht){if(N)if(S.layerUpdates.size>0){const _t=yh(St.width,St.height,S.format,S.type);for(const gt of S.layerUpdates){const Xt=St.data.subarray(gt*_t/St.data.BYTES_PER_ELEMENT,(gt+1)*_t/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,gt,St.width,St.height,1,wt,Xt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,nt.depth,wt,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,zt,St.width,St.height,nt.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,St.width,St.height,nt.depth,wt,kt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,zt,St.width,St.height,nt.depth,0,wt,kt,St.data)}else{Ht&&ie&&e.texStorage2D(s.TEXTURE_2D,ut,zt,Jt[0].width,Jt[0].height);for(let q=0,Q=Jt.length;q<Q;q++)St=Jt[q],S.format!==hi?wt!==null?Ht?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,St.width,St.height,wt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,q,zt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,St.width,St.height,wt,kt,St.data):e.texImage2D(s.TEXTURE_2D,q,zt,St.width,St.height,0,wt,kt,St.data)}else if(S.isDataArrayTexture)if(Ht){if(ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,zt,nt.width,nt.height,nt.depth),N)if(S.layerUpdates.size>0){const q=yh(nt.width,nt.height,S.format,S.type);for(const Q of S.layerUpdates){const _t=nt.data.subarray(Q*q/nt.data.BYTES_PER_ELEMENT,(Q+1)*q/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,nt.width,nt.height,1,wt,kt,_t)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,wt,kt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,zt,nt.width,nt.height,nt.depth,0,wt,kt,nt.data);else if(S.isData3DTexture)Ht?(ie&&e.texStorage3D(s.TEXTURE_3D,ut,zt,nt.width,nt.height,nt.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,wt,kt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,zt,nt.width,nt.height,nt.depth,0,wt,kt,nt.data);else if(S.isFramebufferTexture){if(ie)if(Ht)e.texStorage2D(s.TEXTURE_2D,ut,zt,nt.width,nt.height);else{let q=nt.width,Q=nt.height;for(let _t=0;_t<ut;_t++)e.texImage2D(s.TEXTURE_2D,_t,zt,q,Q,0,wt,kt,null),q>>=1,Q>>=1}}else if(Jt.length>0){if(Ht&&ie){const q=mt(Jt[0]);e.texStorage2D(s.TEXTURE_2D,ut,zt,q.width,q.height)}for(let q=0,Q=Jt.length;q<Q;q++)St=Jt[q],Ht?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,wt,kt,St):e.texImage2D(s.TEXTURE_2D,q,zt,wt,kt,St);S.generateMipmaps=!1}else if(Ht){if(ie){const q=mt(nt);e.texStorage2D(s.TEXTURE_2D,ut,zt,q.width,q.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,kt,nt)}else e.texImage2D(s.TEXTURE_2D,0,zt,wt,kt,nt);m(S)&&p($),bt.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function st(C,S,H){if(S.image.length!==6)return;const $=Vt(C,S),tt=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);const j=i.get(tt);if(tt.version!==j.__version||$===!0){e.activeTexture(s.TEXTURE0+H);const bt=te.getPrimaries(te.workingColorSpace),ct=S.colorSpace===Zi?null:te.getPrimaries(S.colorSpace),pt=S.colorSpace===Zi||bt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Wt=S.isCompressedTexture||S.image[0].isCompressedTexture,nt=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let Q=0;Q<6;Q++)!Wt&&!nt?wt[Q]=v(S.image[Q],!0,n.maxCubemapSize):wt[Q]=nt?S.image[Q].image:S.image[Q],wt[Q]=Ot(S,wt[Q]);const kt=wt[0],zt=a.convert(S.format,S.colorSpace),St=a.convert(S.type),Jt=y(S.internalFormat,zt,St,S.colorSpace),Ht=S.isVideoTexture!==!0,ie=j.__version===void 0||$===!0,N=tt.dataReady;let ut=L(S,kt);yt(s.TEXTURE_CUBE_MAP,S);let q;if(Wt){Ht&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Jt,kt.width,kt.height);for(let Q=0;Q<6;Q++){q=wt[Q].mipmaps;for(let _t=0;_t<q.length;_t++){const gt=q[_t];S.format!==hi?zt!==null?Ht?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,zt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Jt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,gt.width,gt.height,zt,St,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,Jt,gt.width,gt.height,0,zt,St,gt.data)}}}else{if(q=S.mipmaps,Ht&&ie){q.length>0&&ut++;const Q=mt(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Jt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(nt){Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,wt[Q].width,wt[Q].height,zt,St,wt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,wt[Q].width,wt[Q].height,0,zt,St,wt[Q].data);for(let _t=0;_t<q.length;_t++){const Xt=q[_t].image[Q].image;Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Xt.width,Xt.height,zt,St,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Jt,Xt.width,Xt.height,0,zt,St,Xt.data)}}else{Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,zt,St,wt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Jt,zt,St,wt[Q]);for(let _t=0;_t<q.length;_t++){const gt=q[_t];Ht?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,zt,St,gt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,Jt,zt,St,gt.image[Q])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),j.__version=tt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Mt(C,S,H,$,tt,j){const bt=a.convert(H.format,H.colorSpace),ct=a.convert(H.type),pt=y(H.internalFormat,bt,ct,H.colorSpace),Wt=i.get(S),nt=i.get(H);if(nt.__renderTarget=S,!Wt.__hasExternalTextures){const wt=Math.max(1,S.width>>j),kt=Math.max(1,S.height>>j);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,pt,wt,kt,S.depth,0,bt,ct,null):e.texImage2D(tt,j,pt,wt,kt,0,bt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),xt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,tt,nt.__webglTexture,0,it(S)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,tt,nt.__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(C,S,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),S.depthBuffer){const $=S.depthTexture,tt=$&&$.isDepthTexture?$.type:null,j=x(S.stencilBuffer,tt),bt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=it(S);xt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,j,S.width,S.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,j,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,j,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,C)}else{const $=S.textures;for(let tt=0;tt<$.length;tt++){const j=$[tt],bt=a.convert(j.format,j.colorSpace),ct=a.convert(j.type),pt=y(j.internalFormat,bt,ct,j.colorSpace),Wt=it(S);H&&xt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,pt,S.width,S.height):xt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,pt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,pt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=i.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const tt=$.__webglTexture,j=it(S);if(S.depthTexture.format===es)xt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(S.depthTexture.format===yn)xt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(C){const S=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const $=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){const tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=$}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Tt(S.__webglFramebuffer,C)}else if(H){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=s.createRenderbuffer(),at(S.__webglDepthbuffer[$],C,!1);else{const tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,j)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),at(S.__webglDepthbuffer,C,!1);else{const $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ut(C,S,H){const $=i.get(C);S!==void 0&&Mt($.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ft(C)}function Kt(C){const S=C.texture,H=i.get(C),$=i.get(S);C.addEventListener("dispose",R);const tt=C.textures,j=C.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=S.version,r.memory.textures++),j){H.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ct]=[];for(let pt=0;pt<S.mipmaps.length;pt++)H.__webglFramebuffer[ct][pt]=s.createFramebuffer()}else H.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ct=0;ct<S.mipmaps.length;ct++)H.__webglFramebuffer[ct]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(bt)for(let ct=0,pt=tt.length;ct<pt;ct++){const Wt=i.get(tt[ct]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),r.memory.textures++)}if(C.samples>0&&xt(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){const pt=tt[ct];H.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[ct]);const Wt=a.convert(pt.format,pt.colorSpace),nt=a.convert(pt.type),wt=y(pt.internalFormat,Wt,nt,pt.colorSpace,C.isXRRenderTarget===!0),kt=it(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,kt,wt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,H.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),at(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),yt(s.TEXTURE_CUBE_MAP,S);for(let ct=0;ct<6;ct++)if(S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)Mt(H.__webglFramebuffer[ct][pt],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,pt);else Mt(H.__webglFramebuffer[ct],C,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ct=0,pt=tt.length;ct<pt;ct++){const Wt=tt[ct],nt=i.get(Wt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),yt(s.TEXTURE_2D,Wt),Mt(H.__webglFramebuffer,C,Wt,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,0),m(Wt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),yt(ct,S),S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)Mt(H.__webglFramebuffer[pt],C,S,s.COLOR_ATTACHMENT0,ct,pt);else Mt(H.__webglFramebuffer,C,S,s.COLOR_ATTACHMENT0,ct,0);m(S)&&p(ct),e.unbindTexture()}C.depthBuffer&&Ft(C)}function J(C){const S=C.textures;for(let H=0,$=S.length;H<$;H++){const tt=S[H];if(m(tt)){const j=_(C),bt=i.get(tt).__webglTexture;e.bindTexture(j,bt),p(j),e.unbindTexture()}}}const rt=[],D=[];function At(C){if(C.samples>0){if(xt(C)===!1){const S=C.textures,H=C.width,$=C.height;let tt=s.COLOR_BUFFER_BIT;const j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(C),ct=S.length>1;if(ct)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);const Wt=i.get(S[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,H,$,0,0,H,$,tt,s.NEAREST),l===!0&&(rt.length=0,D.length=0,rt.push(s.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(rt.push(j),D.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);const Wt=i.get(S[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const S=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function it(C){return Math.min(n.maxSamples,C.samples)}function xt(C){const S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(C){const S=r.render.frame;c.get(C)!==S&&(c.set(C,S),C.update())}function Ot(C,S){const H=C.colorSpace,$=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==wn&&H!==Zi&&(te.getTransfer(H)===le?($!==hi||tt!==Si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function mt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=V,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=X,this.rebindTextures=Ut,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=xt}function ag(s,t){function e(i,n=Zi){let a;const r=te.getTransfer(n);if(i===Si)return s.UNSIGNED_BYTE;if(i===$o)return s.UNSIGNED_SHORT_4_4_4_4;if(i===jo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Sc)return s.BYTE;if(i===bc)return s.SHORT;if(i===Ns)return s.UNSIGNED_SHORT;if(i===Yo)return s.INT;if(i===xn)return s.UNSIGNED_INT;if(i===si)return s.FLOAT;if(i===Ye)return s.HALF_FLOAT;if(i===Tc)return s.ALPHA;if(i===Ac)return s.RGB;if(i===hi)return s.RGBA;if(i===Cc)return s.LUMINANCE;if(i===Rc)return s.LUMINANCE_ALPHA;if(i===es)return s.DEPTH_COMPONENT;if(i===yn)return s.DEPTH_STENCIL;if(i===Zo)return s.RED;if(i===Ko)return s.RED_INTEGER;if(i===Pc)return s.RG;if(i===Jo)return s.RG_INTEGER;if(i===Qo)return s.RGBA_INTEGER;if(i===Aa||i===Ca||i===Ra||i===Pa)if(r===le)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Aa)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ca)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Aa)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ca)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ra)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===oo||i===lo||i===ho)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ro)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ho)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===uo||i===fo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===co||i===uo)return r===le?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===fo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===po||i===mo||i===go||i===vo||i===xo||i===_o||i===yo||i===Mo||i===wo||i===So||i===bo||i===Eo||i===To||i===Ao)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===po)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===go)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_o)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===So)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eo)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===To)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ao)return r===le?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Co||i===Ro)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===La)return r===le?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Co)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ro)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Po||i===Lo||i===Do)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===La)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Po)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Do)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_n?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}class rg extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Rt extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const og={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(og)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),h!==null&&(h.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Rt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const lg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hg=`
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

}`;class cg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Oe,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new be({vertexShader:lg,fragmentShader:hg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new F(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ug extends cs{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,g=null;const v=new cg,m=e.getContextAttributes();let p=null,_=null;const y=[],x=[],L=new K;let A=null;const R=new ni;R.viewport=new de;const T=new ni;T.viewport=new de;const w=[R,T],M=new rg;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=y[Y];return st===void 0&&(st=new Dr,y[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=y[Y];return st===void 0&&(st=new Dr,y[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=y[Y];return st===void 0&&(st=new Dr,y[Y]=st),st.getHandSpace()};function I(Y){const st=x.indexOf(Y.inputSource);if(st===-1)return;const Mt=y[st];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,h||r),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){n.removeEventListener("select",I),n.removeEventListener("selectstart",I),n.removeEventListener("selectend",I),n.removeEventListener("squeeze",I),n.removeEventListener("squeezestart",I),n.removeEventListener("squeezeend",I),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",V);for(let Y=0;Y<y.length;Y++){const st=x[Y];st!==null&&(x[Y]=null,y[Y].disconnect(st))}P=null,U=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,n=null,_=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||r},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",I),n.addEventListener("selectstart",I),n.addEventListener("selectend",I),n.addEventListener("squeeze",I),n.addEventListener("squeezestart",I),n.addEventListener("squeezeend",I),n.addEventListener("end",O),n.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),n.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(n,e,st),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new ai(d.framebufferWidth,d.framebufferHeight,{format:hi,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Mt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?yn:es,Mt=m.stencil?_n:xn);const Tt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:a};u=new XRWebGLBinding(n,e),f=u.createProjectionLayer(Tt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ai(f.textureWidth,f.textureHeight,{format:hi,type:Si,depthTexture:new sl(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,r=await n.requestReferenceSpace(o),Vt.setContext(n),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let st=0;st<Y.removed.length;st++){const Mt=Y.removed[st],at=x.indexOf(Mt);at>=0&&(x[at]=null,y[at].disconnect(Mt))}for(let st=0;st<Y.added.length;st++){const Mt=Y.added[st];let at=x.indexOf(Mt);if(at===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=x.length){x.push(Mt),at=Ft;break}else if(x[Ft]===null){x[Ft]=Mt,at=Ft;break}if(at===-1)break}const Tt=y[at];Tt&&Tt.connect(Mt)}}const k=new b,Z=new b;function X(Y,st,Mt){k.setFromMatrixPosition(st.matrixWorld),Z.setFromMatrixPosition(Mt.matrixWorld);const at=k.distanceTo(Z),Tt=st.projectionMatrix.elements,Ft=Mt.projectionMatrix.elements,Ut=Tt[14]/(Tt[10]-1),Kt=Tt[14]/(Tt[10]+1),J=(Tt[9]+1)/Tt[5],rt=(Tt[9]-1)/Tt[5],D=(Tt[8]-1)/Tt[0],At=(Ft[8]+1)/Ft[0],it=Ut*D,xt=Ut*At,ht=at/(-D+At),Ot=ht*-D;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ot),Y.translateZ(ht),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const mt=Ut+ht,C=Kt+ht,S=it-Ot,H=xt+(at-Ot),$=J*Kt/C*mt,tt=rt*Kt/C*mt;Y.projectionMatrix.makePerspective(S,H,$,tt,mt,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let st=Y.near,Mt=Y.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(Mt=v.depthFar)),M.near=T.near=R.near=st,M.far=T.far=R.far=Mt,(P!==M.near||U!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,U=M.far),R.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,M.layers.mask=R.layers.mask|T.layers.mask;const at=Y.parent,Tt=M.cameras;et(M,at);for(let Ft=0;Ft<Tt.length;Ft++)et(Tt[Ft],at);Tt.length===2?X(M,R,T):M.projectionMatrix.copy(R.projectionMatrix),ot(Y,M,at)};function ot(Y,st,Mt){Mt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Uo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ft=null;function yt(Y,st){if(c=st.getViewerPose(h||r),g=st,c!==null){const Mt=c.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let at=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,at=!0);for(let Ft=0;Ft<Mt.length;Ft++){const Ut=Mt[Ft];let Kt=null;if(d!==null)Kt=d.getViewport(Ut);else{const rt=u.getViewSubImage(f,Ut);Kt=rt.viewport,Ft===0&&(t.setRenderTargetTextures(_,rt.colorTexture,f.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(_))}let J=w[Ft];J===void 0&&(J=new ni,J.layers.enable(Ft),J.viewport=new de,w[Ft]=J),J.matrix.fromArray(Ut.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Ut.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ft===0&&(M.matrix.copy(J.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),at===!0&&M.cameras.push(J)}const Tt=n.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const Ft=u.getDepthInformation(Mt[0]);Ft&&Ft.isValid&&Ft.texture&&v.init(t,Ft,n.renderState)}}for(let Mt=0;Mt<y.length;Mt++){const at=x[Mt],Tt=y[Mt];at!==null&&Tt!==void 0&&Tt.update(at,st,h||r)}ft&&ft(Y,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),g=null}const Vt=new Gc;Vt.setAnimationLoop(yt),this.setAnimationLoop=function(Y){ft=Y},this.dispose=function(){}}}const hn=new xi,dg=new Zt;function fg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,zc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),c(m,p)):p.isMeshStandardMaterial?(a(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,x)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,_,y):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,hn.copy(x),hn.x*=-1,hn.y*=-1,hn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hn.y*=-1,hn.z*=-1),m.envMapRotation.value.setFromMatrix4(dg.makeRotationFromEuler(hn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function pg(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){const x=y.program;i.uniformBlockBinding(_,x)}function h(_,y){let x=n[_.id];x===void 0&&(g(_),x=c(_),n[_.id]=x,_.addEventListener("dispose",m));const L=y.program;i.updateUBOMapping(_,L);const A=t.render.frame;a[_.id]!==A&&(f(_),a[_.id]=A)}function c(_){const y=u();_.__bindingPointIndex=y;const x=s.createBuffer(),L=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,L,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const y=n[_.id],x=_.uniforms,L=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const T=Array.isArray(x[A])?x[A]:[x[A]];for(let w=0,M=T.length;w<M;w++){const P=T[w];if(d(P,A,w,L)===!0){const U=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let O=0;for(let V=0;V<I.length;V++){const k=I[V],Z=v(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,s.bufferSubData(s.UNIFORM_BUFFER,U+O,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,O),O+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,y,x,L){const A=_.value,R=y+"_"+x;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{const T=L[R];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return L[R]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(_){const y=_.uniforms;let x=0;const L=16;for(let R=0,T=y.length;R<T;R++){const w=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,P=w.length;M<P;M++){const U=w[M],I=Array.isArray(U.value)?U.value:[U.value];for(let O=0,V=I.length;O<V;O++){const k=I[O],Z=v(k),X=x%L,et=X%Z.boundary,ot=X+et;x+=et,ot!==0&&L-ot<Z.storage&&(x+=L-ot),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=x,x+=Z.storage}}}const A=x%L;return A>0&&(x+=L-A),_.__size=x,_.__cache={},this}function v(_){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){const y=_.target;y.removeEventListener("dispose",m);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function p(){for(const _ in n)s.deleteBuffer(n[_]);r=[],n={},a={}}return{bind:l,update:h,dispose:p}}class mg{constructor(t={}){const{canvas:e=ed(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=Qi,this.toneMappingExposure=1;const x=this;let L=!1,A=0,R=0,T=null,w=-1,M=null;const P=new de,U=new de;let I=null;const O=new Bt(0);let V=0,k=e.width,Z=e.height,X=1,et=null,ot=null;const ft=new de(0,0,k,Z),yt=new de(0,0,k,Z);let Vt=!1;const Y=new el;let st=!1,Mt=!1;const at=new Zt,Tt=new Zt,Ft=new b,Ut=new de,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let J=!1;function rt(){return T===null?X:1}let D=i;function At(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wo}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",gt,!1),D===null){const B="webgl2";if(D=At(B,E),D===null)throw At(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,xt,ht,Ot,mt,C,S,H,$,tt,j,bt,ct,pt,Wt,nt,wt,kt,zt,St,Jt,Ht,ie,N;function ut(){it=new M0(D),it.init(),Ht=new ag(D,it),xt=new m0(D,it,t,Ht),ht=new ig(D,it),xt.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),Ot=new b0(D),mt=new Vm,C=new sg(D,it,ht,mt,xt,Ht,Ot),S=new v0(x),H=new y0(x),$=new Pd(D),ie=new f0(D,$),tt=new w0(D,$,Ot,ie),j=new T0(D,tt,$,Ot),zt=new E0(D,xt,C),nt=new g0(mt),bt=new Hm(x,S,H,it,xt,ie,nt),ct=new fg(x,mt),pt=new Wm,Wt=new Zm(it),kt=new d0(x,S,H,ht,j,d,l),wt=new tg(x,j,xt),N=new pg(D,Ot,xt,ht),St=new p0(D,it,Ot),Jt=new S0(D,it,Ot),Ot.programs=bt.programs,x.capabilities=xt,x.extensions=it,x.properties=mt,x.renderLists=pt,x.shadowMap=wt,x.state=ht,x.info=Ot}ut();const q=new ug(x,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(k,Z,!1))},this.getSize=function(E){return E.set(k,Z)},this.setSize=function(E,B,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,Z=B,e.width=Math.floor(E*X),e.height=Math.floor(B*X),G===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(k*X,Z*X).floor()},this.setDrawingBufferSize=function(E,B,G){k=E,Z=B,X=G,e.width=Math.floor(E*G),e.height=Math.floor(B*G),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,B,G,W){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,B,G,W),ht.viewport(P.copy(ft).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(yt)},this.setScissor=function(E,B,G,W){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,B,G,W),ht.scissor(U.copy(yt).multiplyScalar(X).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(E){ht.setScissorTest(Vt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){ot=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,B=!0,G=!0){let W=0;if(E){let z=!1;if(T!==null){const lt=T.texture.format;z=lt===Qo||lt===Jo||lt===Ko}if(z){const lt=T.texture.type,vt=lt===Si||lt===xn||lt===Ns||lt===_n||lt===$o||lt===jo,Pt=kt.getClearColor(),Lt=kt.getClearAlpha(),Gt=Pt.r,qt=Pt.g,Dt=Pt.b;vt?(g[0]=Gt,g[1]=qt,g[2]=Dt,g[3]=Lt,D.clearBufferuiv(D.COLOR,0,g)):(v[0]=Gt,v[1]=qt,v[2]=Dt,v[3]=Lt,D.clearBufferiv(D.COLOR,0,v))}else W|=D.COLOR_BUFFER_BIT}B&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),pt.dispose(),Wt.dispose(),mt.dispose(),S.dispose(),H.dispose(),j.dispose(),ie.dispose(),N.dispose(),bt.dispose(),q.dispose(),q.removeEventListener("sessionstart",vl),q.removeEventListener("sessionend",xl),nn.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Ot.autoReset,B=wt.enabled,G=wt.autoUpdate,W=wt.needsUpdate,z=wt.type;ut(),Ot.autoReset=E,wt.enabled=B,wt.autoUpdate=G,wt.needsUpdate=W,wt.type=z}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){const B=E.target;B.removeEventListener("dispose",Xt),Me(B)}function Me(E){Be(E),mt.remove(E)}function Be(E){const B=mt.get(E).programs;B!==void 0&&(B.forEach(function(G){bt.releaseProgram(G)}),E.isShaderMaterial&&bt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,G,W,z,lt){B===null&&(B=Kt);const vt=z.isMesh&&z.matrixWorld.determinant()<0,Pt=yu(E,B,G,W,z);ht.setMaterial(W,vt);let Lt=G.index,Gt=1;if(W.wireframe===!0){if(Lt=tt.getWireframeAttribute(G),Lt===void 0)return;Gt=2}const qt=G.drawRange,Dt=G.attributes.position;let ne=qt.start*Gt,me=(qt.start+qt.count)*Gt;lt!==null&&(ne=Math.max(ne,lt.start*Gt),me=Math.min(me,(lt.start+lt.count)*Gt)),Lt!==null?(ne=Math.max(ne,0),me=Math.min(me,Lt.count)):Dt!=null&&(ne=Math.max(ne,0),me=Math.min(me,Dt.count));const ge=me-ne;if(ge<0||ge===1/0)return;ie.setup(z,W,Pt,G,Lt);let Ze,ae=St;if(Lt!==null&&(Ze=$.get(Lt),ae=Jt,ae.setIndex(Ze)),z.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*rt()),ae.setMode(D.LINES)):ae.setMode(D.TRIANGLES);else if(z.isLine){let Nt=W.linewidth;Nt===void 0&&(Nt=1),ht.setLineWidth(Nt*rt()),z.isLineSegments?ae.setMode(D.LINES):z.isLineLoop?ae.setMode(D.LINE_LOOP):ae.setMode(D.LINE_STRIP)}else z.isPoints?ae.setMode(D.POINTS):z.isSprite&&ae.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ae.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ae.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Nt=z._multiDrawStarts,Ci=z._multiDrawCounts,re=z._multiDrawCount,ui=Lt?$.get(Lt).bytesPerElement:1,An=mt.get(W).currentProgram.getUniforms();for(let ti=0;ti<re;ti++)An.setValue(D,"_gl_DrawID",ti),ae.render(Nt[ti]/ui,Ci[ti])}else if(z.isInstancedMesh)ae.renderInstances(ne,ge,z.count);else if(G.isInstancedBufferGeometry){const Nt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ci=Math.min(G.instanceCount,Nt);ae.renderInstances(ne,ge,Ci)}else ae.render(ne,ge)};function oe(E,B,G){E.transparent===!0&&E.side===Ae&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,Ws(E,B,G),E.side=tn,E.needsUpdate=!0,Ws(E,B,G),E.side=Ae):Ws(E,B,G)}this.compile=function(E,B,G=null){G===null&&(G=E),p=Wt.get(G),p.init(B),y.push(p),G.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==G&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const W=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const lt=z.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){const Pt=lt[vt];oe(Pt,G,z),W.add(Pt)}else oe(lt,G,z),W.add(lt)}),y.pop(),p=null,W},this.compileAsync=function(E,B,G=null){const W=this.compile(E,B,G);return new Promise(z=>{function lt(){if(W.forEach(function(vt){mt.get(vt).currentProgram.isReady()&&W.delete(vt)}),W.size===0){z(E);return}setTimeout(lt,10)}it.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ci=null;function Ai(E){ci&&ci(E)}function vl(){nn.stop()}function xl(){nn.start()}const nn=new Gc;nn.setAnimationLoop(Ai),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(E){ci=E,q.setAnimationLoop(E),E===null?nn.stop():nn.start()},q.addEventListener("sessionstart",vl),q.addEventListener("sessionend",xl),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,B,T),p=Wt.get(E,y.length),p.init(B),y.push(p),Tt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),Mt=this.localClippingEnabled,st=nt.init(this.clippingPlanes,Mt),m=pt.get(E,_.length),m.init(),_.push(m),q.enabled===!0&&q.isPresenting===!0){const lt=x.xr.getDepthSensingMesh();lt!==null&&ir(lt,B,-1/0,x.sortObjects)}ir(E,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(et,ot),J=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,J&&kt.addToRenderList(m,E),this.info.render.frame++,st===!0&&nt.beginShadows();const G=p.state.shadowsArray;wt.render(G,E,B),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const lt=B.cameras;if(z.length>0)for(let vt=0,Pt=lt.length;vt<Pt;vt++){const Lt=lt[vt];yl(W,z,E,Lt)}J&&kt.render(E);for(let vt=0,Pt=lt.length;vt<Pt;vt++){const Lt=lt[vt];_l(m,E,Lt,Lt.viewport)}}else z.length>0&&yl(W,z,E,B),J&&kt.render(E),_l(m,E,B);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(x,E,B),ie.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&nt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function ir(E,B,G,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){W&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Tt);const vt=j.update(E),Pt=E.material;Pt.visible&&m.push(E,vt,Pt,G,Ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const vt=j.update(E),Pt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ut.copy(vt.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(Tt)),Array.isArray(Pt)){const Lt=vt.groups;for(let Gt=0,qt=Lt.length;Gt<qt;Gt++){const Dt=Lt[Gt],ne=Pt[Dt.materialIndex];ne&&ne.visible&&m.push(E,vt,ne,G,Ut.z,Dt)}}else Pt.visible&&m.push(E,vt,Pt,G,Ut.z,null)}}const lt=E.children;for(let vt=0,Pt=lt.length;vt<Pt;vt++)ir(lt[vt],B,G,W)}function _l(E,B,G,W){const z=E.opaque,lt=E.transmissive,vt=E.transparent;p.setupLightsView(G),st===!0&&nt.setGlobalState(x.clippingPlanes,G),W&&ht.viewport(P.copy(W)),z.length>0&&Gs(z,B,G),lt.length>0&&Gs(lt,B,G),vt.length>0&&Gs(vt,B,G),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function yl(E,B,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ai(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ye:Si,minFilter:Ki,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));const lt=p.state.transmissionRenderTarget[W.id],vt=W.viewport||P;lt.setSize(vt.z,vt.w);const Pt=x.getRenderTarget();x.setRenderTarget(lt),x.getClearColor(O),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),J&&kt.render(G);const Lt=x.toneMapping;x.toneMapping=Qi;const Gt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),st===!0&&nt.setGlobalState(x.clippingPlanes,W),Gs(E,G,W),C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt),it.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Dt=0,ne=B.length;Dt<ne;Dt++){const me=B[Dt],ge=me.object,Ze=me.geometry,ae=me.material,Nt=me.group;if(ae.side===Ae&&ge.layers.test(W.layers)){const Ci=ae.side;ae.side=$e,ae.needsUpdate=!0,Ml(ge,G,W,Ze,ae,Nt),ae.side=Ci,ae.needsUpdate=!0,qt=!0}}qt===!0&&(C.updateMultisampleRenderTarget(lt),C.updateRenderTargetMipmap(lt))}x.setRenderTarget(Pt),x.setClearColor(O,V),Gt!==void 0&&(W.viewport=Gt),x.toneMapping=Lt}function Gs(E,B,G){const W=B.isScene===!0?B.overrideMaterial:null;for(let z=0,lt=E.length;z<lt;z++){const vt=E[z],Pt=vt.object,Lt=vt.geometry,Gt=W===null?vt.material:W,qt=vt.group;Pt.layers.test(G.layers)&&Ml(Pt,B,G,Lt,Gt,qt)}}function Ml(E,B,G,W,z,lt){E.onBeforeRender(x,B,G,W,z,lt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(x,B,G,W,E,lt),z.transparent===!0&&z.side===Ae&&z.forceSinglePass===!1?(z.side=$e,z.needsUpdate=!0,x.renderBufferDirect(G,B,W,z,E,lt),z.side=tn,z.needsUpdate=!0,x.renderBufferDirect(G,B,W,z,E,lt),z.side=Ae):x.renderBufferDirect(G,B,W,z,E,lt),E.onAfterRender(x,B,G,W,z,lt)}function Ws(E,B,G){B.isScene!==!0&&(B=Kt);const W=mt.get(E),z=p.state.lights,lt=p.state.shadowsArray,vt=z.state.version,Pt=bt.getParameters(E,z.state,lt,B,G),Lt=bt.getProgramCacheKey(Pt);let Gt=W.programs;W.environment=E.isMeshStandardMaterial?B.environment:null,W.fog=B.fog,W.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Xt),Gt=new Map,W.programs=Gt);let qt=Gt.get(Lt);if(qt!==void 0){if(W.currentProgram===qt&&W.lightsStateVersion===vt)return Sl(E,Pt),qt}else Pt.uniforms=bt.getUniforms(E),E.onBeforeCompile(Pt,x),qt=bt.acquireProgram(Pt,Lt),Gt.set(Lt,qt),W.uniforms=Pt.uniforms;const Dt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=nt.uniform),Sl(E,Pt),W.needsLights=wu(E),W.lightsStateVersion=vt,W.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.lightProbe.value=z.state.probe,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.directionalShadowMap.value=z.state.directionalShadowMap,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotShadowMap.value=z.state.spotShadowMap,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMap.value=z.state.pointShadowMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),W.currentProgram=qt,W.uniformsList=null,qt}function wl(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=Da.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Sl(E,B){const G=mt.get(E);G.outputColorSpace=B.outputColorSpace,G.batching=B.batching,G.batchingColor=B.batchingColor,G.instancing=B.instancing,G.instancingColor=B.instancingColor,G.instancingMorph=B.instancingMorph,G.skinning=B.skinning,G.morphTargets=B.morphTargets,G.morphNormals=B.morphNormals,G.morphColors=B.morphColors,G.morphTargetsCount=B.morphTargetsCount,G.numClippingPlanes=B.numClippingPlanes,G.numIntersection=B.numClipIntersection,G.vertexAlphas=B.vertexAlphas,G.vertexTangents=B.vertexTangents,G.toneMapping=B.toneMapping}function yu(E,B,G,W,z){B.isScene!==!0&&(B=Kt),C.resetTextureUnits();const lt=B.fog,vt=W.isMeshStandardMaterial?B.environment:null,Pt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:wn,Lt=(W.isMeshStandardMaterial?H:S).get(W.envMap||vt),Gt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,qt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,me=!!G.morphAttributes.color;let ge=Qi;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ge=x.toneMapping);const Ze=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=Ze!==void 0?Ze.length:0,Nt=mt.get(W),Ci=p.state.lights;if(st===!0&&(Mt===!0||E!==M)){const ri=E===M&&W.id===w;nt.setState(W,E,ri)}let re=!1;W.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Ci.state.version||Nt.outputColorSpace!==Pt||z.isBatchedMesh&&Nt.batching===!1||!z.isBatchedMesh&&Nt.batching===!0||z.isBatchedMesh&&Nt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Nt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Nt.instancing===!1||!z.isInstancedMesh&&Nt.instancing===!0||z.isSkinnedMesh&&Nt.skinning===!1||!z.isSkinnedMesh&&Nt.skinning===!0||z.isInstancedMesh&&Nt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Nt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Nt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Nt.instancingMorph===!1&&z.morphTexture!==null||Nt.envMap!==Lt||W.fog===!0&&Nt.fog!==lt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==nt.numPlanes||Nt.numIntersection!==nt.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==qt||Nt.morphTargets!==Dt||Nt.morphNormals!==ne||Nt.morphColors!==me||Nt.toneMapping!==ge||Nt.morphTargetsCount!==ae)&&(re=!0):(re=!0,Nt.__version=W.version);let ui=Nt.currentProgram;re===!0&&(ui=Ws(W,B,z));let An=!1,ti=!1,ds=!1;const ve=ui.getUniforms(),_i=Nt.uniforms;if(ht.useProgram(ui.program)&&(An=!0,ti=!0,ds=!0),W.id!==w&&(w=W.id,ti=!0),An||M!==E){ht.buffers.depth.getReversed()?(at.copy(E.projectionMatrix),nd(at),sd(at),ve.setValue(D,"projectionMatrix",at)):ve.setValue(D,"projectionMatrix",E.projectionMatrix),ve.setValue(D,"viewMatrix",E.matrixWorldInverse);const Vi=ve.map.cameraPosition;Vi!==void 0&&Vi.setValue(D,Ft.setFromMatrixPosition(E.matrixWorld)),xt.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,ti=!0,ds=!0)}if(z.isSkinnedMesh){ve.setOptional(D,z,"bindMatrix"),ve.setOptional(D,z,"bindMatrixInverse");const ri=z.skeleton;ri&&(ri.boneTexture===null&&ri.computeBoneTexture(),ve.setValue(D,"boneTexture",ri.boneTexture,C))}z.isBatchedMesh&&(ve.setOptional(D,z,"batchingTexture"),ve.setValue(D,"batchingTexture",z._matricesTexture,C),ve.setOptional(D,z,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",z._indirectTexture,C),ve.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",z._colorsTexture,C));const fs=G.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&zt.update(z,G,ui),(ti||Nt.receiveShadow!==z.receiveShadow)&&(Nt.receiveShadow=z.receiveShadow,ve.setValue(D,"receiveShadow",z.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(_i.envMap.value=Lt,_i.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&B.environment!==null&&(_i.envMapIntensity.value=B.environmentIntensity),ti&&(ve.setValue(D,"toneMappingExposure",x.toneMappingExposure),Nt.needsLights&&Mu(_i,ds),lt&&W.fog===!0&&ct.refreshFogUniforms(_i,lt),ct.refreshMaterialUniforms(_i,W,X,Z,p.state.transmissionRenderTarget[E.id]),Da.upload(D,wl(Nt),_i,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Da.upload(D,wl(Nt),_i,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(D,"center",z.center),ve.setValue(D,"modelViewMatrix",z.modelViewMatrix),ve.setValue(D,"normalMatrix",z.normalMatrix),ve.setValue(D,"modelMatrix",z.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const ri=W.uniformsGroups;for(let Vi=0,Gi=ri.length;Vi<Gi;Vi++){const bl=ri[Vi];N.update(bl,ui),N.bind(bl,ui)}}return ui}function Mu(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function wu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,B,G){mt.get(E.texture).__webglTexture=B,mt.get(E.depthTexture).__webglTexture=G;const W=mt.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const G=mt.get(E);G.__webglFramebuffer=B,G.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,G=0){T=E,A=B,R=G;let W=!0,z=null,lt=!1,vt=!1;if(E){const Lt=mt.get(E);if(Lt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(Lt.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Lt.__hasExternalTextures)C.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Dt=E.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&mt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(vt=!0);const qt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?z=qt[B][G]:z=qt[B],lt=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?z=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?z=qt[G]:z=qt,P.copy(E.viewport),U.copy(E.scissor),I=E.scissorTest}else P.copy(ft).multiplyScalar(X).floor(),U.copy(yt).multiplyScalar(X).floor(),I=Vt;if(ht.bindFramebuffer(D.FRAMEBUFFER,z)&&W&&ht.drawBuffers(E,z),ht.viewport(P),ht.scissor(U),ht.setScissorTest(I),lt){const Lt=mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,G)}else if(vt){const Lt=mt.get(E.texture),Gt=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,G||0,Gt)}w=-1},this.readRenderTargetPixels=function(E,B,G,W,z,lt,vt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt){ht.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const Lt=E.texture,Gt=Lt.format,qt=Lt.type;if(!xt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&G>=0&&G<=E.height-z&&D.readPixels(B,G,W,z,Ht.convert(Gt),Ht.convert(qt),lt)}finally{const Lt=T!==null?mt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,B,G,W,z,lt,vt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt){const Lt=E.texture,Gt=Lt.format,qt=Lt.type;if(!xt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-W&&G>=0&&G<=E.height-z){ht.bindFramebuffer(D.FRAMEBUFFER,Pt);const Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),D.readPixels(B,G,W,z,Ht.convert(Gt),Ht.convert(qt),0);const ne=T!==null?mt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(D.FRAMEBUFFER,ne);const me=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await id(D,me,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(Dt),D.deleteSync(me),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,G=0){E.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),z=Math.floor(E.image.width*W),lt=Math.floor(E.image.height*W),vt=B!==null?B.x:0,Pt=B!==null?B.y:0;C.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,vt,Pt,z,lt),ht.unbindTexture()},this.copyTextureToTexture=function(E,B,G=null,W=null,z=0){E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,G=null);let lt,vt,Pt,Lt,Gt,qt,Dt,ne,me;const ge=E.isCompressedTexture?E.mipmaps[z]:E.image;G!==null?(lt=G.max.x-G.min.x,vt=G.max.y-G.min.y,Pt=G.isBox3?G.max.z-G.min.z:1,Lt=G.min.x,Gt=G.min.y,qt=G.isBox3?G.min.z:0):(lt=ge.width,vt=ge.height,Pt=ge.depth||1,Lt=0,Gt=0,qt=0),W!==null?(Dt=W.x,ne=W.y,me=W.z):(Dt=0,ne=0,me=0);const Ze=Ht.convert(B.format),ae=Ht.convert(B.type);let Nt;B.isData3DTexture?(C.setTexture3D(B,0),Nt=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),Nt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),Nt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const Ci=D.getParameter(D.UNPACK_ROW_LENGTH),re=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ui=D.getParameter(D.UNPACK_SKIP_PIXELS),An=D.getParameter(D.UNPACK_SKIP_ROWS),ti=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ge.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ge.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt);const ds=E.isDataArrayTexture||E.isData3DTexture,ve=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const _i=mt.get(E),fs=mt.get(B),ri=mt.get(_i.__renderTarget),Vi=mt.get(fs.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,ri.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let Gi=0;Gi<Pt;Gi++)ds&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,z,qt+Gi),E.isDepthTexture?(ve&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.get(B).__webglTexture,z,me+Gi),D.blitFramebuffer(Lt,Gt,lt,vt,Dt,ne,lt,vt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ve?D.copyTexSubImage3D(Nt,z,Dt,ne,me+Gi,Lt,Gt,lt,vt):D.copyTexSubImage2D(Nt,z,Dt,ne,me+Gi,Lt,Gt,lt,vt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ve?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(Nt,z,Dt,ne,me,lt,vt,Pt,Ze,ae,ge.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Nt,z,Dt,ne,me,lt,vt,Pt,Ze,ge.data):D.texSubImage3D(Nt,z,Dt,ne,me,lt,vt,Pt,Ze,ae,ge):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,z,Dt,ne,lt,vt,Ze,ae,ge.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,z,Dt,ne,ge.width,ge.height,Ze,ge.data):D.texSubImage2D(D.TEXTURE_2D,z,Dt,ne,lt,vt,Ze,ae,ge);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ci),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ui),D.pixelStorei(D.UNPACK_SKIP_ROWS,An),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ti),z===0&&B.generateMipmaps&&D.generateMipmap(Nt),ht.unbindTexture()},this.copyTextureToTexture3D=function(E,B,G=null,W=null,z=0){return E.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,G,W,z)},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){A=0,R=0,T=null,ht.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}}class al{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new al(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class gg extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new b;class Fa{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ue(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),i=ue(i,this.array),n=ue(n,this.array),a=ue(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ya extends Ei{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vn;const xs=new b,Gn=new b,Wn=new b,Xn=new K,_s=new K,jc=new Zt,fa=new b,ys=new b,pa=new b,Mh=new K,Ir=new K,wh=new K;class rl extends Ee{constructor(t=new Ya){if(super(),this.isSprite=!0,this.type="Sprite",Vn===void 0){Vn=new _e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vg(e,5);Vn.setIndex([0,1,2,0,2,3]),Vn.setAttribute("position",new Fa(i,3,0,!1)),Vn.setAttribute("uv",new Fa(i,2,3,!1))}this.geometry=Vn,this.material=t,this.center=new K(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gn.setFromMatrixScale(this.matrixWorld),jc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gn.multiplyScalar(-Wn.z);const i=this.material.rotation;let n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));const r=this.center;ma(fa.set(-.5,-.5,0),Wn,r,Gn,n,a),ma(ys.set(.5,-.5,0),Wn,r,Gn,n,a),ma(pa.set(.5,.5,0),Wn,r,Gn,n,a),Mh.set(0,0),Ir.set(1,0),wh.set(1,1);let o=t.ray.intersectTriangle(fa,ys,pa,!1,xs);if(o===null&&(ma(ys.set(-.5,.5,0),Wn,r,Gn,n,a),Ir.set(0,1),o=t.ray.intersectTriangle(fa,pa,ys,!1,xs),o===null))return;const l=t.ray.origin.distanceTo(xs);l<t.near||l>t.far||e.push({distance:l,point:xs.clone(),uv:li.getInterpolation(xs,fa,ys,pa,Mh,Ir,wh,new K),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ma(s,t,e,i,n,a){Xn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(_s.x=a*Xn.x-n*Xn.y,_s.y=n*Xn.x+a*Xn.y):_s.copy(Xn),s.copy(t),s.x+=_s.x,s.y+=_s.y,s.applyMatrix4(jc)}class $a extends Oe{constructor(t=null,e=1,i=1,n,a,r,o,l,h=je,c=je,u,f){super(null,r,o,l,h,c,n,a,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sh extends ke{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const qn=new Zt,bh=new Zt,ga=[],Eh=new bn,xg=new Zt,Ms=new F,ws=new En;class Zc extends F{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,xg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qn),Eh.copy(t.boundingBox).applyMatrix4(qn),this.boundingBox.union(Eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qn),ws.copy(t.boundingSphere).applyMatrix4(qn),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(i),t.ray.intersectsSphere(ws)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,qn),bh.multiplyMatrices(i,qn),Ms.matrixWorld=bh,Ms.raycast(t,ga);for(let r=0,o=ga.length;r<o;r++){const l=ga[r];l.instanceId=a,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Sh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new $a(new Float32Array(n*this.count),n,this.count,Zo,si));const a=this.morphTexture.source.data.data;let r=0;for(let h=0;h<i.length;h++)r+=i[h];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ja extends Ei{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Oa=new b,ka=new b,Th=new Zt,Ss=new Xa,va=new En,Ur=new b,Ah=new b;class ol extends Ee{constructor(t=new _e,e=new ja){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)Oa.fromBufferAttribute(e,n-1),ka.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Oa.distanceTo(ka);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),va.copy(i.boundingSphere),va.applyMatrix4(n),va.radius+=a,t.ray.intersectsSphere(va)===!1)return;Th.copy(n).invert(),Ss.copy(t.ray).applyMatrix4(Th);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=h){const p=c.getX(v),_=c.getX(v+1),y=xa(this,t,Ss,l,p,_);y&&e.push(y)}if(this.isLineLoop){const v=c.getX(g-1),m=c.getX(d),p=xa(this,t,Ss,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let v=d,m=g-1;v<m;v+=h){const p=xa(this,t,Ss,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=xa(this,t,Ss,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function xa(s,t,e,i,n,a){const r=s.geometry.attributes.position;if(Oa.fromBufferAttribute(r,n),ka.fromBufferAttribute(r,a),e.distanceSqToSegment(Oa,ka,Ur,Ah)>i)return;Ur.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Ur);if(!(l<t.near||l>t.far))return{distance:l,point:Ah.clone().applyMatrix4(s.matrixWorld),index:n,face:null,faceIndex:null,barycoord:null,object:s}}const Ch=new b,Rh=new b;class _g extends ol{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Ch.fromBufferAttribute(e,n),Rh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Ch.distanceTo(Rh);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kc extends Ei{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ph=new Zt,Oo=new Xa,_a=new En,ya=new b;class yg extends Ee{constructor(t=new _e,e=new Kc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(n),_a.radius+=a,t.ray.intersectsSphere(_a)===!1)return;Ph.copy(n).invert(),Oo.copy(t.ray).applyMatrix4(Ph);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=f,v=d;g<v;g++){const m=h.getX(g);ya.fromBufferAttribute(u,m),Lh(ya,m,l,n,t,e,this)}}else{const f=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let g=f,v=d;g<v;g++)ya.fromBufferAttribute(u,g),Lh(ya,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Lh(s,t,e,i,n,a,r){const o=Oo.distanceSqToPoint(s);if(o<e){const l=new b;Oo.closestPointToPoint(s,l),l.applyMatrix4(i);const h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;a.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ll extends Oe{constructor(t,e,i,n,a,r,o,l,h){super(t,e,i,n,a,r,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,n=this.getPoint(0),a=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),a+=i.distanceTo(n),e.push(a),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let n=0;const a=i.length;let r;e?r=e:r=t*i[a-1];let o=0,l=a-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-r,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===r)return n/(a-1);const c=i[n],f=i[n+1]-c,d=(r-c)/f;return(n+d)/(a-1)}getTangent(t,e){let n=t-1e-4,a=t+1e-4;n<0&&(n=0),a>1&&(a=1);const r=this.getPoint(n),o=this.getPoint(a),l=e||(r.isVector2?new K:new b);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new b,n=[],a=[],r=[],o=new b,l=new Zt;for(let d=0;d<=t;d++){const g=d/t;n[d]=this.getTangentAt(g,new b)}a[0]=new b,r[0]=new b;let h=Number.MAX_VALUE;const c=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),a[0].crossVectors(n[0],o),r[0].crossVectors(n[0],a[0]);for(let d=1;d<=t;d++){if(a[d]=a[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ue(n[d-1].dot(n[d]),-1,1));a[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(n[d],a[d])}if(e===!0){let d=Math.acos(Ue(a[0].dot(a[t]),-1,1));d/=t,n[0].dot(o.crossVectors(a[0],a[t]))>0&&(d=-d);for(let g=1;g<=t;g++)a[g].applyMatrix4(l.makeRotationAxis(n[g],d*g)),r[g].crossVectors(n[g],a[g])}return{tangents:n,normals:a,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hl extends Ti{constructor(t=0,e=0,i=1,n=1,a=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=a,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new K){const i=e,n=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const r=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=n;for(;a>n;)a-=n;a<Number.EPSILON&&(r?a=0:a=n),this.aClockwise===!0&&!r&&(a===n?a=-n:a=a-n);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mg extends hl{constructor(t,e,i,n,a,r){super(t,e,i,i,n,a,r),this.isArcCurve=!0,this.type="ArcCurve"}}function cl(){let s=0,t=0,e=0,i=0;function n(a,r,o,l){s=a,t=o,e=-3*a+3*r-2*o-l,i=2*a-2*r+o+l}return{initCatmullRom:function(a,r,o,l,h){n(r,o,h*(o-a),h*(l-r))},initNonuniformCatmullRom:function(a,r,o,l,h,c,u){let f=(r-a)/h-(o-a)/(h+c)+(o-r)/c,d=(o-r)/c-(l-r)/(c+u)+(l-o)/u;f*=c,d*=c,n(r,o,f,d)},calc:function(a){const r=a*a,o=r*a;return s+t*a+e*r+i*o}}}const Ma=new b,Nr=new cl,Fr=new cl,Or=new cl;class wg extends Ti{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new b){const i=e,n=this.points,a=n.length,r=(a-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%a]:(Ma.subVectors(n[0],n[1]).add(n[0]),h=Ma);const u=n[o%a],f=n[(o+1)%a];if(this.closed||o+2<a?c=n[(o+2)%a]:(Ma.subVectors(n[a-1],n[a-2]).add(n[a-1]),c=Ma),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(c),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Nr.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,g,v,m),Fr.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,g,v,m),Or.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(Nr.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),Fr.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),Or.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return i.set(Nr.calc(l),Fr.calc(l),Or.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new b().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Dh(s,t,e,i,n){const a=(i-t)*.5,r=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+a+r)*l+(-3*e+3*i-2*a-r)*o+a*s+e}function Sg(s,t){const e=1-s;return e*e*t}function bg(s,t){return 2*(1-s)*s*t}function Eg(s,t){return s*s*t}function Ps(s,t,e,i){return Sg(s,t)+bg(s,e)+Eg(s,i)}function Tg(s,t){const e=1-s;return e*e*e*t}function Ag(s,t){const e=1-s;return 3*e*e*s*t}function Cg(s,t){return 3*(1-s)*s*s*t}function Rg(s,t){return s*s*s*t}function Ls(s,t,e,i,n){return Tg(s,t)+Ag(s,e)+Cg(s,i)+Rg(s,n)}class Jc extends Ti{constructor(t=new K,e=new K,i=new K,n=new K){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new K){const i=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ls(t,n.x,a.x,r.x,o.x),Ls(t,n.y,a.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pg extends Ti{constructor(t=new b,e=new b,i=new b,n=new b){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new b){const i=e,n=this.v0,a=this.v1,r=this.v2,o=this.v3;return i.set(Ls(t,n.x,a.x,r.x,o.x),Ls(t,n.y,a.y,r.y,o.y),Ls(t,n.z,a.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qc extends Ti{constructor(t=new K,e=new K){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new K){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lg extends Ti{constructor(t=new b,e=new b){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new b){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new b){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tu extends Ti{constructor(t=new K,e=new K,i=new K){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new K){const i=e,n=this.v0,a=this.v1,r=this.v2;return i.set(Ps(t,n.x,a.x,r.x),Ps(t,n.y,a.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dg extends Ti{constructor(t=new b,e=new b,i=new b){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new b){const i=e,n=this.v0,a=this.v1,r=this.v2;return i.set(Ps(t,n.x,a.x,r.x),Ps(t,n.y,a.y,r.y),Ps(t,n.z,a.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends Ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new K){const i=e,n=this.points,a=(n.length-1)*t,r=Math.floor(a),o=a-r,l=n[r===0?r:r-1],h=n[r],c=n[r>n.length-2?n.length-1:r+1],u=n[r>n.length-3?n.length-1:r+2];return i.set(Dh(o,l.x,h.x,c.x,u.x),Dh(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const n=t.points[e];this.points.push(new K().fromArray(n))}return this}}var ko=Object.freeze({__proto__:null,ArcCurve:Mg,CatmullRomCurve3:wg,CubicBezierCurve:Jc,CubicBezierCurve3:Pg,EllipseCurve:hl,LineCurve:Qc,LineCurve3:Lg,QuadraticBezierCurve:tu,QuadraticBezierCurve3:Dg,SplineCurve:eu});class Ig extends Ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),n=this.getCurveLengths();let a=0;for(;a<n.length;){if(n[a]>=i){const r=n[a]-i,o=this.curves[a],l=o.getLength(),h=l===0?0:1-r/l;return o.getPointAt(h,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let n=0,a=this.curves;n<a.length;n++){const r=a[n],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const n=t.curves[e];this.curves.push(new ko[n.type]().fromJSON(n))}return this}}class Bo extends Ig{constructor(t){super(),this.type="Path",this.currentPoint=new K,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Qc(this.currentPoint.clone(),new K(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){const a=new tu(this.currentPoint.clone(),new K(t,e),new K(i,n));return this.curves.push(a),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,a,r){const o=new Jc(this.currentPoint.clone(),new K(t,e),new K(i,n),new K(a,r));return this.curves.push(o),this.currentPoint.set(a,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new eu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,a,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,a,r),this}absarc(t,e,i,n,a,r){return this.absellipse(t,e,i,i,n,a,r),this}ellipse(t,e,i,n,a,r,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,a,r,o,l),this}absellipse(t,e,i,n,a,r,o,l){const h=new hl(t,e,i,n,a,r,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Za extends _e{constructor(t=[new K(0,-.5),new K(.5,0),new K(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Ue(n,0,Math.PI*2);const a=[],r=[],o=[],l=[],h=[],c=1/e,u=new b,f=new K,d=new b,g=new b,v=new b;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let _=0;_<=e;_++){const y=i+_*c*n,x=Math.sin(y),L=Math.cos(y);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*x,u.y=t[A].y,u.z=t[A].x*L,r.push(u.x,u.y,u.z),f.x=_/e,f.y=A/(t.length-1),o.push(f.x,f.y);const R=l[3*A+0]*x,T=l[3*A+1],w=l[3*A+0]*L;h.push(R,T,w)}}for(let _=0;_<e;_++)for(let y=0;y<t.length-1;y++){const x=y+_*t.length,L=x,A=x+t.length,R=x+t.length+1,T=x+1;a.push(L,A,T),a.push(R,T,A)}this.setIndex(a),this.setAttribute("position",new ee(r,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Za(t.points,t.segments,t.phiStart,t.phiLength)}}class ns extends Za{constructor(t=1,e=1,i=4,n=8){const a=new Bo;a.absarc(0,-e/2,t,Math.PI*1.5,0),a.absarc(0,e/2,t,0,Math.PI*.5),super(a.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:n}}static fromJSON(t){return new ns(t.radius,t.length,t.capSegments,t.radialSegments)}}class en extends _e{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],l=[],h=new b,c=new K;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=i+u/e*n;h.x=t*Math.cos(d),h.y=t*Math.sin(d),r.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(r[f]/t+1)/2,c.y=(r[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class It extends _e{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const h=this;n=Math.floor(n),a=Math.floor(a);const c=[],u=[],f=[],d=[];let g=0;const v=[],m=i/2;let p=0;_(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function _(){const x=new b,L=new b;let A=0;const R=(e-t)/i;for(let T=0;T<=a;T++){const w=[],M=T/a,P=M*(e-t)+t;for(let U=0;U<=n;U++){const I=U/n,O=I*l+o,V=Math.sin(O),k=Math.cos(O);L.x=P*V,L.y=-M*i+m,L.z=P*k,u.push(L.x,L.y,L.z),x.set(V,R,k).normalize(),f.push(x.x,x.y,x.z),d.push(I,1-M),w.push(g++)}v.push(w)}for(let T=0;T<n;T++)for(let w=0;w<a;w++){const M=v[w][T],P=v[w+1][T],U=v[w+1][T+1],I=v[w][T+1];(t>0||w!==0)&&(c.push(M,P,I),A+=3),(e>0||w!==a-1)&&(c.push(P,U,I),A+=3)}h.addGroup(p,A,0),p+=A}function y(x){const L=g,A=new K,R=new b;let T=0;const w=x===!0?t:e,M=x===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;const P=g;for(let U=0;U<=n;U++){const O=U/n*l+o,V=Math.cos(O),k=Math.sin(O);R.x=w*k,R.y=m*M,R.z=w*V,u.push(R.x,R.y,R.z),f.push(0,M,0),A.x=V*.5+.5,A.y=k*.5*M+.5,d.push(A.x,A.y),g++}for(let U=0;U<n;U++){const I=L+U,O=P+U;x===!0?c.push(O,O+1,I):c.push(O+1,O,I),T+=3}h.addGroup(p,T,x===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class we extends It{constructor(t=1,e=1,i=32,n=1,a=!1,r=0,o=Math.PI*2){super(0,t,e,i,n,a,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:a,thetaStart:r,thetaLength:o}}static fromJSON(t){return new we(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ka extends _e{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),h(i),c(),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(a.slice(),3)),this.setAttribute("uv",new ee(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const y=new b,x=new b,L=new b;for(let A=0;A<e.length;A+=3)d(e[A+0],y),d(e[A+1],x),d(e[A+2],L),l(y,x,L,_)}function l(_,y,x,L){const A=L+1,R=[];for(let T=0;T<=A;T++){R[T]=[];const w=_.clone().lerp(x,T/A),M=y.clone().lerp(x,T/A),P=A-T;for(let U=0;U<=P;U++)U===0&&T===A?R[T][U]=w:R[T][U]=w.clone().lerp(M,U/P)}for(let T=0;T<A;T++)for(let w=0;w<2*(A-T)-1;w++){const M=Math.floor(w/2);w%2===0?(f(R[T][M+1]),f(R[T+1][M]),f(R[T][M])):(f(R[T][M+1]),f(R[T+1][M+1]),f(R[T+1][M]))}}function h(_){const y=new b;for(let x=0;x<a.length;x+=3)y.x=a[x+0],y.y=a[x+1],y.z=a[x+2],y.normalize().multiplyScalar(_),a[x+0]=y.x,a[x+1]=y.y,a[x+2]=y.z}function c(){const _=new b;for(let y=0;y<a.length;y+=3){_.x=a[y+0],_.y=a[y+1],_.z=a[y+2];const x=m(_)/2/Math.PI+.5,L=p(_)/Math.PI+.5;r.push(x,1-L)}g(),u()}function u(){for(let _=0;_<r.length;_+=6){const y=r[_+0],x=r[_+2],L=r[_+4],A=Math.max(y,x,L),R=Math.min(y,x,L);A>.9&&R<.1&&(y<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),L<.2&&(r[_+4]+=1))}}function f(_){a.push(_.x,_.y,_.z)}function d(_,y){const x=_*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const _=new b,y=new b,x=new b,L=new b,A=new K,R=new K,T=new K;for(let w=0,M=0;w<a.length;w+=9,M+=6){_.set(a[w+0],a[w+1],a[w+2]),y.set(a[w+3],a[w+4],a[w+5]),x.set(a[w+6],a[w+7],a[w+8]),A.set(r[M+0],r[M+1]),R.set(r[M+2],r[M+3]),T.set(r[M+4],r[M+5]),L.copy(_).add(y).add(x).divideScalar(3);const P=m(L);v(A,M+0,_,P),v(R,M+2,y,P),v(T,M+4,x,P)}}function v(_,y,x,L){L<0&&_.x===1&&(r[y]=_.x-1),x.x===0&&x.z===0&&(r[y]=L/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ka(t.vertices,t.indices,t.radius,t.details)}}class Ja extends Ka{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,n=1/i,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ja(t.radius,t.detail)}}class iu extends Bo{constructor(t){super(t),this.uuid=zi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const n=t.holes[e];this.holes.push(new Bo().fromJSON(n))}return this}}const Ug={triangulate:function(s,t,e=2){const i=t&&t.length,n=i?t[0]*e:s.length;let a=nu(s,0,n,e,!0);const r=[];if(!a||a.next===a.prev)return r;let o,l,h,c,u,f,d;if(i&&(a=Bg(s,t,a,e)),s.length>80*e){o=h=s[0],l=c=s[1];for(let g=e;g<n;g+=e)u=s[g],f=s[g+1],u<o&&(o=u),f<l&&(l=f),u>h&&(h=u),f>c&&(c=f);d=Math.max(h-o,c-l),d=d!==0?32767/d:0}return Os(a,r,e,o,l,d,0),r}};function nu(s,t,e,i,n){let a,r;if(n===Zg(s,t,e,i)>0)for(a=t;a<e;a+=i)r=Ih(a,s[a],s[a+1],r);else for(a=e-i;a>=t;a-=i)r=Ih(a,s[a],s[a+1],r);return r&&Qa(r,r.next)&&(Bs(r),r=r.next),r}function Mn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Qa(e,e.next)||ye(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Os(s,t,e,i,n,a,r){if(!s)return;!r&&a&&Wg(s,i,n,a);let o=s,l,h;for(;s.prev!==s.next;){if(l=s.prev,h=s.next,a?Fg(s,i,n,a):Ng(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),Bs(s),s=h.next,o=h.next;continue}if(s=h,s===o){r?r===1?(s=Og(Mn(s),t,e),Os(s,t,e,i,n,a,2)):r===2&&kg(s,t,e,i,n,a):Os(Mn(s),t,e,i,n,a,1);break}}}function Ng(s){const t=s.prev,e=s,i=s.next;if(ye(t,e,i)>=0)return!1;const n=t.x,a=e.x,r=i.x,o=t.y,l=e.y,h=i.y,c=n<a?n<r?n:r:a<r?a:r,u=o<l?o<h?o:h:l<h?l:h,f=n>a?n>r?n:r:a>r?a:r,d=o>l?o>h?o:h:l>h?l:h;let g=i.next;for(;g!==t;){if(g.x>=c&&g.x<=f&&g.y>=u&&g.y<=d&&Qn(n,o,a,l,r,h,g.x,g.y)&&ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Fg(s,t,e,i){const n=s.prev,a=s,r=s.next;if(ye(n,a,r)>=0)return!1;const o=n.x,l=a.x,h=r.x,c=n.y,u=a.y,f=r.y,d=o<l?o<h?o:h:l<h?l:h,g=c<u?c<f?c:f:u<f?u:f,v=o>l?o>h?o:h:l>h?l:h,m=c>u?c>f?c:f:u>f?u:f,p=zo(d,g,t,e,i),_=zo(v,m,t,e,i);let y=s.prevZ,x=s.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==n&&y!==r&&Qn(o,c,l,u,h,f,y.x,y.y)&&ye(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==n&&x!==r&&Qn(o,c,l,u,h,f,x.x,x.y)&&ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=m&&y!==n&&y!==r&&Qn(o,c,l,u,h,f,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=g&&x.y<=m&&x!==n&&x!==r&&Qn(o,c,l,u,h,f,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Og(s,t,e){let i=s;do{const n=i.prev,a=i.next.next;!Qa(n,a)&&su(n,i,i.next,a)&&ks(n,a)&&ks(a,n)&&(t.push(n.i/e|0),t.push(i.i/e|0),t.push(a.i/e|0),Bs(i),Bs(i.next),i=s=a),i=i.next}while(i!==s);return Mn(i)}function kg(s,t,e,i,n,a){let r=s;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&Yg(r,o)){let l=au(r,o);r=Mn(r,r.next),l=Mn(l,l.next),Os(r,t,e,i,n,a,0),Os(l,t,e,i,n,a,0);return}o=o.next}r=r.next}while(r!==s)}function Bg(s,t,e,i){const n=[];let a,r,o,l,h;for(a=0,r=t.length;a<r;a++)o=t[a]*i,l=a<r-1?t[a+1]*i:s.length,h=nu(s,o,l,i,!1),h===h.next&&(h.steiner=!0),n.push(qg(h));for(n.sort(zg),a=0;a<n.length;a++)e=Hg(n[a],e);return e}function zg(s,t){return s.x-t.x}function Hg(s,t){const e=Vg(s,t);if(!e)return t;const i=au(e,s);return Mn(i,i.next),Mn(e,e.next)}function Vg(s,t){let e=t,i=-1/0,n;const a=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=a&&f>i&&(i=f,n=e.x<e.next.x?e:e.next,f===a))return n}e=e.next}while(e!==t);if(!n)return null;const o=n,l=n.x,h=n.y;let c=1/0,u;e=n;do a>=e.x&&e.x>=l&&a!==e.x&&Qn(r<h?a:i,r,l,h,r<h?i:a,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(a-e.x),ks(e,s)&&(u<c||u===c&&(e.x>n.x||e.x===n.x&&Gg(n,e)))&&(n=e,c=u)),e=e.next;while(e!==o);return n}function Gg(s,t){return ye(s.prev,s,t.prev)<0&&ye(t.next,s,s.next)<0}function Wg(s,t,e,i){let n=s;do n.z===0&&(n.z=zo(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Xg(n)}function Xg(s){let t,e,i,n,a,r,o,l,h=1;do{for(e=s,s=null,a=null,r=0;e;){for(r++,i=e,o=0,t=0;t<h&&(o++,i=i.nextZ,!!i);t++);for(l=h;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(n=e,e=e.nextZ,o--):(n=i,i=i.nextZ,l--),a?a.nextZ=n:s=n,n.prevZ=a,a=n;e=i}a.nextZ=null,h*=2}while(r>1);return s}function zo(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function qg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Qn(s,t,e,i,n,a,r,o){return(n-r)*(t-o)>=(s-r)*(a-o)&&(s-r)*(i-o)>=(e-r)*(t-o)&&(e-r)*(a-o)>=(n-r)*(i-o)}function Yg(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!$g(s,t)&&(ks(s,t)&&ks(t,s)&&jg(s,t)&&(ye(s.prev,s,t.prev)||ye(s,t.prev,t))||Qa(s,t)&&ye(s.prev,s,s.next)>0&&ye(t.prev,t,t.next)>0)}function ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Qa(s,t){return s.x===t.x&&s.y===t.y}function su(s,t,e,i){const n=Sa(ye(s,t,e)),a=Sa(ye(s,t,i)),r=Sa(ye(e,i,s)),o=Sa(ye(e,i,t));return!!(n!==a&&r!==o||n===0&&wa(s,e,t)||a===0&&wa(s,i,t)||r===0&&wa(e,s,i)||o===0&&wa(e,t,i))}function wa(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Sa(s){return s>0?1:s<0?-1:0}function $g(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&su(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ks(s,t){return ye(s.prev,s,s.next)<0?ye(s,t,s.next)>=0&&ye(s,s.prev,t)>=0:ye(s,t,s.prev)<0||ye(s,s.next,t)<0}function jg(s,t){let e=s,i=!1;const n=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&n<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function au(s,t){const e=new Ho(s.i,s.x,s.y),i=new Ho(t.i,t.x,t.y),n=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function Ih(s,t,e,i){const n=new Ho(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Bs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ho(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zg(s,t,e,i){let n=0;for(let a=t,r=e-i;a<e;a+=i)n+=(s[r]-s[a])*(s[a+1]+s[r+1]),r=a;return n}class Ds{static area(t){const e=t.length;let i=0;for(let n=e-1,a=0;a<e;n=a++)i+=t[n].x*t[a].y-t[a].x*t[n].y;return i*.5}static isClockWise(t){return Ds.area(t)<0}static triangulateShape(t,e){const i=[],n=[],a=[];Uh(t),Nh(i,t);let r=t.length;e.forEach(Uh);for(let l=0;l<e.length;l++)n.push(r),r+=e[l].length,Nh(i,e[l]);const o=Ug.triangulate(i,n);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Uh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Nh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class ul extends _e{constructor(t=new iu([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,n=[],a=[];for(let o=0,l=t.length;o<l;o++){const h=t[o];r(h)}this.setAttribute("position",new ee(n,3)),this.setAttribute("uv",new ee(a,2)),this.computeVertexNormals();function r(o){const l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Kg;let y,x=!1,L,A,R,T;p&&(y=p.getSpacedPoints(c),x=!0,f=!1,L=p.computeFrenetFrames(c,!1),A=new b,R=new b,T=new b),f||(m=0,d=0,g=0,v=0);const w=o.extractPoints(h);let M=w.shape;const P=w.holes;if(!Ds.isClockWise(M)){M=M.reverse();for(let J=0,rt=P.length;J<rt;J++){const D=P[J];Ds.isClockWise(D)&&(P[J]=D.reverse())}}const I=Ds.triangulateShape(M,P),O=M;for(let J=0,rt=P.length;J<rt;J++){const D=P[J];M=M.concat(D)}function V(J,rt,D){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(rt,D)}const k=M.length,Z=I.length;function X(J,rt,D){let At,it,xt;const ht=J.x-rt.x,Ot=J.y-rt.y,mt=D.x-J.x,C=D.y-J.y,S=ht*ht+Ot*Ot,H=ht*C-Ot*mt;if(Math.abs(H)>Number.EPSILON){const $=Math.sqrt(S),tt=Math.sqrt(mt*mt+C*C),j=rt.x-Ot/$,bt=rt.y+ht/$,ct=D.x-C/tt,pt=D.y+mt/tt,Wt=((ct-j)*C-(pt-bt)*mt)/(ht*C-Ot*mt);At=j+ht*Wt-J.x,it=bt+Ot*Wt-J.y;const nt=At*At+it*it;if(nt<=2)return new K(At,it);xt=Math.sqrt(nt/2)}else{let $=!1;ht>Number.EPSILON?mt>Number.EPSILON&&($=!0):ht<-Number.EPSILON?mt<-Number.EPSILON&&($=!0):Math.sign(Ot)===Math.sign(C)&&($=!0),$?(At=-Ot,it=ht,xt=Math.sqrt(S)):(At=ht,it=Ot,xt=Math.sqrt(S/2))}return new K(At/xt,it/xt)}const et=[];for(let J=0,rt=O.length,D=rt-1,At=J+1;J<rt;J++,D++,At++)D===rt&&(D=0),At===rt&&(At=0),et[J]=X(O[J],O[D],O[At]);const ot=[];let ft,yt=et.concat();for(let J=0,rt=P.length;J<rt;J++){const D=P[J];ft=[];for(let At=0,it=D.length,xt=it-1,ht=At+1;At<it;At++,xt++,ht++)xt===it&&(xt=0),ht===it&&(ht=0),ft[At]=X(D[At],D[xt],D[ht]);ot.push(ft),yt=yt.concat(ft)}for(let J=0;J<m;J++){const rt=J/m,D=d*Math.cos(rt*Math.PI/2),At=g*Math.sin(rt*Math.PI/2)+v;for(let it=0,xt=O.length;it<xt;it++){const ht=V(O[it],et[it],At);at(ht.x,ht.y,-D)}for(let it=0,xt=P.length;it<xt;it++){const ht=P[it];ft=ot[it];for(let Ot=0,mt=ht.length;Ot<mt;Ot++){const C=V(ht[Ot],ft[Ot],At);at(C.x,C.y,-D)}}}const Vt=g+v;for(let J=0;J<k;J++){const rt=f?V(M[J],yt[J],Vt):M[J];x?(R.copy(L.normals[0]).multiplyScalar(rt.x),A.copy(L.binormals[0]).multiplyScalar(rt.y),T.copy(y[0]).add(R).add(A),at(T.x,T.y,T.z)):at(rt.x,rt.y,0)}for(let J=1;J<=c;J++)for(let rt=0;rt<k;rt++){const D=f?V(M[rt],yt[rt],Vt):M[rt];x?(R.copy(L.normals[J]).multiplyScalar(D.x),A.copy(L.binormals[J]).multiplyScalar(D.y),T.copy(y[J]).add(R).add(A),at(T.x,T.y,T.z)):at(D.x,D.y,u/c*J)}for(let J=m-1;J>=0;J--){const rt=J/m,D=d*Math.cos(rt*Math.PI/2),At=g*Math.sin(rt*Math.PI/2)+v;for(let it=0,xt=O.length;it<xt;it++){const ht=V(O[it],et[it],At);at(ht.x,ht.y,u+D)}for(let it=0,xt=P.length;it<xt;it++){const ht=P[it];ft=ot[it];for(let Ot=0,mt=ht.length;Ot<mt;Ot++){const C=V(ht[Ot],ft[Ot],At);x?at(C.x,C.y+y[c-1].y,y[c-1].x+D):at(C.x,C.y,u+D)}}}Y(),st();function Y(){const J=n.length/3;if(f){let rt=0,D=k*rt;for(let At=0;At<Z;At++){const it=I[At];Tt(it[2]+D,it[1]+D,it[0]+D)}rt=c+m*2,D=k*rt;for(let At=0;At<Z;At++){const it=I[At];Tt(it[0]+D,it[1]+D,it[2]+D)}}else{for(let rt=0;rt<Z;rt++){const D=I[rt];Tt(D[2],D[1],D[0])}for(let rt=0;rt<Z;rt++){const D=I[rt];Tt(D[0]+k*c,D[1]+k*c,D[2]+k*c)}}i.addGroup(J,n.length/3-J,0)}function st(){const J=n.length/3;let rt=0;Mt(O,rt),rt+=O.length;for(let D=0,At=P.length;D<At;D++){const it=P[D];Mt(it,rt),rt+=it.length}i.addGroup(J,n.length/3-J,1)}function Mt(J,rt){let D=J.length;for(;--D>=0;){const At=D;let it=D-1;it<0&&(it=J.length-1);for(let xt=0,ht=c+m*2;xt<ht;xt++){const Ot=k*xt,mt=k*(xt+1),C=rt+At+Ot,S=rt+it+Ot,H=rt+it+mt,$=rt+At+mt;Ft(C,S,H,$)}}}function at(J,rt,D){l.push(J),l.push(rt),l.push(D)}function Tt(J,rt,D){Ut(J),Ut(rt),Ut(D);const At=n.length/3,it=_.generateTopUV(i,n,At-3,At-2,At-1);Kt(it[0]),Kt(it[1]),Kt(it[2])}function Ft(J,rt,D,At){Ut(J),Ut(rt),Ut(At),Ut(rt),Ut(D),Ut(At);const it=n.length/3,xt=_.generateSideWallUV(i,n,it-6,it-3,it-2,it-1);Kt(xt[0]),Kt(xt[1]),Kt(xt[3]),Kt(xt[1]),Kt(xt[2]),Kt(xt[3])}function Ut(J){n.push(l[J*3+0]),n.push(l[J*3+1]),n.push(l[J*3+2])}function Kt(J){a.push(J.x),a.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Jg(e,i,t)}static fromJSON(t,e){const i=[];for(let a=0,r=t.shapes.length;a<r;a++){const o=e[t.shapes[a]];i.push(o)}const n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new ko[n.type]().fromJSON(n)),new ul(i,t.options)}}const Kg={generateTopUV:function(s,t,e,i,n){const a=t[e*3],r=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[n*3],c=t[n*3+1];return[new K(a,r),new K(o,l),new K(h,c)]},generateSideWallUV:function(s,t,e,i,n,a){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],v=t[a*3],m=t[a*3+1],p=t[a*3+2];return Math.abs(o-c)<Math.abs(r-h)?[new K(r,1-l),new K(h,1-u),new K(f,1-g),new K(v,1-p)]:[new K(o,1-l),new K(c,1-u),new K(d,1-g),new K(m,1-p)]}};function Jg(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){const a=s[i];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class dl extends Ka{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new dl(t.radius,t.detail)}}class tr extends _e{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],h=[],c=[];let u=t;const f=(e-t)/n,d=new b,g=new K;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=a+m/i*r;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),h.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,c.push(g.x,g.y)}u+=f}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const _=p+m,y=_,x=_+i+1,L=_+i+2,A=_+1;o.push(y,x,A),o.push(x,L,A)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pe extends _e{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let h=0;const c=[],u=new b,f=new b,d=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const _=[],y=p/i;let x=0;p===0&&r===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){const A=L/e;u.x=-t*Math.cos(n+A*a)*Math.sin(r+y*o),u.y=t*Math.cos(r+y*o),u.z=t*Math.sin(n+A*a)*Math.sin(r+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(A+x,1-y),_.push(h++)}c.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){const y=c[p][_+1],x=c[p][_],L=c[p+1][_],A=c[p+1][_+1];(p!==0||r>0)&&d.push(y,x,A),(p!==i-1||l<Math.PI)&&d.push(x,L,A)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bi extends _e{constructor(t=1,e=.4,i=12,n=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:a},i=Math.floor(i),n=Math.floor(n);const r=[],o=[],l=[],h=[],c=new b,u=new b,f=new b;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){const v=g/n*a,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),f.subVectors(u,c).normalize(),l.push(f.x,f.y,f.z),h.push(g/n),h.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){const v=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,_=(n+1)*d+g;r.push(v,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qg extends be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ct extends Ei{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class tv extends Ei{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class ev extends Ei{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Ba={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class iv{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){o++,a===!1&&n.onStart!==void 0&&n.onStart(c,r,o),a=!0},this.itemEnd=function(c){r++,n.onProgress!==void 0&&n.onProgress(c,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){const u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){const d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}}const nv=new iv;class zs{constructor(t){this.manager=t!==void 0?t:nv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}zs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ui={};class sv extends Error{constructor(t,e){super(t),this.response=e}}class av extends zs{constructor(t){super(t)}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=Ba.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0),a;if(Ui[t]!==void 0){Ui[t].push({onLoad:e,onProgress:i,onError:n});return}Ui[t]=[],Ui[t].push({onLoad:e,onProgress:i,onError:n});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const c=Ui[t],u=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0;let v=0;const m=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;const L=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:d});for(let A=0,R=c.length;A<R;A++){const T=c[A];T.onProgress&&T.onProgress(L)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(m)}else throw new sv(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o===void 0)return h.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return h.arrayBuffer().then(g=>d.decode(g))}}}).then(h=>{Ba.add(t,h);const c=Ui[t];delete Ui[t];for(let u=0,f=c.length;u<f;u++){const d=c[u];d.onLoad&&d.onLoad(h)}}).catch(h=>{const c=Ui[t];if(c===void 0)throw this.manager.itemError(t),h;delete Ui[t];for(let u=0,f=c.length;u<f;u++){const d=c[u];d.onError&&d.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class rv extends zs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=Ba.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=Fs("img");function l(){c(),Ba.add(t,this),e&&e(this),a.manager.itemEnd(t)}function h(u){c(),n&&n(u),a.manager.itemError(t),a.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class ov extends zs{constructor(t){super(t)}load(t,e,i,n){const a=this,r=new $a,o=new av(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(a.withCredentials),o.load(t,function(l){let h;try{h=a.parse(l)}catch(c){if(n!==void 0)n(c);else{console.error(c);return}}h.image!==void 0?r.image=h.image:h.data!==void 0&&(r.image.width=h.width,r.image.height=h.height,r.image.data=h.data),r.wrapS=h.wrapS!==void 0?h.wrapS:ki,r.wrapT=h.wrapT!==void 0?h.wrapT:ki,r.magFilter=h.magFilter!==void 0?h.magFilter:qe,r.minFilter=h.minFilter!==void 0?h.minFilter:qe,r.anisotropy=h.anisotropy!==void 0?h.anisotropy:1,h.colorSpace!==void 0&&(r.colorSpace=h.colorSpace),h.flipY!==void 0&&(r.flipY=h.flipY),h.format!==void 0&&(r.format=h.format),h.type!==void 0&&(r.type=h.type),h.mipmaps!==void 0&&(r.mipmaps=h.mipmaps,r.minFilter=Ki),h.mipmapCount===1&&(r.minFilter=qe),h.generateMipmaps!==void 0&&(r.generateMipmaps=h.generateMipmaps),r.needsUpdate=!0,e&&e(r,h)},i,n),r}}class ru extends zs{constructor(t){super(t)}load(t,e,i,n){const a=new Oe,r=new rv(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class fl extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lv extends fl{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const kr=new Zt,Fh=new b,Oh=new b;class ou{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),Oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oh),e.updateMatrixWorld(),kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const kh=new Zt,bs=new b,Br=new b;class hv extends ou{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new b(1,0,0),new b(-1,0,0),new b(0,0,1),new b(0,0,-1),new b(0,1,0),new b(0,-1,0)],this._cubeUps=[new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,1,0),new b(0,0,1),new b(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),bs.setFromMatrixPosition(t.matrixWorld),i.position.copy(bs),Br.copy(i.position),Br.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Br),i.updateMatrixWorld(),n.makeTranslation(-bs.x,-bs.y,-bs.z),kh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kh)}}class Hs extends fl{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new hv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class cv extends ou{constructor(){super(new il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uv extends fl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new cv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lu{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Bh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Bh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Bh(){return performance.now()}const zh=new Zt;class hu{constructor(t,e,i=0,n=1/0){this.ray=new Xa(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zh),this}intersectObject(t,e=!0,i=[]){return Vo(t,this,i,e),i.sort(Hh),i}intersectObjects(t,e=!0,i=[]){for(let n=0,a=t.length;n<a;n++)Vo(t[n],this,i,e);return i.sort(Hh),i}}function Hh(s,t){return s.distance-t.distance}function Vo(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){const a=s.children;for(let r=0,o=a.length;r<o;r++)Vo(a[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wo);class dv{constructor(t){this.dom=t,this.keys=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.lmb=!1,this.rmb=!1,this.lmbPressed=!1,this.locked=!1,this.onLockChange=null,addEventListener("keydown",e=>{this.keys.has(e.code)||this.pressed.add(e.code),this.keys.add(e.code),["Space","Tab"].includes(e.code)&&e.preventDefault()}),addEventListener("keyup",e=>this.keys.delete(e.code)),addEventListener("blur",()=>{this.keys.clear(),this.lmb=this.rmb=!1}),addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX||0,this.mouseDY+=e.movementY||0)}),addEventListener("mousedown",e=>{this.locked&&(e.button===0&&(this.lmb=!0,this.lmbPressed=!0),e.button===2&&(this.rmb=!0))}),addEventListener("mouseup",e=>{e.button===0&&(this.lmb=!1),e.button===2&&(this.rmb=!1)}),addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.dom,this.locked||(this.lmb=this.rmb=!1,this.keys.clear()),this.onLockChange&&this.onLockChange(this.locked)})}lock(){try{const t=this.dom.requestPointerLock();t&&t.catch&&t.catch(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}down(t){return this.keys.has(t)}hit(t){return this.pressed.has(t)}endFrame(){this.pressed.clear(),this.mouseDX=0,this.mouseDY=0,this.lmbPressed=!1}}class fv{constructor(){this.ctx=null,this.master=null,this.sfx=null,this.musicBus=null,this.noiseBuf=null,this.volume=.7,this.musicVolume=.5,this.mood="calm"}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=this.volume;const e=this.ctx.createDynamicsCompressor();this.master.connect(e).connect(this.ctx.destination),this.sfx=this.ctx.createGain(),this.sfx.connect(this.master),this.musicBus=this.ctx.createGain(),this.musicBus.gain.value=this.musicVolume,this.musicBus.connect(this.master),this.verb=this.ctx.createConvolver();const i=this.ctx.sampleRate*2.2,n=this.ctx.createBuffer(2,i,this.ctx.sampleRate);for(let o=0;o<2;o++){const l=n.getChannelData(o);for(let h=0;h<i;h++)l[h]=(Math.random()*2-1)*Math.pow(1-h/i,2.6)}this.verb.buffer=n,this.verbGain=this.ctx.createGain(),this.verbGain.gain.value=.25,this.verb.connect(this.verbGain).connect(this.master),this.sfx.connect(this.verb);const a=this.ctx.sampleRate*2;this.noiseBuf=this.ctx.createBuffer(1,a,this.ctx.sampleRate);const r=this.noiseBuf.getChannelData(0);for(let o=0;o<a;o++)r[o]=Math.random()*2-1;this.startAmbience(),this.startMusic()}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}setMusicVolume(t){this.musicVolume=t,this.musicBus&&(this.musicBus.gain.value=t)}get t(){return this.ctx.currentTime}_noise(t,{freq:e=1e3,q:i=1,type:n="lowpass",gain:a=1,attack:r=.002,decay:o=t,dest:l=this.sfx,when:h=0}={}){if(!this.ctx)return;const c=this.ctx.createBufferSource();c.buffer=this.noiseBuf;const u=this.ctx.createBiquadFilter();u.type=n,u.frequency.value=e,u.Q.value=i;const f=this.ctx.createGain(),d=this.t+h;f.gain.setValueAtTime(1e-4,d),f.gain.exponentialRampToValueAtTime(a,d+r),f.gain.exponentialRampToValueAtTime(1e-4,d+o),c.connect(u).connect(f).connect(l),c.start(d,Math.random()*1.5,t+.05)}_tone(t,e,{type:i="sine",gain:n=.3,slide:a=0,when:r=0,dest:o=this.sfx,attack:l=0}={}){if(!this.ctx)return;const h=this.ctx.createOscillator();h.type=i;const c=this.t+r;h.frequency.setValueAtTime(t,c),a&&h.frequency.exponentialRampToValueAtTime(Math.max(20,t+a),c+e);const u=this.ctx.createGain();l?(u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(n,c+l)):u.gain.setValueAtTime(n,c),u.gain.exponentialRampToValueAtTime(1e-4,c+e),h.connect(u).connect(o),h.start(c),h.stop(c+e+.05)}_panned(t){if(!this.ctx)return this.sfx;const e=this.ctx.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e.connect(this.sfx),e}handgun(){this._noise(.25,{freq:2600,gain:.9,decay:.22}),this._tone(140,.12,{type:"square",gain:.25,slide:-90})}shotgun(){this._noise(.5,{freq:1500,gain:1,decay:.45}),this._tone(80,.3,{type:"sawtooth",gain:.35,slide:-50})}rifle(){this._noise(.6,{freq:3200,gain:1,decay:.5}),this._tone(110,.2,{type:"square",gain:.3,slide:-70}),this._noise(.12,{freq:900,type:"bandpass",q:4,gain:.3,when:.55})}magnum(){this._noise(.8,{freq:1800,gain:1,decay:.7}),this._tone(60,.4,{type:"sawtooth",gain:.5,slide:-30})}dryFire(){this._tone(1800,.03,{type:"square",gain:.1})}reload(t=1.3){this._tone(900,.04,{type:"square",gain:.12}),this._tone(600,.05,{type:"square",gain:.12,when:t*.3}),this._tone(1200,.04,{type:"square",gain:.14,when:t*.8})}pump(){this._noise(.12,{freq:900,type:"bandpass",q:3,gain:.5,decay:.1}),this._noise(.1,{freq:1300,type:"bandpass",q:3,gain:.5,decay:.08,when:.14})}impact(){this._noise(.08,{freq:3e3,type:"bandpass",q:2,gain:.25,decay:.07})}wood(){this._noise(.25,{freq:700,type:"bandpass",q:1.5,gain:.8,decay:.2}),this._noise(.4,{freq:300,gain:.3,decay:.35,when:.05})}flesh(){this._noise(.12,{freq:500,q:2,gain:.5,decay:.11})}headshot(){this.flesh(),this._noise(.2,{freq:300,gain:.6,decay:.18})}kick(){this._noise(.15,{freq:400,gain:.9,decay:.14}),this._tone(90,.15,{gain:.5,slide:-40})}slash(){this._noise(.15,{freq:4e3,type:"highpass",gain:.35,decay:.12})}whoosh(){this._noise(.5,{freq:600,type:"bandpass",q:.8,gain:.7,attack:.15,decay:.45})}squelch(){this._noise(.4,{freq:350,q:5,type:"bandpass",gain:.8,decay:.35}),this._tone(120,.4,{type:"sawtooth",gain:.15,slide:80})}bellHit(){this._tone(520,1.2,{type:"triangle",gain:.25}),this._tone(1310,.8,{type:"sine",gain:.1})}explosion(t=1){this._noise(1.6,{freq:600,gain:1*t,decay:1.5,attack:.005}),this._tone(55,1,{gain:.7*t,slide:-30})}flash(){this._noise(.6,{freq:6e3,type:"highpass",gain:.7,decay:.5}),this._tone(3e3,.8,{gain:.08})}fuse(){this._noise(1,{freq:5e3,type:"highpass",gain:.15,decay:1})}pickup(){this._tone(660,.08,{type:"triangle",gain:.2}),this._tone(990,.12,{type:"triangle",gain:.2,when:.08})}cash(){[1320,1760].forEach((t,e)=>this._tone(t,.12,{type:"triangle",gain:.15,when:e*.06}))}heal(){[523,659,784].forEach((t,e)=>this._tone(t,.25,{type:"sine",gain:.15,when:e*.08}))}save(){[392,523,659,784].forEach((t,e)=>this._tone(t,.6,{type:"sine",gain:.12,when:e*.15,attack:.05}))}hurt(){this._noise(.25,{freq:700,gain:.7,decay:.2}),this._tone(180,.25,{type:"sawtooth",gain:.2,slide:-80})}step(t){this._noise(.06,{freq:t?500:350,gain:t?.12:.07,decay:.05})}qte(){this._tone(880,.1,{type:"square",gain:.15}),this._tone(1320,.1,{type:"square",gain:.15,when:.1})}thunder(t=0){this._noise(3.5,{freq:180,gain:.9,attack:.08,decay:3.4,when:t}),this._noise(.4,{freq:1200,gain:.3,decay:.35,when:t})}bell(){[0,1.2,2.4].forEach(t=>{this._tone(220,1.6,{type:"triangle",gain:.25,when:t}),this._tone(331,1.3,{type:"sine",gain:.15,when:t}),this._tone(557,.9,{type:"sine",gain:.06,when:t})})}groan(t=0,e=1){if(!this.ctx)return;const i=this._panned(t),n=this.ctx.createOscillator();n.type="sawtooth";const a=(70+Math.random()*50)*e;n.frequency.setValueAtTime(a,this.t),n.frequency.linearRampToValueAtTime(a*(.7+Math.random()*.5),this.t+.7);const r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=500+Math.random()*400,r.Q.value=4;const o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,this.t),o.gain.exponentialRampToValueAtTime(.18,this.t+.12),o.gain.exponentialRampToValueAtTime(1e-4,this.t+.8),n.connect(r).connect(o).connect(i),n.start(),n.stop(this.t+.9)}roar(){this._tone(60,1.4,{type:"sawtooth",gain:.5,slide:30}),this._noise(1.3,{freq:400,q:3,type:"bandpass",gain:.6,decay:1.2})}generator(){this._tone(50,1.5,{type:"square",gain:.12}),this._noise(1.5,{freq:200,gain:.2,decay:1.4})}gate(){this._tone(70,2.5,{type:"sawtooth",gain:.3,slide:20}),this._noise(2.5,{freq:300,type:"bandpass",q:2,gain:.4,decay:2.4})}door(){this._tone(90,1.4,{type:"sawtooth",gain:.15,slide:-30}),this._noise(1.2,{freq:500,type:"bandpass",q:3,gain:.3,decay:1.1})}startAmbience(){const t=this.ctx.createBufferSource();t.buffer=this.noiseBuf,t.loop=!0;const e=this.ctx.createBiquadFilter();e.type="bandpass",e.frequency.value=400,e.Q.value=.8;const i=this.ctx.createOscillator();i.frequency.value=.07;const n=this.ctx.createGain();n.gain.value=250,i.connect(n).connect(e.frequency);const a=this.ctx.createGain();a.gain.value=.05,t.connect(e).connect(a).connect(this.master),t.start(),i.start();const r=this.ctx.createBufferSource();r.buffer=this.noiseBuf,r.loop=!0;const o=this.ctx.createBiquadFilter();o.type="highpass",o.frequency.value=2500,this.rainGain=this.ctx.createGain(),this.rainGain.gain.value=0,r.connect(o).connect(this.rainGain).connect(this.master),r.start()}setRain(t){this.rainGain&&this.rainGain.gain.setTargetAtTime(t*.06,this.t,.5)}startMusic(){const t=this.ctx;this.layers={};const e=()=>{const l=t.createGain();return l.gain.value=0,l.connect(this.musicBus),l},i=e();i.gain.value=.5,[41.2,61.7].forEach(l=>{const h=t.createOscillator();h.type="sine",h.frequency.value=l;const c=t.createGain();c.gain.value=.12,h.connect(c).connect(i),h.start()}),this.layers.drone=i;const n=e(),a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=500,a.Q.value=3,a.connect(n);const r=t.createOscillator();r.frequency.value=.05;const o=t.createGain();o.gain.value=300,r.connect(o).connect(a.frequency),r.start(),[110,116.5,164.8,155.6].forEach(l=>{const h=t.createOscillator();h.type="sawtooth",h.frequency.value=l,h.detune.value=(Math.random()-.5)*14;const c=t.createGain();c.gain.value=.03,h.connect(c).connect(a),h.start()}),this.layers.tension=n,this.layers.combat=e(),this.layers.boss=e(),this.layers.safe=e(),this.seqStep=0,this.nextNote=t.currentTime+.1,this.setMood("calm")}setMood(t){if(!this.layers||this.mood===t){this.mood=t;return}this.mood=t;const e={calm:{tension:.25,combat:0,boss:0,safe:0,drone:.5},tension:{tension:.6,combat:0,boss:0,safe:0,drone:.6},combat:{tension:.5,combat:.9,boss:0,safe:0,drone:.6},boss:{tension:.4,combat:0,boss:1,safe:0,drone:.7},safe:{tension:0,combat:0,boss:0,safe:.8,drone:.15},silent:{tension:0,combat:0,boss:0,safe:0,drone:0}}[t];for(const i in e)this.layers[i].gain.setTargetAtTime(e[i],this.t,1.2)}tick(){if(!this.ctx||!this.layers)return;const t=this.ctx;for(;this.nextNote<t.currentTime+.2;){const e=this.nextNote,i=this.seqStep++,a=60/(this.mood==="boss"?132:112)/2;(i%2===0||i%8===3)&&this._drum(e,i%8===0?70:55,.5,this.layers.combat),i%16===0&&this._stab(e,[146.8,155.6,220],.9,this.layers.combat),i%16===8&&this._stab(e,[130.8,138.6,196],.9,this.layers.combat),this._drum(e,i%4===0?60:45,i%4===0?.7:.35,this.layers.boss),i%32===0&&this._stab(e,[73.4,77.8,110,116.5],2.4,this.layers.boss,"sawtooth");const r=[293.7,349.2,440,523.3,440,349.2,392,466.2,392,329.6,293.7,0];if(i%3===0){const o=r[i/3%r.length|0];o&&this._bell(e,o,this.layers.safe)}this.nextNote+=a}}_drum(t,e,i,n){const a=this.ctx.createOscillator();a.frequency.setValueAtTime(e*2,t),a.frequency.exponentialRampToValueAtTime(e,t+.12);const r=this.ctx.createGain();r.gain.setValueAtTime(i*.4,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.35),a.connect(r).connect(n),a.start(t),a.stop(t+.4)}_stab(t,e,i,n,a="sawtooth"){const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1800,t),r.frequency.exponentialRampToValueAtTime(300,t+i),r.connect(n);for(const o of e){const l=this.ctx.createOscillator();l.type=a,l.frequency.value=o;const h=this.ctx.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(.05,t+.05),h.gain.exponentialRampToValueAtTime(1e-4,t+i),l.connect(h).connect(r),l.start(t),l.stop(t+i+.05)}}_bell(t,e,i){[1,2.76].forEach((n,a)=>{const r=this.ctx.createOscillator();r.type="sine",r.frequency.value=e*n;const o=this.ctx.createGain();o.gain.setValueAtTime(a?.03:.08,t),o.gain.exponentialRampToValueAtTime(1e-4,t+1.6),r.connect(o).connect(i),r.start(t),r.stop(t+1.7)})}}const pv={linen:"rough_linen",denim:"denim_fabric",leather:"brown_leather",wool:"poly_wool_herringbone"},Vh={linen:3,denim:3,leather:2,wool:4},Is={},Go={linen:[],denim:[],leather:[],wool:[]};let cu=!0;const mv=new ru;function gv(s){cu=s}function vv(s){if(Is[s]!==void 0)return;Is[s]=null;const t=`./tex/${pv[s]}/`,e=(i,n)=>new Promise((a,r)=>mv.load(t+i,o=>{o.wrapS=o.wrapT=vi,o.repeat.set(Vh[s],Vh[s]),o.anisotropy=4,n&&(o.colorSpace=Ie),a(o)},void 0,r));Promise.all([e("diff.jpg",!0),e("nor.jpg",!1)]).then(([i,n])=>{Is[s]={map:i,normalMap:n};for(const a of Go[s])uu(a,s);Go[s].length=0}).catch(()=>{})}function uu(s,t){const e=Is[t];s.map=e.map,s.normalMap=e.normalMap,s.normalScale=new K(.8,.8),s.color.multiplyScalar(1.6),s.needsUpdate=!0}function Ge(s,t="linen",e={}){const i=new Ct({color:s,roughness:t==="leather"?.6:.95,...e});return!t||!cu||(vv(t),Is[t]?uu(i,t):Go[t].push(i)),i}let Gh=null,Wh=null;function Xh(s){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#d8d0c8",e.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const a=190+Math.random()*60;e.fillStyle=`rgba(${a},${a*.92},${a*.86},0.35)`;const r=1+Math.random()*5;e.beginPath(),e.arc(Math.random()*256,Math.random()*256,r,0,7),e.fill()}for(let n=0;n<60;n++)e.fillStyle=`rgba(120,80,70,${Math.random()*.12})`,e.beginPath(),e.arc(Math.random()*256,Math.random()*256,6+Math.random()*18,0,7),e.fill();if(s){e.strokeStyle="rgba(70,40,70,0.45)";for(let n=0;n<26;n++){e.lineWidth=.6+Math.random()*1.4;let a=Math.random()*256,r=Math.random()*256;e.beginPath(),e.moveTo(a,r);for(let o=0;o<7;o++)a+=(Math.random()-.5)*30,r+=Math.random()*18,e.lineTo(a,r);e.stroke()}}const i=new ll(t);return i.colorSpace=Ie,i.wrapS=i.wrapT=vi,i}function pl(s,t=!1){const e=t?Wh||(Wh=Xh(!0)):Gh||(Gh=Xh(!1));return new Ct({color:s,roughness:.6,metalness:0,map:e})}const Qt=(s,t,e,i)=>{const n=new F(new Et(s,t,e),i);return n.castShadow=!0,n},qh={};function Ve(s,t){return qh[s]||(qh[s]=t())}const Yn=(s,t)=>Ve(`cap${s}_${t}`,()=>new ns(s,t,4,10)),$n=s=>Ve(`sph${s}`,()=>new pe(s,16,12));function xv(s){return Ve(`torso${s}`,()=>{const t=[[.13,0],[.15,.05],[.172,.14],[.182,.22],[.176,.29],[.15,.335],[.085,.37],[.05,.375]].map(([i,n])=>new K(i*s,n)),e=new Za(t,18);return e.scale(1,1,.62),e})}function _v(s){return Ve(`abd${s}`,()=>{const t=new It(.135*s,.14*s,.27,16,1,!0);return t.scale(1,1,.66),t.translate(0,.135,0),t})}function yv(s){return Ve(`pel${s}`,()=>{const t=new pe(.15*s,16,10,0,Math.PI*2,0,Math.PI*.62);return t.scale(1,.9,.68),t.rotateX(Math.PI),t.translate(0,.07,0),t})}class ml{constructor(t){const e=t.mats,i=t.heavy?1.25:1;this.owner=t.owner||null,this.hitboxes=[],this.root=new Rt,this.body=new Rt,this.root.add(this.body);const n=(p,_)=>(_&&this.owner&&(p.userData.owner=this.owner,p.userData.zone=_,this.hitboxes.push(p)),p),a=(p,_,y=!0)=>{const x=new F(p,_);return x.castShadow=y,x};this.hipH=.94,this.pelvis=new Rt,this.pelvis.position.y=this.hipH,this.body.add(this.pelvis),this.pelvis.add(n(a(yv(i),e.bottom),"body")),this.spine=new Rt,this.spine.position.y=.07,this.pelvis.add(this.spine),this.spine.add(n(a(_v(i),e.top),"body")),this.chest=new Rt,this.chest.position.y=.25,this.spine.add(this.chest);const r=a(xv(i),e.top);this.chest.add(n(r,"body")),this.chestMesh=r;for(const p of[-1,1]){const _=a($n(.066*i),e.top);_.position.set(p*.19*i,.3,0),_.scale.set(1,.85,.9),this.chest.add(n(_,"body"))}this.neck=new Rt,this.neck.position.y=.36,this.chest.add(this.neck);const o=a(Ve("neck",()=>new It(.048,.056,.11,10)),e.skin);o.position.y=.04,this.neck.add(o),this.head=new Rt,this.head.position.y=.08,this.neck.add(this.head);const l=a($n(.112),e.skin);l.position.y=.14,l.scale.set(.93,1.1,1),this.head.add(n(l,"head"));const h=a($n(.09),e.skin);h.position.set(0,.07,.022),h.scale.set(.92,.72,.95),this.head.add(n(h,"head")),this.headMesh=l;const c=a(Ve("nose",()=>{const p=new we(.016,.045,6);return p.rotateX(Math.PI/2+.35),p}),e.skin,!1);c.position.set(0,.125,.112),this.head.add(c);for(const p of[-1,1]){const _=a($n(.026),e.skin,!1);_.position.set(p*.104,.135,-.005),_.scale.set(.45,1,.75),this.head.add(_)}if(t.face!==!1){const p=Ve("eyeW",()=>new Ct({color:14209736,roughness:.3})),_=Ve("eyeI",()=>new Ct({color:1709072,roughness:.2})),y=new Ct({color:e.hair?e.hair.color.clone().multiplyScalar(.8):2760728,roughness:.9});for(const L of[-1,1]){const A=a($n(.015),p,!1);A.position.set(L*.037,.148,.094),this.head.add(A);const R=a($n(.0085),_,!1);R.position.set(L*.037,.148,.107),this.head.add(R);const T=Qt(.04,.008,.012,y);T.castShadow=!1,T.position.set(L*.038,.172,.1),T.rotation.z=-L*.12,this.head.add(T)}const x=Qt(.04,.006,.01,Ve("mouth",()=>new Ct({color:5909028,roughness:.6})));x.castShadow=!1,x.position.set(0,.077,.108),this.head.add(x)}if(e.hair){const p=a(Ve("hair",()=>{const _=new pe(.12,16,10,0,Math.PI*2,0,Math.PI*.58);return _.scale(.97,1.05,1.06),_}),e.hair);p.position.set(0,.155,-.01),p.rotation.x=-.25,this.head.add(p)}const u=p=>{const _=new Rt;_.position.set(p*.2*i,.3,0),this.chest.add(_);const y=a(Yn(.05*i,.22),e.top);y.position.y=-.16,_.add(n(y,"body"));const x=new Rt;x.position.y=-.31,_.add(x);const L=a(Yn(.043*i,.2),e.top);L.position.y=-.14,x.add(n(L,"body"));const A=a(Yn(.036,.03),e.skin,!1);A.position.y=-.27,x.add(A);const R=new Rt;R.position.y=-.3,x.add(R);const T=a(Ve("palm",()=>new Et(.075,.085,.032,2,2,1)),e.skin);T.position.y=-.035,R.add(T);const w=a(Ve("fing",()=>new ns(.016,.045,2,6)),e.skin,!1);w.scale.set(2.2,1,1),w.position.set(0,-.095,.006),w.rotation.x=.3,R.add(w);const M=a(Ve("thumb",()=>new ns(.012,.03,2,6)),e.skin,!1);return M.position.set(-p*.04,-.045,.02),M.rotation.z=p*.6,R.add(M),{sh:_,el:x,hand:R}},f=u(-1),d=u(1);this.shL=f.sh,this.elL=f.el,this.handL=f.hand,this.shR=d.sh,this.elR=d.el,this.handR=d.hand;const g=p=>{const _=new Rt;_.position.set(p*.095*i,0,0),this.pelvis.add(_);const y=a(Yn(.074*i,.3),e.bottom);y.position.y=-.22,_.add(n(y,"leg"));const x=new Rt;x.position.y=-.45,_.add(x);const L=a(Yn(.058*i,.3),e.bottom);L.position.y=-.2,x.add(n(L,"leg"));const A=a(Yn(.062*i,.12),e.boots);A.position.y=-.33,x.add(A);const R=a(Ve("foot"+i,()=>{const w=new ns(.05*i,.14,3,8);return w.rotateX(Math.PI/2),w.scale(1,.75,1),w}),e.boots);R.position.set(0,-.44,.045),x.add(R);const T=Qt(.1*i,.025,.26,Ve("sole",()=>new Ct({color:1183243,roughness:.9})));return T.position.set(0,-.475,.045),x.add(T),{hip:_,kn:x}},v=g(-1),m=g(1);this.hipL=v.hip,this.knL=v.kn,this.hipR=m.hip,this.knR=m.kn,this.joints={pelvis:this.pelvis,spine:this.spine,chest:this.chest,neck:this.neck,head:this.head,shL:this.shL,elL:this.elL,handL:this.handL,shR:this.shR,elR:this.elR,handR:this.handR,hipL:this.hipL,knL:this.knL,hipR:this.hipR,knR:this.knR,body:this.body},this.target={};for(const p in this.joints)this.target[p]=[0,0,0];this.pelvisY=this.hipH}neutral(){for(const t in this.target){const e=this.target[t];e[0]=e[1]=e[2]=0}this.pelvisY=this.hipH,this.bodyY=0}set(t,e=0,i=0,n=0){const a=this.target[t];a[0]=e,a[1]=i,a[2]=n}add(t,e=0,i=0,n=0){const a=this.target[t];a[0]+=e,a[1]+=i,a[2]+=n}walk(t,e,i=!1,n=0){const a=(i?.85:.55)*e,r=Math.sin(t),o=Math.cos(t);this.add("hipL",r*a),this.add("hipR",-r*a),this.add("knL",Math.max(0,-o)*a*1.4+.05),this.add("knR",Math.max(0,o)*a*1.4+.05),this.add("shL",-r*a*.7),this.add("shR",r*a*.7),this.add("elL",-.25-e*.3*(i?1.6:1)),this.add("elR",-.25-e*.3*(i?1.6:1)),this.add("chest",0,r*.1*e),this.add("pelvis",0,-r*.06*e,0),this.add("spine",i?.15:.03),this.pelvisY=this.hipH-Math.abs(o)*.04*e-(i?.03:0),n&&(this.add("spine",.25*n),this.add("neck",.25*n,0,Math.sin(t*.5)*.2*n),this.add("chest",0,0,Math.sin(t)*.08*n))}apply(t,e=14){const i=Math.min(1,t*e);for(const n in this.joints){const a=this.joints[n],r=this.target[n];a.rotation.x+=(r[0]-a.rotation.x)*i,a.rotation.y+=(r[1]-a.rotation.y)*i,a.rotation.z+=(r[2]-a.rotation.z)*i}this.pelvis.position.y+=(this.pelvisY-this.pelvis.position.y)*i,this.body.position.y+=((this.bodyY||0)-this.body.position.y)*i}snap(){this.apply(1,1e3)}setEmissive(t){this.root.traverse(e=>{e.isMesh&&e.material&&e.material.emissive&&!e.userData.keepEmissive&&e.material.emissive.setHex(t)})}}function Se(s,t={}){return new Ct({color:s,roughness:.9,...t})}const zr=new b(0,1,0);function Mv(s){const t=new Rt,e=new Ct({color:1776413,roughness:.4,metalness:.8}),i=new Ct({color:4861466,roughness:.8});let n=.24;if(s==="handgun"){const r=Qt(.045,.06,.24,e);r.position.z=.08,t.add(r);const o=Qt(.04,.12,.05,e);o.position.set(0,-.07,-.02),o.rotation.x=-.25,t.add(o)}else if(s==="shotgun"){const r=Qt(.055,.055,.75,e);r.position.z=.3,t.add(r);const o=Qt(.07,.06,.2,i);o.position.set(0,-.05,.35),t.add(o);const l=Qt(.06,.12,.35,i);l.position.set(0,-.04,-.2),t.add(l),n=.68}else if(s==="rifle"){const r=Qt(.04,.04,.95,e);r.position.z=.38,t.add(r);const o=Qt(.06,.08,.4,i);o.position.set(0,-.03,.05),t.add(o);const l=Qt(.06,.13,.35,i);l.position.set(0,-.05,-.28),t.add(l);const h=new F(new It(.028,.028,.3,8),e);h.rotation.x=Math.PI/2,h.position.set(0,.07,.08),t.add(h),n=.86}else if(s==="magnum"){const r=Qt(.05,.055,.3,e);r.position.z=.13,t.add(r);const o=new F(new It(.045,.045,.08,8),e);o.rotation.x=Math.PI/2,t.add(o);const l=Qt(.04,.13,.05,i);l.position.set(0,-.08,-.05),l.rotation.x=-.3,t.add(l),n=.3}const a=new Ee;return a.position.set(0,.01,n),t.add(a),t.userData.muzzle=a,t.userData.long=s==="shotgun"||s==="rifle",t.rotation.x=Math.PI/2,t.position.y=-.06,t}class wv{constructor(t){this.game=t,this.audio=t.audio,this.pos=new b,this.vel=new b,this.yaw=Math.PI,this.pitch=-.05,this.bodyYaw=Math.PI,this.radius=.45,this.maxHealth=100,this.health=100,this.aiming=!1,this.aimBlend=0,this.walkPhase=0,this.stepTimer=0,this.action=null,this.hurtTimer=0,this.invuln=0,this.grabbed=null,this.dead=!1,this.quickTurn=0,this.recoil=0,this.shake=0,this.scoped=!1,this.camPos=new b,this.camRay=new hu,this.weaponId="handgun",this.buildModel()}buildModel(){const t=Ge(3817288,"wool"),e=new ml({mats:{top:t,bottom:Ge(2764083,"denim"),skin:pl(13145978),boots:Ge(3811870,"leather"),hair:Se(2759186,{roughness:.75})}});this.rig=e,this.coatTail=new Rt,this.coatTail.position.y=.02,e.pelvis.add(this.coatTail);const i=new It(.175,.25,.62,18,1,!0);i.scale(1,1,.72);const n=t.clone();n.side=Ae;const a=new F(i,n);a.position.y=-.3,a.castShadow=!0,this.coatTail.add(a);const r=new It(.075,.13,.12,14,1,!0);r.scale(1,1,.8);const o=new F(r,n);o.position.y=.36,o.castShadow=!0,e.chest.add(o);const l=Ge(9050136,"wool"),h=new bi(.07,.03,8,16);h.rotateX(Math.PI/2),h.scale(1.1,1,.95);const c=new F(h,l);c.position.y=.38,c.castShadow=!0,e.chest.add(c),this.scarfTail=new Rt,this.scarfTail.position.set(.06,.37,-.07),e.chest.add(this.scarfTail);const u=Qt(.075,.4,.022,l);u.position.y=-.2,this.scarfTail.add(u);const f=Ge(4863012,"leather"),d=new It(.157,.157,.05,18,1,!0);d.scale(1,1,.68);const g=new F(d,f);g.position.y=.06,e.pelvis.add(g);const v=Qt(.04,.035,.01,new Ct({color:10127968,metalness:.9,roughness:.3}));v.position.set(0,.06,.108),e.pelvis.add(v);const m=Qt(.055,.15,.09,f);m.position.set(.17,-.05,.02),e.pelvis.add(m);const p=Qt(.07,.06,.05,f);p.position.set(-.13,.03,.09),e.pelvis.add(p);const _=new Ct({color:1710618,roughness:.4});for(let L=0;L<3;L++){const A=new F(new pe(.009,6,6),_);A.position.set(.035,.08+L*.08,.112),e.chest.add(A)}this.guns={};for(const L of["handgun","shotgun","rifle","magnum"]){const A=Mv(L);A.visible=L==="handgun",e.handR.add(A),this.guns[L]=A}this.knife=new Rt;const y=Qt(.02,.04,.24,new Ct({color:13620182,metalness:.9,roughness:.2}));y.position.z=.15,this.knife.add(y);const x=Qt(.03,.04,.1,Se(1118481));this.knife.add(x),this.knife.rotation.x=Math.PI/2,this.knife.position.y=-.06,this.knife.visible=!1,e.handL.add(this.knife),this.model=e.root,this.fill=new Hs(13161710,2.2,9,1.4),this.fill.position.set(0,2.4,1.5),this.model.add(this.fill)}attach(t){t.add(this.model)}get muzzle(){return this.guns[this.weaponId].userData.muzzle}setWeaponVisual(t){this.weaponId=t;for(const e in this.guns)this.guns[e].visible=e===t}forward(t=new b){return t.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw))}busy(){return!!this.action&&["kick","knee","knife","stab","dodge","heal"].includes(this.action.type)}startAction(t,e,i={}){this.action={type:t,t:0,dur:e,...i}}update(t,e,i,n){const a=this.rig;if(this.dead){this.animateDeath(t),a.apply(t,8),this.model.position.copy(this.pos),this.model.visible=!0,this.updateCamera(t,i);return}const r=.0022*(n.sens||1)*(this.aiming?this.scoped?.25:.6:1),o=n.invertY?-1:1;if(this.grabbed?this.yaw-=e.mouseDX*r*.2:(this.yaw-=e.mouseDX*r,this.pitch-=e.mouseDY*r*o),this.pitchKick){const _=Math.min(this.pitchKick,t*.6+this.pitchKick*t*10);this.pitch+=this.pitchKick*Math.min(1,t*30),this.pitchKick=Math.max(0,this.pitchKick-Math.max(_,this.pitchKick*Math.min(1,t*30)))}if(this.pitch=Math.max(-.9,Math.min(.75,this.pitch)),this.quickTurn>0){const _=Math.min(this.quickTurn,t*Math.PI*3.2);this.yaw+=_,this.quickTurn-=_}else e.hit("KeyQ")&&!this.grabbed&&!this.busy()&&(this.quickTurn=Math.PI);this.action&&(this.action.t+=t,this.action.t>=this.action.dur&&(this.action=null)),this.invuln=Math.max(0,this.invuln-t),this.aiming=e.rmb&&!this.grabbed&&!this.busy(),this.aimBlend+=((this.aiming?1:0)-this.aimBlend)*Math.min(1,t*12),this.scoped=this.aiming&&this.aimBlend>.8&&this.weaponId==="rifle";const l=this.forward(new b),h=new b().crossVectors(l,zr),c=new b;e.down("KeyW")&&c.add(l),e.down("KeyS")&&c.sub(l),e.down("KeyD")&&c.add(h),e.down("KeyA")&&c.sub(h);const u=!this.grabbed&&!this.busy(),f=c.lengthSq()>0&&u,d=f&&e.down("ShiftLeft")&&!this.aiming,g=this.aiming?this.scoped?0:1.5:d?6:3.1;if(f?c.normalize().multiplyScalar(g):c.set(0,0,0),this.action&&this.action.type==="dodge"){const _=1-this.action.t/this.action.dur;c.copy(this.action.dir).multiplyScalar(9*_)}this.vel.lerp(c,Math.min(1,t*10)),this.pos.addScaledVector(this.vel,t),this.game.level.collide(this.pos,this.radius);let v=this.bodyYaw;this.aiming||this.action&&this.action.type!=="dodge"?v=this.yaw:this.vel.lengthSq()>.3&&(v=Math.atan2(-this.vel.x,-this.vel.z));const m=Math.atan2(Math.sin(v-this.bodyYaw),Math.cos(v-this.bodyYaw));this.bodyYaw+=m*Math.min(1,t*(this.aiming?20:10));const p=this.vel.length();this.walkPhase+=t*p*2.3,p>.5&&(this.stepTimer-=t*p,this.stepTimer<=0&&(this.stepTimer=1.6,this.audio.step(d))),this.pose(t,p,d),this.model.position.copy(this.pos),this.model.rotation.y=this.bodyYaw+Math.PI,this.model.visible=!this.scoped,this.updateCamera(t,i)}pose(t,e,i){const n=this.rig,a=this.aimBlend,r=this.action;n.neutral(),n.walk(this.walkPhase,Math.min(1,e/3),i),n.add("chest",Math.sin(performance.now()*.002)*.02);const o=this.guns[this.weaponId].userData.long;if(n.add("shR",-.25,0,0),n.add("elR",-.35),o&&(n.add("shL",-.6,.3,-.2),n.add("elL",-1.1)),this.recoil=Math.max(0,this.recoil-t*6),a>.01){const h=this.pitch,c=-Math.PI/2-h-this.recoil*.5,u=(f,d,g,v)=>{const m=n.target[f];m[0]+=(d-m[0])*a,m[1]+=(g-m[1])*a,m[2]+=(v-m[2])*a};o?(u("shR",c+.25,-.35,0),u("elR",-.5,0,0),u("shL",c+.1,.55,0),u("elL",-.35,0,0),u("chest",0,.25,0),u("head",-h*.6,-.25,0)):(u("shR",c,.05,0),u("elR",0,0,0),u("shL",c+.15,.6,0),u("elL",-.3,0,0),u("head",-h*.6,0,0)),u("spine",.05,0,0)}if(this.knife.visible=!1,r){const h=r.t/r.dur;if(r.type==="knife"){this.knife.visible=!0;const c=Math.sin(Math.min(1,h*1.6)*Math.PI);n.set("shL",-1.4,.9-h*2.2,-.2),n.set("elL",-.4*c),n.set("chest",0,-.5+h*1,0)}else if(r.type==="stab"){this.knife.visible=!0;const c=Math.sin(h*Math.PI);n.set("spine",.6*c),n.set("shL",-1-c*1.2,0,0),n.set("elL",-.3),n.set("knL",.9*c),n.set("knR",.9*c),n.set("hipL",-.7*c),n.set("hipR",-.7*c),n.pelvisY=n.hipH-.3*c}else if(r.type==="kick"){const c=Math.sin(Math.min(1,h*1.4)*Math.PI);n.set("hipR",-1.7*c,0,.7*c),n.set("knR",.3*(1-c)),n.set("pelvis",0,-c*1.3,-.2*c),n.set("hipL",.15*c),n.set("shL",-.5,0,-.6*c),n.set("shR",0,0,.8*c)}else if(r.type==="knee"){const c=Math.sin(Math.min(1,h*1.5)*Math.PI);n.set("hipR",-1.6*c),n.set("knR",1.8*c),n.set("spine",-.2*c),n.set("shL",-1.6*c),n.set("shR",-1.6*c),n.set("elL",-1.2*c),n.set("elR",-1.2*c)}else if(r.type==="dodge"){const c=Math.sin(h*Math.PI);n.pelvisY=n.hipH-.45*c,n.set("spine",.7*c),n.set("knL",1.6*c),n.set("knR",1.6*c),n.set("hipL",-1*c),n.set("hipR",-1*c),n.set("body",0,0,c*.6*(r.side||1))}else r.type==="heal"&&(n.set("shL",-1.2,.3,0),n.set("elL",-1.6),n.set("head",.3))}const l=this.game.weapons;l&&l.reloading>0&&!r&&(n.set("shL",-1,.4,0),n.set("elL",-1.3+Math.sin(performance.now()*.02)*.2),n.set("shR",-.9,-.2,0),n.set("elR",-.6)),this.hurtTimer>0&&(this.hurtTimer-=t,n.add("spine",-Math.sin(this.hurtTimer*20)*.15)),this.grabbed&&(n.set("shL",-1.3),n.set("shR",-1.1),n.set("elL",-.8),n.set("elR",-.8),n.set("spine",.25)),this.coatTail.rotation.x=-Math.min(.6,e*.08)-Math.max(0,-Math.min(n.target.hipL[0],n.target.hipR[0]))*.3,this.scarfTail.rotation.x=.2+e*.1+Math.sin(performance.now()*.005)*.12,n.apply(t,r?22:14)}updateCamera(t,e){const i=this.aimBlend,n=this.forward(new b),a=new b().crossVectors(n,zr),r=new b(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch));if(this.scoped){const p=new b(this.pos.x,this.pos.y+1.62,this.pos.z).addScaledVector(n,.25);this.camPos.copy(p),e.position.copy(p);const _=performance.now();e.lookAt(p.clone().addScaledVector(r,20).add(new b(Math.sin(_*.0013)*.08,Math.cos(_*.0011)*.08,0))),e.fov!==16&&(e.fov=16,e.updateProjectionMatrix());return}const o=3.9-i*1.7,l=.8+i*.1,h=1.7+(1-i)*.1,c=new b(this.pos.x,this.pos.y+h,this.pos.z).addScaledVector(a,l);let u=c.clone().addScaledVector(r,-o);const f=new b(this.pos.x,this.pos.y+h,this.pos.z),d=u.clone().sub(f),g=d.length();this.camRay.set(f,d.normalize()),this.camRay.far=g;const v=this.camRay.intersectObjects(this.game.level.rayTargets,!1);v.length&&(u=f.clone().addScaledVector(d,Math.max(.3,v[0].distance-.25))),u.y<.4&&(u.y=.4),this.camPos.lengthSq()===0&&this.camPos.copy(u),this.camPos.lerp(u,Math.min(1,t*18)),e.position.copy(this.camPos),this.shake>0&&(this.shake=Math.max(0,this.shake-t*2),e.position.x+=(Math.random()-.5)*this.shake*.3,e.position.y+=(Math.random()-.5)*this.shake*.3),e.lookAt(c.clone().addScaledVector(r,20));const m=70-i*16;Math.abs(e.fov-m)>.05&&(e.fov+=(m-e.fov)*Math.min(1,t*12),e.updateProjectionMatrix())}damage(t,e){return this.dead||this.invuln>0?!1:(t*=this.game.difficulty.dmgTaken,this.health=Math.max(0,this.health-t),this.hurtTimer=.4,this.shake=Math.max(this.shake,.8),this.audio.hurt(),this.game.onPlayerHurt(t,e),this.health<=0&&(this.dead=!0,this.deathT=0,this.grabbed=null,this.action=null),!0)}heal(t){this.health=Math.min(this.maxHealth,this.health+t)}dodge(t){const e=new b().crossVectors(this.forward(new b),zr);this.startAction("dodge",.55,{dir:e.multiplyScalar(t),side:t}),this.invuln=.7}animateDeath(t){this.deathT+=t;const e=Math.min(1,this.deathT*1.6),i=this.rig;i.neutral(),i.set("body",-e*Math.PI/2*.95),i.bodyY=.15*e,i.set("shL",-2.5*e),i.set("shR",-2.2*e),i.set("knL",.4*e)}reset(t,e=Math.PI){this.pos.copy(t),this.vel.set(0,0,0),this.yaw=e,this.bodyYaw=e,this.pitch=-.05,this.health=this.maxHealth,this.dead=!1,this.grabbed=null,this.action=null,this.quickTurn=0,this.invuln=0,this.hurtTimer=0,this.rig.neutral(),this.rig.snap(),this.camPos.set(0,0,0)}}const Yh=new b,Es=new b,$h=[{top:4930090,bottom:2894374,skin:9402984},{top:3817520,bottom:2499616,skin:9073762},{top:5917242,bottom:3158060,skin:8350812},{top:3093304,bottom:2301724,skin:9468518},{top:6303786,bottom:2762274,skin:8810590},{top:4867126,bottom:3813926,skin:9075306}];class Sv{constructor(t,e,i="villager",n=null){this.game=t,this.level=t.level,this.type=i,this.boss=i==="warden",this.variant=n||this.pickVariant(),this.pos=e.clone(),this.vel=new b,this.yaw=Math.random()*Math.PI*2,this.radius=this.boss?.9:.42;const a=t.difficulty.hpMult,r={villager:5+Math.random()*2,cultist:8+Math.random()*2,mutant:10,warden:70}[i];this.maxHp=r*a,this.hp=this.maxHp,this.state="idle",this.stateT=0,this.speed={villager:2.1+Math.random()*.9,cultist:2.4+Math.random()*.6,mutant:2.6,warden:2.3}[i],this.alert=!1,this.attackCd=1+Math.random(),this.rangedCd=2+Math.random()*3,this.walkPhase=Math.random()*10,this.groanT=2+Math.random()*6,this.dead=!1,this.removeT=0,this.hitFlash=0,this.scale=this.boss?1.75:.95+Math.random()*.12,this.headless=!1,this.shieldHp=this.variant==="shield"?10:0,this.mutateChance=0,this.enraged=!1,this.buildModel(),i==="mutant"&&this.growParasite()}pickVariant(){if(this.type==="villager"){const t=Math.random();return t<.62?"tool":t<.8?"sickle":t<.92?"dynamite":"torch"}if(this.type==="cultist"){const t=Math.random();return t<.5?"flail":t<.75?"shield":"crossbow"}return"none"}get ranged(){return["sickle","dynamite","crossbow"].includes(this.variant)}buildModel(){let t;this.boss?t={top:2760472,bottom:1841172,skin:7035468}:this.type==="cultist"?t={top:4868680,bottom:3815992,skin:8022620}:t=$h[Math.floor(Math.random()*$h.length)];const e=this.type==="cultist"?"wool":this.boss?"leather":"linen",i={top:Ge(t.top,e),bottom:Ge(t.bottom,this.type==="cultist"?"wool":"denim"),skin:pl(t.skin,this.type!=="cultist"),boots:Ge(2760212,"leather"),hair:this.type==="villager"&&Math.random()<.85?Se(1907223,{roughness:.8}):null};this.mats=i;const n=new ml({mats:i,heavy:this.boss,owner:this});this.rig=n,this.hitboxes=n.hitboxes;const a=new he({color:this.boss?16723984:this.type==="cultist"?16760896:16738848}),r=new Ct({color:6974058,metalness:.7,roughness:.5}),o=Se(5914148);if(this.boss){const c=Qt(.52,.9,.05,Se(3877404));c.position.set(0,-.1,.17),n.spine.add(c);const u=Qt(.62,.06,.34,r);u.position.y=.2,u.rotation.z=.5,n.chest.add(u);const f=Qt(.26,.3,.06,new Ct({color:3815994,metalness:.7,roughness:.5}));f.position.set(0,.12,.13),n.head.add(f);const d=new F(new Et(.2,.03,.02),a);d.position.set(0,.16,.17),n.head.add(d);const g=new pe(.135,14,10,0,Math.PI*2,0,Math.PI*.62);g.scale(1,1.1,1.08);const v=new F(g,Ge(1709072,"leather"));v.position.set(0,.15,-.012),v.castShadow=!0,n.head.add(v)}else if(this.type==="cultist"){const c=new F(new It(.22,.42,.95,8),i.top);c.position.y=-.45,c.castShadow=!0,n.pelvis.add(c);const u=new pe(.16,16,12,0,Math.PI*2,0,Math.PI*.8);u.scale(1,1.2,1.15);const f=i.top.clone();f.side=Ae;const d=new F(u,f);d.position.set(0,.13,-.01),d.castShadow=!0,n.head.add(d);const g=new F(new en(.085,16),Se(263172));g.position.set(0,.12,.125),g.scale.set(1,1.25,1),n.head.add(g),[-.035,.035].forEach(m=>{const p=new F(new pe(.01,8,6),a);p.position.set(m,.14,.128),n.head.add(p)});const v=Qt(.48,.07,.27,Se(6953492));v.position.y=.04,n.pelvis.add(v);for(let m=-1;m<=1;m++){const p=new F(new we(.04,.07,6),new Ct({color:11569722,metalness:.8,roughness:.3}));p.position.set(m*.12,-.04,.14),n.pelvis.add(p)}}else{if([-.037,.037].forEach(c=>{const u=new F(new pe(.0095,8,6),a);u.position.set(c,.148,.108),n.head.add(u)}),Math.random()<.45){const c=Ge(3813412,"wool"),u=new F(new It(.19,.19,.012,20),c);u.position.y=.228,u.rotation.x=-.12,u.castShadow=!0,n.head.add(u);const f=new F(new It(.095,.112,.11,16),c);f.position.y=.282,f.rotation.x=-.12,f.castShadow=!0,n.head.add(f)}if(Math.random()<.4){const c=new It(.16,.168,.3,16,1,!0);c.scale(1,1,.66);const u=new F(c,Ge(3025956,"wool",{side:Ae}));u.position.y=.16,u.castShadow=!0,n.chest.add(u)}if(Math.random()<.3){const c=new bi(.065,.026,6,14);c.rotateX(Math.PI/2);const u=new F(c,Ge(5909034,"wool"));u.position.y=.38,n.chest.add(u)}if(Math.random()<.35){const c=new Qe(.3,.5),u=new F(c,Ge(6969924,"linen",{side:Ae}));u.position.set(0,-.15,.115),n.pelvis.add(u)}}const l=new Rt,h=this.variant;if(this.boss){const c=new F(new It(.04,.05,1.4,6),o);c.position.y=-.2,l.add(c);const u=new F(new Et(.35,.3,.55),r);u.position.y=-.95,l.add(u)}else if(h==="tool"){const c=Math.random();if(c<.35){const u=new F(new It(.025,.025,1.3,5),o);u.position.y=-.3,l.add(u);for(let f=-1;f<=1;f++){const d=new F(new Et(.015,.25,.015),r);d.position.set(f*.06,-1.05,0),l.add(d)}}else if(c<.7){const u=new F(new It(.025,.025,.7,5),o);u.position.y=-.15,l.add(u);const f=new F(new Et(.04,.16,.22),r);f.position.set(0,-.45,.07),l.add(f)}else{const u=new F(new It(.03,.03,.8,5),o);u.position.y=-.2,l.add(u)}}else if(h==="sickle"){const c=new F(new It(.02,.02,.3,5),o);c.position.y=-.05,l.add(c);const u=new F(new bi(.15,.015,4,10,Math.PI),r);u.position.set(0,-.3,.08),u.rotation.y=Math.PI/2,l.add(u)}else if(h==="dynamite"){this.stick=new Rt;const c=new F(new It(.035,.035,.22,6),Se(10496024));this.stick.add(c);const u=new F(new pe(.03,6,6),new he({color:16765024}));u.position.y=.13,this.stick.add(u),this.stick.position.y=-.05,this.stick.visible=!1,l.add(this.stick)}else if(h==="torch"){const c=new F(new It(.03,.035,.8,5),o);c.position.y=-.25,l.add(c);const u=new F(new we(.1,.3,6),new he({color:16748592,transparent:!0,blending:Je,depthWrite:!1}));u.position.y=.25,u.rotation.x=Math.PI,l.add(u),this.torchFlame=u}else if(h==="flail"){const c=new F(new It(.025,.025,.5,5),o);c.position.y=-.15,l.add(c);const u=new F(new Ja(.1,0),r);u.position.y=-.6,l.add(u)}else if(h==="crossbow"){const c=Qt(.05,.05,.55,o);c.position.z=.15,l.add(c);const u=Qt(.6,.03,.04,r);u.position.z=.38,l.add(u),this.glint=new F(new pe(.04,6,6),new he({color:16719904})),this.glint.position.z=.42,this.glint.visible=!1,l.add(this.glint)}if(l.position.y=-.06,l.rotation.x=Math.PI/2,h==="crossbow"&&(l.rotation.x=Math.PI/2),l.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),n.handR.add(l),this.weapon=l,h==="shield"){const c=new Rt,u=Qt(.62,.9,.06,Se(4863008));u.userData.owner=this,u.userData.zone="shield",c.add(u);const f=new F(new It(.1,.1,.05,8),r);f.rotation.x=Math.PI/2,f.position.z=.05,c.add(f),[-.35,.35].forEach(d=>{const g=Qt(.64,.05,.07,r);g.position.y=d,c.add(g)}),c.position.set(0,-.12,.14),c.rotation.x=-Math.PI/2,n.handL.add(c),this.shield=c,this.shieldPlate=u,this.hitboxes.push(u)}n.root.scale.setScalar(this.scale),n.root.position.copy(this.pos),this.model=n.root,this.game.level.scene.add(this.model)}growParasite(){this.rig.head.visible=!1,this.headless=!0;const t=new Rt;t.position.y=.08;const e=new Ct({color:14207152,emissive:16728096,emissiveIntensity:.8,roughness:.4});e.userData={};const i=new F(new pe(.13,10,8),e);i.position.y=.1,i.userData.owner=this,i.userData.zone="core",i.userData.keepEmissive=!0,t.add(i),this.hitboxes.push(i),this.ribbons=[];const n=new Ct({color:13351072,roughness:.6,emissive:2230789});for(let a=0;a<6;a++){const r=new Rt;r.rotation.set(-.3+Math.random()*.6,a/6*Math.PI*2,0);let o=r;const l=[];for(let h=0;h<7;h++){const c=new Rt;c.position.y=h===0?.1:.12;const u=new F(new Et(.06-h*.006,.13,.02),n);u.position.y=.06,u.castShadow=!0,c.add(u),o.add(c),o=c,l.push(c)}t.add(r),this.ribbons.push({chain:r,segs:l,ph:Math.random()*6})}this.rig.neck.add(t),this.parasite=t}mutateFromCorpse(){this.type="mutant",this.dead=!1,this.mutateChance=0,this.removeT=0,this.model.position.y=0,this.maxHp=10*this.game.difficulty.hpMult,this.hp=this.maxHp,this.speed=2.6,this.variant="none",this.weapon.visible=!1,this.growParasite(),this.setState("rise"),this.alert=!0,this.game.audio.squelch()}setState(t){this.state=t,this.stateT=0}takeHit(t,e,i,n={}){if(this.dead)return!1;const a=this.game;if(e==="shield"&&this.shield)return this.shieldHp-=t,a.effects.sparks(this.shieldPlate.getWorldPosition(Yh)),a.audio.impact(),this.shieldHp<=0?this.breakShield():n.knock&&this.setState("flinch"),!1;let r=e==="head"?2.2:e==="leg"?.8:e==="core"?3:1;if(this.boss&&e==="head"&&(r=1.6),this.type==="mutant"&&e!=="core"&&(r*=.35),this.hp-=t*r,this.hitFlash=.12,this.alert=!0,this.hp<=0)return this.die(i,e==="head"&&!this.boss&&t*r>=2.5),!0;if(this.state==="windup"&&this.variant==="dynamite"&&this.stick.visible&&this.dropDynamite(),this.type==="mutant")return e==="core"&&this.state!=="stagger"&&(this.setState("stagger"),this.staggerKind="head"),!1;if(!this.boss)e==="head"&&this.state!=="stagger"?(this.setState("stagger"),this.staggerKind="head"):e==="leg"?(this.setState("stagger"),this.staggerKind="leg"):n.knock&&t>=3?this.knock(i,0):this.state!=="stagger"&&this.state!=="knocked"&&this.setState("flinch"),a.player.grabbed===this&&(a.player.grabbed=null);else{const o=t>=6;e==="head"&&(Math.random()<.3||o)&&this.state!=="stagger"?(this.setState("stagger"),this.staggerKind="head"):e==="leg"&&Math.random()<.15&&(this.setState("stagger"),this.staggerKind="leg"),!this.enraged&&this.hp<this.maxHp*.5&&(this.enraged=!0,this.speed*=1.25,a.audio.roar(),a.toast("典狱者暴怒了！",2))}return!1}breakShield(){if(!this.shield)return;const t=this.shield.getWorldPosition(new b);this.rig.handL.remove(this.shield);const e=this.hitboxes.indexOf(this.shieldPlate);e>=0&&this.hitboxes.splice(e,1),this.game.effects.burst(t,4863008,14,4,.8,9,2),this.shield=null,this.variant="flail",this.setState("flinch")}knock(t,e){return this.dead?!1:(this.hp-=e,this.alert=!0,this.hp<=0?(this.die(t,!1),!0):(this.state==="windup"&&this.variant==="dynamite"&&this.stick&&this.stick.visible&&this.dropDynamite(),this.boss?this.setState("flinch"):(this.setState("knocked"),this.knockDir=t.clone().setY(0).normalize(),this.game.player.grabbed===this&&(this.game.player.grabbed=null)),!1))}dropDynamite(){this.stick.visible=!1,this.game.spawnDynamite(this.pos.clone().setY(.2),new b(0,0,0),.9)}die(t,e){this.stick&&this.stick.visible&&(this.stick.visible=!1,this.game.spawnDynamite(this.pos.clone().setY(.2),new b,.9)),this.dead=!0,this.setState("dead"),this.removeT=0,this.fallDir=t?t.clone():new b(0,0,1),e&&(this.rig.head.visible=!1,this.headless=!0),this.parasite&&(this.parasite.visible=!1),this.glint&&(this.glint.visible=!1)}canAttackNow(t){return!t.dead&&!t.grabbed||this.boss}update(t){const e=this.game,i=e.player;if(this.stateT+=t,this.hitFlash>0&&(this.hitFlash-=t,this.rig.setEmissive(this.hitFlash>0?5570560:0)),this.dead){this.animateDead(t);return}const n=Yh.set(i.pos.x-this.pos.x,0,i.pos.z-this.pos.z),a=n.length(),r=a<28&&!this.level.blocked(this.pos.x,this.pos.z,i.pos.x,i.pos.z);e.alertAll&&a<70&&(this.alert=!0),!this.alert&&r&&a<16&&(this.alert=!0,e.onEnemyAlert(this));let o=0,l=null;const h=this.state;this.groanT-=t,this.groanT<=0&&a<30&&(this.groanT=3+Math.random()*7,e.audio.groan(e.panFor(this.pos),this.boss?.6:this.type==="cultist"?1.3:1));const c=()=>Math.atan2(n.x,n.z);if(h==="idle"||h==="wander")this.alert?this.setState("chase"):((!this.wanderTarget||this.pos.distanceTo(this.wanderTarget)<1||this.stateT>8)&&(this.wanderTarget=this.pos.clone().add(new b((Math.random()-.5)*10,0,(Math.random()-.5)*10)),this.stateT=0),Es.subVectors(this.wanderTarget,this.pos),l=Math.atan2(Es.x,Es.z),o=.7);else if(h==="rise")this.stateT>1.6&&this.setState("chase");else if(h==="chase"){l=c(),o=this.speed*(a>12?1.25:1),this.variant==="crossbow"&&(a<8?o=-this.speed*.7:a<16&&(o=0)),this.attackCd-=t,this.rangedCd-=t;const d=this.boss?2.6:this.type==="mutant"?3:this.variant==="flail"?2:1.5;a<d&&this.attackCd<=0&&!i.dead?this.setState(this.type==="mutant"?"lash":"windup"):this.ranged&&a>6&&a<20&&this.rangedCd<=0&&r?this.setState("windup_ranged"):this.boss&&a>7&&a<18&&this.stateT>2.5&&Math.random()<t*(this.enraged?.9:.5)?(this.setState("charge"),this.chargeDir=n.clone().normalize(),e.audio.roar()):this.boss&&a<5&&this.attackCd<=0&&Math.random()<t*1.2&&(this.setState("slam"),e.startQTE("闪避！",.75,()=>{i.dodge(Math.random()<.5?-1:1)},null,this))}else if(h==="windup"){l=c();const d=this.boss?this.enraged?.65:.85:.55;if(this.stateT>d){this.setState("strike");const g=this.boss?3:this.variant==="flail"?2.4:1.9,m=Es.set(Math.sin(this.yaw),0,Math.cos(this.yaw)).dot(n.clone().normalize());if(a<g&&m>.4&&!i.dead)if(this.type==="villager"&&Math.random()<.28&&!i.grabbed&&!i.busy())i.grabbed=this,this.setState("grab"),e.toast("被抓住了！连按 F 挣脱"),e.grabMash=0;else{const p=this.boss?36:this.variant==="torch"?18:this.variant==="flail"?16:12+Math.random()*5;i.damage(p,this)&&this.boss&&i.pos.add(n.clone().normalize().multiplyScalar(2.2))}}}else if(h==="strike")this.stateT>(this.boss?.7:.4)&&(this.attackCd=this.boss?this.enraged?1.1:1.6:1.4+Math.random(),this.setState("chase"));else if(h==="slam"){if(l=c(),this.stateT>.85&&!this.slammed){this.slammed=!0;const d=this.pos.clone().add(new b(Math.sin(this.yaw),0,Math.cos(this.yaw)).multiplyScalar(2.2));e.effects.burst(d.clone().setY(.1),5918784,30,6,.8,9,2),e.audio.explosion(.5),i.shake=Math.max(i.shake,1.2),i.pos.distanceTo(d)<3.4&&i.damage(48,this)}this.stateT>1.6&&(this.slammed=!1,this.attackCd=1.2,this.setState("chase"))}else if(h==="grab")l=c(),i.grabbed!==this?this.setState("flinch"):this.stateT>2.6&&(i.damage(25,this),i.grabbed=null,this.attackCd=2,this.setState("chase"));else if(h==="windup_ranged"){l=c();const d=this.variant==="crossbow"?1:this.variant==="dynamite"?1.2:.7;this.variant==="dynamite"&&(this.stick.visible=!0),this.glint&&(this.glint.visible=Math.floor(this.stateT*10)%2===0),this.stateT>d&&(this.variant==="sickle"?e.spawnSickle(this):this.variant==="crossbow"?(e.spawnBolt(this),this.glint.visible=!1):this.variant==="dynamite"&&this.stick.visible&&(this.stick.visible=!1,e.throwDynamite(this)),this.rangedCd=this.variant==="crossbow"?3+Math.random()*1.5:4+Math.random()*3,this.setState("throw_follow"))}else h==="throw_follow"?this.stateT>.45&&this.setState("chase"):h==="lash"?(l=c(),this.stateT>.6&&!this.lashed&&(this.lashed=!0,a<3.4&&!i.dead&&i.damage(22,this)),this.stateT>1.1&&(this.lashed=!1,this.attackCd=1.2,this.setState("chase"))):h==="charge"?(o=9,l=Math.atan2(this.chargeDir.x,this.chargeDir.z),a<2&&!this.chargeHit&&(this.chargeHit=!0,i.damage(30,this)&&i.pos.addScaledVector(this.chargeDir,3)),this.stateT>1.6&&(this.chargeHit=!1,this.setState("chase"),this.attackCd=.8)):h==="flinch"?this.stateT>.35&&this.setState("chase"):h==="stagger"?this.stateT>(this.staggerKind==="leg"?2.4:2)&&this.setState("chase"):h==="knocked"&&(this.stateT<.4&&this.pos.addScaledVector(this.knockDir,t*6),this.stateT>2.6&&this.setState("chase"));if(l!==null){const d=Math.atan2(Math.sin(l-this.yaw),Math.cos(l-this.yaw));this.yaw+=d*Math.min(1,t*(h==="charge"?2:6))}const u=Es.set(Math.sin(this.yaw),0,Math.cos(this.yaw));this.vel.lerp(u.multiplyScalar(o),Math.min(1,t*6)),this.pos.addScaledVector(this.vel,t);for(const d of e.enemies){if(d===this||d.dead)continue;const g=this.pos.x-d.pos.x,v=this.pos.z-d.pos.z,m=this.radius+d.radius,p=g*g+v*v;if(p<m*m&&p>1e-6){const _=Math.sqrt(p),y=(m-_)*.5;this.pos.x+=g/_*y,this.pos.z+=v/_*y}}const f=Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z);if(f<this.radius+i.radius&&f>1e-4){const d=this.radius+i.radius-f;this.pos.x-=(i.pos.x-this.pos.x)/f*d,this.pos.z-=(i.pos.z-this.pos.z)/f*d}this.level.collide(this.pos,this.radius),this.animate(t),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw}animate(t){const e=this.rig,i=this.state,n=this.stateT,a=this.vel.length();this.walkPhase+=t*a*(this.boss?1.6:2.6),e.neutral();const r=this.type==="villager"||this.type==="mutant"?1:.3;if(e.walk(this.walkPhase,Math.min(1,Math.abs(a)/2.2),!1,r),e.add("shR",-.25),e.add("elR",-.3),this.shield&&(e.set("shL",-.9,.4,0),e.set("elL",-1.2)),i==="chase"&&this.type==="villager"&&(e.add("shL",-1),e.add("elL",-.2)),this.type==="mutant"&&(e.add("shL",-.2),e.add("shR",.1),e.add("spine",.2)),this.variant==="crossbow"&&(e.set("shR",-1.45,0,0),e.set("elR",-.2),e.set("shL",-1.4,.5,0),e.set("elL",-.4)),i==="windup"){const o=Math.min(1,n/(this.boss?.85:.55));e.set("shR",-2.6*o,0,0),e.set("spine",-.15*o),e.set("chest",0,.3*o,0),this.type==="villager"&&!this.shield&&e.set("shL",-1.4*o)}if(i==="strike"){const o=Math.min(1,n/.12);e.set("shR",-2.6+3.2*o,0,0),e.set("spine",.35*o),e.set("chest",0,.3-.6*o,0)}if(i==="slam")if(n<.85){const o=Math.min(1,n/.7);e.set("shR",-3*o),e.set("shL",-3*o),e.set("spine",-.3*o)}else e.set("shR",-.6),e.set("shL",-.6),e.set("spine",.7),e.pelvisY=e.hipH-.25,e.set("knL",.6),e.set("knR",.6),e.set("hipL",-.5),e.set("hipR",-.5);if(i==="grab"&&(e.set("shL",-1.5),e.set("shR",-1.5),e.set("elL",-.4),e.set("elR",-.4),e.set("spine",.3+Math.sin(n*20)*.05)),i==="windup_ranged")if(this.variant==="crossbow")e.set("shR",-1.55),e.set("shL",-1.5,.5,0),e.set("head",.05);else{const o=Math.min(1,n/.7);e.set("shR",-2.8*o),e.set("chest",0,.4*o,0)}if(i==="throw_follow"&&this.variant!=="crossbow"&&(e.set("shR",-.6),e.set("spine",.3)),i==="charge"&&(e.set("spine",.5),e.set("shR",-1.2),e.set("shL",-.8),e.walk(this.walkPhase*1.4,1,!0)),i==="flinch"&&e.add("spine",-.4*(1-n/.35)),i==="stagger"&&(this.staggerKind==="head"?(e.set("spine",-.25),e.set("shL",-2.6,0,.5),e.set("shR",-2.4,0,-.5),e.set("elL",-1.6),e.set("elR",-1.6),e.set("neck",.4+Math.sin(n*6)*.1),e.set("pelvis",0,0,Math.sin(n*3)*.15)):(e.pelvisY=e.hipH-.42,e.set("hipL",-1.5),e.set("knL",1.5),e.set("hipR",.2),e.set("knR",1.9),e.set("spine",.4),e.set("shL",-.5))),i==="knocked"||i==="rise"){let o;if(i==="knocked"){const l=Math.min(1,n/.4),h=n>1.8?Math.max(0,1-(n-1.8)/.8):1;o=l*h}else o=Math.max(0,1-n/1.4);e.set("body",-o*Math.PI/2),e.bodyY=.15*o,e.set("shL",-2.4*o),e.set("shR",-2.2*o)}if(i==="lash"){const o=Math.min(1,n/.6);e.set("spine",-.3*o+(n>.6?.6:0))}if(e.apply(t,i==="strike"||i==="slam"?30:12),this.ribbons){const o=performance.now()*.004,l=i==="lash"?Math.min(1,n/.6):0;for(const h of this.ribbons)h.segs.forEach((c,u)=>{c.rotation.x=Math.sin(o*2+h.ph+u*.7)*.35+(i==="lash"&&n>.6?.25:-l*.15),c.rotation.z=Math.cos(o*1.6+h.ph+u*.5)*.3,c.scale.y=1+(i==="lash"&&n>.6&&n<.9?2.4:l*.4)})}this.torchFlame&&(this.torchFlame.scale.y=.8+Math.random()*.5)}animateDead(t){this.removeT+=t;const e=this.rig,i=Math.min(1,this.stateT*2.2);if(this.fallSign==null){const n=new b(Math.sin(this.yaw),0,Math.cos(this.yaw));this.fallSign=this.fallDir&&n.dot(this.fallDir)>.2?-1:1,this.fallTwist=(Math.random()-.5)*.6}if(e.neutral(),e.set("body",-this.fallSign*i*Math.PI/2*.98,0,this.fallTwist*i),e.bodyY=.12*i,this.stateT<.5&&(e.set("knL",1.2*i),e.set("knR",.6*i)),e.set("shL",-2.8*i),e.set("shR",-2.5*i),e.set("knL",.3*i),e.apply(t,10),this.mutateChance>0&&this.removeT>1.6&&!this.mutateRolled&&(this.mutateRolled=!0,Math.random()<this.mutateChance)){this.mutateFromCorpse();return}this.removeT>7&&(this.model.position.y-=t*.4)}dispose(){this.game.level.scene.remove(this.model),this.model.traverse(t=>{t.isMesh&&t.geometry.dispose()})}}const jn={greet:["灯还亮着，铺子就开着。","又是你啊，调查员。今天要些什么？","雨夜赶路，总得备点家伙。","慢慢看，这儿的东西都不咬人。"],buy:["好眼光。","拿稳了，别浪费。","这玩意儿会帮你活过今晚。"],sell:["嗯……成色不错，收了。","这东西在山外能换不少。"],upgrade:["我给它上了点油，更趁手了。","改好了，试试看？"],poor:["钱不够啊，朋友。","再去村里转转吧，总能捡到点什么。"]};class bv{constructor(t,e){this.stall=e;const i=new ml({mats:{top:Ge(5130810,"linen"),bottom:Ge(3420202,"denim"),skin:pl(11045488),boots:Ge(2760728,"leather")}});this.rig=i;const n=new F(new It(.2,.5,.7,8),Se(5917232));n.position.y=.05,i.chest.add(n);const a=new F(new It(.42,.42,.03,16),Se(10125392));a.position.y=.27,i.head.add(a);const r=new F(new It(.14,.17,.16,12),Se(10125392));r.position.y=.35,i.head.add(r);const o=Qt(.2,.12,.05,Se(11577496));o.position.set(0,.02,.12),i.head.add(o);const l=new he({color:10473727});[-.05,.05].forEach(m=>{const p=new F(new bi(.03,.006,4,10),l);p.position.set(m,.14,.125),i.head.add(p)});const h=new Rt;h.position.set(0,.15,-.22),i.chest.add(h),[-.2,.2].forEach(m=>{const p=Qt(.04,.9,.04,Se(4863008));p.position.set(m,.2,0),h.add(p)}),[.55,0,-.2].forEach(m=>{const p=Qt(.44,.04,.04,Se(4863008));p.position.set(0,m,0),h.add(p)});const c=new Ct({color:10132112,metalness:.8,roughness:.3});this.trinkets=[];for(let m=0;m<6;m++){const p=new F(m%2?new Et(.07,.09,.03):new It(.03,.03,.1,6),c);p.position.set(-.18+m*.07,.45-m%3*.2,-.05),h.add(p),this.trinkets.push(p)}const u=Qt(.36,.3,.24,Se(5909018));u.position.set(0,.25,-.1),h.add(u);const f=new Rt,d=new F(new It(.025,.03,2,6),Se(3811864));d.position.y=.4,f.add(d);const g=Qt(.25,.03,.03,Se(3811864));g.position.set(.12,1.38,0),f.add(g);const v=new F(new Et(.14,.2,.14),new he({color:11065599}));v.position.set(.24,1.22,0),f.add(v),this.lantern=v,f.rotation.x=-Math.PI/2+.1,f.position.y=-.06,i.handL.add(f),this.lanternLight=new Hs(10473727,1.2,6,1.6),v.add(this.lanternLight),i.root.position.copy(e.pos),i.root.rotation.y=e.rot,t.scene.add(i.root),this.model=i.root,this.t=Math.random()*10}update(t,e){this.t+=t;const i=this.rig;i.neutral(),i.set("shL",-.5,0,-.1),i.set("elL",-.4),i.set("shR",-.3,0,.1),i.set("elR",-.5),i.add("chest",Math.sin(this.t*1.6)*.03),i.set("spine",.12);const n=e.x-this.model.position.x,a=e.z-this.model.position.z,r=Math.hypot(n,a);if(r<8){const o=Math.atan2(n,a)-this.model.rotation.y,l=Math.atan2(Math.sin(o),Math.cos(o));i.set("head",0,Math.max(-.8,Math.min(.8,l)),0),r<3&&i.set("shR",-1.2,0,.3)}i.apply(t,6);for(let o=0;o<this.trinkets.length;o++)this.trinkets[o].rotation.z=Math.sin(this.t*2+o)*.2;this.lanternLight.intensity=1.1+Math.sin(this.t*7)*.1}}const se={handgun:{name:'手枪 · P-9 "麻雀"',type:"weapon",w:3,h:2,weapon:"handgun",price:0,sell:400,desc:"调查局配发的 9mm 手枪，可靠、轻便。"},shotgun:{name:'霰弹枪 · M-12 "犁"',type:"weapon",w:7,h:2,weapon:"shotgun",price:6e3,sell:2500,desc:"近距离威力巨大，可以击退成群敌人。"},rifle:{name:'栓动步枪 · R-7 "苍鹭"',type:"weapon",w:8,h:2,weapon:"rifle",price:11e3,sell:5e3,desc:"带瞄准镜的远程步枪，可贯穿多个目标。右键开镜。"},magnum:{name:'左轮 · .45 "老狼"',type:"weapon",w:4,h:2,weapon:"magnum",price:22e3,sell:9e3,desc:"大口径左轮，几乎一枪一个。"},ammo_hg:{name:"手枪子弹",type:"ammo",w:2,h:1,stack:60,ammoFor:"handgun",sell:0,desc:"9mm 子弹。"},ammo_sg:{name:"霰弹",type:"ammo",w:2,h:1,stack:18,ammoFor:"shotgun",sell:0,desc:"12 号霰弹。"},ammo_rf:{name:"步枪子弹",type:"ammo",w:2,h:1,stack:15,ammoFor:"rifle",sell:0,desc:"步枪用子弹。"},ammo_mg:{name:"马格南子弹",type:"ammo",w:2,h:1,stack:12,ammoFor:"magnum",sell:0,desc:".45 大口径子弹。"},herb:{name:"苦艾草",type:"heal",w:1,h:2,heal:35,sell:60,desc:"山里常见的草药，恢复少量体力。可与其它草药组合。"},shroom:{name:"赤伞菇",type:"mix",w:1,h:2,sell:80,desc:"单独食用无效。与苦艾草组合后能完全恢复体力。"},herb2:{name:"苦艾草 ×2",type:"heal",w:1,h:2,heal:80,sell:150,desc:"两份苦艾草捣在一起，恢复大量体力。"},herbmix:{name:"苦艾赤伞剂",type:"heal",w:1,h:2,heal:100,maxUp:10,sell:300,desc:"完全恢复体力，并永久提升 10 点体力上限。"},spray:{name:"急救喷雾",type:"heal",w:1,h:2,heal:100,price:4e3,sell:1500,desc:"完全恢复体力。"},flash:{name:"闪爆弹",type:"throw",w:1,h:2,price:1500,sell:500,desc:"强光让周围敌人长时间失明；对寄生体致命。"},frag:{name:"破片手雷",type:"throw",w:1,h:2,price:2500,sell:800,desc:"大范围爆炸伤害。"},egg:{name:"野鸡蛋",type:"heal",w:1,h:1,heal:20,sell:30,desc:"……还挺新鲜的。"}},gl={fuse:{name:"发电机保险丝",desc:"老式陶瓷保险丝，北门发电机用。"},seal:{name:"钟楼印章",desc:"刻着三口钟的铜印，能打开修道院礼拜堂。"}},vn={pendant:{name:"琥珀吊坠",value:3e3},pocketwatch:{name:"勘测队的银怀表",value:4500},wellring:{name:"井底的金戒指",value:2500},brooch:{name:"珍珠胸针",value:3500},chalice:{name:"镀银圣杯",value:6e3},rosary:{name:"黑曜石念珠",value:5e3},reliquary:{name:"钟形圣物匣",value:9e3},coins:{name:"一袋古银币",value:1500}},Ji={handgun:{name:"P-9",mag:[10,13,16,20],damage:[1.5,1.8,2.2,2.7,3.3],rate:[.28,.24,.2],reload:[1.3,1,.8],pellets:1,spread:.004,range:80,sound:"handgun",recoil:.5,ammo:"ammo_hg",pierce:0,costs:{damage:[2500,4e3,7e3,11e3],mag:[2e3,3500,6e3],rate:[3e3,5e3],reload:[2e3,3500]}},shotgun:{name:"M-12",mag:[6,8,10,12],damage:[1.1,1.35,1.6,2,2.5],rate:[.95,.8,.7],reload:[2.4,1.9,1.5],pellets:8,spread:.07,range:22,sound:"shotgun",recoil:1.2,ammo:"ammo_sg",pierce:0,knock:!0,costs:{damage:[4e3,7e3,1e4,15e3],mag:[3e3,5e3,8e3],rate:[4e3,6e3],reload:[3e3,5e3]}},rifle:{name:"R-7",mag:[5,7,10],damage:[8,10,12.5,15,19],rate:[1.3,1.1,.9],reload:[2.6,2.1,1.6],pellets:1,spread:0,range:150,sound:"rifle",recoil:1.4,ammo:"ammo_rf",pierce:3,costs:{damage:[5e3,8e3,12e3,18e3],mag:[4e3,7e3],rate:[5e3,8e3],reload:[4e3,6e3]}},magnum:{name:".45",mag:[6,8],damage:[14,17,21,26],rate:[.8,.65],reload:[2.6,2],pellets:1,spread:.003,range:100,sound:"magnum",recoil:1.8,ammo:"ammo_mg",pierce:3,knock:!0,costs:{damage:[12e3,18e3,25e3],mag:[1e4],rate:[1e4],reload:[8e3]}}},Ev={damage:"威力",mag:"弹匣容量",rate:"射速",reload:"换弹速度"},jh={1:["shotgun","rifle","spray","flash","frag","case_l"],2:["shotgun","rifle","magnum","spray","flash","frag","case_l","case_xl"]},ts={case_m:{name:"手提箱 · 中",w:10,h:6},case_l:{name:"手提箱 · 大",w:12,h:7,price:9e3},case_xl:{name:"手提箱 · 特大",w:14,h:8,price:18e3}};class Tv{constructor(t){this.game=t,this.currentItem=null,this.cooldown=0,this.reloading=0,this.ray=new hu,this.shots=0,this.hits=0,this.headshots=0;const e=new _e().setFromPoints([new b,new b(0,0,-1)]);this.laser=new ol(e,new ja({color:16719904,transparent:!0,opacity:.55,blending:Je,depthWrite:!1})),this.laser.frustumCulled=!1,this.dot=new F(new pe(.025,6,6),new he({color:16724016,blending:Je,transparent:!0,depthWrite:!1,depthTest:!1})),this.dot.renderOrder=10,this.laser.visible=this.dot.visible=!1}attach(t){t.add(this.laser,this.dot)}get id(){return this.currentItem?se[this.currentItem.id].weapon:"handgun"}get W(){return Ji[this.id]}stat(t){const e=this.currentItem;return this.W[t][e?e.upg[t]:0]}get magSize(){return this.stat("mag")}get mag(){return this.currentItem?this.currentItem.mag:0}get reserve(){return this.game.inv.count(this.W.ammo)}equip(t){!t||this.currentItem===t||(this.currentItem=t,this.reloading=0,this.cooldown=.35,this.game.player.setWeaponVisual(this.id),this.id==="shotgun"||this.id==="rifle"?this.game.audio.pump():this.game.audio.reload(.4))}cycle(t){const e=this.game.inv.weapons();t<e.length?this.equip(e[t]):this.game.toast("该栏位没有武器")}startReload(){const t=this.currentItem;!t||this.reloading>0||t.mag>=this.magSize||this.reserve<=0||(this.reloading=this.stat("reload"),this.game.audio.reload(this.reloading))}cast(t,e,i,n=0){this.ray.set(t,e),this.ray.far=i;const a=this.ray.intersectObjects(this.game.rayTargetsWithEnemies(),!1),r=[],o=new Set;for(const l of a){const h=l.object.userData.owner;if(h){if(h.dead||!l.object.visible||l.object.userData.zone==="head"&&h.headless||o.has(h))continue;if(o.add(h),r.push(l),l.object.userData.zone==="shield"||r.length>n)return r;continue}return r.push(l),r}return r}update(t,e){const i=this.game,n=i.player;if(this.cooldown-=t,this.reloading>0&&(this.reloading-=t,this.reloading<=0&&this.currentItem)){const o=i.inv.consume(this.W.ammo,this.magSize-this.currentItem.mag);this.currentItem.mag+=o,this.id==="shotgun"&&i.audio.pump()}for(let o=0;o<4;o++)e.hit("Digit"+(o+1))&&this.cycle(o);e.hit("KeyR")&&this.startReload();const a=n.aimBlend>.6&&!n.dead&&!n.scoped;this.laser.visible=this.dot.visible=a;let r=null;if(a||e.lmbPressed&&n.aiming){this.ray.setFromCamera({x:0,y:0},i.camera);const o=this.ray.ray.origin.clone(),l=this.ray.ray.direction.clone(),h=this.cast(o,l,150,0);if(r=h.length?h[0].point.clone():o.clone().addScaledVector(l,150),a){const c=n.muzzle.getWorldPosition(new b),u=this.laser.geometry.attributes.position;u.setXYZ(0,c.x,c.y,c.z),u.setXYZ(1,r.x,r.y,r.z),u.needsUpdate=!0,this.laser.geometry.computeBoundingSphere();const f=.02*(1+n.vel.length()),d=performance.now();this.dot.position.copy(r).add(new b(Math.sin(d*.003)*f*.3,Math.cos(d*.0023)*f*.3,0))}}e.lmbPressed&&n.aiming&&!n.dead&&r&&this.fire(r)}fire(t){const e=this.game,i=e.player,n=this.W,a=this.currentItem;if(!a||this.cooldown>0||this.reloading>0)return;if(a.mag<=0){e.audio.dryFire(),this.cooldown=.2,this.reserve>0?this.startReload():e.toast("没有弹药了");return}a.mag--,this.cooldown=this.stat("rate"),this.shots++,e.audio[n.sound](),i.recoil=n.recoil,i.shake=Math.max(i.shake,n.recoil*.3),i.pitchKick=(i.pitchKick||0)+n.recoil*.035,e.effects.casing(i.muzzle.getWorldPosition(new b),i.forward(new b),this.id==="shotgun"?9054746:13213760);const r=i.muzzle.getWorldPosition(new b),o=i.scoped?e.camera.position.clone():r,l=t.clone().sub(o).normalize();i.scoped||e.effects.muzzle(r,l),e.alertNear(i.pos,30);const h=this.stat("damage"),c={core:4,head:3,leg:2,body:1,armor:0};let u=!1,f=!1;const d=new Map;for(let g=0;g<n.pellets;g++){const v=l.clone(),m=n.spread*(i.vel.length()>.5?1.6:1);v.x+=(Math.random()-.5)*m*2,v.y+=(Math.random()-.5)*m*2,v.z+=(Math.random()-.5)*m*2,v.normalize();const p=this.cast(o,v,n.range,n.pierce),_=p.length?p[p.length-1].point:o.clone().addScaledVector(v,n.range);g<3&&e.effects.tracer(r,_);for(const y of p){const x=y.object.userData,L=x.owner;if(L){const A=x.zone;if(A==="shield"){L.takeHit(h,"shield",l,{knock:n.knock});continue}A!=="armor"&&(u=!0,(A==="head"||A==="core")&&(f=!0),e.effects.blood(y.point,A==="head"?14:8));let R=d.get(L);R||(R={dmg:0,zone:A},d.set(L,R)),R.dmg+=h,(c[A]??1)>(c[R.zone]??1)&&(R.zone=A)}else x.barrel?e.explodeBarrel(x.barrel):x.breakable?e.breakCrate(x.breakable):x.dynamite?e.detonate(x.dynamite):(e.effects.sparks(y.point),y.face&&e.effects.bulletHole(y.point,y.face.normal.clone().transformDirection(y.object.matrixWorld)),e.audio.impact())}}for(const[g,v]of d){const m=g.takeHit(v.dmg,v.zone,l,{knock:n.knock});v.zone==="head"||v.zone==="core"?e.audio.headshot():v.zone!=="armor"&&e.audio.flesh(),m&&(e.onEnemyKilled(g,v.zone==="head"),(v.zone==="head"||n.pierce)&&e.hitStop(.09))}u&&(this.hits++,f&&this.headshots++,e.hud.hitmarker(f))}}class Av{constructor(t){this.scene=t,this.parts=[],this.tracers=[],this.decals=[],this.flashes=[],this.spikes=[],this.pGeo=new Et(.06,.06,.06),this.matCache={},this.flashLight=new Hs(16760944,0,8,2),t.add(this.flashLight),this.flashT=0,this.decalGeo=new en(.08,8),this.bloodGeo=new en(.5,10)}mat(t,e=!1){const i=t+(e?"a":"");return this.matCache[i]||(this.matCache[i]=new he({color:t,transparent:!0,depthWrite:!e,blending:e?Je:gn})),this.matCache[i]}clear(){for(const t of this.parts)this.scene.remove(t.m);for(const t of this.tracers)this.scene.remove(t.l);for(const t of this.decals)this.scene.remove(t);for(const t of this.flashes)this.scene.remove(t.m);for(const t of this.spikes)this.scene.remove(t.m);this.parts=[],this.tracers=[],this.decals=[],this.flashes=[],this.spikes=[]}burst(t,e,i,n=3,a=.6,r=9,o=1,l=!1){for(let h=0;h<i;h++){const c=new F(this.pGeo,this.mat(e,l));c.position.copy(t),c.scale.setScalar(o*(.6+Math.random()*.8));const u=new b(Math.random()-.5,Math.random()*.8+.2,Math.random()-.5).normalize().multiplyScalar(n*(.4+Math.random()));this.scene.add(c),this.parts.push({m:c,v:u,life:a,g:r})}this.parts.length>700&&this.parts.splice(0,this.parts.length-700).forEach(c=>this.scene.remove(c.m))}blood(t,e=10){this.burst(t,6948358,e,3,.7,9,1.2)}sparks(t){this.burst(t,16765562,6,4,.25,6,.6,!0),this.burst(t,7037008,4,1.5,.5,5,1)}splinters(t){this.burst(t,5914148,18,4,.9,10,1.6),this.burst(t,9071172,8,3,.7,10,1)}muzzle(t,e){this.flashLight.position.copy(t),this.flashLight.intensity=6,this.flashT=.06;const i=new F(new we(.1,.4,6),this.mat(16760928,!0));i.position.copy(t).addScaledVector(e,.18),i.quaternion.setFromUnitVectors(new b(0,1,0),e),this.scene.add(i),this.flashes.push({m:i,life:.05}),this.burst(t.clone().addScaledVector(e,.2),9077880,2,.8,.5,-.5,1.5)}tracer(t,e){const i=new _e().setFromPoints([t.clone(),e.clone()]),n=new ol(i,new ja({color:16769184,transparent:!0,opacity:.7,blending:Je}));this.scene.add(n),this.tracers.push({l:n,life:.06})}bulletHole(t,e){const i=new F(this.decalGeo,this.mat(657413));i.position.copy(t).addScaledVector(e,.01),i.lookAt(t.clone().add(e)),this.scene.add(i),this.decals.push(i),this.decals.length>140&&this.scene.remove(this.decals.shift())}bloodPool(t){const e=new F(this.bloodGeo,this.mat(3801859));e.rotation.x=-Math.PI/2,e.position.set(t.x,.03+Math.random()*.01,t.z),e.scale.setScalar(.6+Math.random()*.8),this.scene.add(e),this.decals.push(e),this.decals.length>140&&this.scene.remove(this.decals.shift())}explosion(t,e=1){this.burst(t,16747040,40*e,9*e,.6,2,3,!0),this.burst(t,16769152,20*e,6*e,.35,0,2,!0),this.burst(t,2236440,30*e,4,1.4,-1,4),this.flashLight.position.copy(t).setY(2),this.flashLight.intensity=30*e,this.flashLight.distance=30,this.flashT=.25;const i=new F(new pe(1,12,12),new he({color:16752704,transparent:!0,opacity:.9,blending:Je,depthWrite:!1}));i.position.copy(t),this.scene.add(i),this.flashes.push({m:i,life:.35,grow:14*e});const n=new F(this.bloodGeo,this.mat(657930));n.rotation.x=-Math.PI/2,n.position.set(t.x,.035,t.z),n.scale.setScalar(5*e),this.scene.add(n),this.decals.push(n)}flashbang(t){this.burst(t,16777215,40,10,.4,0,2,!0),this.flashLight.position.copy(t).setY(1.5),this.flashLight.color.setHex(14544639),this.flashLight.intensity=60,this.flashLight.distance=40,this.flashT=.3}spike(t){const e=new Rt;e.position.set(t.x,0,t.z);const i=new Ct({color:14207152,roughness:.5,emissive:3149832});for(let n=0;n<5;n++){const a=new F(new we(.15,1.6+Math.random(),5),i);a.position.set((Math.random()-.5)*1.2,.8,(Math.random()-.5)*1.2),a.rotation.set((Math.random()-.5)*.5,0,(Math.random()-.5)*.5),e.add(a)}e.scale.y=.01,this.scene.add(e),this.spikes.push({m:e,t:0})}casing(t,e,i){const n=new F(this.casingGeo||(this.casingGeo=new It(.008,.008,.028,6)),this.casingMat||(this.casingMat=new Ct({color:13213760,metalness:.9,roughness:.3})));i!==13213760&&(n.material=new Ct({color:i,metalness:.4,roughness:.5})),n.position.copy(t);const r=new b(-e.z,0,e.x).multiplyScalar(1.6+Math.random()).add(new b(0,2+Math.random(),0)).addScaledVector(e,-.4);this.scene.add(n),this.parts.push({m:n,v:r,life:2.5,g:9.8,spin:new b(Math.random()*20,Math.random()*20,0),bounce:!0})}update(t){for(let e=this.parts.length-1;e>=0;e--){const i=this.parts[e];i.life-=t,i.v.y-=i.g*t,i.m.position.addScaledVector(i.v,t),i.m.position.y<.03&&(i.m.position.y=.03,i.v.multiplyScalar(.3)),i.spin?(i.m.rotation.x+=i.spin.x*t,i.m.rotation.y+=i.spin.y*t,i.m.position.y<=.035&&i.spin.multiplyScalar(.5)):i.m.scale.multiplyScalar(1-t*.5),i.life<=0&&(this.scene.remove(i.m),this.parts.splice(e,1))}for(let e=this.tracers.length-1;e>=0;e--){const i=this.tracers[e];i.life-=t,i.life<=0&&(this.scene.remove(i.l),i.l.geometry.dispose(),i.l.material.dispose(),this.tracers.splice(e,1))}for(let e=this.flashes.length-1;e>=0;e--){const i=this.flashes[e];i.life-=t,i.grow&&(i.m.scale.addScalar(t*i.grow),i.m.material.opacity=Math.max(0,i.life/.35)),i.life<=0&&(this.scene.remove(i.m),i.m.geometry.dispose(),this.flashes.splice(e,1))}for(let e=this.spikes.length-1;e>=0;e--){const i=this.spikes[e];i.t+=t,i.m.scale.y=i.t<.12?i.t/.12:i.t>1.2?Math.max(.01,1-(i.t-1.2)*3):1,i.t>1.55&&(this.scene.remove(i.m),this.spikes.splice(e,1))}this.flashT>0&&(this.flashT-=t,this.flashT<=0&&(this.flashLight.intensity=0,this.flashLight.distance=8,this.flashLight.color.setHex(16760944)))}}const Cv={ammo:13213760,heal:3115562,mix:11546656,throw:14540253,weapon:4473924};class Rv{constructor(t){this.game=t,this.items=[]}get scene(){return this.game.level.scene}spawn(t,e,i={}){const n=new Rt;let a,r;if(t==="money"){a=new Rt;const h=new Ct({color:14200896,metalness:.9,roughness:.3,emissive:4206608});for(let c=0;c<4;c++){const u=new F(new It(.07,.07,.02,10),h);u.position.set((Math.random()-.5)*.12,c*.025,(Math.random()-.5)*.12),a.add(u)}r=`◈ ${i.amount}`}else if(t==="treasure")a=new F(new dl(.12,0),new Ct({color:16769184,emissive:16760928,emissiveIntensity:.9,metalness:.8,roughness:.2})),r=vn[i.id].name;else if(t==="key"){a=new Rt;const h=new Ct({color:16760896,emissive:16752672,emissiveIntensity:.5,metalness:.6,roughness:.3}),c=new F(i.id==="fuse"?new It(.08,.08,.35,10):new It(.14,.14,.05,16),h);i.id==="fuse"?c.rotation.z=Math.PI/2:c.rotation.x=Math.PI/2,a.add(c),r=gl[i.id].name}else{const h=se[i.id],c=Cv[h.type]||11184810,u=new Ct({color:c,emissive:c,emissiveIntensity:.25,roughness:.5});if(h.type==="weapon"){a=new Rt;const f=new F(new Et(.08,.08,h.w*.14),u),d=new F(new Et(.09,.14,.3),new Ct({color:5913120}));d.position.set(0,-.04,-h.w*.07),a.add(f,d)}else if(h.type==="ammo")a=new F(new Et(.32,.18,.22),u);else if(h.type==="throw")a=new F(new pe(.13,10,10),u);else if(i.id==="egg")a=new F(new pe(.08,10,8),new Ct({color:15722192}));else{a=new Rt;for(let d=0;d<5;d++){const g=new F(new we(.06,.3,4),u);g.rotation.z=(d-2)*.35,g.position.set((d-2)*.04,.1,0),a.add(g)}const f=new F(new It(.1,.08,.12,8),new Ct({color:6965808}));f.position.y=-.05,a.add(f)}r=h.name+(i.amount>1?` ×${i.amount}`:"")}n.add(a);const o=new F(new tr(.28,.36,20),new he({color:t==="treasure"?16765024:16771488,transparent:!0,opacity:.35,side:Ae,depthWrite:!1}));o.rotation.x=-Math.PI/2,n.add(o),n.position.copy(e),n.position.y<.4&&(n.position.y=.4),o.position.y=-(n.position.y-.04),this.scene.add(n);const l={kind:t,id:i.id,amount:i.amount||1,g:n,inner:a,label:r,t:Math.random()*6,life:i.life??(t==="item"&&se[i.id].type!=="weapon"?90:1/0),flag:i.flag};return this.items.push(l),l}update(t){for(let e=this.items.length-1;e>=0;e--){const i=this.items[e];i.t+=t,i.life-=t,i.inner.rotation.y+=t*1.5,i.inner.position.y=Math.sin(i.t*2.5)*.06,i.life<=0&&this.remove(i)}}nearest(t,e=1.6){let i=null,n=e;for(const a of this.items){const r=Math.hypot(a.g.position.x-t.x,a.g.position.z-t.z);r<n&&(n=r,i=a)}return i}remove(t){this.scene.remove(t.g);const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1)}clear(){[...this.items].forEach(t=>this.remove(t)),this.items=[]}}let Zh=1;class Hr{constructor(t="case_m"){this.setCase(t),this.items=[]}setCase(t){this.caseId=t,this.w=ts[t].w,this.h=ts[t].h}dims(t){const e=se[t.id];return t.rot?[e.h,e.w]:[e.w,e.h]}fits(t,e,i,n,a=null){const r=se[t],o=e?r.h:r.w,l=e?r.w:r.h;if(i<0||n<0||i+o>this.w||n+l>this.h)return!1;for(const h of this.items){if(h===a)continue;const[c,u]=this.dims(h);if(i<h.x+c&&i+o>h.x&&n<h.y+u&&n+l>h.y)return!1}return!0}findSpot(t){for(const e of[!1,!0])for(let i=0;i<this.h;i++)for(let n=0;n<this.w;n++)if(this.fits(t,e,n,i))return{x:n,y:i,rot:e};return null}make(t,e=1){const i={uid:Zh++,id:t,x:0,y:0,rot:!1,count:e},n=se[t];if(n.type==="weapon"){const a=Ji[n.weapon];i.upg={damage:0,mag:0,rate:0,reload:0},i.mag=a.mag[0]}return i}add(t,e=1,i=null){const n=se[t];if(n.stack){for(const r of this.items){if(r.id!==t||r.count>=n.stack)continue;const o=Math.min(n.stack-r.count,e);if(r.count+=o,e-=o,e<=0)return 0}for(;e>0;){const r=this.findSpot(t);if(!r)return e;const o=this.make(t,Math.min(n.stack,e));Object.assign(o,r),this.items.push(o),e-=o.count}return 0}let a=e;for(;a>0;){const r=this.findSpot(t);if(!r)return a;const o=i||this.make(t,1);Object.assign(o,r),this.items.push(o),a--}return 0}canAdd(t,e=1){const i=se[t];if(i.stack){let n=0;for(const a of this.items)a.id===t&&(n+=i.stack-a.count);if(n>=e)return!0}return!!this.findSpot(t)}count(t){let e=0;for(const i of this.items)i.id===t&&(e+=i.count);return e}has(t){return this.items.some(e=>e.id===t)}consume(t,e){let i=e;const n=this.items.filter(a=>a.id===t).sort((a,r)=>a.count-r.count);for(const a of n){const r=Math.min(a.count,i);if(a.count-=r,i-=r,a.count<=0&&this.remove(a),i<=0)break}return e-i}remove(t){const e=this.items.indexOf(t);e>=0&&this.items.splice(e,1)}weapons(){const t=["handgun","shotgun","rifle","magnum"];return this.items.filter(e=>se[e.id].type==="weapon").sort((e,i)=>t.indexOf(se[e.id].weapon)-t.indexOf(se[i.id].weapon))}firstOf(t){return this.items.find(e=>se[e.id].type===t)}repack(){const t=this.items.slice().sort((i,n)=>{const a=se[i.id],r=se[n.id];return r.w*r.h-a.w*a.h});this.items=[];const e=[];for(const i of t){const n=this.findSpot(i.id);if(!n){e.push(i);continue}Object.assign(i,n),this.items.push(i)}return e}serialize(){return{caseId:this.caseId,items:this.items.map(t=>({...t,upg:t.upg?{...t.upg}:void 0}))}}load(t){this.setCase(t.caseId||"case_m"),this.items=(t.items||[]).map(e=>({...e,uid:Zh++}))}}class Pv{constructor(t){this.game=t,this.active=null,this.bars=document.getElementById("letterbox"),this.sub=document.getElementById("subtitle"),this.skipEl=document.getElementById("skip-hint")}play(t,e){this.active={shots:t,i:0,t:0,onDone:e},this.game.onCineStart(),this.bars.classList.add("on"),this.skipEl.classList.remove("hidden"),this.startShot()}startShot(){const t=this.active.shots[this.active.i];t.onStart&&t.onStart(),t.text?(this.sub.innerHTML=(t.speaker?`<span class="spk">${t.speaker}</span>`:"")+t.text,this.sub.classList.add("show")):this.sub.classList.remove("show")}skip(){this.active&&this.finish()}finish(){const t=this.active.onDone;this.active=null,this.bars.classList.remove("on"),this.sub.classList.remove("show"),this.skipEl.classList.add("hidden"),this.game.onCineEnd(),t&&t()}update(t,e){const i=this.active;if(!i)return!1;const n=i.shots[i.i];i.t+=t;const a=Math.min(1,i.t/n.dur),r=a*a*(3-2*a),o=new b(...n.from),l=new b(...n.to||n.from);e.position.copy(o.lerp(l,r));const h=new b(...n.look),c=new b(...n.lookTo||n.look);if(e.lookAt(h.lerp(c,r)),e.fov!==(n.fov||50)&&(e.fov=n.fov||50,e.updateProjectionMatrix()),i.t>=n.dur){if(i.i++,i.t=0,i.i>=i.shots.length)return this.finish(),!0;this.startShot()}return!0}}class Lv{constructor(t,e){this.scene=t,this.audio=e;const i=2600,n=new Float32Array(i*6);this.drops=[];for(let r=0;r<i;r++)this.drops.push({x:(Math.random()-.5)*50,y:Math.random()*25,z:(Math.random()-.5)*50,s:18+Math.random()*8});const a=new _e;a.setAttribute("position",new ke(n,3)),this.lines=new _g(a,new ja({color:9083568,transparent:!0,opacity:.35,depthWrite:!1})),this.lines.frustumCulled=!1,t.add(this.lines),this.enabled=!1,this.lightningT=8+Math.random()*10,this.flash=0}setEnabled(t){this.enabled=t,this.lines.visible=t,this.audio.setRain(t?1:0)}update(t,e,i,n){const a=this.enabled&&!n;if(this.lines.visible=a,this.audio.setRain(a?1:this.enabled?.35:0),a){const r=this.lines.geometry.attributes.position.array,o=e.position.x,l=e.position.y,h=e.position.z;for(let c=0;c<this.drops.length;c++){const u=this.drops[c];u.y-=u.s*t,u.y<-2&&(u.y=20+Math.random()*5,u.x=(Math.random()-.5)*50,u.z=(Math.random()-.5)*50);const f=o+u.x,d=l+u.y-6,g=h+u.z;r[c*6]=f,r[c*6+1]=d,r[c*6+2]=g,r[c*6+3]=f+.05,r[c*6+4]=d+.45,r[c*6+5]=g+.02}this.lines.geometry.attributes.position.needsUpdate=!0}if(this.enabled&&i.hemi)if(this.lightningT-=t,this.lightningT<=0&&(this.lightningT=12+Math.random()*18,this.flash=1,this.audio.thunder(.6+Math.random()*1.5)),this.flash>0){this.flash=Math.max(0,this.flash-t*2.5);const r=this.flash>.6||this.flash>.2&&this.flash<.35?this.flash:0;i.hemi.intensity=i.hemiBase+r*(n?1:4)}else i.hemi.intensity=i.hemiBase}}const Us={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Tn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Dv=new il(-1,1,1,-1,0,1);class Iv extends _e{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}}const Uv=new Iv;class er{constructor(t){this._mesh=new F(Uv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Dv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class du extends Tn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof be?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=wi.clone(t.uniforms),this.material=new be({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new er(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kh extends Tn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class Nv extends Tn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Fv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new K);this._width=i.width,this._height=i.height,e=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ye}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new du(Us),this.copyPass.material.blending=Fe,this.clock=new lu}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,a=this.passes.length;n<a;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kh!==void 0&&(r instanceof Kh?i=!0:r instanceof Nv&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new K);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ov extends Tn{constructor(t,e,i=null,n=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Bt}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const kv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ls extends Tn{constructor(t,e,i,n){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new K(t.x,t.y):new K(256,256),this.clearColor=new Bt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(a,r,{type:Ye}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new ai(a,r,{type:Ye});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new ai(a,r,{type:Ye});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=kv;this.highPassUniforms=wi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new K(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1),new b(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const c=Us;this.copyUniforms=wi.clone(c.uniforms),this.blendMaterial=new be({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Je,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Bt,this.oldClearAlpha=1,this.basic=new he,this.fsQuad=new er(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,n),this.renderTargetsVertical[a].setSize(i,n),this.separableBlurMaterials[a].uniforms.invSize.value=new K(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ls.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ls.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new be({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new K(.5,.5)},direction:{value:new K(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}ls.BlurDirectionX=new K(1,0);ls.BlurDirectionY=new K(0,1);const Bv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class zv extends Tn{constructor(){super();const t=Bv;this.uniforms=wi.clone(t.uniforms),this.material=new Qg({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new er(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===yc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ba={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new K},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Zt},cameraProjectionMatrixInverse:{value:new Zt},cameraWorldMatrix:{value:new Zt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new b(-1,-1,-1)},sceneBoxMax:{value:new b(1,1,1)}},vertexShader:`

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
		}`},Ea={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Vr={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Hv(s=5){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=Vv(t),i=e.length,n=new Uint8Array(i*4);for(let r=0;r<i;++r){const o=e[r],l=2*Math.PI*o/i,h=new b(Math.cos(l),Math.sin(l),0).normalize();n[r*4]=(h.x*.5+.5)*255,n[r*4+1]=(h.y*.5+.5)*255,n[r*4+2]=127,n[r*4+3]=255}const a=new $a(n,t,t);return a.wrapS=vi,a.wrapT=vi,a.needsUpdate=!0,a}function Vv(s){const t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0);let n=Math.floor(t/2),a=t-1;for(let r=1;r<=e;){if(n===-1&&a===t?(a=t-2,n=0):(a===t&&(a=0),n<0&&(n=t-1)),i[n*t+a]!==0){a-=2,n++;continue}else i[n*t+a]=r++;a++,n--}return i}const Ta={defines:{SAMPLES:16,SAMPLE_VECTORS:fu(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new K},cameraProjectionMatrixInverse:{value:new Zt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function fu(s,t,e){const i=Gv(s,t,e);let n="vec3[SAMPLES](";for(let a=0;a<s;a++){const r=i[a];n+=`vec3(${r.x}, ${r.y}, ${r.z})${a<s-1?",":")"}`}return n}function Gv(s,t,e){const i=[];for(let n=0;n<s;n++){const a=2*Math.PI*t*n/s,r=Math.pow(n/(s-1),e);i.push(new b(Math.cos(a),Math.sin(a),r))}return i}class Wv{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}dot4(t,e,i,n,a){return t[0]*e+t[1]*i+t[2]*n+t[3]*a}noise(t,e){let i,n,a;const r=.5*(Math.sqrt(3)-1),o=(t+e)*r,l=Math.floor(t+o),h=Math.floor(e+o),c=(3-Math.sqrt(3))/6,u=(l+h)*c,f=l-u,d=h-u,g=t-f,v=e-d;let m,p;g>v?(m=1,p=0):(m=0,p=1);const _=g-m+c,y=v-p+c,x=g-1+2*c,L=v-1+2*c,A=l&255,R=h&255,T=this.perm[A+this.perm[R]]%12,w=this.perm[A+m+this.perm[R+p]]%12,M=this.perm[A+1+this.perm[R+1]]%12;let P=.5-g*g-v*v;P<0?i=0:(P*=P,i=P*P*this.dot(this.grad3[T],g,v));let U=.5-_*_-y*y;U<0?n=0:(U*=U,n=U*U*this.dot(this.grad3[w],_,y));let I=.5-x*x-L*L;return I<0?a=0:(I*=I,a=I*I*this.dot(this.grad3[M],x,L)),70*(i+n+a)}noise3d(t,e,i){let n,a,r,o;const h=(t+e+i)*.3333333333333333,c=Math.floor(t+h),u=Math.floor(e+h),f=Math.floor(i+h),d=1/6,g=(c+u+f)*d,v=c-g,m=u-g,p=f-g,_=t-v,y=e-m,x=i-p;let L,A,R,T,w,M;_>=y?y>=x?(L=1,A=0,R=0,T=1,w=1,M=0):_>=x?(L=1,A=0,R=0,T=1,w=0,M=1):(L=0,A=0,R=1,T=1,w=0,M=1):y<x?(L=0,A=0,R=1,T=0,w=1,M=1):_<x?(L=0,A=1,R=0,T=0,w=1,M=1):(L=0,A=1,R=0,T=1,w=1,M=0);const P=_-L+d,U=y-A+d,I=x-R+d,O=_-T+2*d,V=y-w+2*d,k=x-M+2*d,Z=_-1+3*d,X=y-1+3*d,et=x-1+3*d,ot=c&255,ft=u&255,yt=f&255,Vt=this.perm[ot+this.perm[ft+this.perm[yt]]]%12,Y=this.perm[ot+L+this.perm[ft+A+this.perm[yt+R]]]%12,st=this.perm[ot+T+this.perm[ft+w+this.perm[yt+M]]]%12,Mt=this.perm[ot+1+this.perm[ft+1+this.perm[yt+1]]]%12;let at=.6-_*_-y*y-x*x;at<0?n=0:(at*=at,n=at*at*this.dot3(this.grad3[Vt],_,y,x));let Tt=.6-P*P-U*U-I*I;Tt<0?a=0:(Tt*=Tt,a=Tt*Tt*this.dot3(this.grad3[Y],P,U,I));let Ft=.6-O*O-V*V-k*k;Ft<0?r=0:(Ft*=Ft,r=Ft*Ft*this.dot3(this.grad3[st],O,V,k));let Ut=.6-Z*Z-X*X-et*et;return Ut<0?o=0:(Ut*=Ut,o=Ut*Ut*this.dot3(this.grad3[Mt],Z,X,et)),32*(n+a+r+o)}noise4d(t,e,i,n){const a=this.grad4,r=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let c,u,f,d,g;const v=(t+e+i+n)*l,m=Math.floor(t+v),p=Math.floor(e+v),_=Math.floor(i+v),y=Math.floor(n+v),x=(m+p+_+y)*h,L=m-x,A=p-x,R=_-x,T=y-x,w=t-L,M=e-A,P=i-R,U=n-T,I=w>M?32:0,O=w>P?16:0,V=M>P?8:0,k=w>U?4:0,Z=M>U?2:0,X=P>U?1:0,et=I+O+V+k+Z+X,ot=r[et][0]>=3?1:0,ft=r[et][1]>=3?1:0,yt=r[et][2]>=3?1:0,Vt=r[et][3]>=3?1:0,Y=r[et][0]>=2?1:0,st=r[et][1]>=2?1:0,Mt=r[et][2]>=2?1:0,at=r[et][3]>=2?1:0,Tt=r[et][0]>=1?1:0,Ft=r[et][1]>=1?1:0,Ut=r[et][2]>=1?1:0,Kt=r[et][3]>=1?1:0,J=w-ot+h,rt=M-ft+h,D=P-yt+h,At=U-Vt+h,it=w-Y+2*h,xt=M-st+2*h,ht=P-Mt+2*h,Ot=U-at+2*h,mt=w-Tt+3*h,C=M-Ft+3*h,S=P-Ut+3*h,H=U-Kt+3*h,$=w-1+4*h,tt=M-1+4*h,j=P-1+4*h,bt=U-1+4*h,ct=m&255,pt=p&255,Wt=_&255,nt=y&255,wt=o[ct+o[pt+o[Wt+o[nt]]]]%32,kt=o[ct+ot+o[pt+ft+o[Wt+yt+o[nt+Vt]]]]%32,zt=o[ct+Y+o[pt+st+o[Wt+Mt+o[nt+at]]]]%32,St=o[ct+Tt+o[pt+Ft+o[Wt+Ut+o[nt+Kt]]]]%32,Jt=o[ct+1+o[pt+1+o[Wt+1+o[nt+1]]]]%32;let Ht=.6-w*w-M*M-P*P-U*U;Ht<0?c=0:(Ht*=Ht,c=Ht*Ht*this.dot4(a[wt],w,M,P,U));let ie=.6-J*J-rt*rt-D*D-At*At;ie<0?u=0:(ie*=ie,u=ie*ie*this.dot4(a[kt],J,rt,D,At));let N=.6-it*it-xt*xt-ht*ht-Ot*Ot;N<0?f=0:(N*=N,f=N*N*this.dot4(a[zt],it,xt,ht,Ot));let ut=.6-mt*mt-C*C-S*S-H*H;ut<0?d=0:(ut*=ut,d=ut*ut*this.dot4(a[St],mt,C,S,H));let q=.6-$*$-tt*tt-j*j-bt*bt;return q<0?g=0:(q*=q,g=q*q*this.dot4(a[Jt],$,tt,j,bt)),27*(c+u+f+d+g)}}class mi extends Tn{constructor(t,e,i,n,a,r,o){super(),this.width=i!==void 0?i:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Hv(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new ai(this.width,this.height,{type:Ye}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new be({defines:Object.assign({},ba.defines),uniforms:wi.clone(ba.uniforms),vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader,blending:Fe,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new tv,this.normalMaterial.blending=Fe,this.pdMaterial=new be({defines:Object.assign({},Ta.defines),uniforms:wi.clone(Ta.uniforms),vertexShader:Ta.vertexShader,fragmentShader:Ta.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new be({defines:Object.assign({},Ea.defines),uniforms:wi.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,blending:Fe}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new be({uniforms:wi.clone(Us.uniforms),vertexShader:Us.vertexShader,fragmentShader:Us.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Zr,blendDst:As,blendEquation:gi,blendSrcAlpha:jr,blendDstAlpha:As,blendEquationAlpha:gi}),this.blendMaterial=new be({uniforms:wi.clone(Vr.uniforms),vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:gc,blendSrc:Zr,blendDst:As,blendEquation:gi,blendSrcAlpha:jr,blendDstAlpha:As,blendEquationAlpha:gi}),this.fsQuad=new er(null),this.originalClearColor=new Bt,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new sl,this.depthTexture.format=yn,this.depthTexture.type=_n,this.normalRenderTarget=new ai(this.width,this.height,{minFilter:je,magFilter:je,type:Ye,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const i=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=fu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case mi.OUTPUT.Off:break;case mi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case mi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case mi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case mi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case mi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case mi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=Fe,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,i,n,a){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(a||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}renderOverride(t,e,i,n,a){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,a=e.clearAlpha||a,n!=null&&(t.setClearColor(n),t.setClearAlpha(a||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){const n=e.get(i);i.visible=n}),e.clear()}generateNoise(t=64){const e=new Wv,i=t*t*4,n=new Uint8Array(i);for(let r=0;r<t;r++)for(let o=0;o<t;o++){const l=r,h=o;n[(r*t+o)*4]=(e.noise(l,h)*.5+.5)*255,n[(r*t+o)*4+1]=(e.noise(l+t,h)*.5+.5)*255,n[(r*t+o)*4+2]=(e.noise(l,h+t)*.5+.5)*255,n[(r*t+o)*4+3]=(e.noise(l+t,h+t)*.5+.5)*255}const a=new $a(n,t,t,hi,Si);return a.wrapS=vi,a.wrapT=vi,a.needsUpdate=!0,a}}mi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Xv={uniforms:{tDiffuse:{value:null},time:{value:0},grain:{value:.06},vignette:{value:1},flash:{value:0},damage:{value:0},sat:{value:.78},aberr:{value:.0015},lowHp:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
    }`};class qv{constructor(t,e,i){this.renderer=t,this.composer=new Fv(t),this.renderPass=new Ov(e,i),this.composer.addPass(this.renderPass),this.gtao=new mi(e,i,innerWidth,innerHeight),this.gtao.output=mi.OUTPUT.Default,this.gtao.blendIntensity=.85,this.gtao.updateGtaoMaterial({radius:.6,distanceExponent:1.5,thickness:1.2,scale:1,samples:12}),this.gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12}),this.composer.addPass(this.gtao),this.bloom=new ls(new K(innerWidth/2,innerHeight/2),.55,.6,.82),this.composer.addPass(this.bloom),this.output=new zv,this.composer.addPass(this.output),this.grade=new du(Xv),this.composer.addPass(this.grade),this.u=this.grade.uniforms,this.enabled=!0}setQuality(t){this.enabled=t!=="low",this.bloom.enabled=t==="high",this.gtao.enabled=t==="high"}setSize(t,e){this.composer.setSize(t,e),this.bloom.setSize(t/2,e/2),this.gtao.setSize(t,e)}render(t,e,i){this.u.time.value=(this.u.time.value+t)%100,this.u.flash.value=Math.max(0,this.u.flash.value-t*1.2),this.u.damage.value=Math.max(0,this.u.damage.value-t*1.5),this.enabled?(this.renderPass.scene=e,this.renderPass.camera=i,this.gtao.scene=e,this.gtao.camera=i,this.composer.render(t)):this.renderer.render(e,i)}}class Yv extends ov{constructor(t){super(t),this.type=Ye}parse(t){const r=function(T,w){switch(T){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(w||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(w||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(w||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(w||""))}},c=`
`,u=function(T,w,M){w=w||1024;let U=T.pos,I=-1,O=0,V="",k=String.fromCharCode.apply(null,new Uint16Array(T.subarray(U,U+128)));for(;0>(I=k.indexOf(c))&&O<w&&U<T.byteLength;)V+=k,O+=k.length,U+=128,k+=String.fromCharCode.apply(null,new Uint16Array(T.subarray(U,U+128)));return-1<I?(T.pos+=O+I+1,V+k.slice(0,I)):!1},f=function(T){const w=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,O={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let V,k;for((T.pos>=T.byteLength||!(V=u(T)))&&r(1,"no header found"),(k=V.match(w))||r(3,"bad initial token"),O.valid|=1,O.programtype=k[1],O.string+=V+`
`;V=u(T),V!==!1;){if(O.string+=V+`
`,V.charAt(0)==="#"){O.comments+=V+`
`;continue}if((k=V.match(M))&&(O.gamma=parseFloat(k[1])),(k=V.match(P))&&(O.exposure=parseFloat(k[1])),(k=V.match(U))&&(O.valid|=2,O.format=k[1]),(k=V.match(I))&&(O.valid|=4,O.height=parseInt(k[1],10),O.width=parseInt(k[2],10)),O.valid&2&&O.valid&4)break}return O.valid&2||r(3,"missing format specifier"),O.valid&4||r(3,"missing image size specifier"),O},d=function(T,w,M){const P=w;if(P<8||P>32767||T[0]!==2||T[1]!==2||T[2]&128)return new Uint8Array(T);P!==(T[2]<<8|T[3])&&r(3,"wrong scanline width");const U=new Uint8Array(4*w*M);U.length||r(4,"unable to allocate buffer space");let I=0,O=0;const V=4*P,k=new Uint8Array(4),Z=new Uint8Array(V);let X=M;for(;X>0&&O<T.byteLength;){O+4>T.byteLength&&r(1),k[0]=T[O++],k[1]=T[O++],k[2]=T[O++],k[3]=T[O++],(k[0]!=2||k[1]!=2||(k[2]<<8|k[3])!=P)&&r(3,"bad rgbe scanline format");let et=0,ot;for(;et<V&&O<T.byteLength;){ot=T[O++];const yt=ot>128;if(yt&&(ot-=128),(ot===0||et+ot>V)&&r(3,"bad scanline data"),yt){const Vt=T[O++];for(let Y=0;Y<ot;Y++)Z[et++]=Vt}else Z.set(T.subarray(O,O+ot),et),et+=ot,O+=ot}const ft=P;for(let yt=0;yt<ft;yt++){let Vt=0;U[I]=Z[yt+Vt],Vt+=P,U[I+1]=Z[yt+Vt],Vt+=P,U[I+2]=Z[yt+Vt],Vt+=P,U[I+3]=Z[yt+Vt],I+=4}X--}return U},g=function(T,w,M,P){const U=T[w+3],I=Math.pow(2,U-128)/255;M[P+0]=T[w+0]*I,M[P+1]=T[w+1]*I,M[P+2]=T[w+2]*I,M[P+3]=1},v=function(T,w,M,P){const U=T[w+3],I=Math.pow(2,U-128)/255;M[P+0]=ta.toHalfFloat(Math.min(T[w+0]*I,65504)),M[P+1]=ta.toHalfFloat(Math.min(T[w+1]*I,65504)),M[P+2]=ta.toHalfFloat(Math.min(T[w+2]*I,65504)),M[P+3]=ta.toHalfFloat(1)},m=new Uint8Array(t);m.pos=0;const p=f(m),_=p.width,y=p.height,x=d(m.subarray(m.pos),_,y);let L,A,R;switch(this.type){case si:R=x.length/4;const T=new Float32Array(R*4);for(let M=0;M<R;M++)g(x,M*4,T,M*4);L=T,A=si;break;case Ye:R=x.length/4;const w=new Uint16Array(R*4);for(let M=0;M<R;M++)v(x,M*4,w,M*4);L=w,A=Ye;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:y,data:L,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(t){return this.type=t,this}load(t,e,i,n){function a(r,o){switch(r.type){case si:case Ye:r.colorSpace=wn,r.minFilter=qe,r.magFilter=qe,r.generateMipmaps=!1,r.flipY=!0;break}e&&e(r,o)}return super.load(t,a,i,n)}}const Jh={ground:"sparse_grass",mud:"muddy_tracks",dirt:"muddy_tracks",flag:"cobblestone_floor_01",stone:"castle_wall_slates",plaster:"plastered_wall_04",wood:"weathered_brown_planks",roof:"clay_roof_tiles_02",trunk:"pine_bark",rock:"rock_wall_08",rust:"rusty_metal_02"},pu={ground:3.5,mud:3.5,dirt:3,flag:2.4,stone:3,plaster:3.2,wood:2,roof:2.4,trunk:1.2,rock:2.5,rust:1.6,metal:1.6,hay:2,dark:2,cloth:1.5,candle:1,leaves:2,red:1.5,window:1,glass:1},$v={ground:12107944,mud:13682872,dirt:13156016,flag:13157564,stone:13157568,plaster:14209220,wood:13154472,roof:13152424,trunk:11575440,rock:12631220,rust:16777215},jv=new ru,Gr={};function Wr(s,t,e){return new Promise((i,n)=>jv.load(s,a=>{a.wrapS=a.wrapT=vi,a.anisotropy=e,t&&(a.colorSpace=Ie),i(a)},void 0,n))}function Zv(s,t=8){if(!Gr[s]){const e=`./tex/${s}/`;Gr[s]=Promise.all([Wr(e+"diff.jpg",!0,t),Wr(e+"nor.jpg",!1,t),Wr(e+"arm.jpg",!1,t)]).then(([i,n,a])=>({map:i,normalMap:n,arm:a}))}return Gr[s]}let Qh=!1;async function Kv(s,t){if(Qh)return!0;const e=Math.min(8,t.capabilities.getMaxAnisotropy()),i=Object.keys(Jh).filter(n=>s[n]||n==="mud");try{const n=await Promise.all(i.map(a=>Zv(Jh[a],e)));if(i.forEach((a,r)=>{const o=n[r];if(a==="mud"){s.ground&&s.ground.userData.mudMap&&(s.ground.userData.mudMap.value=o.map);return}const l=s[a];l.map=o.map,l.normalMap=o.normalMap,l.normalScale=new K(1,1),l.roughnessMap=o.arm,l.aoMap=o.arm,l.aoMapIntensity=.85,l.roughness=.92,l.color.setHex($v[a]||16777215),a==="rust"?(l.metalnessMap=o.arm,l.metalness=1):l.metalness=0,l.flatShading=!1,l.userData.pbr=!0,l.needsUpdate=!0}),s.metal&&s.rust){const a=s.rust;Object.assign(s.metal,{map:a.map,normalMap:a.normalMap,roughnessMap:a.roughnessMap,metalnessMap:a.metalnessMap,metalness:1}),s.metal.color.setHex(9079434),s.metal.needsUpdate=!0}if(s.barkInst){const a=n[i.indexOf("trunk")],r=o=>{const l=o.clone();return l.repeat.set(1,4),l.needsUpdate=!0,l};Object.assign(s.barkInst,{map:r(a.map),normalMap:r(a.normalMap),roughnessMap:r(a.arm),aoMap:r(a.arm)}),s.barkInst.color.setHex(11049096),s.barkInst.needsUpdate=!0}return Qh=!0,!0}catch(n){return console.warn("PBR textures unavailable, keeping procedural materials",n),!1}}function Jv(s,t){s.userData.mudMap={value:t},s.userData.uWet={value:0},s.customProgramCacheKey=()=>"ground-splat",s.onBeforeCompile=e=>{e.uniforms.mudMap=s.userData.mudMap,e.uniforms.uWet=s.userData.uWet,e.vertexShader=`attribute float aSplat;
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
  normal = normalize(mix(normal, normalize(vNormal), puddle));`)},s.needsUpdate=!0}function Qv(s,t){const e=s.attributes.position,i=s.attributes.normal,n=new Float32Array(e.count*2);for(let a=0;a<e.count;a++){const r=e.getX(a),o=e.getY(a),l=e.getZ(a),h=Math.abs(i.getX(a)),c=Math.abs(i.getY(a)),u=Math.abs(i.getZ(a));let f,d;c>=h&&c>=u?(f=r,d=l):h>=u?(f=l,d=o):(f=r,d=o),n[a*2]=f/t,n[a*2+1]=d/t}s.setAttribute("uv",new ke(n,2))}class tx{constructor(){this.uniforms={uTime:{value:0},uFlash:{value:0},uHorizon:{value:new Bt(1909291)},uZenith:{value:new Bt(658708)},uCloud:{value:new Bt(3818066)},uMoonDir:{value:new b(-.5,.55,-.65).normalize()}};const t=new be({uniforms:this.uniforms,side:$e,depthWrite:!1,depthTest:!0,fog:!1,vertexShader:`varying vec3 vDir;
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
        }`});this.mesh=new F(new pe(390,32,16),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-10}setFog(t){const e=new Bt(t);this.uniforms.uHorizon.value.copy(e),this.uniforms.uZenith.value.copy(e).multiplyScalar(.42),this.uniforms.uCloud.value.copy(e).multiplyScalar(1.9)}update(t,e,i){this.uniforms.uTime.value+=t,this.uniforms.uFlash.value=i||0,this.mesh.position.copy(e)}}function za(s,t=!1){const e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),a={},r={},o=s[0].morphTargetsRelative,l=new _e;let h=0;for(let c=0;c<s.length;++c){const u=s[c];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+c);c+=s[f].attributes.position.count}l.setIndex(u)}for(const c in a){const u=tc(a[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in r){const u=r[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<r[c].length;++v)d.push(r[c][v][f]);const g=tc(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function tc(s){let t,e,i,n=-1,a=0;for(let h=0;h<s.length;++h){const c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=c.count*e}const r=new t(a),o=new ke(r,e,i);let l=0;for(let h=0;h<s.length;++h){const c=s[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=c.count;f<d;f++)for(let g=0;g<e;g++){const v=c.getComponent(f,g);o.setComponent(f+u,g,v)}}else r.set(c.array,l);l+=c.count*e}return n!==void 0&&(o.gpuType=n),o}const mu={value:0};function Vs(s,t,e){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);const n=new ll(i);return n.colorSpace=Ie,n.anisotropy=4,n}let ec,ic,nc;function ex(){return ec||(ec=Vs(128,128,(s,t,e)=>{for(let i=0;i<70;i++){const n=Math.random()*t,a=(Math.random()-.5)*30,r=e*(.05+Math.random()*.45),o=50+Math.random()*50,l=s.createLinearGradient(0,e,0,r);l.addColorStop(0,`rgb(${o*.35},${o*.5},${o*.2})`),l.addColorStop(1,`rgb(${o*1.1+30},${o*1.2+40},${o*.55})`),s.strokeStyle=l,s.lineWidth=1.5+Math.random()*2,s.beginPath(),s.moveTo(n,e),s.quadraticCurveTo(n+a*.3,(e+r)/2,n+a,r),s.stroke()}}))}function ix(){return ic||(ic=Vs(256,128,(s,t,e)=>{s.strokeStyle="#2a2116",s.lineWidth=3,s.beginPath(),s.moveTo(0,e/2),s.quadraticCurveTo(t*.5,e*.45,t,e*.5),s.stroke();for(let i=0;i<900;i++){const n=Math.random(),a=n*t,r=e*.5,o=(1-n*.55)*e*.46,l=r+(Math.random()-.5)*2*o*Math.sqrt(Math.random()),h=25+Math.random()*35;s.strokeStyle=`rgba(${h*.6},${h+12},${h*.55},0.95)`,s.lineWidth=1.2,s.beginPath(),s.moveTo(a,r+(l-r)*.2),s.lineTo(a+6+Math.random()*6,l),s.stroke()}}))}function gu(){return nc||(nc=Vs(128,128,(s,t,e)=>{for(let n=0;n<26;n++){const a=t/2+(Math.random()-.5)*t*.45,r=e/2+(Math.random()-.5)*e*.45,o=t*(.16+Math.random()*.2),l=s.createRadialGradient(a,r,0,a,r,o);l.addColorStop(0,"rgba(255,255,255,0.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.fillRect(0,0,t,e)}s.globalCompositeOperation="destination-in";const i=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(0,0,0,1)"),i.addColorStop(.6,"rgba(0,0,0,0.8)"),i.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=i,s.fillRect(0,0,t,e),s.globalCompositeOperation="source-over"}))}function vu(s,t,e){s.customProgramCacheKey=()=>e,s.onBeforeCompile=i=>{i.uniforms.uTime=mu,i.vertexShader=`uniform float uTime;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  #ifdef USE_INSTANCING
    vec3 ip = vec3(instanceMatrix[3]);
  #else
    vec3 ip = vec3(0.0);
  #endif
  float h = max(position.y, 0.0);
  float w = sin(uTime * 1.6 + ip.x * 0.35 + ip.z * 0.27) + 0.5 * sin(uTime * 3.1 + ip.x * 0.9);
  transformed.x += w * ${t.toFixed(3)} * h * h;
  transformed.z += w * ${(t*.6).toFixed(3)} * h * h;`)}}function nx(s,t,e,i){if(!t)return[];const n=[];for(let p=0;p<3;p++){const _=new Qe(.9,.55,1,2);_.translate(0,.275,0),_.rotateY(p/3*Math.PI),n.push(_)}const a=za(n),r=a.attributes.normal;for(let p=0;p<r.count;p++)r.setXYZ(p,0,1,0);const o=new ev({map:ex(),alphaTest:.45,side:Ae,color:9080944});vu(o,.35,"grass-wind");const l=24,h=new Map,c=new Zt,u=new Sn,f=new b,d=new b(0,1,0);let g=0,v=0;for(;g<t&&v<t*6;){v++;const p=e.minX+Math.random()*(e.maxX-e.minX),_=e.minZ+Math.random()*(e.maxZ-e.minZ);if(!i(p,_))continue;const y=`${Math.floor(p/l)},${Math.floor(_/l)}`;h.has(y)||h.set(y,[]),u.setFromAxisAngle(d,Math.random()*Math.PI);const x=.7+Math.random()*.8;f.set(x,x*(.8+Math.random()*.6),x),c.compose(new b(p,0,_),u,f),h.get(y).push(c.clone()),g++}const m=[];for(const p of h.values()){const _=new Zc(a,o,p.length);p.forEach((y,x)=>_.setMatrixAt(x,y)),_.receiveShadow=!0,_.castShadow=!1,_.computeBoundingSphere(),_.userData.dynamic=!0,s.scene.add(_),m.push(_)}return m}function sx(s,t,e){if(!t.length)return;const i=new It(.12,.3,1,7,1);i.translate(0,.5,0);const n=[],a=7;for(let y=0;y<a;y++){const x=.3+y/a*.66,L=.42*(1-y/a)+.08,A=9-Math.floor(y/2);for(let R=0;R<A;R++){const T=new Qe(L,L*.55);T.translate(L/2,0,0),T.rotateX(-Math.PI/2+.25),T.rotateZ(-.35-Math.random()*.2),T.rotateY(R/A*Math.PI*2+y*.7+Math.random()*.3),T.translate(0,x,0),n.push(T)}}new we(.05,.12,5).translate(0,1.02,0);const o=za(n.map(y=>y.index?y.toNonIndexed():y)),l=[];for(let y=0;y<6;y++){const x=new It(.008,.02,.35,4);x.translate(0,.17,0),x.rotateZ(.9+Math.random()*.5),x.rotateY(Math.random()*6.28),x.translate(0,.45+y*.08,0),l.push(x)}const h=za(l),c=new Ct({map:ix(),alphaTest:.4,side:Ae,roughness:.95,color:10135696});vu(c,.06,"crown-wind");const u=new $c({depthPacking:Dc,map:c.map,alphaTest:.4}),f=t.filter(y=>!y.dead),d=t.filter(y=>y.dead),g=new Zt,v=new Sn,m=new b(0,1,0),p=(y,x,L,A,R)=>{const T=new Zc(y,x,L.length);return L.forEach((w,M)=>{v.setFromAxisAngle(m,w.rot);const P=8*w.s*(w.dead?.85:1),U=A==="crown"?P*.6:A==="dead"?P*.5:w.s*.95;g.compose(new b(w.x,0,w.z),v,new b(U,P,U)),T.setMatrixAt(M,g)}),T.castShadow=R,T.receiveShadow=!0,T.computeBoundingSphere(),T.userData.dynamic=!0,s.scene.add(T),T},_=p(i,e.barkInst,t,"trunk",!0);if(s.rayTargets.push(_),f.length){const y=p(o,c,f,"crown",!0);y.customDepthMaterial=u}d.length&&p(h,e.barkInst,d,"dead",!0)}function ax(s,t,e,i=9082536){const n=[];for(let a=0;a<t;a++){const r=new Ya({map:gu(),color:i,transparent:!0,opacity:.1+Math.random()*.08,depthWrite:!1,fog:!0}),o=new rl(r),l=10+Math.random()*14;o.scale.set(l*1.8,l*.55,1),o.position.set(e.minX+Math.random()*(e.maxX-e.minX),.6+Math.random()*1.6,e.minZ+Math.random()*(e.maxZ-e.minZ)),o.userData.v=new K((Math.random()-.5)*.4,(Math.random()-.5)*.4),o.userData.base=r.opacity,o.userData.dynamic=!0,o.renderOrder=2,s.scene.add(o),n.push(o)}s.mist={sprites:n,area:e}}function rx(s,t){const e=[];for(const n of t)for(let a=0;a<(n.big?10:6);a++){const r=new Ya({map:gu(),color:n.big?4208688:5921376,transparent:!0,opacity:0,depthWrite:!1}),o=new rl(r);o.userData={src:n,t:Math.random()*6,life:5+Math.random()*3,dynamic:!0},s.scene.add(o),e.push(o)}const i=[];for(const n of t.filter(a=>a.embers)){const r=new Float32Array(120),o=[];for(let c=0;c<40;c++)o.push({t:Math.random()*3,life:1.5+Math.random()*2,vx:(Math.random()-.5)*.6,vz:(Math.random()-.5)*.6});const l=new _e;l.setAttribute("position",new ke(r,3));const h=new yg(l,new Kc({color:16752704,size:.07,transparent:!0,opacity:.9,blending:Je,depthWrite:!1}));h.frustumCulled=!1,h.userData.dynamic=!0,s.scene.add(h),i.push({pts:h,data:o,src:n})}s.smoke={puffs:e,embers:i}}let sc,ac;function ox(){return sc||(sc=Vs(64,64,(s,t,e)=>{const i=s.createRadialGradient(t/2,e/2,0,t/2,e/2,t/2);i.addColorStop(0,"rgba(255,200,140,0.9)"),i.addColorStop(.25,"rgba(255,150,70,0.35)"),i.addColorStop(1,"rgba(255,120,40,0)"),s.fillStyle=i,s.fillRect(0,0,t,e)}))}function lx(){return ac||(ac=Vs(64,64,(s,t,e)=>{s.strokeStyle="rgba(200,215,235,0.9)",s.lineWidth=3,s.beginPath(),s.arc(t/2,e/2,t/2-4,0,Math.PI*2),s.stroke(),s.lineWidth=1.5,s.globalAlpha=.5,s.beginPath(),s.arc(t/2,e/2,t/3,0,Math.PI*2),s.stroke()}))}function hx(s){const t=new Ya({map:ox(),color:16777215,transparent:!0,blending:Je,depthWrite:!1,fog:!0});s.glows=[];for(const e of s.lights){const i=e.l.color.getHex(),n=new rl(t.clone());n.material.color.setHex(i);const a=Math.min(5,1.2+e.base*.9);n.scale.set(a,a,1),n.position.copy(e.l.position),n.userData={L:e,k:a,dynamic:!0},n.material.opacity=.35,s.scene.add(n),s.glows.push(n)}}function cx(s,t){const e=new he({map:lx(),transparent:!0,depthWrite:!1,opacity:0,fog:!0}),i=new Qe(1,1);i.rotateX(-Math.PI/2),s.ripples=[];for(let n=0;n<t;n++){const a=new F(i,e.clone());a.position.y=.04,a.userData={t:Math.random(),life:.45+Math.random()*.3,dynamic:!0},a.renderOrder=1,s.scene.add(a),s.ripples.push(a)}}function ux(s,t,e){if(s.glows)for(const i of s.glows){const n=i.userData.L,a=n.l.intensity/(n.base||1);i.material.opacity=.22+.18*a;const r=i.userData.k*(.92+.08*a);i.scale.set(r,r,1)}if(s.ripples&&s.camPos)for(const i of s.ripples){const n=i.userData;if(n.t+=t,n.t>n.life){n.t=0;const o=Math.random()*6.283,l=1.5+Math.random()*9,h=s.camPos.x+Math.cos(o)*l,c=s.camPos.z+Math.sin(o)*l;i.position.set(h,.04,c),i.visible=s.rainOn&&!(s.isIndoors&&s.isIndoors(i.position))}const a=n.t/n.life,r=.1+a*.45;i.scale.set(r,1,r),i.material.opacity=(1-a)*.35}if(mu.value=e,s.mist){const i=s.mist.area;for(const n of s.mist.sprites)if(n.position.x+=n.userData.v.x*t,n.position.z+=n.userData.v.y*t,n.position.x<i.minX&&(n.position.x=i.maxX),n.position.x>i.maxX&&(n.position.x=i.minX),n.position.z<i.minZ&&(n.position.z=i.maxZ),n.position.z>i.maxZ&&(n.position.z=i.minZ),s.camPos){const a=n.position.distanceTo(s.camPos)-n.scale.x*.35;n.material.opacity=n.userData.base*Math.max(0,Math.min(1,(a-2)/10))}}if(s.smoke){for(const i of s.smoke.puffs){const n=i.userData;n.t+=t,n.t>n.life&&(n.t=0);const a=n.t/n.life,r=n.src.pos;i.position.set(r.x+Math.sin(n.t*.7+r.x)*.3+a*2.2,r.y+a*(n.src.big?7:5),r.z+a*1.2);const o=(n.src.big?1.6:.9)+a*(n.src.big?5:3);i.scale.set(o,o,1),i.material.opacity=Math.sin(a*Math.PI)*(n.src.big?.38:.28),i.material.rotation=n.t*.2}for(const i of s.smoke.embers){const n=i.pts.geometry.attributes.position.array,a=i.src.pos;i.data.forEach((r,o)=>{r.t+=t,r.t>r.life&&(r.t=0,r.vx=(Math.random()-.5)*.6,r.vz=(Math.random()-.5)*.6),n[o*3]=a.x+r.vx*r.t+Math.sin(r.t*3+o)*.15,n[o*3+1]=a.y-1+r.t*1.6,n[o*3+2]=a.z+r.vz*r.t}),i.pts.geometry.attributes.position.needsUpdate=!0}}}function cn(s,t,e,i=1){const n=document.createElement("canvas");n.width=s,n.height=t,e(n.getContext("2d"),s,t);const a=new ll(n);return a.wrapS=a.wrapT=vi,a.repeat.set(i,i),a.colorSpace=Ie,a.anisotropy=4,a}function dx(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}let un=null;function fx(){if(un)return un;const s=cn(512,512,(o,l,h)=>{o.fillStyle="#2d2a20",o.fillRect(0,0,l,h);for(let c=0;c<9e3;c++){const u=30+Math.random()*40;o.fillStyle=`rgba(${u+10},${u+8},${u-5},${Math.random()*.5})`,o.fillRect(Math.random()*l,Math.random()*h,2+Math.random()*3,2+Math.random()*3)}for(let c=0;c<1400;c++){o.strokeStyle=`rgba(${40+Math.random()*30},${55+Math.random()*30},25,0.6)`;const u=Math.random()*l,f=Math.random()*h;o.beginPath(),o.moveTo(u,f),o.lineTo(u+(Math.random()-.5)*4,f-4-Math.random()*6),o.stroke()}},1),t=cn(256,256,(o,l,h)=>{o.fillStyle="#4a3624",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=32){o.fillStyle=`rgb(${60+Math.random()*20},${42+Math.random()*14},${26+Math.random()*10})`,o.fillRect(0,c+1,l,30);for(let u=0;u<40;u++){o.strokeStyle="rgba(20,12,6,0.35)",o.beginPath();const f=c+Math.random()*30;o.moveTo(0,f),o.bezierCurveTo(l/3,f+3,2*l/3,f-3,l,f),o.stroke()}o.fillStyle="rgba(0,0,0,.6)",o.fillRect(0,c,l,2)}}),e=cn(256,256,(o,l,h)=>{o.fillStyle="#5a564e",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=28)for(let u=c/28%2?-20:0;u<l;u+=48){const f=70+Math.random()*30;o.fillStyle=`rgb(${f},${f-4},${f-10})`,o.fillRect(u+2,c+2,44,24)}for(let c=0;c<3e3;c++)o.fillStyle=`rgba(0,0,0,${Math.random()*.15})`,o.fillRect(Math.random()*l,Math.random()*h,2,2);for(let c=0;c<40;c++)o.fillStyle=`rgba(40,60,30,${Math.random()*.3})`,o.beginPath(),o.arc(Math.random()*l,Math.random()*h,3+Math.random()*10,0,7),o.fill()}),i=cn(256,256,(o,l,h)=>{o.fillStyle="#3a2a22",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=16)for(let u=c/16%2?-12:0;u<l;u+=24){const f=40+Math.random()*25;o.fillStyle=`rgb(${f+20},${f},${f-8})`,o.fillRect(u+1,c+1,22,14)}}),n=cn(256,256,(o,l,h)=>{o.fillStyle="#3d3326",o.fillRect(0,0,l,h);for(let c=0;c<5e3;c++){const u=45+Math.random()*35;o.fillStyle=`rgba(${u+8},${u},${u-10},0.6)`,o.fillRect(Math.random()*l,Math.random()*h,2,2)}},1),a=cn(256,256,(o,l,h)=>{o.fillStyle="#4a4740",o.fillRect(0,0,l,h);for(let c=0;c<h;c+=64)for(let u=0;u<l;u+=64){const f=55+Math.random()*25;o.fillStyle=`rgb(${f},${f-2},${f-6})`,o.fillRect(u+2,c+2,60,60)}for(let c=0;c<2500;c++)o.fillStyle=`rgba(0,0,0,${Math.random()*.2})`,o.fillRect(Math.random()*l,Math.random()*h,2,2)},1),r=cn(256,256,(o,l,h)=>{o.fillStyle="#6d6455",o.fillRect(0,0,l,h);for(let c=0;c<6e3;c++){const u=85+Math.random()*30;o.fillStyle=`rgba(${u},${u-6},${u-16},0.35)`,o.fillRect(Math.random()*l,Math.random()*h,3,3)}for(let c=0;c<30;c++)o.fillStyle=`rgba(30,25,20,${Math.random()*.25})`,o.beginPath(),o.ellipse(Math.random()*l,Math.random()*h,10+Math.random()*30,5+Math.random()*20,Math.random()*3,0,7),o.fill()});un={ground:new Ct({map:s,roughness:1}),wood:new Ct({map:t,roughness:.95}),stone:new Ct({map:e,roughness:.95}),roof:new Ct({map:i,roughness:.9}),dirt:new Ct({map:n,roughness:1}),flag:new Ct({map:a,roughness:.9}),plaster:new Ct({map:r,roughness:1}),dark:new Ct({color:657414,roughness:1}),trunk:new Ct({color:2826006,roughness:1}),leaves:new Ct({color:1845786,roughness:1,flatShading:!0}),metal:new Ct({color:5593180,roughness:.5,metalness:.7}),rust:new Ct({color:5978918,roughness:.8,metalness:.4}),red:new Ct({color:9050642,roughness:.6,metalness:.3}),window:new Ct({color:0,emissive:16752704,emissiveIntensity:.6}),rock:new Ct({color:4867904,roughness:1,flatShading:!0}),hay:new Ct({color:9073728,roughness:1}),candle:new Ct({color:15260864,emissive:3351057,roughness:.8}),cloth:new Ct({color:4853776,roughness:1,side:Ae}),glass:new Ct({color:2241348,emissive:3364266,emissiveIntensity:.5,roughness:.3}),barkInst:new Ct({color:2826006,roughness:1}),glassDark:new Ct({color:790548,roughness:.08,metalness:.6})};for(const o in un)un[o].userData.tile=pu[o]||2;return Jv(un.ground,n),un}const Ha=class Ha{constructor(t,e=1337){this.world=t,this.scene=new Rt,t.add(this.scene),this.boxes=[],this.circles=[],this.rayTargets=[],this.barrels=[],this.breakables=[],this.lights=[],this.flames=[],this.shrines=[],this.traders=[],this.treasureSpots=[],this.doors=[],this.bounds=95,this.boundsCenter=new K(0,0),this.rand=dx(e),this.spawnPoints=[],this.points={},this.mats=fx(),this.rain=!1,this.trees=[],this.smokeSources=[],this.grassArea=null}get quality(){return Ha.quality}splatAt(t,e){return .45+.4*Math.sin(t*.11+Math.sin(e*.07)*2)*Math.cos(e*.09-t*.03)}noGrass(){return!1}isFree(t,e,i=.5){if(this.noGrass(t,e))return!1;for(const n of this.boxes)if(t>n.minX-i&&t<n.maxX+i&&e>n.minZ-i&&e<n.maxZ+i)return!1;for(const n of this.circles){const a=t-n.x,r=e-n.z,o=n.r+i*.6;if(a*a+r*r<o*o)return!1}return!0}dispose(){this.world.remove(this.scene),this.scene.traverse(t=>{(t.isMesh||t.isLine)&&t.geometry&&t.geometry.dispose(),t.isLight&&t.shadow&&t.shadow.map&&t.shadow.map.dispose()})}setupSky({bg:t=1382946,fog:e=1909291,density:i=.02,hemiSky:n=9082538,hemiGround:a=2760726,hemi:r=1,moonColor:o=11122902,moon:l=1.4}={}){this.world.background=new Bt(t),this.world.fog=new al(e,i),this.baseFog=i;const h=new lv(n,a,r);this.scene.add(h),this.hemi=h,this.hemiBase=r;const c=new uv(o,l);c.position.set(-40,60,-25),c.castShadow=!0,c.shadow.mapSize.set(2048,2048);const u=c.shadow.camera;u.left=-45,u.right=45,u.top=45,u.bottom=-45,u.near=1,u.far=200,c.shadow.bias=-8e-4,this.scene.add(c),this.scene.add(c.target),this.moon=c,this.moonBase=l}addBoxCollider(t,e,i,n){const a={minX:t,maxX:e,minZ:i,maxZ:n,active:!0};return this.boxes.push(a),a}addRotatedBoxCollider(t,e,i,n,a){const r=Math.abs(Math.cos(a)),o=Math.abs(Math.sin(a)),l=(i*r+n*o)/2,h=(i*o+n*r)/2;return this.addBoxCollider(t-l,t+l,e-h,e+h)}addPostCollider(t,e,i){const n={x:t,z:e,r:i};return this.circles.push(n),n}removeCircle(t){const e=this.circles.indexOf(t);e>=0&&this.circles.splice(e,1)}removeRayTarget(t){const e=this.rayTargets.indexOf(t);e>=0&&this.rayTargets.splice(e,1)}addBox(t,e,i,n,a,r,o,l=0,h=!0){const c=new F(new Et(n,a,r),o);return c.position.set(t,e,i),c.rotation.y=l,c.castShadow=!0,c.receiveShadow=!0,this.scene.add(c),this.rayTargets.push(c),h&&(c.userData.collider=this.addRotatedBoxCollider(t,i,n,r,l)),c}addGroundPlane(t,e,i=80,n=85){const a=new Qe(t,t,i,i),r=a.attributes.position;for(let u=0;u<r.count;u++){const f=r.getX(u),d=r.getY(u),g=Math.hypot(f,d),v=Math.max(0,g-n)*.35,m=Math.min(v,18);r.setZ(u,Math.min(v*v,320)*.08+Math.sin(f*.15)*Math.cos(d*.13)*(.15+m*.5)+Math.sin(f*.043+d*.031)*m*.35)}a.computeVertexNormals();const o=pu.ground,l=a.attributes.uv,h=new Float32Array(r.count);for(let u=0;u<r.count;u++){const f=r.getX(u),d=r.getY(u);l.setXY(u,f/o,d/o),h[u]=Math.max(0,Math.min(1,this.splatAt(f,-d)))}a.setAttribute("aSplat",new ke(h,1));const c=new F(a,e);return c.rotation.x=-Math.PI/2,c.receiveShadow=!0,this.scene.add(c),this.ground=c,c}addHouse(t,e,i,n,a,r={}){const o=new Rt;o.position.set(t,0,e),o.rotation.y=a;const l=this.mats,h=this.rand,c=r.h||4.2,u=r.mat||(h()<.45?l.stone:h()<.5?l.wood:l.plaster),f=(T,w,M,P,U,I=0,O=0,V=0,k=!0)=>{const Z=new F(T,w);return Z.position.set(M,P,U),Z.rotation.set(O,I,V),Z.castShadow=k,Z.receiveShadow=!0,o.add(Z),Z},d=(T,w,M)=>new Et(T,w,M),g=f(d(i,c,n),u,0,c/2,0);if(this.rayTargets.push(g),f(d(i+.16,.55,n+.16),l.rock,0,.27,0),u!==l.stone){for(const T of[-1,1])for(const w of[-1,1])f(d(.24,c,.24),l.trunk,T*(i/2-.05),c/2,w*(n/2-.05));if(u===l.plaster){f(d(i,.18,.12),l.trunk,0,c*.52,n/2+.04),f(d(i,.18,.12),l.trunk,0,c-.1,n/2+.04);for(const T of[-i/2+.9,i/2-.9])f(d(.14,c*.48,.1),l.trunk,T,c*.76,n/2+.04,0,0,T>0?.5:-.5)}}else for(const T of[-1,1])for(let w=0;w<6;w++)f(d(.34,.32,.34),l.rock,T*(i/2+.01),.7+w*.6,n/2+.01-w%2*.12);const v=.62,m=n/2*Math.tan(v),p=new iu([new K(-n/2,0),new K(n/2,0),new K(0,m)]),_=new ul(p,{depth:i,bevelEnabled:!1});_.rotateY(Math.PI/2),_.translate(-i/2,c,0);const y=f(_,u===l.stone?l.stone:l.wood,0,0,0);this.rayTargets.push(y);const x=.5,L=(n/2+x)/Math.cos(v);for(const T of[-1,1]){const w=T*(n/2+x)/2,M=c+m-(n/2+x)/2*Math.tan(v)+.1,P=f(d(i+.9,.16,L),l.roof,0,M,w,0,T*v);this.rayTargets.push(P),f(d(i+.92,.22,.06),l.trunk,0,c+m-(n/2+x)*Math.tan(v)+.06,T*(n/2+x-.02),0,0,0)}f(d(i+1,.16,.22),l.trunk,0,c+m+.16,0),f(d(1.6,2.65,.14),l.trunk,0,1.32+.3,n/2+.03),f(d(1.25,2.35,.1),l.wood,0,1.2+.3,n/2+.07);for(const T of[.9,2.1])f(d(1.25,.12,.04),l.metal,0,T,n/2+.13,0,0,0,!1);f(d(1.9,.18,.7),l.stone,0,.09,n/2+.45);const A=h()<.45;A&&f(d(.16,.24,.16),l.window,1.05,2.55,n/2+.22,0,0,0,!1);const R=(T,w)=>{const M=w*(n/2+.03),P=w>0?0:Math.PI,U=new Rt;U.position.set(T,2.55,M),U.rotation.y=P,o.add(U);const I=(V,k,Z,X,et,ot=0,ft=0)=>{const yt=new F(V,k);return yt.position.set(Z,X,et),yt.rotation.set(0,ft,ot),yt.castShadow=!0,yt.receiveShadow=!0,U.add(yt),yt};I(d(.86,1,.05),A?l.window:l.glassDark,0,0,0),I(d(1.04,.1,.12),l.trunk,0,.55,.04),I(d(1.04,.1,.12),l.trunk,0,-.55,.04),I(d(.1,1.2,.12),l.trunk,-.52,0,.04),I(d(.1,1.2,.12),l.trunk,.52,0,.04),I(d(.06,1,.08),l.trunk,0,0,.04),I(d(.9,.06,.08),l.trunk,0,0,.04),I(d(1.2,.08,.26),l.stone,0,-.62,.1);const O=h();if(O<.45)for(const V of[-1,1]){const k=new Rt;k.position.set(V*.58,0,.07),k.rotation.y=V*(1.2+h()*.8),U.add(k);const Z=new F(d(.46,1.1,.05),l.wood);Z.position.x=-V*.23,Z.castShadow=!0,k.add(Z)}else if(O<.7){const V=new Rt;V.position.set(-.58,.5,.08),V.rotation.z=-.9,U.add(V);const k=new F(d(.46,1.1,.05),l.wood);k.position.set(.23,-.55,0),k.castShadow=!0,V.add(k)}else for(let V=0;V<2;V++)I(d(1.15,.16,.05),l.wood,0,-.25+V*.45,.12,(h()-.5)*.5)};for(const T of[-i/3,i/3])R(T,1);R(0,-1),f(d(.8,3.2,.8),l.stone,i/4,c+1.3,-n/5),f(d(1,.14,1),l.stone,i/4,c+2.95,-n/5);{const T=new b(i/4,c+3.1,-n/5).applyAxisAngle(new b(0,1,0),a).add(new b(t,0,e));h()<.7&&this.smokeSources.push({pos:T})}if(h()<.4&&f(new Qe(.8,1.2),l.cloth,i/2-.55,2.4,n/2+.14,0,0,0,!1),h()<.5)for(let T=0;T<8;T++)f(new It(.09,.09,1.1,6),l.trunk,-i/2-.35,.1+Math.floor(T/4)*.18,-n/4+T%4*.19,0,0,Math.PI/2);return this.scene.add(o),this.addRotatedBoxCollider(t,e,i+.2,n+.2,a),o}addPost(t,e,i,n){const a=new F(new It(n*.8,n,i,6),this.mats.wood);a.position.set(t,i/2,e),a.rotation.y=this.rand()*3,a.rotation.z=(this.rand()-.5)*.08,a.castShadow=!0,this.scene.add(a),this.rayTargets.push(a);const r=new F(new we(n*.8,.6,6),this.mats.wood);r.position.set(t,i+.3,e),this.scene.add(r),this.circles.push({x:t,z:e,r:n+.25})}addFence(t,e,i,n){const a=new Rt;a.position.set(t,0,e),a.rotation.y=n;for(let r=0;r<=i;r+=2.5){const o=new F(new Et(.2,1.4,.2),this.mats.wood);o.position.set(r-i/2,.7,0),o.castShadow=!0,a.add(o)}[.5,1.1].forEach(r=>{const o=new F(new Et(i,.12,.08),this.mats.wood);o.position.y=r,o.rotation.z=(this.rand()-.5)*.05,o.castShadow=!0,a.add(o),this.rayTargets.push(o)}),this.scene.add(a),this.addRotatedBoxCollider(t,e,i,.35,n)}addTree(t,e,i,n){this.trees.push({x:t,z:e,s:i,rot:this.rand()*6.28,dead:this.rand()<.22}),n&&this.circles.push({x:t,z:e,r:.45*i})}addRock(t,e,i){const n=new F(new Ja(i,0),this.mats.rock);n.position.set(t,i*.4,e),n.rotation.set(this.rand()*3,this.rand()*3,0),n.scale.y=.6,n.castShadow=n.receiveShadow=!0,this.scene.add(n),this.rayTargets.push(n),this.circles.push({x:t,z:e,r:i*.9})}addCrate(t,e,i="random",n=0){const r=new F(new Et(.95,.95,.95),this.mats.wood);r.position.set(t,n+.95/2,e),r.rotation.y=this.rand()*.6,r.castShadow=r.receiveShadow=!0;const o=new F(new Et(.95*1.02,.1,.06),this.mats.trunk);o.rotation.z=.78,o.position.z=.95/2+.01,r.add(o);const l=o.clone();l.position.z=-.95/2-.01,r.add(l),this.scene.add(r),this.rayTargets.push(r);const h=n===0?{x:t,z:e,r:.6}:null;r.userData.dynamic=!0,h&&this.circles.push(h);const c={mesh:r,col:h,loot:i,alive:!0};return r.userData.breakable=c,this.breakables.push(c),c}addCrateStack(t,e){const i=1+Math.floor(this.rand()*3);for(let n=0;n<i;n++)n===2?this.addCrate(t+.5,e,"random",.95):this.addCrate(t+n*1.1,e,"random")}addBarrel(t,e,i){const n=new F(new It(.5,.5,1.2,12),i?this.mats.red:this.mats.rust);n.position.set(t,.6,e),n.castShadow=!0,n.receiveShadow=!0,this.scene.add(n),this.rayTargets.push(n);const a={x:t,z:e,r:.7};if(n.userData.dynamic=!0,this.circles.push(a),i){const r=new F(new bi(.51,.04,4,16),this.mats.metal);r.rotation.x=Math.PI/2,r.position.y=.3,n.add(r);const o=new F(new Qe(.4,.4),new he({color:15777824}));o.position.set(0,.1,.51),n.add(o),n.userData.barrel={mesh:n,col:a,alive:!0},this.barrels.push(n.userData.barrel)}return n}addWell(t,e){const i=new Rt;i.position.set(t,0,e);const n=this.mats.stone.clone();n.side=Ae;const a=new F(new It(1.3,1.4,1,14,1,!0),n);a.position.y=.5,a.castShadow=!0,i.add(a);const r=new F(new en(1.25,14),this.mats.dark);r.rotation.x=-Math.PI/2,r.position.y=.4,i.add(r),[-1.2,1.2].forEach(l=>{const h=new F(new Et(.2,2.6,.2),this.mats.wood);h.position.set(l,1.3,0),h.castShadow=!0,i.add(h)});const o=new F(new we(1.9,1,4),this.mats.roof);o.position.y=3,o.rotation.y=Math.PI/4,o.castShadow=!0,i.add(o),this.scene.add(i),this.rayTargets.push(a),this.circles.push({x:t,z:e,r:1.6})}addTorch(t,e,i=2.6,n=!0){const a=new F(new It(.08,.1,i,6),this.mats.trunk);a.position.set(t,i/2,e),a.castShadow=!0,this.scene.add(a);const r=new F(new we(.18,.5,6),new he({color:16752704,blending:Je,transparent:!0,depthWrite:!1}));r.position.set(t,i+.25,e),this.scene.add(r),this.flames.push(r),n&&this.addFlickerLight(t,i+.4,e,16751168,2,14,!1),this.circles.push({x:t,z:e,r:.3})}addFlickerLight(t,e,i,n,a,r,o){const l=new Hs(n,a,r,1.6);return l.position.set(t,e,i),o&&(l.castShadow=!0,l.shadow.mapSize.set(512,512),l.shadow.bias=-.004),this.scene.add(l),this.lights.push({l,base:a,seed:Math.random()*100}),l}addBonfire(t,e){const i=new Rt;i.position.set(t,0,e);for(let r=0;r<7;r++){const o=new F(new It(.15,.18,2.2,6),this.mats.trunk);o.rotation.z=Math.PI/2.6,o.rotation.y=r/7*Math.PI*2,o.position.y=.6,i.add(o)}const n=new F(new bi(1.4,.3,6,14),this.mats.rock);n.rotation.x=Math.PI/2,n.position.y=.15,i.add(n);const a=new he({color:16742938,transparent:!0,opacity:.85,blending:Je,depthWrite:!1});for(let r=0;r<6;r++){const o=new F(new we(.35+Math.random()*.2,1.4+Math.random(),6),a);o.position.set((Math.random()-.5)*.7,1.1,(Math.random()-.5)*.7),i.add(o),this.flames.push(o)}return this.scene.add(i),this.circles.push({x:t,z:e,r:1.8}),this.addFlickerLight(t,2.4,e,16742954,3.5,22,!0),i}addShrine(t,e,i=0,n="shrine"){const a=new Rt;a.position.set(t,0,e),a.rotation.y=i;const r=new F(new Et(1,1.1,.6),this.mats.stone);r.position.y=.55,r.castShadow=!0,a.add(r);const o=new F(new Et(.9,.9,.55),this.mats.stone);o.position.y=1.55,a.add(o);const l=new F(new Et(.6,.6,.1),this.mats.dark);l.position.set(0,1.55,.25),a.add(l);const h=new F(new we(.75,.5,4),this.mats.roof);h.position.y=2.25,h.rotation.y=Math.PI/4,a.add(h);for(let u=-1;u<=1;u++){const f=new F(new It(.035,.035,.18+Math.abs(u)*-.05+.05,6),this.mats.candle);f.position.set(u*.15,1.18,.3),a.add(f);const d=new F(new pe(.03,6,6),new he({color:16765056}));d.position.set(u*.15,1.3,.3),a.add(d),this.flames.push(d)}this.scene.add(a),this.addRotatedBoxCollider(t,e,1,.6,i);const c={id:n,pos:new b(t+Math.sin(i)*1.2,0,e+Math.cos(i)*1.2),group:a};return this.shrines.push(c),c}addTraderStall(t,e,i=0,n="trader"){const a=new Rt;a.position.set(t,0,e),a.rotation.y=i;const r=new F(new Et(2.2,.9,.8),this.mats.wood);r.position.set(0,.45,.9),r.castShadow=!0,a.add(r);const o=new F(new Et(2.25,.02,.85),this.mats.cloth);o.position.set(0,.91,.9),a.add(o);for(const f of[-1.3,1.3]){const d=new F(new Et(.12,2.6,.12),this.mats.trunk);d.position.set(f,1.3,.5),d.castShadow=!0,a.add(d)}const l=new F(new Et(3,.06,1.8),this.mats.cloth);l.position.set(0,2.6,.4),l.rotation.x=-.2,l.castShadow=!0,a.add(l);for(let f=0;f<4;f++){const d=new F(new Et(.25,.15,.2),f%2?this.mats.metal:this.mats.rust);d.position.set(-.7+f*.45,.98,.85),a.add(d)}const h=new F(new Et(.18,.25,.18),new he({color:10473727}));h.position.set(1.25,2.2,.6),a.add(h),this.scene.add(a);const c=new b(0,0,.9).applyAxisAngle(new b(0,1,0),i).add(new b(t,0,e));this.addRotatedBoxCollider(c.x,c.z,2.4,.9,i);const u={id:n,pos:new b(t,0,e),rot:i,interact:new b(0,0,2.2).applyAxisAngle(new b(0,1,0),i).add(new b(t,0,e))};return this.traders.push(u),u}addTreasure(t,e,i,n){this.treasureSpots.push({pos:new b(t,e,i),id:n})}finalize(){this.scene.updateMatrixWorld(!0);const t=new Set(this.flames),e=new Map,i=[],n=o=>{for(let l=o;l&&l!==this.scene;l=l.parent)if(l.userData.dynamic)return!0;return!1};this.scene.traverse(o=>{if(!o.isMesh||t.has(o)||n(o)||o.material.transparent||Array.isArray(o.material)||o===this.ground)return;const l=o.material.uuid+(o.castShadow?"s":"n");let h=e.get(l);h||(h={mat:o.material,cast:o.castShadow,geos:[]},e.set(l,h));let c=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();c.applyMatrix4(o.matrixWorld);for(const u of Object.keys(c.attributes))["position","normal","uv"].includes(u)||c.deleteAttribute(u);Qv(c,o.material.userData.tile||2),h.geos.push(c),i.push(o)});for(const o of i)o.parent.remove(o);const a=[];this.scene.traverse(o=>{o.isGroup&&o!==this.scene&&o.children.length===0&&a.push(o)});for(const o of a)o.parent&&o.parent.remove(o);let r=0;for(const o of e.values()){const l=za(o.geos,!1);if(o.geos.forEach(c=>c.dispose()),!l)continue;const h=new F(l,o.mat);h.castShadow=o.cast,h.receiveShadow=!0,h.matrixAutoUpdate=!1,this.scene.add(h),r++}this.batchStats={merged:i.length,drawCalls:r},this.buildAtmosphere()}buildAtmosphere(){const t=this.quality;sx(this,this.trees,this.mats),this.grassArea&&nx(this,t==="high"?26e3:t==="medium"?11e3:0,this.grassArea,(e,i)=>this.isFree(e,i)),this.grassArea&&t!=="low"&&ax(this,t==="high"?34:16,this.grassArea),t!=="low"&&rx(this,this.smokeSources),t!=="low"&&hx(this),t!=="low"&&this.rain&&cx(this,t==="high"?60:30),this.rainOn=this.rain}update(t,e){ux(this,t,e);for(const i of this.lights)i.l.intensity=i.base*(.8+.2*Math.sin(e*9+i.seed)*Math.sin(e*13.7+i.seed*2)+Math.random()*.08);for(const i of this.flames)i.scale.y=.8+Math.random()*.45,i.rotation.y+=t*2;for(const i of this.doors)i.opening&&i.open<1&&(i.open=Math.min(1,i.open+t*(i.speed||.25)),i.apply(i.open),i.open>.6&&i.collider&&(i.collider.active=!1))}collide(t,e){for(const i of this.boxes){if(!i.active)continue;const n=Math.max(i.minX,Math.min(t.x,i.maxX)),a=Math.max(i.minZ,Math.min(t.z,i.maxZ)),r=t.x-n,o=t.z-a,l=r*r+o*o;if(l<e*e)if(l>1e-8){const h=Math.sqrt(l);t.x=n+r/h*e,t.z=a+o/h*e}else{const h=t.x-i.minX,c=i.maxX-t.x,u=t.z-i.minZ,f=i.maxZ-t.z,d=Math.min(h,c,u,f);d===h?t.x=i.minX-e:d===c?t.x=i.maxX+e:d===u?t.z=i.minZ-e:t.z=i.maxZ+e}}for(const i of this.circles){const n=t.x-i.x,a=t.z-i.z,r=e+i.r,o=n*n+a*a;if(o<r*r&&o>1e-8){const l=Math.sqrt(o);t.x=i.x+n/l*r,t.z=i.z+a/l*r}}return this.clampBounds(t),t}clampBounds(t){const e=this.boundsCenter.x,i=this.boundsCenter.y,n=t.x-e,a=t.z-i,r=Math.hypot(n,a),o=this.bounds-9;r>o&&(t.x=e+n*o/r,t.z=i+a*o/r)}blocked(t,e,i,n){for(const a of this.boxes)if(a.active&&px(t,e,i,n,a))return!0;return!1}};El(Ha,"quality","high");let hs=Ha;function px(s,t,e,i,n){let a=0,r=1;const o=e-s,l=i-t,h=[-o,o,-l,l],c=[s-n.minX,n.maxX-s,t-n.minZ,n.maxZ-t];for(let u=0;u<4;u++)if(h[u]===0){if(c[u]<0)return!1}else{const f=c[u]/h[u];if(h[u]<0){if(f>r)return!1;f>a&&(a=f)}else{if(f<a)return!1;f<r&&(r=f)}}return!0}const ce=s=>document.getElementById(s);class mx{constructor(){this.el={hud:ce("hud"),cross:ce("crosshair"),obj:ce("objective-text"),timer:ce("timer"),bossBar:ce("boss-bar"),bossName:ce("boss-name"),bossFill:ce("boss-fill"),ecg:ce("ecg-line"),htext:ce("health-text"),wname:ce("weapon-name"),mag:ce("ammo-mag"),res:ce("ammo-res"),gren:ce("inv-grenade"),herb:ce("inv-herb"),money:ce("hud-money"),prompt:ce("prompt"),toast:ce("toast"),hit:ce("hitmarker"),mini:ce("minimap"),qte:ce("qte"),qteText:ce("qte-text"),qteBar:ce("qte-bar"),scope:ce("scope"),card:ce("chapter-card"),cardT:ce("card-title"),cardS:ce("card-sub"),dmgDir:ce("dmg-dir"),saveMsg:ce("save-msg")},this.ecgT=0,this.toastT=0,this.hitT=0,this.cardT=0,this.dirT=0,this.miniCtx=this.el.mini.getContext("2d")}show(t){this.el.hud.classList.toggle("hidden",!t)}objective(t){this._obj!==t&&(this._obj=t,this.el.obj.textContent=t,this.el.obj.parentElement.classList.remove("flash"),this.el.obj.offsetWidth,this.el.obj.parentElement.classList.add("flash"))}toast(t,e=2.5){this.el.toast.textContent=t,this.el.toast.classList.add("show"),this.toastT=e}prompt(t){t?(this.el.prompt.textContent=t,this.el.prompt.classList.remove("hidden")):this.el.prompt.classList.add("hidden")}hitmarker(t){this.el.hit.classList.toggle("head",t),this.el.hit.style.opacity=1,this.hitT=.15}timer(t){t==null?this.el.timer.classList.add("hidden"):(this.el.timer.classList.remove("hidden"),this.el.timer.textContent=`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`)}boss(t,e){t==null?this.el.bossBar.classList.add("hidden"):(this.el.bossBar.classList.remove("hidden"),e&&(this.el.bossName.textContent=e),this.el.bossFill.style.width=`${Math.max(0,t)*100}%`)}qte(t,e){if(t==null){this.el.qte.classList.add("hidden");return}this.el.qte.classList.remove("hidden"),this.el.qteText.textContent=t,this.el.qteBar.style.width=`${e*100}%`}chapterCard(t,e,i=4){this.el.cardT.textContent=t,this.el.cardS.textContent=e,this.el.card.classList.add("show"),this.cardT=i}damageFrom(t){this.el.dmgDir.style.transform=`translate(-50%,-50%) rotate(${t}rad)`,this.el.dmgDir.style.opacity=1,this.dirT=.8}saved(){this.el.saveMsg.classList.add("show"),setTimeout(()=>this.el.saveMsg.classList.remove("show"),1800)}update(t,e){const i=e.player,n=e.weapons,a=i.health/i.maxHealth,r=a>.6?"#6f6":a>.3?"#fc4":"#f44",o=a>.6?"FINE":a>.3?"CAUTION":"DANGER";this.el.htext.textContent=o,this.el.htext.style.color=r,this.el.ecg.style.stroke=r,this.ecgT+=t*(a>.3?1:1.8);const l=[];for(let f=0;f<=60;f++){const d=(f/60+this.ecgT*.6)%1;let g=15;d>.45&&d<.48?g=15-12*(a+.2):d>=.48&&d<.51?g=23:d>.6&&d<.66&&(g=12),l.push(`${f*2},${g}`)}this.el.ecg.setAttribute("points",l.join(" "));const h=n.currentItem;this.el.wname.textContent=(h?se[h.id].name:"")+(n.reloading>0?" · 装填中":""),this.el.mag.textContent=n.mag,this.el.res.textContent=n.reserve,this.el.money.textContent=`◈ ${e.money.toLocaleString()}`;const c=e.grenadeId&&e.inv.count(e.grenadeId)?e.grenadeId:e.inv.has("flash")?"flash":e.inv.has("frag")?"frag":null;this.el.gren.textContent=c?`${c==="flash"?"✸ 闪爆":"✹ 手雷"} ×${e.inv.count(c)}`:"✸ —";const u=e.inv.items.filter(f=>se[f.id].type==="heal").length;this.el.herb.textContent=`✚ ×${u}`,this.el.cross.classList.toggle("aim",i.aimBlend>.5),this.el.scope.classList.toggle("hidden",!i.scoped),this.toastT>0&&(this.toastT-=t,this.toastT<=0&&this.el.toast.classList.remove("show")),this.hitT>0&&(this.hitT-=t,this.hitT<=0&&(this.el.hit.style.opacity=0)),this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.el.card.classList.remove("show")),this.dirT>0&&(this.dirT-=t,this.el.dmgDir.style.opacity=Math.max(0,this.dirT/.8)),this.drawMinimap(e)}drawMinimap(t){const e=this.miniCtx,i=160,n=1.6,a=t.player;e.clearRect(0,0,i,i),e.save(),e.beginPath(),e.arc(i/2,i/2,i/2-1,0,Math.PI*2),e.clip(),e.translate(i/2,i/2),e.rotate(a.yaw-Math.PI),e.translate(-a.pos.x*n,-a.pos.z*n),e.fillStyle="rgba(180,160,120,0.35)";for(const o of t.level.boxes)o.active&&e.fillRect(o.minX*n,o.minZ*n,(o.maxX-o.minX)*n,(o.maxZ-o.minZ)*n);const r=t.objectiveTarget;r&&(e.fillStyle="#ffd060",e.beginPath(),e.arc(r.x*n,r.z*n,4,0,Math.PI*2),e.fill()),e.fillStyle="#8ec4ff";for(const o of t.level.traders)e.fillRect(o.pos.x*n-3,o.pos.z*n-3,6,6);e.fillStyle="#ffcf80";for(const o of t.level.shrines)e.beginPath(),e.arc(o.pos.x*n,o.pos.z*n,2.5,0,7),e.fill();for(const o of t.enemies)o.dead||(e.fillStyle=o.boss?"#ff2020":"rgba(255,80,60,0.9)",e.beginPath(),e.arc(o.pos.x*n,o.pos.z*n,o.boss?4:2.5,0,Math.PI*2),e.fill());e.restore(),e.fillStyle="#9ef",e.beginPath(),e.moveTo(i/2,i/2-6),e.lineTo(i/2-4,i/2+4),e.lineTo(i/2+4,i/2+4),e.fill()}}const Xr=new Map;function xu(s,t,e,i=44){const n=`${s}:${t}x${e}`;if(Xr.has(n))return Xr.get(n);const a=t*i,r=e*i,o=document.createElement("canvas");o.width=a,o.height=r;const l=o.getContext("2d"),h=e>t&&["handgun","shotgun","rifle","magnum","ammo_hg","ammo_sg","ammo_rf","ammo_mg"].includes(s);h&&(l.translate(a,0),l.rotate(Math.PI/2));const c=h?r:a,u=h?a:r;l.lineJoin="round";const f="#2a2c30",d="#6a6e74",g="#6a4426",v=(p,_,y,x,L,A)=>{l.beginPath(),l.roundRect(p,_,y,x,L),l.fillStyle=A,l.fill()};switch(s){case"handgun":v(c*.1,u*.3,c*.75,u*.18,3,f),v(c*.1,u*.3,c*.75,3,1,d),l.fillStyle=f,l.beginPath(),l.moveTo(c*.15,u*.45),l.lineTo(c*.36,u*.45),l.lineTo(c*.3,u*.85),l.lineTo(c*.12,u*.85),l.fill();break;case"magnum":v(c*.3,u*.33,c*.6,u*.12,2,f),v(c*.22,u*.28,c*.22,u*.24,4,"#3a3c40"),l.fillStyle=g,l.beginPath(),l.moveTo(c*.12,u*.45),l.lineTo(c*.3,u*.45),l.lineTo(c*.26,u*.88),l.lineTo(c*.06,u*.84),l.fill();break;case"shotgun":v(c*.32,u*.32,c*.64,u*.12,2,f),v(c*.5,u*.44,c*.2,u*.12,2,g),l.fillStyle=g,l.beginPath(),l.moveTo(c*.04,u*.42),l.lineTo(c*.34,u*.32),l.lineTo(c*.34,u*.5),l.lineTo(c*.06,u*.72),l.fill();break;case"rifle":v(c*.35,u*.38,c*.62,u*.08,2,f),v(c*.25,u*.38,c*.32,u*.16,3,g),v(c*.3,u*.18,c*.25,u*.12,4,f),l.fillStyle=g,l.beginPath(),l.moveTo(c*.03,u*.45),l.lineTo(c*.27,u*.4),l.lineTo(c*.27,u*.56),l.lineTo(c*.05,u*.75),l.fill();break;case"ammo_hg":case"ammo_sg":case"ammo_rf":case"ammo_mg":{const p={ammo_hg:"#8a7a3a",ammo_sg:"#8a2a1a",ammo_rf:"#4a5a3a",ammo_mg:"#3a3a5a"}[s];v(c*.08,u*.15,c*.84,u*.7,4,p),l.fillStyle="#d8c070";for(let _=0;_<4;_++)l.fillRect(c*(.16+_*.18),u*.28,c*.1,u*.44);break}case"herb":case"herb2":case"herbmix":case"shroom":{v(c*.2,u*.62,c*.6,u*.3,4,"#6a4a30");const p=s==="shroom"?null:"#3f8a34";if(p){l.fillStyle=p;for(let _=0;_<(s==="herb"?3:5);_++)l.beginPath(),l.ellipse(c*(.3+_*.1),u*(.42-_%2*.1),c*.1,u*.16,(_-2)*.4,0,7),l.fill()}(s==="shroom"||s==="herbmix")&&(l.fillStyle="#c02a1a",l.beginPath(),l.ellipse(c*.55,u*.36,c*.28,u*.12,0,Math.PI,0),l.fill(),l.fillStyle="#e8d8c0",l.fillRect(c*.5,u*.36,c*.1,u*.26));break}case"spray":v(c*.3,u*.2,c*.4,u*.72,6,"#d8d8d0"),v(c*.3,u*.45,c*.4,u*.12,2,"#2a8a3a"),v(c*.4,u*.08,c*.2,u*.12,2,"#555");break;case"flash":case"frag":{l.fillStyle=s==="flash"?"#c8c8c0":"#4a5a3a",l.beginPath(),l.ellipse(c*.5,u*.58,c*.3,u*.28,0,0,7),l.fill(),v(c*.4,u*.18,c*.2,u*.16,2,"#555"),l.strokeStyle="#999",l.lineWidth=2,l.beginPath(),l.arc(c*.66,u*.24,c*.08,0,7),l.stroke();break}case"egg":l.fillStyle="#efe6d0",l.beginPath(),l.ellipse(c*.5,u*.55,c*.25,u*.32,0,0,7),l.fill();break;default:v(c*.2,u*.2,c*.6,u*.6,6,"#777")}const m=o.toDataURL();return Xr.set(n,m),m}const Ce=44,gx=[[["herb","herb"],"herb2"],[["herb","shroom"],"herbmix"],[["herb2","shroom"],"herbmix"]];class vx{constructor(t){this.game=t,this.root=document.getElementById("case"),this.gridEl=document.getElementById("case-grid"),this.infoEl=document.getElementById("case-info"),this.keyEl=document.getElementById("case-keys"),this.btns=document.getElementById("case-btns"),this.sel=null,this.combineFrom=null,this.drag=null,addEventListener("mousemove",e=>this.onMove(e)),addEventListener("mouseup",e=>this.onUp(e)),addEventListener("keydown",e=>{this.isOpen()&&e.code==="KeyR"&&this.drag&&(this.drag.rot=!this.drag.rot,this.updateGhost(e))})}isOpen(){return!this.root.classList.contains("hidden")}open(){this.root.classList.remove("hidden"),this.sel=null,this.combineFrom=null,this.render()}close(){this.root.classList.add("hidden"),this.drag=null}render(){const t=this.game.inv,e=this.gridEl;e.innerHTML="",e.style.width=`${t.w*Ce}px`,e.style.height=`${t.h*Ce}px`,e.style.backgroundSize=`${Ce}px ${Ce}px`;const i=this.game.weapons.currentItem;for(const o of t.items){const[l,h]=t.dims(o),c=se[o.id],u=document.createElement("div");u.className="case-item"+(o===this.sel?" sel":"")+(o===i?" eq":"")+(this.combineFrom&&o!==this.combineFrom?" combinable":""),u.style.left=`${o.x*Ce}px`,u.style.top=`${o.y*Ce}px`,u.style.width=`${l*Ce-2}px`,u.style.height=`${h*Ce-2}px`,u.style.backgroundImage=`url(${xu(o.id,l,h,Ce)})`;let f="";if(c.stack?f=`${o.count}`:c.type==="weapon"&&(f=`${o.mag}`),f){const d=document.createElement("span");d.className="cnt",d.textContent=f,u.appendChild(d)}if(o===i){const d=document.createElement("span");d.className="eqtag",d.textContent="E",u.appendChild(d)}u.onmousedown=d=>{d.preventDefault(),this.onDown(d,o)},e.appendChild(u)}this.renderInfo();const n=this.game,a=Object.keys(n.keyItems).filter(o=>n.keyItems[o]).map(o=>`<div class="key">◆ ${gl[o].name}</div>`).join("")||'<div class="dim">（无）</div>',r=n.treasures.map(o=>`<div class="tre">✦ ${vn[o].name} <span class="dim">${vn[o].value}</span></div>`).join("")||'<div class="dim">（无）</div>';this.keyEl.innerHTML=`<div class="money">◈ ${n.money.toLocaleString()}</div><h4>关键道具</h4>${a}<h4>宝物</h4>${r}`}renderInfo(){const t=this.sel,e=this.btns;if(e.innerHTML="",!t){this.infoEl.innerHTML='<div class="dim">左键选择物品，拖动来整理（拖动时按 R 旋转）。<br/>Tab / Esc 关闭。</div>';return}const i=se[t.id];let n="";if(i.type==="weapon"){const r=Ji[i.weapon],o=t.upg;n=`<div class="stats">威力 ${r.damage[o.damage]}　弹匣 ${r.mag[o.mag]}<br/>射速 ${r.rate[o.rate]}s　换弹 ${r.reload[o.reload]}s</div>`}this.infoEl.innerHTML=`<div class="name">${i.name}${i.stack?" ×"+t.count:""}</div><div class="desc">${i.desc||""}</div>${n}`;const a=(r,o)=>{const l=document.createElement("button");l.textContent=r,l.onclick=o,e.appendChild(l)};i.type==="weapon"&&a("装备",()=>{this.game.weapons.equip(t),this.render()}),i.type==="heal"&&a("使用",()=>{this.game.useHeal(t),this.sel=null,this.render()}),i.type==="throw"&&a(this.game.grenadeId===t.id?"已设为投掷物":"设为投掷物 (G)",()=>{this.game.grenadeId=t.id,this.render()}),["heal","mix"].includes(i.type)&&["herb","herb2","shroom"].includes(t.id)&&a("组合",()=>{this.combineFrom=t,this.infoEl.innerHTML+='<div class="hint">选择另一个草药进行组合</div>',this.render()}),a("旋转",()=>{const r=!t.rot;this.game.inv.fits(t.id,r,t.x,t.y,t)?(t.rot=r,this.render()):this.flash("空间不足")}),(i.type!=="weapon"||this.game.inv.weapons().length>1)&&a("丢弃",()=>{confirm(`丢弃 ${i.name}？`)&&(this.game.weapons.currentItem===t&&this.game.weapons.equip(this.game.inv.weapons().find(r=>r!==t)),this.game.inv.remove(t),this.sel=null,this.render())})}flash(t){this.infoEl.insertAdjacentHTML("beforeend",`<div class="hint">${t}</div>`)}tryCombine(t,e){const i=[t.id,e.id];for(const[n,a]of gx)if(n[0]===i[0]&&n[1]===i[1]||n[0]===i[1]&&n[1]===i[0]){const r=this.game.inv;r.remove(t),r.remove(e);const o=r.make(a),l=r.findSpot(a);return l&&(Object.assign(o,l),r.items.push(o)),this.sel=o,this.game.audio.pickup(),!0}return!1}onDown(t,e){if(this.combineFrom){const n=this.combineFrom;this.combineFrom=null,e!==n&&!this.tryCombine(n,e)&&this.flash("无法组合"),this.render();return}this.sel=e;const i=this.gridEl.getBoundingClientRect();this.drag={it:e,rot:e.rot,startX:t.clientX,startY:t.clientY,offX:t.clientX-i.left-e.x*Ce,offY:t.clientY-i.top-e.y*Ce,moved:!1},this.render()}onMove(t){!this.drag||!this.isOpen()||(Math.abs(t.clientX-this.drag.startX)+Math.abs(t.clientY-this.drag.startY)>6&&(this.drag.moved=!0),this.drag.moved&&this.updateGhost(t))}cellAt(t){const e=this.gridEl.getBoundingClientRect();return{x:Math.round((t.clientX-e.left-this.drag.offX)/Ce),y:Math.round((t.clientY-e.top-this.drag.offY)/Ce)}}updateGhost(t){let e=document.getElementById("case-ghost");e||(e=document.createElement("div"),e.id="case-ghost",this.gridEl.appendChild(e));const i=se[this.drag.it.id],n=this.drag.rot?i.h:i.w,a=this.drag.rot?i.w:i.h,r=this.cellAt(t),o=this.game.inv.fits(this.drag.it.id,this.drag.rot,r.x,r.y,this.drag.it);e.style.left=`${r.x*Ce}px`,e.style.top=`${r.y*Ce}px`,e.style.width=`${n*Ce-2}px`,e.style.height=`${a*Ce-2}px`,e.className=o?"ok":"bad"}onUp(t){if(!this.drag)return;const e=this.drag;if(this.drag=null,e.moved){const i=this.gridEl.getBoundingClientRect(),n={x:Math.round((t.clientX-i.left-e.offX)/Ce),y:Math.round((t.clientY-i.top-e.offY)/Ce)};this.game.inv.fits(e.it.id,e.rot,n.x,n.y,e.it)&&(e.it.x=n.x,e.it.y=n.y,e.it.rot=e.rot)}this.render()}}const Zn=s=>s[Math.floor(Math.random()*s.length)];class xx{constructor(t){this.game=t,this.root=document.getElementById("shop"),this.body=document.getElementById("shop-body"),this.lineEl=document.getElementById("shop-line"),this.moneyEl=document.getElementById("shop-money"),this.tab="buy",document.querySelectorAll("#shop-tabs button").forEach(e=>{e.onclick=()=>{this.tab=e.dataset.tab,this.render()}}),document.getElementById("shop-close").onclick=()=>this.game.closeShop()}isOpen(){return!this.root.classList.contains("hidden")}open(){this.root.classList.remove("hidden"),this.tab="buy",this.say(Zn(jn.greet)),this.render()}close(){this.root.classList.add("hidden")}say(t){this.lineEl.textContent=`「${t}」`}render(){const t=this.game;this.moneyEl.textContent=`◈ ${t.money.toLocaleString()}`,document.querySelectorAll("#shop-tabs button").forEach(n=>n.classList.toggle("active",n.dataset.tab===this.tab));const e=[],i=(n,a,r,o,l,h,c=!1)=>{e.push({icon:n,name:a,sub:r,price:o,btn:l,fn:h,disabled:c})};if(this.tab==="buy")for(const n of jh[t.chapterNum]||jh[1]){if(ts[n]){const l=ts[n],h=ts[t.inv.caseId].w>=l.w;i(null,l.name,`${l.w} × ${l.h} 格`,l.price,h?"已拥有":"购买",()=>this.buyCase(n),h);continue}const a=se[n],o=a.type==="weapon"&&t.inv.weapons().some(l=>l.id===n);i(n,a.name,a.desc,a.price,o?"已拥有":"购买",()=>this.buy(n),o)}else if(this.tab==="sell"){for(const n of t.inv.items){const a=se[n.id];if(!a.sell||a.type==="weapon"&&t.inv.weapons().length<=1)continue;const r=this.sellValue(n);i(n.id,a.name+(a.stack?" ×"+n.count:""),a.type==="weapon"?"改造越多，售价越高":"",r,"出售",()=>this.sell(n))}t.treasures.forEach((n,a)=>i(null,"✦ "+vn[n].name,"宝物",vn[n].value,"出售",()=>this.sellTreasure(a))),e.length||e.push({empty:"没有可以出售的东西。"})}else if(this.tab==="upgrade")for(const n of t.inv.weapons()){const a=se[n.id],r=Ji[a.weapon];e.push({header:a.name});for(const o of["damage","mag","rate","reload"]){const l=n.upg[o],h=r[o].length-1,c=r[o][l],u=l<h?r[o][l+1]:null,f=l<h?r.costs[o][l]:null,d="■".repeat(l+1)+"□".repeat(h-l);i(null,`${Ev[o]}　${d}`,u!=null?`${c} → ${u}`:`${c}（满级）`,f,u!=null?"改造":"满级",()=>this.upgrade(n,o),u==null)}}this.body.innerHTML="";for(const n of e){if(n.header){const l=document.createElement("div");l.className="shop-h",l.textContent=n.header,this.body.appendChild(l);continue}if(n.empty){const l=document.createElement("div");l.className="dim",l.textContent=n.empty,this.body.appendChild(l);continue}const a=document.createElement("div");a.className="shop-row";const r=n.icon?`<div class="ic" style="background-image:url(${xu(n.icon,Math.min(se[n.icon].w,4),Math.min(se[n.icon].h,2),26)})"></div>`:'<div class="ic"></div>';a.innerHTML=`${r}<div class="nm">${n.name}<div class="sub">${n.sub||""}</div></div><div class="pr">${n.price!=null?"◈ "+n.price.toLocaleString():""}</div>`;const o=document.createElement("button");o.textContent=n.btn,o.disabled=n.disabled,o.onclick=n.fn,a.appendChild(o),this.body.appendChild(a)}}pay(t){return this.game.money<t?(this.say(Zn(jn.poor)),this.game.audio.dryFire(),!1):(this.game.money-=t,this.game.audio.cash(),!0)}buy(t){const e=se[t],i=this.game;if(!i.inv.canAdd(t)){this.say("你的箱子装不下了。先整理一下，或者买个大点的箱子。");return}if(this.pay(e.price)){if(i.inv.add(t,1),e.type==="weapon"){const n=i.inv.items.find(r=>r.id===t),a=Ji[e.weapon].ammo;i.inv.add(a,{ammo_sg:6,ammo_rf:5,ammo_mg:4}[a]||0),i.weapons.equip(n)}this.say(Zn(jn.buy)),this.render()}}buyCase(t){const e=this.game;this.pay(ts[t].price)&&(e.inv.setCase(t),e.inv.repack(),this.say("新箱子，皮子是好皮子。"),this.render())}sellValue(t){const e=se[t.id];if(e.type==="weapon"){const i=t.upg,n=Ji[e.weapon];let a=0;for(const r in i)for(let o=0;o<i[r];o++)a+=n.costs[r][o];return e.sell+Math.floor(a*.5)}return e.sell*(e.stack,1)}sell(t){const e=this.game;confirm(`出售 ${se[t.id].name}？`)&&(e.money+=this.sellValue(t),e.weapons.currentItem===t&&e.weapons.equip(e.inv.weapons().find(i=>i!==t)),e.inv.remove(t),e.audio.cash(),this.say(Zn(jn.sell)),this.render())}sellTreasure(t){const e=this.game;e.money+=vn[e.treasures[t]].value,e.treasures.splice(t,1),e.audio.cash(),this.say(Zn(jn.sell)),this.render()}upgrade(t,e){const i=Ji[se[t.id].weapon],n=i.costs[e][t.upg[e]];this.pay(n)&&(t.upg[e]++,e==="mag"&&(t.mag=i.mag[t.upg.mag]),this.say(Zn(jn.upgrade)),this.render())}}class _x extends hs{constructor(t){super(t,1337),this.chapter=1,this.build()}build(){this.setupSky({bg:1382946,fog:1909291,density:.02}),this.rain=!0;const t=this.rand;this.addGroundPlane(260,this.mats.ground,220),this.grassArea={minX:-82,maxX:82,minZ:-86,maxZ:86},this.points={start:new b(0,0,78),square:new b(0,0,0),shotgun:new b(-30,1.15,18),fuse:new b(34,1,-24),generator:new b(9,0,-66),gate:new b(0,0,-82),exit:new b(0,0,-92),bossSpawn:new b(-20,0,-60)},[[-24,-6,9,8,.1],[22,8,8,9,-.05],[-22,30,10,8,0],[24,34,9,8,.05],[-40,-30,10,9,.2],[-12,-40,8,8,-.1],[20,-46,9,8,0],[-36,52,9,8,-.1],[38,58,8,8,.1],[46,10,8,10,0],[-50,8,9,9,.05]].forEach(([u,f,d,g,v])=>this.addHouse(u,f,d,g,v)),this.addShed(-30,18,7,6,Math.PI/2),this.addBarn(34,-24,12,10);const e=88;for(let u=0;u<Math.PI*2;u+=.045){const f=Math.sin(u)*e,d=Math.cos(u)*e;Math.abs(f)<5||this.addPost(f,d,3.5+t()*1.2,.35)}this.addBox(0,.9,e+1,8,1.8,2.2,this.mats.wood,.2),this.addBarrel(-3,e-1.5,!1),this.addBarrel(3.2,e-1.8,!1),this.buildGate(e),this.buildGenerator(),this.addBonfire(0,0);const i=new F(new It(.18,.22,5,8),this.mats.dark);i.position.y=2.5,this.scene.add(i),[[-5,50,1],[5,30,0],[-5,-22,1],[5,-45,0],[-6,-78,1],[6,-78,0],[28,-20,1],[-26,22,0],[-4,70,1]].forEach(([u,f,d])=>this.addTorch(u,f,2.6,!!d)),this.addWell(12,-14),[[8,16],[-10,12],[14,-8],[-14,-12],[6,-30],[-8,-55],[16,-60],[-18,40],[10,44],[-6,66],[28,-32],[40,-18],[-28,10],[-44,-18],[44,26]].forEach(([u,f])=>{t()<.65?this.addCrateStack(u,f):this.addBarrel(u,f,!1)}),[[-7,-7],[9,5],[-3,-48],[12,-70],[-10,-72],[30,-16],[-16,26],[4,26]].forEach(([u,f])=>this.addBarrel(u,f,!0));for(let u=60;u>-70;u-=22)Math.abs(u)<22||(this.addFence(-8.5,u,10,Math.PI/2),this.addFence(8.5,u+8,10,Math.PI/2));for(let u=0;u<260;u++){const f=t()*Math.PI*2,d=58+t()*75,g=Math.sin(f)*d,v=Math.cos(f)*d;Math.abs(g)<8||this.addTree(g,v,.8+t()*.8,d<e-2)}for(let u=0;u<40;u++){const f=(t()-.5)*150,d=(t()-.5)*150;Math.abs(f)<9||Math.hypot(f,d)<22||Math.hypot(f,d)>84||this.addRock(f,d,.5+t()*1.2)}const n=new he({color:856085,fog:!0}),a=new he({color:856085,fog:!1});for(let u=0;u<18;u++){const f=u/18*Math.PI*2,d=new F(new we(30+t()*30,30+t()*40,5),n);d.position.set(Math.sin(f)*190,0,Math.cos(f)*190),this.scene.add(d)}const r=new Rt;r.position.set(25,0,-175);const o=new F(new Et(18,14,30),a);o.position.y=22,r.add(o);const l=new F(new Et(7,34,7),a);l.position.set(0,32,16),r.add(l);const h=new F(new we(5,14,4),a);h.position.set(0,56,16),r.add(h);const c=new F(new Et(2,3,.2),new he({color:16734752,fog:!1}));c.position.set(0,44,19.6),r.add(c),this.scene.add(r),this.addShrine(-6,74,Math.PI/2,"v_start"),this.addTraderStall(-14,-24,Math.PI/2*.9,"v_trader"),this.addShrine(-12,-30,Math.PI/2,"v_mid"),this.addTreasure(-30,1.2,15.8,"pendant"),this.addTreasure(30.5,.4,-27.5,"pocketwatch"),this.addTreasure(12,.55,-14,"wellring"),this.addTreasure(44,.4,32,"brooch"),this.smokeSources.push({pos:new b(0,2.6,0),big:!0,embers:!0}),this.spawnPoints=[[-45,-12],[45,-2],[-42,40],[42,44],[-30,-55],[30,-58],[-55,25],[55,24],[0,-60],[-20,-70],[22,-72],[-60,-10],[60,-30]].map(([u,f])=>new b(u,0,f)),this.finalize()}splatAt(t,e){const i=.22+.25*Math.sin(t*.13+Math.sin(e*.05)*2.5)*Math.cos(e*.11-t*.04),n=1-Math.min(1,Math.max(0,(Math.abs(t)-3.2)/2.2)),a=1-Math.min(1,Math.max(0,(Math.hypot(t,e)-18.5)/3)),r=1-Math.min(1,Math.max(0,(Math.hypot(t-34,e+24)-7)/3));return Math.max(i,n*(e>-90?1:0),a,r)}noGrass(t,e){return Math.abs(t)<4.6||Math.hypot(t,e)<21||Math.hypot(t,e)>87}buildGate(t){const e=new Rt;e.position.set(0,0,-t);const i=new F(new Et(1.2,7,1.2),this.mats.stone);i.position.set(-5.5,3.5,0);const n=i.clone();n.position.x=5.5;const a=new F(new Et(12.5,.8,1),this.mats.wood);a.position.y=7,[i,n,a].forEach(l=>{l.castShadow=!0,l.receiveShadow=!0,e.add(l),this.rayTargets.push(l)});const r=new Rt;r.userData.dynamic=!0;for(let l=-2;l<=2;l++){const h=new F(new Et(.35,6,.35),this.mats.rust);h.position.set(l*2.2,3,0),h.castShadow=!0,r.add(h),this.rayTargets.push(h)}[1.2,4.6].forEach(l=>{const h=new F(new Et(10,.4,.3),this.mats.rust);h.position.y=l,r.add(h),this.rayTargets.push(h)}),e.add(r);const o=new F(new pe(.4,8,6),new Ct({color:12432284}));o.position.set(0,7.8,.3),e.add(o),this.scene.add(e),this.addPostCollider(-5.5,-t,.9),this.addPostCollider(5.5,-t,.9),this.gate={group:e,doors:r,collider:this.addBoxCollider(-5,5,-t-.5,-t+.5),open:0,opening:!1,apply:l=>{r.position.y=l*6.2}},this.doors.push(this.gate)}buildGenerator(){const t=this.points.generator,e=new Rt;e.position.copy(t);const i=new F(new Et(2.4,1.6,1.4),this.mats.rust);i.position.y=.8;const n=new F(new It(.45,.45,2.2,12),this.mats.red);n.rotation.z=Math.PI/2,n.position.y=1.85;const a=new F(new pe(.15,8,8),new Ct({color:2228224,emissive:16711680,emissiveIntensity:.2}));a.position.set(.9,1.7,.72),a.userData.keepEmissive=!0,[i,n].forEach(o=>{o.castShadow=!0,e.add(o),this.rayTargets.push(o)}),e.add(a),this.scene.add(e),this.generator={group:e,lamp:a},this.addBoxCollider(t.x-1.3,t.x+1.3,t.z-.8,t.z+.8);const r=new F(new It(.05,.05,18,6),this.mats.dark);r.rotation.x=Math.PI/2,r.rotation.z=.5,r.position.set(5,.05,-74),this.scene.add(r)}addShed(t,e,i,n,a){const l=new Rt;l.position.set(t,0,e),l.rotation.y=a;const h=[[0,3.2/2,-n/2,i,3.2,.3],[-i/2,3.2/2,0,.3,3.2,n],[i/2,3.2/2,0,.3,3.2,n]];h.forEach(([d,g,v,m,p,_])=>{const y=new F(new Et(m,p,_),this.mats.wood);y.position.set(d,g,v),y.castShadow=y.receiveShadow=!0,l.add(y),this.rayTargets.push(y)});const c=new F(new Et(i+.8,.25,n+1),this.mats.roof);c.position.y=3.2+.1,c.rotation.x=.12,c.castShadow=!0,l.add(c),this.rayTargets.push(c);const u=new F(new Et(2.2,.1,1),this.mats.wood);u.position.set(0,1,-n/2+.9),l.add(u),this.scene.add(l),l.updateMatrixWorld(!0),h.forEach(([d,,g,v,,m])=>{const p=new b(d,0,g).applyMatrix4(l.matrixWorld);this.addRotatedBoxCollider(p.x,p.z,v,m,a)});const f=new b(0,1.15,-n/2+.9).applyMatrix4(l.matrixWorld);this.points.shotgun.set(f.x,1.15,f.z)}addBarn(t,e,i,n){[[t,e-n/2,i,.4],[t-i/2,e,.4,n],[t+i/2,e,.4,n],[t-i/2+2.5,e+n/2,5,.4],[t+i/2-2.5,e+n/2,5,.4]].forEach(([c,u,f,d])=>this.addBox(c,6/2,u,f,6,d,this.mats.wood));const o=new F(new Et(i/2+1.5,.3,n+1.5),this.mats.roof);o.position.set(t-i/4,6+1.6,e),o.rotation.z=.5,o.castShadow=!0,this.scene.add(o);const l=o.clone();l.position.x=t+i/4,l.rotation.z=-.5,this.scene.add(l),this.rayTargets.push(o,l),[[-3,-2.5],[-3,-1],[3.5,-3]].forEach(([c,u])=>this.addBox(t+c,.6,e+u,1.8,1.2,1.2,this.mats.hay)),this.addBox(t-3,1.8,e-1.8,1.8,1.2,1.2,this.mats.hay,.2,!1),this.points.fuse.set(t+1,1,e-3.2);const h=new F(new Et(2.4,.9,1),this.mats.wood);h.position.set(t+1,.45,e-3.4),h.castShadow=!0,this.scene.add(h),this.addCrate(t+4,e+2),this.addCrate(t-4,e+2.5),this.addFlickerLight(t,4,e,16756832,1.6,14,!1)}collide(t,e){return super.collide(t,e),t}clampBounds(t){const e=Math.hypot(t.x,t.z),i=this.gate.open>.6&&Math.abs(t.x)<4.5?200:this.bounds-9;e>i&&(t.x*=i/e,t.z*=i/e)}}const Ne=(s,t,e)=>new b(s,t,e),yx=50;class Mx{constructor(t){this.game=t,this.num=1,this.title="第一章 · 空洞教区",this.sub="CHAPTER 1 · HOLLOW PARISH"}createLevel(t){return new _x(t)}canSave(){return["explore","fuse","generator","escape"].includes(this.phase)}get mutateChance(){return["explore","ambush"].includes(this.phase)?0:.18}start(t){const e=this.game,i=e.level;this.phase=t.phase||"explore",this.ambushKills=0,this.ambushSpawned=0,this.spawnT=0,this.defendT=0;const n=i.shrines.find(l=>l.id===t.shrineId),a=n?n.pos:i.points.start;e.player.reset(a,Math.PI),e.alertAll=!1,e.flags.shotgun||e.pickups.spawn("item",i.points.shotgun.clone(),{id:"shotgun",flag:"shotgun"});const r={pendant:0,pocketwatch:0,wellring:0,brooch:0};for(const l of i.treasureSpots)!e.flags["t_"+l.id]&&l.id in r&&e.pickups.spawn("treasure",l.pos.clone(),{id:l.id,flag:"t_"+l.id});const o=[["ammo_hg",Ne(2,0,60),10],["herb",Ne(-14,0,22),1],["ammo_hg",Ne(18,0,-2),10],["flash",Ne(-18,0,-18),1],["herb",Ne(28,0,-30),1],["ammo_sg",Ne(-26,0,16),6],["shroom",Ne(-30,0,-36),1],["ammo_hg",Ne(6,0,-58),10],["herb",Ne(-5,0,-62),1],["ammo_sg",Ne(14,0,-64),4],["frag",Ne(-14,0,-66),1],["egg",Ne(26,0,30),1]];for(const[l,h,c]of o)e.pickups.spawn("item",h,{id:l,amount:c});if(e.pickups.spawn("money",Ne(-20,0,46),{amount:800}),e.pickups.spawn("money",Ne(40,0,-10),{amount:1200}),this.phase==="explore")[[-4,4],[5,3],[3,-5],[-6,-3],[0,7],[-3,34],[4,52],[14,-4],[-12,8]].forEach(([l,h])=>e.spawnEnemy("villager",Ne(l,0,h),"tool")),e.spawnEnemy("villager",Ne(10,0,12),"sickle"),this.setObj(),t.fresh?this.intro():e.hud.chapterCard(this.title,this.sub);else if(this.phase==="fuse"){e.flags.fuse||e.pickups.spawn("key",i.points.fuse.clone(),{id:"fuse",flag:"fuse"});for(let l=0;l<3;l++)e.spawnAtEdge("villager");this.setObj()}else if(this.phase==="generator"){for(let l=0;l<4;l++)e.spawnAtEdge("villager");this.setObj()}else this.phase==="escape"&&(i.gate.open=1,i.gate.apply(1),i.gate.collider.active=!1,this.setObj());e.audio.setMood(this.phase==="explore"?"calm":"tension")}setObj(){const t=this.game,e=t.level.points,i={explore:["沿着土路进村，调查失踪的勘测队。",e.square],ambush:["在广场上活下来：击倒被侵蚀的村民",null],fuse:["北门被锁住了。去东边谷仓找发电机保险丝。（广场西侧有提灯商人）",e.fuse],generator:["把保险丝装进北门旁的发电机。",e.generator],defend:["守住发电机，直到闸门马达预热完成。",e.generator],boss:["击倒「典狱者」。",null],escape:["穿过北门，前往山上的修道院。",e.exit]}[this.phase];t.setObjective(i[0],i[1])}intro(){const t=this.game;t.cine.play([{from:[38,16,62],to:[22,10,44],look:[0,1,10],lookTo:[0,1,0],dur:5,text:"深秋，北境山区。一支地质勘测队在名为「空洞教区」的山村失去联络，已经三天了。"},{from:[6,2.2,66],to:[2.5,1.8,72],look:[0,1.4,78],lookTo:[0,1.6,78],dur:4.5,text:"调查局派来的只有一个人。",onStart:()=>{t.player.pos.set(0,0,78),t.player.bodyYaw=Math.PI,t.player.model.rotation.y=0}},{from:[-2,1.8,74],to:[-1,1.7,70],look:[0,1.5,40],lookTo:[0,2,10],dur:4.5,speaker:"黑尔",text:"……没有狗叫，没有炊烟。这村子安静得不正常。"},{from:[10,6,22],to:[6,4,16],look:[0,1.5,0],dur:4.5,text:"广场上的篝火还烧着。火堆边站着的人，一动不动地望着火。"}],()=>{t.hud.chapterCard(this.title,this.sub)})}bossIntro(){const t=this.game,e=this.boss;t.cine.play([{from:[-10,2,-50],to:[-13,1.6,-55],look:[e.pos.x,2,e.pos.z],lookTo:[e.pos.x,2.6,e.pos.z],dur:3.2,text:"树林里传来铁链拖地的声音。",onStart:()=>t.audio.roar()},{from:[e.pos.x+2.5,1.2,e.pos.z+3.5],to:[e.pos.x+1.8,1.5,e.pos.z+2.6],look:[e.pos.x,3,e.pos.z],dur:2.8,text:"「典狱者」—— 村子的刽子手。",fov:40}],()=>{t.hud.boss(1,"THE WARDEN · 典狱者"),t.audio.setMood("boss")})}onEnemyAlert(){this.phase==="explore"&&this.triggerAmbush()}triggerAmbush(){const t=this.game;this.phase="ambush",t.alertAll=!0,t.audio.bell(),t.audio.setMood("combat"),t.toast("远处教堂的钟声响起……他们发现你了！",3.5),this.setObj()}onEnemyKilled(t){if(t.boss){this.onBossKilled();return}this.phase==="ambush"&&this.ambushKills++}onBossKilled(){const t=this.game,e=t.level;this.phase="escape",t.hud.boss(null),t.toast("典狱者倒下了。闸门正在开启！",4),e.gate.opening=!0,t.audio.gate(),t.audio.setMood("calm"),t.alertAll=!1,this.setObj(),t.pickups.spawn("treasure",this.boss.pos.clone().setY(.4),{id:"coins"}),t.pickups.spawn("money",this.boss.pos.clone().add(Ne(1,0,0)),{amount:5e3}),t.flags.ch1boss=!0}interactions(){const t=this.game,e=t.level.points,i=[];return this.phase==="generator"&&t.keyItems.fuse&&i.push({pos:e.generator,r:3,label:"F · 安装保险丝",fn:()=>this.startDefend()}),i}startDefend(){const t=this.game;this.phase="defend",t.keyItems.fuse=!1,this.defendT=yx,t.audio.generator(),t.level.generator.lamp.material.emissiveIntensity=2,t.audio.setMood("combat"),t.toast("发电机启动 —— 闸门马达需要时间预热。守住！",4),t.alertAll=!0,this.setObj()}onPickupKey(t){if(t==="fuse"&&this.phase==="fuse"){this.phase="generator",this.game.toast("拿到保险丝。去北门旁的发电机。",3.5);for(let e=0;e<4;e++)this.game.spawnAtEdge("villager");this.setObj()}}update(t){const e=this.game,i=e.player,n=e.level.points;if(this.phase==="explore")i.pos.distanceTo(n.square)<24&&this.triggerAmbush();else if(this.phase==="ambush"){this.spawnT-=t;const a=12;this.spawnT<=0&&e.aliveCount()<7&&this.ambushSpawned<10&&(this.spawnT=2.2,e.spawnAtEdge("villager"),this.ambushSpawned++),e.hud.objective(`在广场上活下来：击倒被侵蚀的村民（${Math.min(this.ambushKills,a)}/${a}）`),this.ambushKills>=a&&(this.phase="fuse",e.alertAll=!1,e.audio.setMood("tension"),e.toast("北门由发电机驱动，保险丝不见了。",4),e.flags.fuse||e.pickups.spawn("key",n.fuse.clone(),{id:"fuse",flag:"fuse"}),this.setObj())}else this.phase==="fuse"||this.phase==="generator"?(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<4&&(this.spawnT=8,e.spawnAtEdge("villager"))):this.phase==="defend"?(this.defendT-=t,e.hud.timer(Math.max(0,this.defendT)),this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<9&&(this.spawnT=1.7,e.spawnAtEdge("villager",Math.random()<.15?"dynamite":null)),this.defendT<=0&&(this.phase="boss",e.hud.timer(null),this.boss=e.spawnEnemy("warden",n.bossSpawn.clone()),this.boss.alert=!0,this.boss.setState("chase"),this.setObj(),this.bossIntro())):this.phase==="boss"?(this.boss&&!this.boss.dead&&e.hud.boss(this.boss.hp/this.boss.maxHp),this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<3&&(this.spawnT=10,e.spawnAtEdge("villager"))):this.phase==="escape"&&i.pos.z<-91&&e.nextChapter()}}class wx extends hs{constructor(t){super(t,4242),this.chapter=2,this.build()}build(){this.setupSky({bg:1185312,fog:1843241,density:.02,hemiSky:9082544,hemiGround:2760728,hemi:1.3,moon:1.4}),this.rain=!0;const t=this.rand,e=this.mats;this.addGroundPlane(260,e.ground,200,90),this.grassArea={minX:-34,maxX:66,minZ:-54,maxZ:72},this.points={start:new b(0,0,62),gateIn:new b(0,0,36),courtyard:new b(0,0,14),crypt:new b(48,0,2),seal:new b(48,1.1,-1.5),chapelDoor:new b(0,0,-8),altar:new b(0,0,-40),bossSpawn:new b(0,0,-36),rearDoor:new b(0,0,-47),exit:new b(0,0,-72)};const i=new F(new Qe(50,50),e.flag);i.rotation.x=-Math.PI/2,i.position.set(0,.02,15),i.receiveShadow=!0,this.scene.add(i);const n=6,a=1,r=(p,_,y,x)=>{const L=Math.abs(y-p)||a,A=Math.abs(x-_)||a;this.addBox((p+y)/2,n/2,(_+x)/2,L,n,A,e.stone)};r(-25,40,-3.5,40),r(3.5,40,25,40),r(-25,-10,-25,40),r(25,18,25,40),r(25,-10,25,8);const o=new F(new Et(8,1.4,1.4),e.stone);o.position.set(0,n+.4,40),o.castShadow=!0,this.scene.add(o);const l=new F(new bi(.6,.12,6,12),e.metal);l.position.set(0,n+1.6,40),this.scene.add(l);for(let p=-21;p<=21;p+=6)this.addColumn(p,36),this.addColumn(p,-6);for(let p=0;p<=30;p+=6)this.addColumn(-21,p),this.addColumn(21,p);const h=new Rt;h.position.set(0,0,15);const c=new F(new It(3.2,3.4,.9,20),e.stone);c.position.y=.45,c.castShadow=!0,h.add(c);const u=new F(new en(2.9,20),new Ct({color:791576,roughness:.1,metalness:.4}));u.rotation.x=-Math.PI/2,u.position.y=.8,h.add(u);const f=new F(new It(.6,.8,2,8),e.stone);f.position.y=1.5,h.add(f);const d=new F(new we(.8,2.6,8),e.stone);d.position.y=3.8,h.add(d);const g=new F(new pe(.4,8,6),e.stone);g.position.y=5.2,h.add(g);const v=new F(new we(.35,.5,8,1,!0),e.metal);v.position.set(.6,4.2,.4),h.add(v),this.scene.add(h),this.rayTargets.push(c,d),this.circles.push({x:0,z:15,r:3.6}),[[-12,30,1],[12,30,0],[-12,2,0],[12,2,1]].forEach(([p,_,y])=>this.addBrazier(p,_,!!y)),[[-17,22],[16,24],[-8,6],[9,33],[-18,6],[18,10]].forEach(([p,_])=>this.addCrateStack(p,_)),[[-6,26],[7,8],[-15,14],[15,18]].forEach(([p,_])=>this.addBarrel(p,_,!0)),this.buildChapel(),this.buildGraveyard();for(let p=0;p<220;p++){const _=t()*Math.PI*2,y=50+t()*80,x=Math.sin(_)*y,L=Math.cos(_)*y+5;x>-30&&x<64&&L>-52&&L<44||Math.abs(x)<6&&L>40||Math.abs(x)<6&&L<-46||this.addTree(x,L,.8+t()*.9,!1)}for(let p=0;p<60;p++){const _=-36+t()*104,y=t()<.5?70+t()*6:-78-t()*4;Math.abs(_)<5||this.addRock(_,y,1+t()*2)}const m=new he({color:790292,fog:!0});for(let p=0;p<16;p++){const _=p/16*Math.PI*2,y=new F(new we(30+t()*30,40+t()*40,5),m);y.position.set(Math.sin(_)*190,0,Math.cos(_)*190),this.scene.add(y)}[[-4,52,1],[4,46,0],[-4,66,0]].forEach(([p,_,y])=>this.addTorch(p,_,2.6,!!y)),this.addShrine(-6,58,Math.PI/2,"a_start"),this.addTraderStall(7,54,-Math.PI/2,"a_trader"),this.addShrine(18,-4,-Math.PI/2,"a_mid"),this.addTreasure(-20.5,.4,30,"chalice"),this.addTreasure(56,.5,26,"rosary"),this.addTreasure(0,1,-43,"reliquary"),[[-12,30],[12,30],[-12,2],[12,2]].forEach(([p,_])=>this.smokeSources.push({pos:new b(p,2.2,_),embers:!0})),this.spawnPoints=[[-20,34],[20,34],[-20,-2],[20,-2],[0,38],[22,13],[-22,15]].map(([p,_])=>new b(p,0,_)),this.graveSpawns=[[40,30],[58,28],[36,-6],[58,-6],[46,14]].map(([p,_])=>new b(p,0,_)),this.chapelSpawns=[[-11,-14],[11,-14],[-11,-40],[11,-40]].map(([p,_])=>new b(p,0,_)),this.finalize()}splatAt(t,e){const i=.2+.25*Math.sin(t*.12+Math.sin(e*.06)*2)*Math.cos(e*.1-t*.05),n=(e>38?1:0)*(1-Math.min(1,Math.max(0,(Math.abs(t)-2.2)/2))),a=(t>25&&t<62?1:0)*(1-Math.min(1,Math.max(0,(Math.abs(e-13)-1.2)/1.5))),r=(e<-46?1:0)*(1-Math.min(1,Math.max(0,(Math.abs(t)-2)/2)));return Math.max(i,n,a*.9,r)}noGrass(t,e){return t>-26&&t<26&&e>-47&&e<41||e>38&&Math.abs(t)<3.5||t>25&&t<62&&Math.abs(e-13)<2.5||e<-46&&Math.abs(t)<3.5}addColumn(t,e){const i=new F(new It(.42,.5,5,10),this.mats.stone);i.position.set(t,2.5,e),i.castShadow=i.receiveShadow=!0;const n=new F(new Et(1.2,.4,1.2),this.mats.stone);n.position.set(t,5.2,e),n.castShadow=!0,this.scene.add(i,n),this.rayTargets.push(i),this.circles.push({x:t,z:e,r:.6})}addBrazier(t,e,i=!0){const n=new F(new It(.55,.3,.6,8),this.mats.metal);n.position.set(t,1.3,e);const a=new F(new It(.08,.12,1.1,6),this.mats.metal);a.position.set(t,.55,e),this.scene.add(n,a),this.rayTargets.push(n);const r=new he({color:16744496,transparent:!0,blending:Je,depthWrite:!1});for(let o=0;o<3;o++){const l=new F(new we(.22,.8,6),r);l.position.set(t+(o-1)*.15,1.9,e),this.scene.add(l),this.flames.push(l)}i&&this.addFlickerLight(t,2.4,e,16747066,2.6,16,!1),this.circles.push({x:t,z:e,r:.6})}buildChapel(){const t=this.mats,e=11,i=(d,g,v,m)=>{const p=Math.abs(v-d)||1.2,_=Math.abs(m-g)||1.2;this.addBox((d+v)/2,e/2,(g+m)/2,p,e,_,t.stone)};i(-14,-10,-3,-10),i(3,-10,14,-10),i(-14,-46,-3,-46),i(3,-46,14,-46),i(-14,-46,-14,-10),i(14,-46,14,-10),this.addBox(-19.5,3,-10,11,6,1,t.stone),this.addBox(19.5,3,-10,11,6,1,t.stone);const n=new F(new Et(30,6,1.4),t.stone);n.position.set(0,e+3,-10),n.castShadow=!0,this.scene.add(n);const a=new F(new Et(6,26,6),t.stone);a.position.set(0,13,-49.5),a.castShadow=!0,this.scene.add(a),this.addBoxCollider(-3,3,-52.5,-46.6);const r=new F(new we(4.4,10,4),t.roof);r.position.set(0,31,-49.5),r.rotation.y=Math.PI/4,this.scene.add(r);const o=new F(new Et(17,.4,38),t.roof);o.position.set(-7,e+3.5,-28),o.rotation.z=.45,o.castShadow=!0;const l=o.clone();l.position.x=7,l.rotation.z=-.45,this.scene.add(o,l);for(let d=-16;d>=-40;d-=8)for(const g of[-13.35,13.35]){const v=new F(new Et(.1,4,1.6),t.glass);v.position.set(g,6.5,d),this.scene.add(v)}const h=new F(new en(2.2,16),new he({color:10103595}));h.position.set(0,8.5,-45.3),this.scene.add(h);for(let d=-16;d>=-40;d-=8)for(const g of[-7,7]){const v=new F(new It(.7,.8,e,10),t.stone);v.position.set(g,e/2,d),v.castShadow=!0,this.scene.add(v),this.rayTargets.push(v),this.circles.push({x:g,z:d,r:.95})}for(let d=-16;d>=-32;d-=4)for(const g of[-10.5,10.5])this.addBox(g,.45,d,4,.9,.8,t.wood);this.addBox(0,.6,-42.5,5,1.2,1.6,t.stone);const c=new F(new Et(5.1,.05,1.7),t.cloth);c.position.set(0,1.23,-42.5),this.scene.add(c);for(let d=-2;d<=2;d++){const g=new F(new It(.05,.05,.4,6),t.candle);g.position.set(d*.9,1.45,-42.2),this.scene.add(g)}[[-8,-18],[8,-30],[0,-41]].forEach(([d,g])=>this.addFlickerLight(d,5,g,16756848,4,24,!1)),this.addFlickerLight(0,9,-26,16752736,3,30,!0);const u=new F(new Qe(28,36),t.flag);u.rotation.x=-Math.PI/2,u.position.set(0,.03,-28),u.receiveShadow=!0,this.scene.add(u);const f=new F(new Qe(3,30),t.cloth);f.rotation.x=-Math.PI/2,f.position.set(0,.04,-27),this.scene.add(f),this.chapelDoor=this.makeDoor(0,-10,6,7),this.rearDoor=this.makeDoor(0,-46,6,7)}makeDoor(t,e,i,n){const a=new Rt;a.position.set(t,0,e),a.userData.dynamic=!0;const r=new F(new Et(i/2,n,.35),this.mats.wood);r.position.set(-i/4,n/2,0),r.castShadow=!0;const o=r.clone();o.position.x=i/4;const l=new Rt;l.position.x=-i/2,r.position.x=i/4,l.add(r);const h=new Rt;h.position.x=i/2,o.position.x=-i/4,h.add(o);for(const u of[r,o]){for(const f of[1.5,4.5]){const d=new F(new Et(i/2,.15,.4),this.mats.metal);d.position.y=f-n/2,u.add(d)}this.rayTargets.push(u)}a.add(l,h),this.scene.add(a);const c={group:a,collider:this.addBoxCollider(t-i/2,t+i/2,e-.4,e+.4),open:0,opening:!1,speed:.8,apply:u=>{l.rotation.y=-u*1.6,h.rotation.y=u*1.6}};return this.doors.push(c),c}buildGraveyard(){const t=this.mats,e=(h,c,u,f)=>{const d=Math.abs(u-h)||.5,g=Math.abs(f-c)||.5;this.addBox((h+u)/2,.6,(c+f)/2,d,1.2,g,t.stone)};e(62,-12,62,36),e(26,-12,62,-12),e(26,36,62,36);for(let h=32;h<=58;h+=4)for(let c=-6;c<=32;c+=5){if(Math.abs(c-2)<5&&h>42&&h<55||Math.abs(c-13)<3||this.rand()<.3)continue;const u=new F(new Et(.8,1+this.rand()*.5,.2),t.stone);if(u.position.set(h+(this.rand()-.5),.5,c),u.rotation.set((this.rand()-.5)*.2,(this.rand()-.5)*.3,(this.rand()-.5)*.2),u.castShadow=!0,this.scene.add(u),this.rayTargets.push(u),this.circles.push({x:u.position.x,z:c,r:.45}),this.rand()<.3){const f=new F(new Et(.9,.25,1.8),t.dirt);f.position.set(u.position.x,.12,c+1.1),this.scene.add(f)}}[[30,28],[60,6],[34,-9]].forEach(([h,c])=>this.addTree(h,c,1.2,!0));const i=48,n=2,a=4.5;this.addBox(i,a/2,n-5,10,a,.8,t.stone),this.addBox(i,a/2,n+5,10,a,.8,t.stone),this.addBox(i+5,a/2,n,.8,a,10,t.stone),this.addBox(i-5,a/2,n-3.4,.8,a,3.2,t.stone),this.addBox(i-5,a/2,n+3.4,.8,a,3.2,t.stone);const r=new F(new Et(11,.6,11),t.stone);r.position.set(i,a+.3,n),r.castShadow=!0,this.scene.add(r);const o=new F(new we(7,2,4),t.stone);o.position.set(i,a+1.6,n),o.rotation.y=Math.PI/4,this.scene.add(o);const l=this.addBox(i,.5,n-3.5,1,1,1,t.stone);l.position.z=n-3.5,this.points.seal.set(i,1.2,n-3.5),this.addBox(i+2,.5,n+2,2.4,1,1.1,t.stone),this.addBox(i-1.5,.5,n+2.8,2.4,1,1.1,t.stone),this.addFlickerLight(i,3,n,8429823,1.2,10,!1),this.addTorch(i-6.5,n-2.2,2.6,!0),this.addTorch(i-6.5,n+2.2,2.6,!1);for(let h=0;h<3;h++)this.addCrate(56-h*1.1,30)}clampBounds(t){const e=this.rearDoor&&this.rearDoor.open>.6;t.x=Math.max(-34,Math.min(66,t.x)),t.z=Math.min(70,t.z);const i=e&&Math.abs(t.x)<6?-80:-48;t.z<i&&(t.z=i)}isIndoors(t){return t.x>-14&&t.x<14&&t.z<-10&&t.z>-46}}const rc=new b;class Sx{constructor(t,e){this.game=t,this.boss=!0,this.type="bellwether",this.pos=e.clone(),this.vel=new b,this.yaw=0,this.radius=1.6,this.maxHp=160*t.difficulty.hpMult,this.hp=this.maxHp,this.state="idle",this.stateT=0,this.dead=!1,this.removeT=0,this.alert=!0,this.hitFlash=0,this.attackCd=2,this.summonCd=14,this.spikeCd=8,this.phase2=!1,this.headless=!1,this.hitboxes=[],this.telegraphs=[],this.build()}build(){const t=new Rt,e=Se(2762274),i=Se(10127992),n=new Ct({color:8018474,metalness:.85,roughness:.35}),a=(m,p)=>(m.userData.owner=this,m.userData.zone=p,this.hitboxes.push(m),m);this.mats=[e,i,n];const r=new F(new It(.8,1.6,3.2,10),e);r.position.y=1.6,r.castShadow=!0,t.add(a(r,"body")),this.bell=new Rt,this.bell.position.y=3.2,t.add(this.bell);const o=new F(new It(.75,1.35,2.2,14,1,!0),n);o.material.side=Ae,o.position.y=1.1,o.castShadow=!0,this.bell.add(a(o,"armor"));const l=new F(new pe(.78,12,6,0,Math.PI*2,0,Math.PI/2),n);l.position.y=2.2,this.bell.add(a(l,"armor"));const h=new Ct({color:16765088,emissive:16726544,emissiveIntensity:1.4,roughness:.3});this.heart=new F(new pe(.42,14,10),h),this.heart.position.set(0,.95,.35),this.heart.userData.keepEmissive=!0,this.bell.add(a(this.heart,"core")),this.heartLight=new Hs(16732192,2.5,10,1.6),this.heartLight.position.set(0,1,1),this.bell.add(this.heartLight),this.shutters=[];for(const m of[-1,1]){const p=new Rt;p.position.set(m*.55,1,.95);const _=new F(new Et(.6,1.4,.08),n);_.position.x=-m*.3,p.add(a(_,"armor")),this.bell.add(p),this.shutters.push({pivot:p,side:m})}const c=new F(new It(.15,.2,.6,8),i);c.position.y=2.9,this.bell.add(c),this.head=new Rt,this.head.position.y=3.35,this.bell.add(this.head);const u=Qt(.5,.62,.5,i);this.head.add(a(u,"head"));const f=Qt(.64,.7,.62,e);f.position.set(0,.08,-.06),this.head.add(f);const d=new he({color:16756800});[-.11,.11].forEach(m=>{const p=new F(new Et(.08,.04,.02),d);p.position.set(m,.05,.26),this.head.add(p)});const g=Qt(.2,.06,.02,Se(1048576));g.position.set(0,-.15,.26),this.head.add(g),this.arms=[];const v=new Ct({color:12363918,roughness:.6,emissive:2099716});for(const m of[-1,1]){const p=new Rt;p.position.set(m*1.1,2.2,0),this.bell.add(p);const _=[];let y=p;for(let x=0;x<12;x++){const L=new Rt;L.position.y=x===0?0:-.42;const A=new F(new Et(.22-x*.012,.44,.12),v);A.position.y=-.21,A.castShadow=!0,L.add(A),x>6&&a(A,"body"),y.add(L),y=L,_.push(L)}this.arms.push({root:p,segs:_,side:m})}t.position.copy(this.pos),this.model=t,this.game.level.scene.add(t),this.heartOpen=1}setState(t){this.state=t,this.stateT=0}takeHit(t,e,i){if(this.dead)return!1;const n=this.game;let a=.2;return e==="core"?a=this.heartOpen>.5?3:0:e==="head"?a=.7:e==="armor"&&(a=0,n.effects.sparks(this.heart.getWorldPosition(rc).add(new b((Math.random()-.5)*1.5,Math.random()-.5,1))),n.audio.bellHit()),a===0?!1:(this.hp-=t*a,this.hitFlash=.12,e==="core"&&t*a>=6&&this.state!=="stagger"&&(this.setState("stagger"),n.audio.roar()),!this.phase2&&this.hp<this.maxHp*.5&&(this.phase2=!0,n.toast("钟鸣者的钟壳裂开了！",2.5),n.audio.bell(),this.summonCd=2),this.hp<=0?(this.die(),!0):!1)}knock(t,e){return this.takeHit(e,"body",t)}stunFlash(){this.dead||(this.setState("stagger"),this.heartOpen=1)}die(){this.dead=!0,this.setState("dead"),this.clearTelegraphs(),this.game.audio.roar(),this.game.audio.bell()}clearTelegraphs(){for(const t of this.telegraphs)this.game.level.scene.remove(t.mesh);this.telegraphs=[]}spawnSpikes(t){const e=this.game.player.pos;for(let i=0;i<t;i++){const n=i===0?e.clone():e.clone().add(new b((Math.random()-.5)*9,0,(Math.random()-.5)*9)),a=new F(new tr(1,1.25,24),new he({color:16722448,transparent:!0,opacity:.7,side:Ae,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(n.x,.06,n.z),this.game.level.scene.add(a),this.telegraphs.push({mesh:a,pos:n,t:0,fire:1.1+i*.12,done:!1})}}update(t){const e=this.game,i=e.player;if(this.stateT+=t,this.hitFlash>0){this.hitFlash-=t;const u=this.hitFlash>0;this.mats[0].emissive.setHex(u?4456448:0),this.mats[1].emissive.setHex(u?4456448:0)}for(let u=this.telegraphs.length-1;u>=0;u--){const f=this.telegraphs[u];f.t+=t,f.mesh.material.opacity=.4+.4*Math.sin(f.t*20),!f.done&&f.t>f.fire&&(f.done=!0,e.effects.burst(f.pos.clone().setY(.2),14207152,18,7,.6,12,2),e.effects.spike(f.pos),e.audio.squelch(),i.pos.distanceTo(f.pos)<1.3&&i.damage(26,this)),f.t>f.fire+.6&&(e.level.scene.remove(f.mesh),this.telegraphs.splice(u,1))}if(this.dead){this.removeT+=t;const u=Math.min(1,this.stateT/2.5);this.model.rotation.x=-u*.4,this.model.position.y=-u*1.5,this.bell.rotation.z=Math.sin(this.stateT*8)*.1*(1-u),this.heartLight.intensity=2.5*(1-u);return}const n=rc.set(i.pos.x-this.pos.x,0,i.pos.z-this.pos.z),a=n.length(),r=Math.atan2(n.x,n.z);let o=0;const l=this.state;this.attackCd-=t,this.summonCd-=t,this.spikeCd-=t;let h=l==="sweep"&&this.stateT>.5||l==="stagger"||l==="summon"||this.phase2&&Math.sin(performance.now()*.0012)>.2?1:0;l==="intro"&&(h=0),this.heartOpen+=(h-this.heartOpen)*Math.min(1,t*4);for(const u of this.shutters)u.pivot.rotation.y=u.side*this.heartOpen*1.4;if(this.heartLight.intensity=.6+this.heartOpen*2.2,l==="idle"||l==="stalk")o=a>5?this.phase2?2:1.5:0,this.attackCd<=0&&a<7.5?(this.setState("sweep"),e.startQTE("下蹲闪避！",.8,()=>i.dodge(Math.random()<.5?-1:1),null,this)):this.spikeCd<=0?this.setState("spikes"):this.summonCd<=0?this.setState("summon"):this.state==="idle"&&this.setState("stalk");else if(l==="sweep"){if(this.stateT>.9&&!this.swept){this.swept=!0,e.audio.whoosh();const u=new b(Math.sin(this.yaw),0,Math.cos(this.yaw));a<8&&u.dot(n.clone().normalize())>-.1&&i.damage(34,this)}this.stateT>1.8&&(this.swept=!1,this.attackCd=this.phase2?2.2:3.2,this.setState("stalk"))}else l==="spikes"?(this.stateT>.5&&!this.spiked&&(this.spiked=!0,this.spawnSpikes(this.phase2?6:3),e.audio.bell()),this.stateT>1.6&&(this.spiked=!1,this.spikeCd=this.phase2?6:9,this.setState("stalk"))):l==="summon"?(this.stateT>.8&&!this.summoned&&(this.summoned=!0,e.chapter.summonFollowers(this.phase2?3:2),e.audio.bell()),this.stateT>2.4&&(this.summoned=!1,this.summonCd=this.phase2?18:24,this.setState("stalk"))):l==="stagger"?this.stateT>3&&(this.setState("stalk"),this.attackCd=1.5):l==="intro"&&this.stateT>3&&this.setState("stalk");if(l!=="stagger"&&l!=="intro"){const u=Math.atan2(Math.sin(r-this.yaw),Math.cos(r-this.yaw));this.yaw+=u*Math.min(1,t*1.8)}const c=new b(Math.sin(this.yaw),0,Math.cos(this.yaw));if(this.vel.lerp(c.multiplyScalar(o),Math.min(1,t*3)),this.pos.addScaledVector(this.vel,t),e.level.collide(this.pos,this.radius),a<this.radius+i.radius&&a>1e-4){const u=this.radius+i.radius-a;i.pos.x+=n.x/a*u,i.pos.z+=n.z/a*u}this.animate(t),this.model.position.copy(this.pos),this.model.rotation.y=this.yaw}animate(t){const e=this.state,i=this.stateT,n=performance.now()*.001;this.bell.rotation.x=e==="stagger"?-.25+Math.sin(i*6)*.05:Math.sin(n*1.3)*.04,this.bell.rotation.z=Math.sin(n*.9)*.05,this.head.rotation.x=e==="stagger"?.4:Math.sin(n)*.1;for(const a of this.arms)a.segs.forEach((r,o)=>{let l=Math.sin(n*2+o*.4+a.side)*.12,h=a.side*(.08+Math.sin(n*1.5+o*.5)*.06);if(e==="sweep")if(i<.9)l=-.18*Math.min(1,i/.9)*(o<3?3:1),h=a.side*.3;else{const c=Math.min(1,(i-.9)/.25);l=.28*c,h=-a.side*.35*c}else e==="spikes"?(l=.25,h=a.side*.05):e==="summon"&&(l=-.15,h=a.side*.25);r.rotation.x+=(l-r.rotation.x)*Math.min(1,t*10),r.rotation.z+=(h-r.rotation.z)*Math.min(1,t*10)})}dispose(){this.clearTelegraphs(),this.game.level.scene.remove(this.model)}}const Re=(s,t,e)=>new b(s,t,e);class bx{constructor(t){this.game=t,this.num=2,this.title="第二章 · 低钟修道院",this.sub="CHAPTER 2 · ABBEY OF LOW BELLS"}createLevel(t){return new wx(t)}canSave(){return["arrive","crypt","chapel","finale"].includes(this.phase)}get mutateChance(){return this.phase==="arrive"?0:.3}start(t){const e=this.game,i=e.level;this.phase=t.phase||"arrive",this.kills=0,this.spawned=0,this.spawnT=0;const n=i.shrines.find(r=>r.id===t.shrineId);e.player.reset(n?n.pos:i.points.start,Math.PI),e.alertAll=!1;for(const r of i.treasureSpots)e.flags["t_"+r.id]||e.pickups.spawn("treasure",r.pos.clone(),{id:r.id,flag:"t_"+r.id});const a=[["ammo_hg",Re(-3,0,48),12],["herb",Re(-18,0,30),1],["ammo_sg",Re(18,0,28),6],["ammo_rf",Re(-18,0,4),5],["shroom",Re(20,0,4),1],["flash",Re(52,0,30),1],["ammo_hg",Re(36,0,20),12],["herb",Re(58,0,-8),1],["ammo_mg",Re(44,0,8),4],["frag",Re(-10,0,-40),1],["ammo_sg",Re(10,0,-40),6],["herb",Re(-10,0,-20),1]];for(const[r,o,l]of a)e.pickups.spawn("item",o,{id:r,amount:l});if(e.pickups.spawn("money",Re(-22,0,20),{amount:1500}),e.pickups.spawn("money",Re(40,0,-8),{amount:2e3}),this.phase==="arrive")[[-8,24],[8,20],[0,28],[-14,10],[14,12],[6,4]].forEach(([r,o],l)=>e.spawnEnemy("cultist",Re(r,0,o),l%3===0?"shield":"flail")),e.spawnEnemy("cultist",Re(-18,0,30),"crossbow"),e.spawnEnemy("cultist",Re(18,0,32),"crossbow"),this.intro(t.fresh);else if(this.phase==="crypt"){e.flags.seal||e.pickups.spawn("key",i.points.seal.clone(),{id:"seal",flag:"seal"});for(let r=0;r<3;r++)e.spawnEnemy("cultist",i.graveSpawns[r].clone())}else if(this.phase==="chapel")for(let r=0;r<3;r++)e.spawnEnemy("cultist",i.spawnPoints[r].clone());else this.phase==="finale"&&(i.chapelDoor.open=1,i.chapelDoor.apply(1),i.chapelDoor.collider.active=!1,i.rearDoor.open=1,i.rearDoor.apply(1),i.rearDoor.collider.active=!1);this.phase!=="arrive"&&e.hud.chapterCard(this.title,this.sub),this.setObj(),e.audio.setMood(this.phase==="finale"?"calm":"tension")}setObj(){const t=this.game,e=t.level.points,i={arrive:["进入修道院的回廊庭院。（门口有提灯商人和灯龛）",e.gateIn],courtyard:["肃清庭院里的低钟会信徒",null],crypt:["礼拜堂的门被封住了。去东侧墓园的地下墓室找「钟楼印章」。",e.crypt],chapel:["用钟楼印章打开礼拜堂大门。",e.chapelDoor],boss:["击败「钟鸣者」—— 只有打开的钟壳里露出的心脏才是弱点。",null],finale:["从礼拜堂后门离开，沿山路逃离。",e.exit]}[this.phase];t.setObjective(i[0],i[1])}intro(t){const e=this.game,i=[{from:[0,25,110],to:[0,16,80],look:[0,6,0],dur:4.5,text:"翻过山脊，钟声的来源出现在雨幕里 —— 低钟修道院。"},{from:[8,3,48],to:[4,2.2,44],look:[0,2,20],lookTo:[0,3,10],dur:4,speaker:"黑尔",text:"勘测队的车辙一直延伸到这里。他们进去了……然后呢？"}];if(!t){e.hud.chapterCard(this.title,this.sub);return}e.cine.play(i,()=>e.hud.chapterCard(this.title,this.sub))}bossIntro(){const t=this.game;t.cine.play([{from:[0,2,-14],to:[0,3,-20],look:[0,4,-36],lookTo:[0,6,-36],dur:3.5,text:"礼拜堂深处，有什么东西随着钟声一起呼吸。",onStart:()=>t.audio.bell()},{from:[3,3,-30],to:[2,5,-31],look:[0,6,-36],lookTo:[0,7.5,-36],dur:3.5,text:"「钟鸣者」—— 修道院长与寄生体的结合。",fov:40,onStart:()=>t.audio.roar()},{from:[0,2,-14],to:[0,2,-14],look:[0,5,-36],dur:1.6,speaker:"黑尔",text:"钟壳里有光……那就是它的心脏。"}],()=>{t.hud.boss(1,"THE BELLWETHER · 钟鸣者"),t.audio.setMood("boss"),this.boss.setState("stalk")})}ending(){const t=this.game;t.audio.setMood("safe"),t.cine.play([{from:[0,3,-60],to:[0,6,-80],look:[0,1.5,-72],lookTo:[0,4,-110],dur:5,text:"雨停了。山路尽头，天边泛起了灰白。"},{from:[-3,1.8,-70],to:[-2,1.7,-74],look:[0,1.6,-78],dur:4.5,speaker:"黑尔",text:"勘测队没能等到我。但钟声，终于停了。"},{from:[20,30,-40],to:[40,50,-10],look:[0,0,-30],dur:5,text:"—— 空洞教区事件调查报告，第一卷，完。"}],()=>t.victory())}summonFollowers(t){const e=this.game,i=e.level;for(let n=0;n<t;n++){const a=i.chapelSpawns[Math.floor(Math.random()*i.chapelSpawns.length)],r=e.spawnEnemy("cultist",a.clone().add(Re((Math.random()-.5)*2,0,(Math.random()-.5)*2)),Math.random()<.3?"crossbow":"flail");r.alert=!0,r.setState("chase")}}onEnemyAlert(){this.phase==="arrive"&&this.startCourtyard()}startCourtyard(){const t=this.game;this.phase="courtyard",t.alertAll=!0,t.audio.bell(),t.audio.setMood("combat"),t.toast("铜铃声四起 —— 低钟会发现了你！",3),this.setObj()}onEnemyKilled(t){if(t===this.boss){this.onBossKilled();return}this.phase==="courtyard"&&this.kills++}onPickupKey(t){const e=this.game,i=e.level;t==="seal"&&(this.phase="chapel",e.toast("拿到钟楼印章……身后的墓穴传来了动静！",3.5),e.audio.setMood("combat"),i.graveSpawns.forEach((n,a)=>{const r=e.spawnEnemy(a<3?"mutant":"cultist",n.clone());r.alert=!0,r.setState(a<3?"rise":"chase")}),this.setObj())}interactions(){const t=this.game,e=t.level.points,i=[];return this.phase==="chapel"&&t.keyItems.seal&&i.push({pos:e.chapelDoor.clone().setZ(-7.5),r:3,label:"F · 使用钟楼印章",fn:()=>this.openChapel()}),this.phase==="finale_door"&&i.push({pos:e.rearDoor.clone().setZ(-44),r:3,label:"F · 打开后门",fn:()=>this.openRear()}),i}openChapel(){const t=this.game,e=t.level;t.keyItems.seal=!1,e.chapelDoor.opening=!0,t.audio.door(),this.phase="boss",t.alertAll=!1;for(const i of t.enemies)!i.dead&&i.type!=="bellwether"&&(i.hp=0,i.die(null,!1));this.boss=new Sx(t,e.points.bossSpawn.clone()),this.boss.setState("intro"),this.boss.yaw=0,t.enemies.push(this.boss),this.lockIn=!0,this.setObj(),setTimeout(()=>this.bossIntro(),900)}onBossKilled(){const t=this.game;t.hud.boss(null),t.audio.setMood("calm"),t.toast("钟鸣者沉入了地面。后门的锁链断开了。",4),this.phase="finale_door",t.pickups.spawn("money",this.boss.pos.clone().setY(.4).add(Re(0,0,3)),{amount:1e4});for(const e of t.enemies)!e.dead&&e!==this.boss&&e.die(null,!1);t.setObjective("打开礼拜堂后门。",t.level.points.rearDoor)}openRear(){const t=this.game;t.level.rearDoor.opening=!0,t.audio.door(),this.phase="finale",this.setObj()}update(t){const e=this.game,i=e.player;e.level.points;const n=e.level;if(this.phase==="arrive")i.pos.z<38&&Math.abs(i.pos.x)<24&&this.startCourtyard();else if(this.phase==="courtyard"){if(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<7&&this.spawned<9){this.spawnT=2.6,this.spawned++;const r=Math.random();e.spawnAtEdge(r<.5?"cultist":"villager",r<.2?"shield":r<.35?"crossbow":r>.85?"dynamite":null)}e.hud.objective(`肃清庭院里的低钟会信徒（${Math.min(this.kills,14)}/14）`),this.kills>=14&&(this.phase="crypt",e.alertAll=!1,e.audio.setMood("tension"),e.toast("礼拜堂大门上刻着三口钟的凹槽……需要一枚印章。",4),e.flags.seal||e.pickups.spawn("key",n.points.seal.clone(),{id:"seal",flag:"seal"}),this.setObj())}else this.phase==="crypt"||this.phase==="chapel"?(this.spawnT-=t,this.spawnT<=0&&e.aliveCount()<4&&(this.spawnT=9,e.spawnAtEdge(Math.random()<.6?"cultist":"villager"))):this.phase==="boss"?(this.boss&&!this.boss.dead&&e.hud.boss(this.boss.hp/this.boss.maxHp),this.lockIn&&i.pos.z<-14&&n.chapelDoor.open>=1&&(this.lockIn=!1,n.chapelDoor.opening=!1,n.chapelDoor.open=0,n.chapelDoor.apply(0),n.chapelDoor.collider.active=!0,e.audio.door())):this.phase==="finale"&&i.pos.z<-70&&!this.ended&&(this.ended=!0,this.ending())}}const oc="hollow-parish-settings-v2",lc="hollow-parish-save-v2",dn=s=>`hollow-parish-slot-${s}`,qr="hollow-parish-last-slot",hc=["auto",1,2,3],cc={sens:1,volume:.7,music:.5,invertY:!1,quality:"high",difficulty:"normal",autoQuality:!0,showFps:!1},Ke={get(s){try{return localStorage.getItem(s)}catch{return null}},set(s,t){try{return localStorage.setItem(s,t),!0}catch{return!1}},del(s){try{localStorage.removeItem(s)}catch{}}},Ts={load(){try{return{...cc,...JSON.parse(Ke.get(oc)||"{}")}}catch{return{...cc}}},save(s){Ke.set(oc,JSON.stringify(s))}};function uc(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619)>>>0;return t.toString(36)}const Ex=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))),Tx=s=>new TextDecoder().decode(Uint8Array.from(atob(s),t=>t.charCodeAt(0))),xe={migrate(){const s=Ke.get(lc);s&&!Ke.get(dn("auto"))&&Ke.set(dn("auto"),s),s&&Ke.del(lc)},load(s){try{return JSON.parse(Ke.get(dn(s)))}catch{return null}},save(s,t){t.savedAt=Date.now(),t.slot=s;const e=Ke.set(dn(s),JSON.stringify(t));return e&&Ke.set(qr,String(s)),e},update(s,t){return Ke.set(dn(s),JSON.stringify(t))},clear(s){Ke.del(dn(s))},list(){return hc.map(s=>({id:s,data:this.load(s)}))},any(){return hc.some(s=>!!Ke.get(dn(s)))},setLast(s){Ke.set(qr,String(s))},last(){const s=Ke.get(qr);return s?s==="auto"?"auto":Number(s):null},latest(){let s=null;for(const{id:t,data:e}of this.list())e&&(!s||(e.savedAt||0)>(s.data.savedAt||0))&&(s={id:t,data:e});return s},exportCode(s){const t=JSON.stringify(s);return`HP2.${uc(t)}.${Ex(t)}`},importCode(s){const t=String(s||"").trim().replace(/\s+/g,""),e=/^HP2\.([0-9a-z]+)\.([A-Za-z0-9+/=]+)$/.exec(t);if(!e)throw new Error("存档码格式不对");let i;try{i=Tx(e[2])}catch{throw new Error("存档码已损坏")}if(uc(i)!==e[1])throw new Error("存档码校验失败（可能复制不完整）");const n=JSON.parse(i);if(!n||!n.chapter||!n.inv)throw new Error("不是有效的存档");return n}},Ax="modulepreload",Cx=function(s,t){return new URL(s,t).href},dc={},Rx=function(t,e,i){let n=Promise.resolve();if(e&&e.length>0){const r=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");n=Promise.allSettled(e.map(h=>{if(h=Cx(h,i),h in dc)return;dc[h]=!0;const c=h.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(!!i)for(let g=r.length-1;g>=0;g--){const v=r[g];if(v.href===h&&(!c||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":Ax,c||(d.as="script"),d.crossOrigin="",d.href=h,l&&d.setAttribute("nonce",l),document.head.appendChild(d),c)return new Promise((g,v)=>{d.addEventListener("load",g),d.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${h}`)))})}))}function a(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return n.then(r=>{for(const o of r||[])o.status==="rejected"&&a(o.reason);return t().catch(a)})},Px="",Lx="",fc="hollow-parish-cloud-auto",fe={client:null,user:null,listeners:[],get enabled(){return!1},get autoSync(){try{return localStorage.getItem(fc)!=="0"}catch{return!0}},set autoSync(s){try{localStorage.setItem(fc,s?"1":"0")}catch{}},async init(){if(!this.enabled||this.client)return this.client;const{createClient:s}=await Rx(async()=>{const{createClient:e}=await import("./dist-pHgv9sDV.js");return{createClient:e}},[],import.meta.url);this.client=s(Px,Lx,{auth:{persistSession:!0,autoRefreshToken:!0,detectSessionInUrl:!0,storageKey:"hollow-parish-auth"}});const{data:t}=await this.client.auth.getSession();return this.user=t.session?t.session.user:null,this.client.auth.onAuthStateChange((e,i)=>{this.user=i?i.user:null,this.listeners.forEach(n=>n(this.user))}),this.client},onChange(s){this.listeners.push(s)},get redirect(){return location.origin+location.pathname},async signUp(s,t){await this.init();const{data:e,error:i}=await this.client.auth.signUp({email:s,password:t,options:{emailRedirectTo:this.redirect}});if(i)throw i;return e},async signIn(s,t){await this.init();const{data:e,error:i}=await this.client.auth.signInWithPassword({email:s,password:t});if(i)throw i;return e},async magicLink(s){await this.init();const{error:t}=await this.client.auth.signInWithOtp({email:s,options:{emailRedirectTo:this.redirect}});if(t)throw t},async github(){await this.init();const{error:s}=await this.client.auth.signInWithOAuth({provider:"github",options:{redirectTo:this.redirect}});if(s)throw s},async signOut(){await this.init(),await this.client.auth.signOut(),this.user=null},async list(){if(await this.init(),!this.user)return[];const{data:s,error:t}=await this.client.from("saves").select("slot, updated_at, data").order("slot");if(t)throw t;return s},async upload(s,t){if(await this.init(),!this.user)throw new Error("未登录");const{error:e}=await this.client.from("saves").upsert({user_id:this.user.id,slot:String(s),data:t,updated_at:new Date(t.savedAt||Date.now()).toISOString()},{onConflict:"user_id,slot"});if(e)throw e},async download(s){if(await this.init(),!this.user)throw new Error("未登录");const{data:t,error:e}=await this.client.from("saves").select("data").eq("slot",String(s)).maybeSingle();if(e)throw e;return t?t.data:null},async remove(s){if(await this.init(),!this.user)return;const{error:t}=await this.client.from("saves").delete().eq("slot",String(s));if(t)throw t}},Dx={explore:"村口",ambush:"广场",fuse:"寻找保险丝",generator:"前往发电机",defend:"防守发电机",boss:"Boss 战",escape:"北门",arrive:"修道院门前",courtyard:"回廊庭院",crypt:"墓园",chapel:"礼拜堂前",finale:"后门山路",finale_door:"礼拜堂"},Ix={1:"第一章 · 空洞教区",2:"第二章 · 低钟修道院"},Ux={easy:"简单",normal:"普通",pro:"专家"},Ni=s=>s==="auto"?"自动存档":`存档 ${s}`,Nx=s=>`${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`,_u=s=>{if(!s)return"";const t=new Date(s);return`${t.getMonth()+1}/${t.getDate()} ${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`};function Ia(s){return s?{title:`${Ix[s.chapter]||"第 "+s.chapter+" 章"} · ${Dx[s.phase]||s.phase}`,meta:`用时 ${Nx(s.stats?.time||0)}　难度 ${Ux[s.difficulty]||"普通"}　◈ ${(s.money||0).toLocaleString()}　击杀 ${s.stats?.kills||0}`,date:_u(s.savedAt)}:null}class Fx{constructor(t){this.game=t,this.root=document.getElementById("slots"),this.list=document.getElementById("slots-list"),this.titleEl=document.getElementById("slots-title"),this.io=document.getElementById("slots-io"),this.ioText=document.getElementById("slots-text"),this.ioMsg=document.getElementById("slots-msg"),this.file=document.getElementById("slots-file"),document.getElementById("slots-close").onclick=()=>this.close(),document.getElementById("slots-io-cancel").onclick=()=>this.hideIO(),document.getElementById("slots-io-ok").onclick=()=>this.confirmImport(),document.getElementById("slots-io-copy").onclick=()=>this.copy(),document.getElementById("slots-io-file").onclick=()=>this.file.click(),document.getElementById("slots-io-dl").onclick=()=>this.download(),this.file.onchange=()=>this.readFile(),this.onClose=null,this.cloudEl=document.getElementById("cloud-panel"),this.cloudRows={},fe.onChange(()=>{this.isOpen()&&this.refreshCloud(),this.game.refreshTitle()})}isOpen(){return!this.root.classList.contains("hidden")}open(t,e={}){this.mode=t,this.opts=e,this.titleEl.textContent=t==="save"?"存档 · SAVE":"读取存档 · LOAD",this.root.classList.remove("hidden"),this.hideIO(),this.render(),this.refreshCloud()}close(){this.root.classList.add("hidden"),this.hideIO();const t=this.onClose;this.onClose=null,t&&t()}render(){this.list.innerHTML="";for(const{id:t,data:e}of xe.list()){const i=Ia(e),n=document.createElement("div");n.className="slot-row"+(e?"":" empty"),n.innerHTML=`<div class="slot-name">${Ni(t)}</div>
        <div class="slot-info">${i?`<div class="slot-t">${i.title}</div><div class="slot-m">${i.meta}</div>`:'<div class="slot-m">—— 空 ——</div>'}</div>
        <div class="slot-date">${i?i.date:""}</div><div class="slot-btns"></div>`;const a=n.querySelector(".slot-btns"),r=(o,l,h="")=>{const c=document.createElement("button");return c.textContent=o,c.className=h,c.onclick=l,a.appendChild(c),c};if(this.mode==="save"&&t!=="auto"&&r("存到这里",()=>this.doSave(t,!!e),"primary"),this.mode==="load"&&e&&r("读取",()=>this.doLoad(t),"primary"),e&&r("导出",()=>this.showExport(t,e)),t!=="auto"&&r("导入",()=>this.showImport(t)),e&&t!=="auto"&&r("删除",()=>{confirm(`删除 ${Ni(t)}？`)&&(xe.clear(t),this.render(),this.game.refreshTitle())}),fe.user){const o=this.cloudRows[String(t)],l=document.createElement("div");l.className="slot-cloud",l.textContent=o?`☁ ${_u(Date.parse(o.updated_at))}`:"☁ —",o&&e&&Date.parse(o.updated_at)>(e.savedAt||0)+1e3&&l.classList.add("newer"),n.querySelector(".slot-info").appendChild(l),e&&(r("⇡",()=>this.cloudUp(t,e),"cloud").title="上传到云端"),o&&(r("⇣",()=>this.cloudDown(t),"cloud").title="从云端下载（覆盖本地）")}this.list.appendChild(n)}}doSave(t,e){if(e&&!confirm(`覆盖 ${Ni(t)}？`))return;if(!this.game.saveTo(t,this.opts.shrineId)){alert("存档失败：浏览器存储空间不可用（无痕模式？）");return}this.render(),this.game.hud.saved(),this.game.audio.save(),setTimeout(()=>this.close(),350)}doLoad(t){const e=xe.load(t);e&&(this.onClose=null,this.root.classList.add("hidden"),this.game.loadFromSlot(t,e))}async refreshCloud(){const t=this.cloudEl;if(!fe.enabled){t.innerHTML='<span class="dim">☁ 账号云存档未配置（需要 Supabase 项目）</span>';return}try{await fe.init()}catch(e){t.innerHTML=`<span class="err">☁ 云服务连接失败：${e.message}</span>`;return}if(!fe.user){this.cloudRows={},t.innerHTML=`<div class="cl-row"><b>☁ 账号云存档</b><span class="dim">登录后存档会自动同步到云端，任何设备登录都能继续。</span></div>
        <div class="cl-row"><input id="cl-email" type="email" placeholder="邮箱" autocomplete="email"/><input id="cl-pass" type="password" placeholder="密码（至少 6 位）" autocomplete="current-password"/>
        <button id="cl-in" class="primary">登录</button><button id="cl-up">注册</button><button id="cl-magic">邮件链接登录</button><button id="cl-gh">GitHub 登录</button></div>
        <div id="cl-msg" class="dim"></div>`;const e=()=>[t.querySelector("#cl-email").value.trim(),t.querySelector("#cl-pass").value],i=(a,r)=>{const o=t.querySelector("#cl-msg");o.textContent=a,o.className=r?"err":"dim"},n=async(a,r)=>{try{i("请稍候…"),await a(),i(r)}catch(o){i(this.authErr(o),!0)}};t.querySelector("#cl-in").onclick=()=>n(()=>fe.signIn(...e()),"登录成功"),t.querySelector("#cl-up").onclick=()=>n(()=>fe.signUp(...e()),"注册成功！如果需要邮箱验证，请先去邮箱点确认链接。"),t.querySelector("#cl-magic").onclick=()=>n(()=>fe.magicLink(e()[0]),"登录链接已发到邮箱，在本浏览器打开即可登录。"),t.querySelector("#cl-gh").onclick=()=>n(()=>fe.github(),"正在跳转 GitHub…"),t.querySelectorAll("input").forEach(a=>a.addEventListener("keydown",r=>r.stopPropagation())),this.render();return}try{const e=await fe.list();this.cloudRows={};for(const i of e)this.cloudRows[i.slot]=i}catch{this.cloudRows={}}t.innerHTML=`<div class="cl-row"><b>☁ 已登录：</b>${fe.user.email||fe.user.user_metadata?.user_name||"账号"}
      <label class="cl-auto"><input id="cl-auto" type="checkbox" ${fe.autoSync?"checked":""}/> 存档时自动上传</label>
      <button id="cl-upall">全部上传</button><button id="cl-downall">全部下载</button><button id="cl-out">退出登录</button></div><div id="cl-msg" class="dim"></div>`,t.querySelector("#cl-auto").onchange=e=>{fe.autoSync=e.target.checked},t.querySelector("#cl-out").onclick=async()=>{await fe.signOut(),this.refreshCloud()},t.querySelector("#cl-upall").onclick=async()=>{for(const{id:e,data:i}of xe.list())i&&await this.cloudUp(e,i,!0);this.flashCloud("全部上传完成 ✓"),this.refreshCloud()},t.querySelector("#cl-downall").onclick=async()=>{if(confirm("用云端存档覆盖本地所有同名存档位？")){for(const e of Object.keys(this.cloudRows))await this.cloudDown(e==="auto"?"auto":Number(e),!0);this.flashCloud("全部下载完成 ✓")}},this.render()}flashCloud(t,e){const i=this.cloudEl.querySelector("#cl-msg");i&&(i.textContent=t,i.className=e?"err":"dim")}authErr(t){const e=String(t.message||t);return/Invalid login/i.test(e)?"邮箱或密码不对":/Email not confirmed/i.test(e)?"邮箱还没验证，请先点邮件里的确认链接":/already registered/i.test(e)?"这个邮箱已经注册过了，直接登录即可":/Password should be/i.test(e)?"密码至少 6 位":/rate limit/i.test(e)?"操作太频繁，请稍后再试":/fetch|network/i.test(e)?"网络连接失败，请检查网络":e}async cloudUp(t,e,i){try{await fe.upload(t,e),i||(this.flashCloud(`${Ni(t)} 已上传 ✓`),this.refreshCloud())}catch(n){this.flashCloud("上传失败："+this.authErr(n),!0)}}async cloudDown(t,e){try{const i=await fe.download(t);if(!i||!e&&xe.load(t)&&!confirm(`用云端存档覆盖本地 ${Ni(t)}？`))return;xe.update(t,i),this.render(),this.game.refreshTitle(),e||this.flashCloud(`${Ni(t)} 已从云端下载 ✓`)}catch(i){this.flashCloud("下载失败："+this.authErr(i),!0)}}showExport(t,e){this.ioMode="export",this.ioSlot=t,this.code=xe.exportCode(e),this.ioText.value=this.code,this.ioText.readOnly=!0,this.ioMsg.textContent=`${Ni(t)} 的存档码 —— 复制保存，或在另一台电脑 / 浏览器里「导入」即可继续。`,this.io.dataset.mode="export",this.io.classList.remove("hidden"),this.ioText.select()}showImport(t){this.ioMode="import",this.ioSlot=t,this.ioText.value="",this.ioText.readOnly=!1,this.ioMsg.textContent=`把存档码粘贴到下面，或选择 .hpsave 文件，导入到 ${Ni(t)}。`,this.io.dataset.mode="import",this.io.classList.remove("hidden"),this.ioText.focus()}hideIO(){this.io.classList.add("hidden")}async copy(){try{await navigator.clipboard.writeText(this.ioText.value),this.ioMsg.textContent="已复制到剪贴板 ✓"}catch{this.ioText.select(),document.execCommand&&document.execCommand("copy"),this.ioMsg.textContent="已选中，按 Ctrl/Cmd+C 复制"}}download(){const t=new Blob([this.ioText.value],{type:"text/plain"}),e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=`hollow-parish-${this.ioSlot}-${new Date().toISOString().slice(0,10)}.hpsave`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),1e3)}readFile(){const t=this.file.files[0];t&&(t.text().then(e=>{this.ioText.value=e.trim(),this.confirmImport()}),this.file.value="")}confirmImport(){if(this.ioMode!=="import"){this.hideIO();return}try{const t=xe.importCode(this.ioText.value);if(xe.load(this.ioSlot)&&!confirm(`覆盖 ${Ni(this.ioSlot)}？`))return;xe.save(this.ioSlot,t),this.ioMsg.textContent="导入成功 ✓",this.render(),this.game.refreshTitle(),setTimeout(()=>this.hideIO(),600)}catch(t){this.ioMsg.textContent="导入失败："+t.message}}}const jt=s=>document.getElementById(s),Kn={easy:{name:"简单",dmgTaken:.6,hpMult:.8},normal:{name:"普通",dmgTaken:1,hpMult:1},pro:{name:"专家",dmgTaken:1.6,hpMult:1.3}},Ox={1:Mx,2:bx};class kx{constructor(t){this.settings=Ts.load(),this.renderer=new mg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(innerWidth,innerHeight),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=mc,this.renderer.toneMapping=qo,this.renderer.toneMappingExposure=1.6,this.renderer.outputColorSpace=Ie,t.appendChild(this.renderer.domElement),this.world=new gg,this.camera=new ni(70,innerWidth/innerHeight,.05,420),this.postfx=new qv(this.renderer,this.world,this.camera),this.applyQuality(),this.input=new dv(this.renderer.domElement),this.audio=new fv,this.hud=new mx,this.cine=new Pv(this),this.effects=new Av(this.world),this.pickups=new Rv(this),this.player=new wv(this),this.player.attach(this.world),this.weapons=new Tv(this),this.weapons.attach(this.world),this.weather=new Lv(this.world,this.audio),this.caseUI=new vx(this),this.shopUI=new xx(this),xe.migrate(),this.saveUI=new Fx(this),this.inv=new Hr,this.enemies=[],this.projectiles=[],this.traders=[],this.level=null,this.chapter=null,this.state="title",this.clock=new lu,this.everLocked=!1,this.timeScale=1,this.difficulty=Kn[this.settings.difficulty]||Kn.normal,this.resetProgress(),addEventListener("resize",()=>{this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.postfx.setSize(innerWidth,innerHeight)}),this.input.onLockChange=e=>{e&&(this.everLocked=!0),!e&&(this.state==="playing"||this.state==="cutscene")&&this.everLocked&&!this.suppressPause&&this.pause(),this.suppressPause=!1},addEventListener("keydown",e=>{e.code==="Tab"&&(e.preventDefault(),this.state==="playing"?this.openCase():this.state==="case"&&this.closeCase()),e.code==="Escape"&&(this.state==="case"?this.closeCase():this.state==="shop"?this.closeShop():this.saveUI.isOpen()&&this.saveUI.close()),(e.code==="Space"||e.code==="Enter")&&this.state==="cutscene"&&this.cine.skip()}),this.bindMenus(),this.renderer.domElement.addEventListener("click",()=>{(this.state==="playing"||this.state==="cutscene")&&!this.input.locked&&this.input.lock()}),hs.quality=this.settings.quality,gv(this.settings.quality!=="low"),this.sky=new tx,this.world.add(this.sky.mesh),this.loadEnvironment(),this.loadChapter(1,{phase:"explore",fresh:!1,backdrop:!0}),this.state="title",jt("loading").classList.add("hidden"),this.refreshTitle(),fe.enabled&&fe.init().then(()=>this.refreshTitle()).catch(()=>{}),this.loop()}bindMenus(){jt("btn-start").onclick=()=>this.newGame(),jt("btn-continue").onclick=()=>this.continueGame(),jt("btn-load").onclick=()=>this.openSlots("load"),jt("btn-load2").onclick=()=>this.openSlots("load"),jt("btn-load3").onclick=()=>this.openSlots("load"),jt("btn-resume").onclick=()=>this.resume(),jt("btn-retry").onclick=()=>this.retry(),jt("btn-title").onclick=()=>location.reload(),jt("btn-title2").onclick=()=>location.reload(),jt("btn-again").onclick=()=>location.reload(),document.querySelectorAll(".btn-settings").forEach(i=>i.onclick=()=>this.openSettings()),jt("btn-settings-close").onclick=()=>this.closeSettings();const t=this.settings,e=(i,n,a=Number)=>{const r=jt(i);r.type==="checkbox"?r.checked=!!t[n]:r.value=t[n],r.oninput=()=>{t[n]=r.type==="checkbox"?r.checked:a(r.value),this.applySettings()}};e("set-autoq","autoQuality"),e("set-fps","showFps"),jt("set-quality").addEventListener("input",()=>{t.autoQuality=!1,jt("set-autoq").checked=!1,Ts.save(t)}),e("set-sens","sens"),e("set-vol","volume"),e("set-music","music"),e("set-invert","invertY"),e("set-quality","quality",String),e("set-diff","difficulty",String)}openSettings(){jt("settings").classList.remove("hidden")}closeSettings(){jt("settings").classList.add("hidden"),Ts.save(this.settings)}applySettings(){this.audio.setVolume(this.settings.volume),this.audio.setMusicVolume(this.settings.music),this.applyQuality(),Ts.save(this.settings)}applyQuality(){const t=this.settings.quality;this.renderer.setPixelRatio(t==="low"?Math.min(devicePixelRatio,.85):Math.min(devicePixelRatio,t==="high"?1.5:1.15)),this.renderer.shadowMap.enabled=t!=="low",this.postfx.setQuality(t),this.postfx.setSize(innerWidth,innerHeight)}loadEnvironment(){if(this.settings.quality==="low")return;const t=new No(this.renderer);new Yv().load("./hdri/sky_1k.hdr",e=>{e.mapping=Ua,this.envMap=t.fromEquirectangular(e).texture,this.skyTex=e,t.dispose(),this.applyEnvironment()},void 0,()=>{})}applyEnvironment(){const t=this.level;if(!t)return;const e=this.settings.quality==="high";t.moon&&t.moon.shadow.mapSize.x!==(e?4096:2048)&&(t.moon.shadow.mapSize.set(e?4096:2048,e?4096:2048),t.moon.shadow.map&&(t.moon.shadow.map.dispose(),t.moon.shadow.map=null)),t.mats.ground.userData.uWet&&(t.mats.ground.userData.uWet.value=t.rain?1:0),this.world.fog&&this.sky.setFog(this.world.fog.color),this.sky.mesh.visible=this.settings.quality!=="low",this.envMap&&(this.world.environment=this.envMap,this.world.environmentIntensity=1.15,t.envApplied||(t.envApplied=!0,t.hemiBase*=.8,t.hemi&&(t.hemi.intensity=t.hemiBase)))}resetProgress(){this.inv=new Hr("case_m"),this.inv.add("handgun",1),this.inv.add("ammo_hg",30),this.inv.add("herb",1),this.inv.add("flash",1),this.money=0,this.keyItems={},this.treasures=[],this.flags={},this.stats={kills:0,headshots:0,deaths:0,time:0,shots:0,hits:0},this.grenadeId="flash",this.player.maxHealth=100,this.weapons.currentItem=null,this.weapons.equip(this.inv.weapons()[0])}newGame(){this.audio.init(),this.applySettings(),this.difficulty=Kn[this.settings.difficulty]||Kn.normal,!(xe.load("auto")&&!confirm("开始新游戏会覆盖「自动存档」（手动存档 1–3 不受影响）。继续？"))&&(this.resetProgress(),this.hideScreens(),this.loadChapter(1,{phase:"explore",fresh:!0}),this.autosave(),this.state=this.cine.active?"cutscene":"playing",this.hud.show(!0),this.input.lock())}continueGame(){const t=xe.latest();if(!t){this.newGame();return}this.loadFromSlot(t.id,t.data)}retry(){const t=this.currentSlot??xe.last(),e=t!=null?xe.load(t):null;e?this.loadFromSlot(t,e):this.continueGame()}loadFromSlot(t,e){this.audio.init(),this.applySettings(),this.hideScreens(),jt("slots").classList.add("hidden"),this.currentSlot=t,xe.setLast(t),this.applySave(e),this.state="playing",this.hud.show(!0),this.input.lock(),this.toast(`已读取：${Ia(e).title}`,2.5)}refreshTitle(){const t=xe.latest();jt("btn-continue").classList.toggle("hidden",!t),jt("btn-load").classList.toggle("hidden",!xe.any()),jt("continue-info").textContent=t?Ia(t.data).title+"　"+Ia(t.data).date:"";const e=jt("cloud-info");e&&(e.textContent=fe.enabled?fe.user?`☁ 已登录 ${fe.user.email||""}（在「读取存档」里管理云存档）`:"☁ 可在「读取存档」里登录账号，开启云存档":""),jt("btn-load").classList.toggle("hidden",!xe.any()&&!fe.enabled)}openSlots(t,e={}){this.slotReturn=this.state,this.state==="playing"&&(this.state="menu",this.suppressPause=!0,this.input.unlock()),this.saveUI.onClose=()=>{this.state==="menu"&&(this.state="playing",this.input.lock(),this.clock.getDelta())},this.saveUI.open(t,e)}hideScreens(){["title","gameover","victory","pause","settings"].forEach(t=>jt(t).classList.add("hidden"))}pause(){this.state="paused",jt("pause").classList.remove("hidden"),this.updatePauseStats()}resume(){jt("pause").classList.add("hidden"),jt("settings").classList.add("hidden"),this.state=this.cine.active?"cutscene":"playing",this.input.lock(),this.clock.getDelta()}updatePauseStats(){jt("pause-stats").textContent=`${this.chapter.title}　难度：${this.difficulty.name}　◈ ${this.money.toLocaleString()}　击杀 ${this.stats.kills}`}snapshot(t){return{v:2,chapter:this.chapter.num,phase:this.chapter.phase,shrineId:t,inv:this.inv.serialize(),equipped:this.inv.items.indexOf(this.weapons.currentItem),money:this.money,keyItems:{...this.keyItems},treasures:[...this.treasures],flags:{...this.flags},stats:{...this.stats,shots:this.weapons.shots,hits:this.weapons.hits,headshotsW:this.weapons.headshots},maxHealth:this.player.maxHealth,health:this.player.health,difficulty:this.settings.difficulty,grenadeId:this.grenadeId}}saveTo(t,e){const i=xe.save(t,this.snapshot(e));return i&&(this.currentSlot=t,this.cloudSync(t)),this.refreshTitle(),i}autosave(){xe.save("auto",this.snapshot(null)),this.currentSlot="auto",this.cloudSync("auto")}cloudSync(t){if(!fe.enabled||!fe.user||!fe.autoSync)return;const e=xe.load(t);e&&fe.upload(t,e).then(()=>this.toast("☁ 已同步到云端",1.5)).catch(i=>this.toast("☁ 云同步失败："+(i.message||i),2.5))}applySave(t){this.difficulty=Kn[t.difficulty]||Kn.normal,this.inv=new Hr,this.inv.load(t.inv),this.money=t.money,this.keyItems={...t.keyItems},this.treasures=[...t.treasures],this.flags={...t.flags},this.stats={...t.stats},this.weapons.shots=t.stats.shots||0,this.weapons.hits=t.stats.hits||0,this.weapons.headshots=t.stats.headshotsW||0,this.grenadeId=t.grenadeId||"flash",this.player.maxHealth=t.maxHealth||100,this.weapons.currentItem=null,this.loadChapter(t.chapter,{phase:t.phase,shrineId:t.shrineId,fresh:!1}),this.weapons.equip(this.inv.items[t.equipped]||this.inv.weapons()[0]),this.player.health=Math.max(40,t.health||100)}loadChapter(t,e){if(this.level&&this.level.dispose(),this.enemies.forEach(i=>i.dispose&&i.dispose()),this.enemies=[],this.projectiles.forEach(i=>this.world.remove(i.mesh)),this.projectiles=[],this.pickups.items=[],this.effects.clear(),this.qte=null,this.hud.qte(null),this.hud.boss(null),this.hud.timer(null),this.chapterNum=t,this.chapter=new Ox[t](this),this.level=this.chapter.createLevel(this.world),this.traders=this.level.traders.map(i=>new bv(this.level,i)),this.weather.setEnabled(this.level.rain),this.applyEnvironment(),this.settings.quality!=="low"&&Kv(this.level.mats,this.renderer).then(i=>{this.pbr=i}),e.backdrop){this.player.reset(this.level.points.start);return}this.chapter.start(e)}nextChapter(){this.changing||(this.changing=!0,jt("fade").classList.add("on"),setTimeout(()=>{this.loadChapter(this.chapterNum+1,{fresh:!0}),this.autosave(),jt("fade").classList.remove("on"),this.changing=!1},1200))}gameOver(){this.state="over",document.getElementById("chapter-card").classList.remove("show"),this.stats.deaths++;const t=this.currentSlot??xe.last(),e=t!=null?xe.load(t):null;e&&(e.stats.deaths=(e.stats.deaths||0)+1,xe.update(t,e)),this.audio.setMood("silent"),this.input.unlock(),setTimeout(()=>{jt("gameover").classList.remove("hidden"),this.hud.show(!1)},2400)}victory(){this.state="won",document.getElementById("chapter-card").classList.remove("show"),this.input.unlock();const t=this.weapons,e=t.shots?Math.round(t.hits/t.shots*100):0,i=this.stats.time;let n=0;n+=i<1200?3:i<1800?2:i<2700?1:0,n+=e>=70?3:e>=55?2:e>=40?1:0,n+=this.stats.deaths===0?3:this.stats.deaths<=2?2:this.stats.deaths<=5?1:0,n+=this.settings.difficulty==="pro"?2:this.settings.difficulty==="normal"?1:0;const a=n>=10?"S":n>=8?"A":n>=5?"B":"C";jt("rank").textContent=a,jt("victory-stats").textContent=`用时 ${Math.floor(i/60)} 分 ${Math.floor(i%60)} 秒　难度 ${this.difficulty.name}
击杀 ${this.stats.kills}（爆头 ${this.stats.headshots}）
命中率 ${e}%　死亡 ${this.stats.deaths} 次
剩余资金 ◈ ${this.money.toLocaleString()}　宝物 ${this.treasures.length}`,jt("victory").classList.remove("hidden"),this.hud.show(!1)}setObjective(t,e){this.hud.objective(t),this.objectiveTarget=e||null}toast(t,e){this.hud.toast(t,e)}panFor(t){return new b().setFromMatrixColumn(this.camera.matrixWorld,0).dot(t.clone().sub(this.camera.position).normalize())}get alertAll(){return this._alertAll}set alertAll(t){this._alertAll=t}alertNear(t,e){for(const i of this.enemies)!i.dead&&i.pos.distanceTo(t)<e&&!i.alert&&(i.alert=!0,this.onEnemyAlert(i))}onEnemyAlert(t){this.chapter.onEnemyAlert&&this.chapter.onEnemyAlert(t)}onCineStart(){(this.state==="playing"||this.state==="title")&&(this.state="cutscene"),this.hud.prompt(null),this.weapons.laser.visible=this.weapons.dot.visible=!1}onCineEnd(){this.state==="cutscene"&&(this.state="playing"),this.player.camPos.set(0,0,0)}rayTargetsWithEnemies(){if(this._rtFrame===this.frame)return this._rt;this._rtFrame=this.frame;const t=this.level.rayTargets.slice();for(const e of this.enemies)if(!e.dead)for(const i of e.hitboxes)t.push(i);for(const e of this.projectiles)e.kind==="dynamite"&&t.push(e.mesh);return this._rt=t,t}spawnEnemy(t,e,i=null){const n=new Sv(this,e,t,i);return t==="villager"&&(n.mutateChance=this.chapter.mutateChance||0),this.enemies.push(n),n}spawnAtEdge(t="villager",e=null){const i=this.player.pos,n=this.level.spawnPoints,a=n.filter(h=>h.distanceTo(i)>18&&h.distanceTo(i)<70),r=a.length?a:n,o=r[Math.floor(Math.random()*r.length)],l=this.spawnEnemy(t,o.clone().add(new b((Math.random()-.5)*4,0,(Math.random()-.5)*4)),e);return l.alert=!0,l.setState("chase"),l}aliveCount(){return this.enemies.filter(t=>!t.dead&&!t.boss).length}addProjectile(t){return this.world.add(t.mesh),this.projectiles.push(t),t}spawnSickle(t){const e=new F(new bi(.18,.025,4,10,Math.PI*1.2),new Ct({color:7829367,metalness:.8})),i=t.pos.clone().setY(1.7);e.position.copy(i);const n=this.player.pos.clone().setY(1.2).add(this.player.vel.clone().multiplyScalar(.4));this.addProjectile({kind:"blade",mesh:e,vel:n.sub(i).normalize().multiplyScalar(14),life:2.5,dmg:10,spin:20})}spawnBolt(t){const e=new F(new It(.015,.015,.5,4),new Ct({color:5917232})),i=t.pos.clone().setY(1.5);e.position.copy(i);const a=this.player.pos.clone().setY(1.2).sub(i).normalize();e.quaternion.setFromUnitVectors(new b(0,1,0),a),this.audio.whoosh(),this.addProjectile({kind:"blade",mesh:e,vel:a.multiplyScalar(24),life:2,dmg:15})}makeDynamiteMesh(){const t=new Rt,e=new F(new It(.05,.05,.26,6),new Ct({color:10496024,emissive:2097152}));t.add(e);const i=new F(new pe(.05,6,6),new he({color:16765024}));i.position.y=.16,t.add(i);const n=new F(new pe(.3,6,6),new he({visible:!1}));return t.add(n),{g:t,hit:n}}throwDynamite(t){const e=t.pos.clone().setY(1.8),i=this.player.pos.clone().add(this.player.vel.clone().multiplyScalar(.6)),n=1.1,a=14,r=new b((i.x-e.x)/n,(i.y-e.y+.5*a*n*n)/n,(i.z-e.z)/n);this.spawnDynamite(e,r,2)}spawnDynamite(t,e,i){const{g:n,hit:a}=this.makeDynamiteMesh();n.position.copy(t);const r={kind:"dynamite",mesh:a,group:n,vel:e.clone(),fuse:i,life:10};return a.userData.dynamite=r,this.world.add(n),this.projectiles.push(r),r.mesh=a,r.root=n,this.audio.fuse(),r}detonate(t){if(t.done)return;t.done=!0;const e=t.root.getWorldPosition(new b);this.world.remove(t.root);const i=this.projectiles.indexOf(t);i>=0&&this.projectiles.splice(i,1),this.explosion(e,4.8,34,12)}explosion(t,e,i,n){this.effects.explosion(t,e/5),this.audio.explosion(),this.player.shake=Math.max(this.player.shake,Math.max(0,1.6-this.player.pos.distanceTo(t)/15));for(const r of this.enemies){if(r.dead)continue;const o=r.pos.distanceTo(t);if(o<e+1){const l=r.pos.clone().sub(t).setY(0).normalize(),h=r.boss?n*.6*(1-o/(e+1))+3:n;r.knock(l,h)&&this.onEnemyKilled(r,!1)}}const a=this.player.pos.distanceTo(t);a<e&&this.player.damage(i*(1-a/e)+8,{pos:t});for(const r of this.level.barrels)r.alive&&r.mesh.position.distanceTo(t)<e&&setTimeout(()=>this.explodeBarrel(r),160);for(const r of this.level.breakables)r.alive&&r.mesh.position.distanceTo(t)<e&&this.breakCrate(r);for(const r of[...this.projectiles])r.kind==="dynamite"&&r.root.position.distanceTo(t)<e&&setTimeout(()=>this.detonate(r),120)}explodeBarrel(t){t.alive&&(t.alive=!1,t.mesh.visible=!1,this.level.removeCircle(t.col),this.level.removeRayTarget(t.mesh),this.explosion(t.mesh.position.clone(),6,45,14))}breakCrate(t){t.alive&&(t.alive=!1,t.mesh.visible=!1,t.col&&this.level.removeCircle(t.col),this.level.removeRayTarget(t.mesh),this.effects.splinters(t.mesh.position.clone()),this.audio.wood(),this.dropLoot(t.mesh.position.clone().setY(0),"crate"))}dropLoot(t,e){const i=Math.random(),n=this.inv.weapons().map(l=>Ji[se[l.id].weapon].ammo),a={ammo_hg:[5,10],ammo_sg:[3,5],ammo_rf:[2,4],ammo_mg:[2,3]},r=()=>{const l=n[Math.floor(Math.random()*n.length)],[h,c]=a[l];this.pickups.spawn("item",t.clone(),{id:l,amount:h+Math.floor(Math.random()*(c-h+1))})};if(e==="crate"){i<.35?this.pickups.spawn("money",t,{amount:100+Math.floor(Math.random()*5)*100}):i<.58?r():i<.72?this.pickups.spawn("item",t,{id:"herb"}):i<.77?this.pickups.spawn("item",t,{id:"egg"}):i<.8&&this.pickups.spawn("item",t,{id:"shroom"});return}if(i>.6)return;const o=Math.random();o<.3?this.pickups.spawn("money",t,{amount:100+Math.floor(Math.random()*8)*50}):o<.75?r():o<.88?this.pickups.spawn("item",t,{id:"herb"}):o<.94?this.pickups.spawn("item",t,{id:Math.random()<.5?"flash":"frag"}):this.pickups.spawn("item",t,{id:"shroom"})}onEnemyKilled(t,e){this.stats.kills++,e&&this.stats.headshots++,this.effects.bloodPool(t.pos),t.boss||this.dropLoot(t.pos.clone().setY(0),"enemy"),this.chapter.onEnemyKilled(t,e)}onPlayerHurt(t,e){if(this.postfx.u.damage.value=Math.min(1,.4+t/50),e&&e.pos){const i=e.pos.clone().sub(this.player.pos),n=Math.atan2(i.x,i.z)-Math.atan2(-Math.sin(this.player.yaw),-Math.cos(this.player.yaw));this.hud.damageFrom(-n)}}trackPerformance(t){const e=this.clockRaw||(this.clockRaw={last:performance.now(),frames:0,acc:0,t:0,shown:0}),i=performance.now(),n=i-e.last;if(e.last=i,e.t+=n/1e3,e.frames++,e.acc+=n,this.settings.showFps&&e.t-e.shown>.5){e.shown=e.t;const l=jt("fps");l.classList.remove("hidden"),l.textContent=`${Math.round(1e3/(e.acc/e.frames))} FPS · ${this.settings.quality}`}else this.settings.showFps||jt("fps").classList.add("hidden");if(e.t<4){e.t<1&&(e.frames=0,e.acc=0);return}if(e.frames<120)return;const a=1e3/(e.acc/e.frames);if(e.frames=0,e.acc=0,!this.settings.autoQuality||this.state!=="playing")return;const r=this.settings.quality,o=r==="high"&&a<30?"medium":r==="medium"&&a<22?"low":null;o&&(this.settings.quality=o,jt("set-quality").value=o,this.applyQuality(),hs.quality=o,Ts.save(this.settings),this.toast(`帧率较低（约 ${Math.round(a)} FPS），已自动切换到「${o==="medium"?"中":"低"}」画质，可在设置中改回`,4))}hitStop(t){this.hitStopT=Math.max(this.hitStopT||0,t)}startQTE(t,e,i,n,a){this.qte||this.player.dead||(this.qte={text:t,dur:e,t:0,ok:i,fail:n,src:a},this.audio.qte())}openCase(){this.state="case",this.suppressPause=!0,this.input.unlock(),this.caseUI.open(),this.hud.prompt(null)}closeCase(){this.caseUI.close(),this.state="playing",this.input.lock(),this.clock.getDelta()}openShop(){this.state="shop",this.suppressPause=!0,this.input.unlock(),this.shopUI.open(),this.prevMood=this.audio.mood,this.audio.setMood("safe")}closeShop(){this.shopUI.close(),this.state="playing",this.input.lock(),this.audio.setMood(this.prevMood||"tension"),this.clock.getDelta()}useHeal(t){const e=se[t.id],i=this.player;return e.maxUp&&(i.maxHealth+=e.maxUp),i.health>=i.maxHealth&&!e.maxUp?(this.toast("体力已满"),!1):(i.heal(e.heal),this.inv.remove(t),this.audio.heal(),this.toast(`使用了 ${e.name}`,1.5),!0)}quickHeal(){const t=["egg","herb","herb2","herbmix","spray"];for(const e of t){const i=this.inv.items.find(n=>n.id===e);if(i){this.player.startAction("heal",.6),this.useHeal(i);return}}this.toast("没有回复道具")}collect(t){const e=this;switch(t.kind){case"money":this.money+=t.amount,this.audio.cash(),this.toast(`◈ +${t.amount}`,1.2);break;case"treasure":this.treasures.push(t.id),t.flag&&(this.flags[t.flag]=!0),this.audio.pickup(),this.toast(`获得宝物：${vn[t.id].name}（可卖给商人）`,2.5);break;case"key":this.keyItems[t.id]=!0,t.flag&&(this.flags[t.flag]=!0),this.audio.pickup(),this.toast(`获得关键道具：${gl[t.id].name}`,3),this.chapter.onPickupKey&&this.chapter.onPickupKey(t.id);break;case"item":{const i=se[t.id],n=this.inv.add(t.id,t.amount);if(n>=t.amount){this.toast("手提箱放不下了（Tab 整理）");return}if(n>0){t.amount=n,t.label=`${i.name} ×${n}`,this.toast("手提箱只放得下一部分"),this.audio.pickup();return}if(t.flag&&(this.flags[t.flag]=!0),i.type==="weapon"){const a=this.inv.items.find(r=>r.id===t.id&&r!==this.weapons.currentItem);e.weapons.equip(a),this.toast(`获得 ${i.name}！按数字键切换武器`,3)}else this.toast(`拾取 ${i.name}${t.amount>1?" ×"+t.amount:""}`,1.4);this.audio.pickup();break}}this.pickups.remove(t)}throwGrenade(){const t=this.player;let e=this.grenadeId&&this.inv.count(this.grenadeId)?this.grenadeId:this.inv.has("flash")?"flash":this.inv.has("frag")?"frag":null;if(!e){this.toast("没有投掷物");return}this.inv.consume(e,1);const i=new F(new pe(.1,8,8),new Ct({color:e==="flash"?14540253:4872762}));i.position.copy(t.pos).setY(1.6);const a=new b(-Math.sin(t.yaw),0,-Math.cos(t.yaw)).multiplyScalar(13).setY(5+t.pitch*8);this.addProjectile({kind:e,mesh:i,vel:a,life:3,fuse:e==="frag"?1.6:99})}detonateFlash(t){this.effects.flashbang(t),this.audio.flash();const e=t.clone().sub(this.camera.position).normalize(),i=new b;this.camera.getWorldDirection(i),i.dot(e)>.5&&t.distanceTo(this.player.pos)<14&&(this.postfx.u.flash.value=.7);for(const n of this.enemies)if(!(n.dead||n.pos.distanceTo(t)>11)){if(n.type==="mutant"){n.hp=0,n.die(null,!1),this.onEnemyKilled(n,!1);continue}if(n.stunFlash){n.stunFlash();continue}n.setState("stagger"),n.staggerKind="head",n.boss||(n.stateT=-1.5),this.player.grabbed===n&&(this.player.grabbed=null)}}updateGameplay(t){const e=this.player,i=this.input;if(this.stats.time+=t,this.qte){const o=this.qte;o.t+=t/Math.max(.3,this.timeScale),this.hud.qte(`${o.text}　[ SPACE ]`,1-o.t/o.dur),i.hit("Space")?(this.qte=null,this.hud.qte(null),o.ok&&o.ok(),this.audio.pickup()):o.t>=o.dur&&(this.qte=null,this.hud.qte(null),o.fail&&o.fail())}this.hitStopT>0&&(this.hitStopT-=t),this.timeScale=this.qte?.45:this.hitStopT>0?.12:1,e.update(t,i,this.camera,this.settings),this.weapons.update(t,i);let n=null;if(e.grabbed){if(n="连按 F 挣脱！",i.hit("KeyF")&&(this.grabMash=(this.grabMash||0)+1,e.shake=.3),this.grabMash>=7){const o=e.grabbed;e.grabbed=null,this.grabMash=0,o.knock(o.pos.clone().sub(e.pos).normalize(),1),this.audio.kick()}}else if(!e.dead&&!e.busy()){const o=e.forward(new b),l=(v,m)=>!v.dead&&v.pos.distanceTo(e.pos)<m&&o.dot(v.pos.clone().sub(e.pos).setY(0).normalize())>.2,h=this.enemies.find(v=>v.state==="stagger"&&l(v,v.boss?3.8:2.6)),c=!h&&this.enemies.find(v=>v.state==="knocked"&&v.stateT>.4&&v.pos.distanceTo(e.pos)<2.2),u=this.chapter.interactions().find(v=>e.pos.distanceTo(v.pos)<v.r),f=this.traders.find(v=>e.pos.distanceTo(v.stall.interact)<2.4),d=this.level.shrines.find(v=>e.pos.distanceTo(v.pos)<2),g=this.pickups.nearest(e.pos);if(h){const v=h.staggerKind==="leg";n=v?"F · 膝撞":"F · 回旋踢",i.hit("KeyF")&&(e.yaw=Math.atan2(-(h.pos.x-e.pos.x),-(h.pos.z-e.pos.z)),e.startAction(v?"knee":"kick",v?.55:.6),this.kickPending={t:.22,knee:v,target:h})}else c?(n="F · 补刀",i.hit("KeyF")&&(e.startAction("stab",.5),this.stabPending={t:.25,target:c})):u?(n=u.label,i.hit("KeyF")&&u.fn()):f?(n="F · 和提灯商人交易",i.hit("KeyF")&&this.openShop()):d?(n="F · 在灯龛前存档",i.hit("KeyF")&&(this.chapter.canSave()?(this.autosave(),this.openSlots("save",{shrineId:d.id})):this.toast("危险尚未解除，现在无法存档"))):g&&g.kind!=="money"&&(n=`F · 拾取 ${g.label}`,i.hit("KeyF")&&this.collect(g));for(const v of[...this.pickups.items])v.kind==="money"&&Math.hypot(v.g.position.x-e.pos.x,v.g.position.z-e.pos.z)<1.1&&this.collect(v);i.hit("KeyV")&&(e.startAction("knife",.38),this.knifePending=.14,this.audio.slash()),i.hit("KeyH")&&this.quickHeal(),i.hit("KeyG")&&this.throwGrenade()}if(this.kickPending&&(this.kickPending.t-=t,this.kickPending.t<=0)){const{knee:o,target:l}=this.kickPending;this.kickPending=null,this.audio.kick(),e.shake=.5;const h=e.forward(new b);for(const c of this.enemies){if(c.dead)continue;const u=c.pos.clone().sub(e.pos).setY(0),f=u.length();if(o?c===l:f<(c.boss?3.8:3)&&h.dot(u.normalize())>0){const g=c.knock(u.normalize(),o?c.boss?8:6:c.boss?6:4);this.effects.blood(c.pos.clone().setY(1.4),6),g&&this.onEnemyKilled(c,!1)}}}if(this.stabPending&&(this.stabPending.t-=t,this.stabPending.t<=0)){const o=this.stabPending.target;this.stabPending=null,o.dead||(this.audio.flesh(),this.effects.blood(o.pos.clone().setY(.3),12),o.knock(new b,6)&&this.onEnemyKilled(o,!1))}if(this.knifePending!=null&&(this.knifePending-=t,this.knifePending<=0)){this.knifePending=null;const o=e.forward(new b);for(const l of this.enemies){if(l.dead)continue;const h=l.pos.clone().sub(e.pos).setY(0);if(h.length()<1.9+l.radius*.5&&o.dot(h.normalize())>.3){this.audio.flesh(),this.effects.blood(l.pos.clone().setY(1.2),5);const u=l.state==="stagger"&&l.staggerKind==="leg"?"head":"body";l.takeHit(1.3,u,o)&&this.onEnemyKilled(l,!1)}}for(const l of this.level.breakables)if(l.alive&&l.mesh.position.distanceTo(e.pos.clone().setY(l.mesh.position.y))<1.7){const h=l.mesh.position.clone().sub(e.pos).setY(0).normalize();o.dot(h)>.2&&this.breakCrate(l)}for(const l of this.level.barrels)l.alive&&l.mesh.position.distanceTo(e.pos.clone().setY(.6))<1.5}this.hud.prompt(this.qte?null:n);const a=t*this.timeScale;for(const o of this.enemies)o.update(a);for(let o=this.enemies.length-1;o>=0;o--){const l=this.enemies[o];l.dead&&l.removeT>9&&!l.boss&&(l.dispose(),this.enemies.splice(o,1))}this.updateProjectiles(a),this.chapter.update(t);for(const o of this.traders)o.update(t,e.pos);const r=this.enemies.some(o=>!o.dead&&o.alert&&o.pos.distanceTo(e.pos)<20);["boss","safe"].includes(this.audio.mood)||this.audio.setMood(r?"combat":this.chapter.phase==="explore"?"calm":"tension"),this.postfx.u.lowHp.value=e.health/e.maxHealth<.3?.6:0,e.dead&&this.state==="playing"&&this.gameOver()}updateProjectiles(t){const e=this.player;for(let i=this.projectiles.length-1;i>=0;i--){const n=this.projectiles[i];if(n.life-=t,n.kind==="dynamite"){const r=n.root;n.vel.y-=14*t,r.position.addScaledVector(n.vel,t),r.position.y<.1&&(r.position.y=.1,n.vel.multiplyScalar(.3),n.vel.y=Math.abs(n.vel.y)*.3),r.rotation.x+=t*8,n.fuse-=t,n.fuse<=0&&this.detonate(n);continue}if(n.kind==="flash"||n.kind==="frag"){n.vel.y-=14*t,n.mesh.position.addScaledVector(n.vel,t),n.fuse-=t;const r=n.mesh.position.y<=.12;if(r&&(n.mesh.position.y=.12,n.vel.multiplyScalar(.4),n.vel.y=Math.abs(n.vel.y)*.3),n.kind==="flash"&&(r||n.life<=0)||n.kind==="frag"&&n.fuse<=0){const o=n.mesh.position.clone();this.world.remove(n.mesh),this.projectiles.splice(i,1),n.kind==="flash"?this.detonateFlash(o):this.explosion(o,6,30,16)}continue}n.mesh.position.addScaledVector(n.vel,t),n.spin&&(n.mesh.rotation.x+=t*n.spin),n.mesh.position.distanceTo(e.pos.clone().setY(1.2))<.7&&!e.dead&&(e.damage(n.dmg,{pos:n.mesh.position.clone().sub(n.vel)})&&this.effects.blood(e.pos.clone().setY(1.3),5),n.life=0),(n.life<=0||n.mesh.position.y<0)&&(this.world.remove(n.mesh),this.projectiles.splice(i,1))}}loop(){requestAnimationFrame(()=>this.loop());const t=Math.min(.05,this.clock.getDelta());this.frame=(this.frame||0)+1;const e=performance.now()/1e3,i=this.state;if(this.hud.show(i==="playing"),i==="playing")this.trackPerformance(t),this.updateGameplay(t),this.pickups.update(t),this.hud.update(t,this);else if(i==="over"){this.player.update(t,this.input,this.camera,this.settings);for(const n of this.enemies)n.update(t)}else if(i==="cutscene"){this.cine.update(t,this.camera),this.player.rig.neutral(),this.player.rig.apply(t,6),this.player.model.position.copy(this.player.pos),this.player.model.visible=!0;for(const n of this.enemies)n.animate&&(n.animate(t),n.model.position.copy(n.pos));for(const n of this.traders)n.update(t,this.player.pos);this.cine.active&&this.input.hit("Space")&&this.cine.skip()}else if(i==="title"){const n=e*.05;this.camera.position.set(Math.sin(n)*30,9,Math.cos(n)*30+10),this.camera.lookAt(0,2,0)}else if(i==="case"||i==="shop")for(const n of this.traders)n.update(t,this.player.pos);if(this.level){this.level.camPos=this.camera.position,this.level.update(t,e),this.sky.update(t,this.camera.position,this.weather.flash);const n=this.level.moon;n.position.set(this.player.pos.x-40,60,this.player.pos.z-25),n.target.position.copy(this.player.pos),n.target.updateMatrixWorld(),this.weather.update(t,this.camera,this.level,this.level.isIndoors?this.level.isIndoors(this.player.pos):!1)}this.effects.update(t),this.audio.tick(),this.postfx.render(t,this.world,this.camera),this.input.endFrame()}}const Bx=new kx(document.getElementById("game"));window.__game=Bx;
