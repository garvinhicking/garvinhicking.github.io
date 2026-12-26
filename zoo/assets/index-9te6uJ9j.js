import{a as u,i as d,n as f,r as p,t as i}from"./qr-D-QVkK8h.js";function a(e){"@babel/helpers - typeof";return a=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},a(e)}function o(e){var t=function(e,t){if(a(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t);if(a(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return a(t)==`symbol`?t:t+``}function s(e,t,n){return(t=o(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function c(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function l(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?c(Object(n),!0).forEach(function(t){s(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):c(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var e,t,n,r,m,h,g,_,v,y=`attached`,b=1e3,x=1001,S=1002,C=1003,w=1004,T=1005,E=1006,D=1007,O=1008,k=1009,A=1010,j=1011,M=1012,N=1013,ee=1014,te=1015,ne=1016,re=1017,ie=1018,ae=1020,oe=35902,se=35899,ce=1021,le=1022,ue=1023,de=1026,fe=1027,pe=1028,me=1029,he=1030,ge=1031,_e=1033,ve=33776,ye=33777,be=33778,xe=33779,Se=35840,Ce=35841,we=35842,Te=35843,Ee=36196,et=37492,tt=37496,nt=37488,rt=37489,it=37490,at=37491,ot=37808,st=37809,ct=37810,lt=37811,ut=37812,dt=37813,P=37814,ft=37815,pt=37816,mt=37817,F=37818,ht=37819,I=37820,gt=37821,_t=36492,vt=36494,yt=36495,bt=36283,xt=36284,St=36285,Ct=36286,wt=2300,Tt=2301,Et=2302,en=2303,tn=2400,nn=2401,rn=2402,an=3200,on=`srgb`,sn=`srgb-linear`,cn=`linear`,ln=`srgb`,un=7680,dn=35044,fn=2e3;function pn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var mn={};function hn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=gn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=gn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _n(...e){let t=e.join(` `);t in mn||(mn[t]=!0,L(...e))}var vn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xn=Math.PI/180,Sn=180/Math.PI;function Cn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bn[e&255]+bn[e>>8&255]+bn[e>>16&255]+bn[e>>24&255]+`-`+bn[t&255]+bn[t>>8&255]+`-`+bn[t>>16&15|64]+bn[t>>24&255]+`-`+bn[n&63|128]+bn[n>>8&255]+`-`+bn[n>>16&255]+bn[n>>24&255]+bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]).toLowerCase()}function z(e,t,n){return Math.max(t,Math.min(n,e))}function wn(e,t,n){return(1-n)*e+n*t}function Tn(e){return 2**Math.floor(Math.log2(e))}function En(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}g=Symbol.iterator;var B=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[g](){yield this.x,yield this.y}};e=B,e.prototype.isVector2=!0;var er=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(z(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};_=Symbol.iterator;var V=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tr.copy(this).projectOnVector(e),this.sub(tr)}reflect(e){return this.sub(tr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(z(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[_](){yield this.x,yield this.y,yield this.z}};t=V,t.prototype.isVector3=!0;var tr=new V,nr=new er,H=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _n(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(rr.makeScale(e,t)),this}rotate(e){return _n(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(rr.makeRotation(-e)),this}translate(e,t){return _n(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=H,n.prototype.isMatrix3=!0;var rr=new H,ir=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ar=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),or=function(){let e={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=sr(e.r),e.g=sr(e.g),e.b=sr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cr(e.r),e.g=cr(e.g),e.b=cr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?cn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[sn]:{primaries:t,whitePoint:r,transfer:cn,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:r,transfer:ln,toXYZ:ir,fromXYZ:ar,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),e}();function sr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lr,ur=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lr===void 0&&(lr=pn(`canvas`)),lr.width=e.width,lr.height=e.height;let t=lr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=pn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=sr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(sr(t[e]/255)*255):t[e]=sr(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},dr=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dr++}),this.uuid=Cn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pr(r[t].image)):e.push(pr(r[t]))}else e=pr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ur.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var mr=0,hr=new V,gr=class e extends yn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=x,i=x,a=E,o=O,s=ue,c=k,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=Cn(),this.name=``,this.source=new fr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hr).x}get height(){return this.source.getSize(hr).y}get depth(){return this.source.getSize(hr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case b:e.x-=Math.floor(e.x);break;case x:e.x=e.x<0?0:1;break;case S:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case b:e.y-=Math.floor(e.y);break;case x:e.y=e.y<0?0:1;break;case S:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gr.DEFAULT_IMAGE=null,gr.DEFAULT_MAPPING=300,gr.DEFAULT_ANISOTROPY=1,v=Symbol.iterator;var _r=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=z(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=z(this.x,e.x,t.x),this.y=z(this.y,e.y,t.y),this.z=z(this.z,e.z,t.z),this.w=z(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=z(this.x,e,t),this.y=z(this.y,e,t),this.z=z(this.z,e,t),this.w=z(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(z(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[v](){yield this.x,yield this.y,yield this.z,yield this.w}};r=_r,r.prototype.isVector4=!0;var vr=class extends yn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:E,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _r(0,0,e,t),this.scissorTest=!1,this.viewport=new _r(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:E,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yr=class extends vr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},br=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=C,this.minFilter=C,this.wrapR=x,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xr=class extends gr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=C,this.minFilter=C,this.wrapR=x,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},U=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Sr.setFromMatrixColumn(e,0).length(),i=1/Sr.setFromMatrixColumn(e,1).length(),a=1/Sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wr,e,Tr)}lookAt(e,t,n){let r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Er.crossVectors(n,ti),Er.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Er.crossVectors(n,ti)),Er.normalize(),ei.crossVectors(ti,Er),r[0]=Er.x,r[4]=ei.x,r[8]=ti.x,r[1]=Er.y,r[5]=ei.y,r[9]=ti.y,r[2]=Er.z,r[6]=ei.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),s=Sr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Cr.copy(this);let c=1/a,l=1/o,u=1/s;return Cr.elements[0]*=c,Cr.elements[1]*=c,Cr.elements[2]*=c,Cr.elements[4]*=l,Cr.elements[5]*=l,Cr.elements[6]*=l,Cr.elements[8]*=u,Cr.elements[9]*=u,Cr.elements[10]*=u,t.setFromRotationMatrix(Cr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};m=U,m.prototype.isMatrix4=!0;var Sr=new V,Cr=new U,wr=new V(0,0,0),Tr=new V(1,1,1),Er=new V,ei=new V,ti=new V,ni=new U,ri=new er,ii=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(z(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-z(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(z(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-z(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(z(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-z(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ni.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ni,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ri.setFromEuler(this),this.setFromQuaternion(ri,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER=`XYZ`;var ai=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},oi=0,si=new V,ci=new er,li=new U,ui=new V,di=new V,fi=new V,pi=new er,mi=new V(1,0,0),hi=new V(0,1,0),gi=new V(0,0,1),_i={type:`added`},vi={type:`removed`},yi={type:`childadded`,child:null},bi={type:`childremoved`,child:null},xi=!0,Si=!0,Ci=class e extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=Cn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new ii,r=new er,i=new V(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new U},normalMatrix:{value:new H}}),this.matrix=new U,this.matrixWorld=new U,this.matrixAutoUpdate=xi,this.matrixWorldAutoUpdate=Si,this.matrixWorldNeedsUpdate=!1,this.layers=new ai,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.multiply(ci),this}rotateOnWorldAxis(e,t){return ci.setFromAxisAngle(e,t),this.quaternion.premultiply(ci),this}rotateX(e){return this.rotateOnAxis(mi,e)}rotateY(e){return this.rotateOnAxis(hi,e)}rotateZ(e){return this.rotateOnAxis(gi,e)}translateOnAxis(e,t){return si.copy(e).applyQuaternion(this.quaternion),this.position.add(si.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mi,e)}translateY(e){return this.translateOnAxis(hi,e)}translateZ(e){return this.translateOnAxis(gi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ui.copy(e):ui.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),di.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(di,ui,this.up):li.lookAt(ui,di,this.up),this.quaternion.setFromRotationMatrix(li),r&&(li.extractRotation(r.matrixWorld),ci.setFromRotationMatrix(li),this.quaternion.premultiply(ci.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vi),bi.child=e,this.dispatchEvent(bi),bi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_i),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,e,fi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(di,pi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>l(l({},e),{},{boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>l({},e)),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _n(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_n(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _n(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Si}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_n(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Si=e}};Ci.DEFAULT_UP=new V(0,1,0);var wi=class extends Ci{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ti={type:`move`},Ei=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ti)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ea={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ta={h:0,s:0,l:0},na={h:0,s:0,l:0};function ra(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var W=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,or.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=or.workingColorSpace){return this.r=e,this.g=t,this.b=n,or.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=or.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=z(t,0,1),n=z(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ra(i,r,e+1/3),this.g=ra(i,r,e),this.b=ra(i,r,e-1/3)}return or.colorSpaceToWorking(this,r),this}setStyle(e,t=on){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=ea[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return or.workingToColorSpace(ia.copy(this),e),Math.round(z(ia.r*255,0,255))*65536+Math.round(z(ia.g*255,0,255))*256+Math.round(z(ia.b*255,0,255))}getHexString(e=on){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=or.workingColorSpace){or.workingToColorSpace(ia.copy(this),t);let n=ia.r,r=ia.g,i=ia.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=or.workingColorSpace){return or.workingToColorSpace(ia.copy(this),t),e.r=ia.r,e.g=ia.g,e.b=ia.b,e}getStyle(e=on){or.workingToColorSpace(ia.copy(this),e);let t=ia.r,n=ia.g,r=ia.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ta),this.setHSL(ta.h+e,ta.s+t,ta.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ta),e.getHSL(na),ta.s===0&&(ta.h=na.h),na.s===0&&(na.h=ta.h);let n=wn(ta.h,na.h,t),r=wn(ta.s,na.s,t),i=wn(ta.l,na.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ia=new W;W.NAMES=ea;var aa=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new W(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends Ci{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sa=new V,ca=new V,la=new V,ua=new V,da=new V,fa=new V,pa=new V,ma=new V,ha=new V,ga=new V,_a=new _r,va=new _r,ya=new _r,ba=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sa.subVectors(e,t),r.cross(sa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sa.subVectors(r,t),ca.subVectors(n,t),la.subVectors(e,t);let a=sa.dot(sa),o=sa.dot(ca),s=sa.dot(la),c=ca.dot(ca),l=ca.dot(la),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ua)!==null&&ua.x>=0&&ua.y>=0&&ua.x+ua.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ua)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ua.x),s.addScaledVector(a,ua.y),s.addScaledVector(o,ua.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _a.setScalar(0),va.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(e,t),va.fromBufferAttribute(e,n),ya.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_a,i.x),a.addScaledVector(va,i.y),a.addScaledVector(ya,i.z),a}static isFrontFacing(e,t,n,r){return sa.subVectors(n,t),ca.subVectors(e,t),sa.cross(ca).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sa.subVectors(this.c,this.b),ca.subVectors(this.a,this.b),sa.cross(ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;da.subVectors(r,n),fa.subVectors(i,n),ma.subVectors(e,n);let s=da.dot(ma),c=fa.dot(ma);if(s<=0&&c<=0)return t.copy(n);ha.subVectors(e,r);let l=da.dot(ha),u=fa.dot(ha);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(da,a);ga.subVectors(e,i);let f=da.dot(ga),p=fa.dot(ga);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(da,a).addScaledVector(fa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xa=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ca):Ca.fromBufferAttribute(r,t),Ca.applyMatrix4(e.matrixWorld),this.expandByPoint(Ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ca),Ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(io),ao.subVectors(this.max,io),Ta.subVectors(e.a,io),Ea.subVectors(e.b,io),eo.subVectors(e.c,io),!lo(co,Ta,Ea,eo,ao)))return!1;to.subVectors(Ea,Ta),no.subVectors(eo,Ea),ro.subVectors(Ta,eo);let t=[0,-to.z,to.y,0,-no.z,no.y,0,-ro.z,ro.y,to.z,0,-to.x,no.z,0,-no.x,ro.z,0,-ro.x,-to.y,to.x,0,-no.y,no.x,0,-ro.y,ro.x,0];return lo(t,Ta,Ea,eo,ao)?(oo.crossVectors(to,no),t=[oo.x,oo.y,oo.z],lo(t,Ta,Ea,eo,ao)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sa=[new V,new V,new V,new V,new V,new V,new V,new V],Ca=new V,wa=new xa,Ta=new V,Ea=new V,eo=new V,to=new V,no=new V,ro=new V,io=new V,ao=new V,oo=new V,so=new V,co=[1,0,0,0,1,0,0,0,1];function lo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){so.fromArray(e,a);let o=i.x*Math.abs(so.x)+i.y*Math.abs(so.y)+i.z*Math.abs(so.z),s=t.dot(so),c=n.dot(so),l=r.dot(so);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var uo=new V,fo=new B,po=0,mo=class extends yn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:po++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=dn,this.updateRanges=[],this.gpuType=te,this.version=0,this._normalizationScale=e===void 0?void 0:En(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix4(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyNormalMatrix(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.transformDirection(e),this.setXYZ(t,uo.x,uo.y,uo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=En(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=En(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ho=class extends mo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},go=class extends mo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},_o=class extends mo{constructor(e,t,n){super(new Float32Array(e),t,n)}},vo=new xa,yo=new V,bo=new V,xo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?vo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);let t=yo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(yo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(bo)),this.expandByPoint(yo.copy(e.center).sub(bo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},So=0,Co=new U,wo=new Ci,To=new V,Eo=new xa,es=new xa,ts=new V,ns=new V,rs=new V,is=class e extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=Cn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?go:ho)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Co.makeRotationFromQuaternion(e),this.applyMatrix4(Co),this}rotateX(e){return Co.makeRotationX(e),this.applyMatrix4(Co),this}rotateY(e){return Co.makeRotationY(e),this.applyMatrix4(Co),this}rotateZ(e){return Co.makeRotationZ(e),this.applyMatrix4(Co),this}translate(e,t,n){return Co.makeTranslation(e,t,n),this.applyMatrix4(Co),this}scale(e,t,n){return Co.makeScale(e,t,n),this.applyMatrix4(Co),this}lookAt(e){return wo.lookAt(e),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(To).negate(),this.translate(To.x,To.y,To.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new _o(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Eo.setFromBufferAttribute(n),this.morphTargetsRelative?(ns.addVectors(this.boundingBox.min,Eo.min),rs.addVectors(this.boundingBox.max,Eo.max),this.boundingBox.expandByPoint(ns),this.boundingBox.expandByPoint(rs)):(this.boundingBox.expandByPoint(Eo.min),this.boundingBox.expandByPoint(Eo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(Eo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];es.setFromBufferAttribute(n),this.morphTargetsRelative?(ns.addVectors(Eo.min,es.min),rs.addVectors(Eo.max,es.max),Eo.expandByPoint(ns),Eo.expandByPoint(rs)):(Eo.expandByPoint(es.min),Eo.expandByPoint(es.max))}Eo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ts.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ts));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ts.fromBufferAttribute(a,t),o&&(To.fromBufferAttribute(e,t),ts.add(To)),r=Math.max(r,n.distanceToSquared(ts))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new mo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new mo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ts.fromBufferAttribute(e,t),ts.normalize(),e.setXYZ(t,ts.x,ts.y,ts.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new mo(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},as=new V,os=new V,ss=new H,cs=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=as.subVectors(n,t).cross(os.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(as),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ss.getNormalMatrix(e),r=this.coplanarPoint(as).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ls=0,us=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ls++}),this.uuid=Cn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new W(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=un,this.stencilZFail=un,this.stencilZPass=un,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new W().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ds=new V,fs=new V,ps=new V,ms=new V,hs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fs.copy(e).add(t).multiplyScalar(.5),ps.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(fs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ps),o=ms.dot(this.direction),s=-ms.dot(ps),c=ms.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fs).addScaledVector(ps,d),f}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let n=ds.dot(this.direction),r=ds.dot(ds)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ne*(le*D+ue*A+de*N);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gs=class extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_s=new U,vs=new hs,ys=new xo,bs=new V,xs=new V,Ss=new V,Cs=new V,ws=new V,Ts=new V,Es=new V,ec=new B,tc=new B,nc=new B,rc=new _r,ic=new _r,ac=new V,oc=new V,sc=class extends Ci{constructor(e=new is,t=new gs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ic.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(rc.fromBufferAttribute(a[e],t),o?ic.addScaledVector(rc,r):ic.addScaledVector(rc.sub(n),r))}n.add(ic)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ys.copy(n.boundingSphere),ys.applyMatrix4(i),vs.copy(e.ray).recast(e.near),ys.containsPoint(vs.origin)===!1&&(vs.intersectSphere(ys,bs)===null||vs.origin.distanceToSquared(bs)>(e.far-e.near)**2)||(_s.copy(i).invert(),vs.copy(e.ray).applyMatrix4(_s),(n.boundingBox===null||vs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=cc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=cc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=cc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=cc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function cc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,xs),e.getVertexAttribute(`position`,c,Ss),e.getVertexAttribute(`position`,l,Cs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;oc.copy(s),oc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(oc);return c<n.near||c>n.far?null:{distance:c,point:oc.clone(),object:e}}(e,t,n,r,xs,Ss,Cs,ac);if(u){let t=new V;ba.getBarycoord(ac,xs,Ss,Cs,t),i&&(e.getVertexAttribute(`uv`,s,ec),e.getVertexAttribute(`uv`,c,tc),e.getVertexAttribute(`uv`,l,nc),u.uv=new B().addScaledVector(ec,t.x).addScaledVector(tc,t.y).addScaledVector(nc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ec),e.getVertexAttribute(`uv1`,c,tc),e.getVertexAttribute(`uv1`,l,nc),u.uv1=new B().addScaledVector(ec,t.x).addScaledVector(tc,t.y).addScaledVector(nc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ws),e.getVertexAttribute(`normal`,c,Ts),e.getVertexAttribute(`normal`,l,Es),u.normal=new V().addScaledVector(ws,t.x).addScaledVector(Ts,t.y).addScaledVector(Es,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new V,materialIndex:0};ba.getNormal(xs,Ss,Cs,n.normal),u.face=n,u.barycoord=t}return u}var lc=new _r,uc=new _r,dc=new _r,fc=new _r,pc=new _r,mc=new V,hc=new xo,gc=new U,_c=new hs,vc=class extends sc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=y,this.bindMatrix=new U,this.bindMatrixInverse=new U,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,mc),this.boundingSphere.expandByPoint(mc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hc.copy(this.boundingSphere),hc.applyMatrix4(r),e.ray.intersectsSphere(hc)!==!1&&(gc.copy(r).invert(),_c.copy(e.ray).applyMatrix4(gc),this.boundingBox===null||_c.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,_c))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(pc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,pc),n.x=pc.x,n.y=pc.y,n.z=pc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _r,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;uc.fromBufferAttribute(r.attributes.skinIndex,e),dc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(lc.copy(t),t.set(0,0,0,0)):(lc.set(t.x,t.y,t.z,1),t.set(0,0,0)),lc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=dc.getComponent(e);if(r!==0){let i=uc.getComponent(e);fc.copy(lc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(fc,r)}}return t.isVector4&&(t.w=lc.w),t.applyMatrix4(this.bindMatrixInverse)}},yc=class extends Ci{constructor(){super(),this.isBone=!0,this.type=`Bone`}},bc=class extends gr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=C,l=C,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xc=new U,Sc=new U,Cc=class e{constructor(e=[],t=[]){this.uuid=Cn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new U)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new U;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Sc;xc.multiplyMatrices(i,t[r]),xc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bc(t,e,e,ue,te);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new yc),this.bones.push(i),this.boneInverses.push(new U().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},wc=class extends mo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tc=new U,Ec=new U,el=[],tl=new xa,nl=new U,rl=new sc,il=new xo,al=class extends sc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,nl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),tl.copy(e.boundingBox).applyMatrix4(Tc),this.boundingBox.union(tl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tc),il.copy(e.boundingSphere).applyMatrix4(Tc),this.boundingSphere.union(il)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(rl.geometry=this.geometry,rl.material=this.material,rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),il.copy(this.boundingSphere),il.applyMatrix4(n),e.ray.intersectsSphere(il)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Tc),Ec.multiplyMatrices(n,Tc),rl.matrixWorld=Ec,rl.raycast(e,el);for(let e=0,n=el.length;e<n;e++){let n=el[e];n.instanceId=i,n.object=this,t.push(n)}el.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(r*this.count),r,this.count,pe,te));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ol=new xo,sl=new B(.5,.5),cl=new V,ll=class{constructor(e=new cs,t=new cs,n=new cs,r=new cs,i=new cs,a=new cs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ol.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ol.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ol)}intersectsSprite(e){return ol.center.set(0,0,0),ol.radius=.7071067811865476+sl.distanceTo(e.center),ol.applyMatrix4(e.matrixWorld),this.intersectsSphere(ol)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(cl.x=r.normal.x>0?e.max.x:e.min.x,cl.y=r.normal.y>0?e.max.y:e.min.y,cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ul=new U,dl=class e{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ul.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ll),n[e].setFromProjectionMatrix(ul,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ll),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fl=class extends gr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pl=class extends gr{constructor(e,t,n=ee,r,i,a,o=C,s=C,c,l=de,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ml=class extends pl{constructor(e,t=ee,n=301,r,i,a=C,o=C,s,c=de){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hl=class extends gr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gl=class e extends is{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new _o(c,3)),this.setAttribute(`normal`,new _o(l,3)),this.setAttribute(`uv`,new _o(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_l=class e extends is{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new _o(a,3)),this.setAttribute(`normal`,new _o(o,3)),this.setAttribute(`uv`,new _o(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vl=class e extends is{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new _o(u,3)),this.setAttribute(`normal`,new _o(d,3)),this.setAttribute(`uv`,new _o(f,2));function _(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yl=class e extends vl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bl=class e extends is{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new _o(p,3)),this.setAttribute(`normal`,new _o(m,3)),this.setAttribute(`uv`,new _o(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xl=class extends us{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new W(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Sl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wl(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cl(e){let t={};for(let n=0;n<e.length;n++){let r=Sl(e[n]);for(let e in r)t[e]=r[e]}return t}function wl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:or.workingColorSpace}var El={clone:Sl,merge:Cl},eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nu=class extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eu,this.fragmentShader=tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new W().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _r().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new U().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ru=class extends nu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},iu=class extends us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new W(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},au=class extends us{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new W(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new W(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ou=class extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=an,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},su=class extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function lu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var uu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},du=class extends uu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tn,endingEnd:tn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case nn:i=e,o=2*t-n;break;case rn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case nn:a=e,s=2*n-t;break;case rn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fu=class extends uu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},pu=class extends uu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mu=class extends uu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_u(n,t,g,y,r);i[p]=hu(x,o,_,b,m)}return i}};function hu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function gu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _u(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=hu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=gu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var vu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=cu(t,this.TimeBufferType),this.values=cu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cu(e.times,Array),values:cu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),lu(e.settings)&&(n.settings={inTangents:cu(e.settings.inTangents,Array),outTangents:cu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new du(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wt:t=this.InterpolantFactoryMethodDiscrete;break;case Tt:t=this.InterpolantFactoryMethodLinear;break;case Et:t=this.InterpolantFactoryMethodSmooth;break;case en:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wt;case this.InterpolantFactoryMethodLinear:return Tt;case this.InterpolantFactoryMethodSmooth:return Et;case this.InterpolantFactoryMethodBezier:return en}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;lu(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;lu(this.settings)&&(bu(this.settings.inTangents,e),bu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Et,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,lu(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function bu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}vu.prototype.ValueTypeName=``,vu.prototype.TimeBufferType=Float32Array,vu.prototype.ValueBufferType=Float32Array,vu.prototype.DefaultInterpolation=Tt;var xu=class extends vu{constructor(e,t,n){super(e,t,n)}};xu.prototype.ValueTypeName=`bool`,xu.prototype.ValueBufferType=Array,xu.prototype.DefaultInterpolation=wt,xu.prototype.InterpolantFactoryMethodLinear=void 0,xu.prototype.InterpolantFactoryMethodSmooth=void 0;var Su=class extends vu{constructor(e,t,n,r){super(e,t,n,r)}};Su.prototype.ValueTypeName=`color`;var Cu=class extends vu{constructor(e,t,n,r){super(e,t,n,r)}};Cu.prototype.ValueTypeName=`number`;var wu=class extends uu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)er.slerpFlat(i,0,a,c-o,a,c,s);return i}},Tu=class extends vu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}};Tu.prototype.ValueTypeName=`quaternion`,Tu.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends vu{constructor(e,t,n){super(e,t,n)}};Eu.prototype.ValueTypeName=`string`,Eu.prototype.ValueBufferType=Array,Eu.prototype.DefaultInterpolation=wt,Eu.prototype.InterpolantFactoryMethodLinear=void 0,Eu.prototype.InterpolantFactoryMethodSmooth=void 0;var ed=class extends vu{constructor(e,t,n,r){super(e,t,n,r)}};ed.prototype.ValueTypeName=`vector`;var td=class extends Ci{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new W(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nd=class extends td{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new W(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rd=new U,id=new V,ad=new V,od=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=k,this.map=null,this.mapPass=null,this.matrix=new U,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new _r(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;id.setFromMatrixPosition(e.matrixWorld),t.position.copy(id),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){rd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(rd,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sd=new V,cd=new er,ld=new V,ud=class extends Ci{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new U,this.projectionMatrix=new U,this.projectionMatrixInverse=new U,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sd,cd,ld),ld.x===1&&ld.y===1&&ld.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sd,cd,ld.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(sd,cd,ld),ld.x===1&&ld.y===1&&ld.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sd,cd,ld.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},dd=new V,fd=new B,pd=new B,md=class extends ud{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sn*2*Math.atan(Math.tan(xn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){dd.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(dd.x,dd.y).multiplyScalar(-e/dd.z),dd.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(dd.x,dd.y).multiplyScalar(-e/dd.z)}getViewSize(e,t){return this.getViewBounds(e,fd,pd),t.subVectors(pd,fd)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hd=class extends ud{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gd=class extends od{constructor(){super(new hd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_d=class extends td{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.shadow=new gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vd=-90,yd=1,bd=class extends Ci{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new md(vd,yd,e,t);r.layers=this.layers,this.add(r);let i=new md(vd,yd,e,t);i.layers=this.layers,this.add(i);let a=new md(vd,yd,e,t);a.layers=this.layers,this.add(a);let o=new md(vd,yd,e,t);o.layers=this.layers,this.add(o);let s=new md(vd,yd,e,t);s.layers=this.layers,this.add(s);let c=new md(vd,yd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xd=class extends md{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sd=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cd=`[^\\[\\]\\.:\\/]`,wd=`((?:WC+[\\/:])*)`.replace(`WC`,Cd),Td=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cd),Ed=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cd),ef=RegExp(`^`+wd+`([^\\[\\]:\\/]+)?`+Td+Ed+`$`),tf=[`material`,`materials`,`bones`,`map`],nf=[`__proto__`,`constructor`,`prototype`],rf=class{constructor(e,t,n){let r=n||af.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},af=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sd,``)}static parseTrackName(e){let t=ef.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tf.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(nf.includes(r)||nf.includes(n.objectIndex)||nf.includes(i)||nf.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function of(e,t,n,r){let i=function(e){switch(e){case k:case A:return{byteLength:1,components:1};case M:case j:case ne:return{byteLength:2,components:1};case re:case ie:return{byteLength:2,components:4};case ee:case N:case te:return{byteLength:4,components:1};case oe:case se:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ce:return e*t;case pe:case me:return e*t/i.components*i.byteLength;case he:case ge:return e*t*2/i.components*i.byteLength;case le:return e*t*3/i.components*i.byteLength;case ue:case _e:return e*t*4/i.components*i.byteLength;case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ce:case Te:return Math.max(e,16)*Math.max(t,8)/4;case Se:case we:return Math.max(e,8)*Math.max(t,8)/2;case Ee:case et:case nt:case rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case tt:case it:case at:case ot:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case st:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ct:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case lt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case P:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ft:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case mt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ht:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case I:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case gt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _t:case vt:case yt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case bt:case xt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case St:case Ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}af.Composite=rf,af.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},af.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},af.prototype.GetterByBindingType=[af.prototype._getValue_direct,af.prototype._getValue_array,af.prototype._getValue_arrayElement,af.prototype._getValue_toArray],af.prototype.SetterByBindingTypeAndVersioning=[[af.prototype._setValue_direct,af.prototype._setValue_direct_setNeedsUpdate,af.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[af.prototype._setValue_array,af.prototype._setValue_array_setNeedsUpdate,af.prototype._setValue_array_setMatrixWorldNeedsUpdate],[af.prototype._setValue_arrayElement,af.prototype._setValue_arrayElement_setNeedsUpdate,af.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[af.prototype._setValue_fromArray,af.prototype._setValue_fromArray_setNeedsUpdate,af.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],h=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},h.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sf(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var G={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},lf=class extends yr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new fl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gl(5,5,5),i=new nu({name:`CubemapFromEquirect`,uniforms:Sl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new sc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=E),new bd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},uf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bd(1,10,null),this._boxMesh=new sc(new gl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function df(e,t,n){return new lf(e,{minFilter:O,generateMipmaps:t,type:ne,colorSpace:sn,depthBuffer:n})}function ff(e,t,n){return new nu({name:e,uniforms:t,vertexShader:G.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pf(e){return ff(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mf(e){return ff(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hf=256,gf=256,_f=512,vf=class{constructor(e){this._cubeMapGenerator=new uf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Tn(6/i),16),hf),o=Math.min(2*a,gf),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=df(a,!1,!1),n.texture.minFilter=E);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ff(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tn(n),gf),_f);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=df(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new W(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new W(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new W(0xffffff)},opacity:{value:1},center:{value:new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},yf={basic:{uniforms:Cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:G.meshbasic_vert,fragmentShader:G.meshbasic_frag},lambert:{uniforms:Cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:G.meshlambert_vert,fragmentShader:G.meshlambert_frag},phong:{uniforms:Cl([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:G.meshphong_vert,fragmentShader:G.meshphong_frag},standard:{uniforms:Cl([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag},toon:{uniforms:Cl([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new W(0)}}]),vertexShader:G.meshtoon_vert,fragmentShader:G.meshtoon_frag},matcap:{uniforms:Cl([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:G.meshmatcap_vert,fragmentShader:G.meshmatcap_frag},points:{uniforms:Cl([K.points,K.fog]),vertexShader:G.points_vert,fragmentShader:G.points_frag},dashed:{uniforms:Cl([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:G.linedashed_vert,fragmentShader:G.linedashed_frag},depth:{uniforms:Cl([K.common,K.displacementmap]),vertexShader:G.depth_vert,fragmentShader:G.depth_frag},normal:{uniforms:Cl([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:G.meshnormal_vert,fragmentShader:G.meshnormal_frag},sprite:{uniforms:Cl([K.sprite,K.fog]),vertexShader:G.sprite_vert,fragmentShader:G.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:G.background_vert,fragmentShader:G.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:G.backgroundCube_vert,fragmentShader:G.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:G.cube_vert,fragmentShader:G.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:G.equirect_vert,fragmentShader:G.equirect_frag},distance:{uniforms:Cl([K.common,K.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:G.distance_vert,fragmentShader:G.distance_frag},shadow:{uniforms:Cl([K.lights,K.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:G.shadow_vert,fragmentShader:G.shadow_frag}};yf.physical={uniforms:Cl([yf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:G.meshphysical_vert,fragmentShader:G.meshphysical_frag};var bf={r:0,b:0,g:0},xf=new U,Sf=new H;Sf.set(-1,0,0,0,1,0,0,0,1);function Cf(e,t,n,r,i,a){let o=new W(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vf(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(bf,Tl(e)),n.buffers.color.setClear(bf.r,bf.g,bf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new sc(new gl(1,1,1),new nu({name:`BackgroundCubeMaterial`,uniforms:Sl(yf.backgroundCube.uniforms),vertexShader:yf.backgroundCube.vertexShader,fragmentShader:yf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sf),l.material.toneMapped=or.getTransfer(i.colorSpace)!==ln,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new sc(new bl(2,2),new nu({name:`BackgroundMaterial`,uniforms:Sl(yf.background.uniforms),vertexShader:yf.background.vertexShader,fragmentShader:yf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=or.getTransfer(i.colorSpace)!==ln,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Tf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ef(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ep(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cs,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tp=256,np=3,rp=20,ip=256,ap=16,op=3,sp=new V,cp=new W,lp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=sp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(cp));let h=new bd(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tp,Tn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=df(e,!1,!1),n=Math.log2(e)-np;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=df(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ff(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ip}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ff(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ap);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-op)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ip*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ff(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function up(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new lp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new lp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new lf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function dp(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_n(`WebGLRenderer: `+e+` extension not supported.`),t}}}function fp(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?go:ho)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function pp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function mp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function hp(e,t,n){let r=new WeakMap,i=new _r;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new br(h,p,m,u);g.type=te,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new B(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function gp(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var _p={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function vp(e,t,n,r,i,a){let o=new yr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new is;u.setAttribute(`position`,new _o([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _o([0,2,0,0,2,0],2));let d=new ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new sc(u,d),p=new hd(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yr(t,n,{type:ne,depthBuffer:!1,stencilBuffer:!1}),c=new yr(t,n,{type:ne,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pl(t,n),a===!0&&(l.format=fe,l.type=ae)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},or.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=_p[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var yp=new gr,bp=new pl(1,1),xp=new ml(1),Sp=new br,Cp=new xr,wp=new fl,Tp=[],Ep=[],em=new Float32Array(16),tm=new Float32Array(9),nm=new Float32Array(4);function rm(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Tp[i];if(a===void 0&&(a=new Float32Array(i),Tp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function im(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function am(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function om(e,t){let n=Ep[t];n===void 0&&(n=new Int32Array(t),Ep[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function sm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function cm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(im(n,t))return;e.uniform2fv(this.addr,t),am(n,t)}}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(im(n,t))return;e.uniform3fv(this.addr,t),am(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(im(n,t))return;e.uniform4fv(this.addr,t),am(n,t)}}function dm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(im(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),am(n,t)}else{if(im(n,r))return;nm.set(r),e.uniformMatrix2fv(this.addr,!1,nm),am(n,r)}}function fm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(im(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),am(n,t)}else{if(im(n,r))return;tm.set(r),e.uniformMatrix3fv(this.addr,!1,tm),am(n,r)}}function pm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(im(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),am(n,t)}else{if(im(n,r))return;em.set(r),e.uniformMatrix4fv(this.addr,!1,em),am(n,r)}}function mm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(im(n,t))return;e.uniform2iv(this.addr,t),am(n,t)}}function gm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(im(n,t))return;e.uniform3iv(this.addr,t),am(n,t)}}function _m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(im(n,t))return;e.uniform4iv(this.addr,t),am(n,t)}}function vm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ym(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(im(n,t))return;e.uniform2uiv(this.addr,t),am(n,t)}}function bm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(im(n,t))return;e.uniform3uiv(this.addr,t),am(n,t)}}function xm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(im(n,t))return;e.uniform4uiv(this.addr,t),am(n,t)}}function Sm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Cm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Sm(bp):yp,n.setTexture2D(t||a,i)}function wm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Cp,i)}function Tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Sm(xp):wp,n.setTextureCube(t||a,i)}function Em(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Sp,i)}function eh(e,t){e.uniform1fv(this.addr,t)}function th(e,t){let n=rm(t,this.size,2);e.uniform2fv(this.addr,n)}function nh(e,t){let n=rm(t,this.size,3);e.uniform3fv(this.addr,n)}function rh(e,t){let n=rm(t,this.size,4);e.uniform4fv(this.addr,n)}function ih(e,t){let n=rm(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ah(e,t){let n=rm(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function oh(e,t){let n=rm(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function sh(e,t){e.uniform1iv(this.addr,t)}function ch(e,t){e.uniform2iv(this.addr,t)}function lh(e,t){e.uniform3iv(this.addr,t)}function uh(e,t){e.uniform4iv(this.addr,t)}function dh(e,t){e.uniform1uiv(this.addr,t)}function fh(e,t){e.uniform2uiv(this.addr,t)}function ph(e,t){e.uniform3uiv(this.addr,t)}function mh(e,t){e.uniform4uiv(this.addr,t)}function hh(e,t,n){let r=this.cache,i=t.length,a=om(n,i),o;im(r,a)||(e.uniform1iv(this.addr,a),am(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Sm(bp):yp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function gh(e,t,n){let r=this.cache,i=t.length,a=om(n,i);im(r,a)||(e.uniform1iv(this.addr,a),am(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Cp,a[e])}function _h(e,t,n){let r=this.cache,i=t.length,a=om(n,i),o;im(r,a)||(e.uniform1iv(this.addr,a),am(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Sm(xp):wp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function vh(e,t,n){let r=this.cache,i=t.length,a=om(n,i);im(r,a)||(e.uniform1iv(this.addr,a),am(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Sp,a[e])}var yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return sm;case 35664:return cm;case 35665:return lm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return hm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return vm;case 36294:return ym;case 36295:return bm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}(t.type)}},bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return eh;case 35664:return th;case 35665:return nh;case 35666:return rh;case 35674:return ih;case 35675:return ah;case 35676:return oh;case 5124:case 35670:return sh;case 35667:case 35671:return ch;case 35668:case 35672:return lh;case 35669:case 35673:return uh;case 5125:return dh;case 36294:return fh;case 36295:return ph;case 36296:return mh;case 35678:case 36198:case 36298:case 36306:case 35682:return hh;case 35679:case 36299:case 36307:return gh;case 35680:case 36300:case 36308:case 36293:return _h;case 36289:case 36303:case 36311:case 36292:return vh}}(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function Ch(e,t){e.seq.push(t),e.map[t.id]=t}function wh(e,t,n){let r=e.name,i=r.length;for(Sh.lastIndex=0;;){let a=Sh.exec(r),o=Sh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ch(n,l===void 0?new yh(s,e,t):new bh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new xh(s),Ch(n,e)),n=e}}}var Th=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);wh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Eh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var eg=37297,tg=0,ng=new H;function rg(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var ig={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ag=new V;function og(e){return e!==``}function sg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ug(e){return e.replace(lg,dg)}function dg(e,t){let n=G[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ug(n)}var fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pg(e){return e.replace(fg,mg)}function mg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_g={302:`ENVMAP_MODE_REFRACTION`},vg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function yg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_g[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:vg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(og).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(og).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(og).join(`
`)).length>0&&(g+=`
`)):(h=[hg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(og).join(`
`),g=[hg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:G.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=ig[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,G.colorspace_pars_fragment,function(e,t){let n=function(e){or._getMatrix(ng,or.workingColorSpace,e);let t=`mat3( ${ng.elements.map(e=>e.toFixed(4))} )`;switch(or.getTransfer(e)){case cn:return[t,`LinearTransferOETF`];case ln:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(or.getLuminanceCoefficients(ag),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ag.x.toFixed(4)}, ${ag.y.toFixed(4)}, ${ag.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(og).join(`
`)),o=ug(o),o=sg(o,n),o=cg(o,n),s=ug(s),s=sg(s,n),s=cg(s,n),o=pg(o),s=pg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Eh(i,i.VERTEX_SHADER,v),x=Eh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rg(i,b,`vertex`),n=rg(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Th(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,eg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var bg=0,xg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sg(e),t.set(e,n)),n}},Sg=class{constructor(e){this.id=bg++,this.code=e,this.usedTimes=0}};function Cg(e,t,n,r,i,a){let o=new ai,s=new xg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=yf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,dt=!!i.alphaHash,P=!!i.extensions,ft=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:or.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?pt.length-1:null,envMapSize:ie?pt[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:dt,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&or.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&or.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:P&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(P&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yf[t];n=El.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new yg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function wg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Tg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Eg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Tg),r.length>1&&r.sort(t||Eg),i.length>1&&i.sort(t||Eg)}}}function t_(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new e_,e.set(t,[i])):n>=r.length?(i=new e_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function n_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new W};break;case`SpotLight`:n={position:new V,direction:new V,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}var r_=0;function i_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function a_(e){let t=new n_,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new V,a=new U,o=new U;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(i_);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=r_++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function o_(e){let t=new a_(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function s_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new o_(e),t.set(n,[a])):r>=i.length?(a=new o_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,u_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],d_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],f_=new U,p_=new V,m_=new V;function h_(e,t,n){let r=new ll,i=new B,a=new B,o=new _r,s=new ou,c=new su,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new nu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:c_,fragmentShader:l_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new is;m.setAttribute(`position`,new mo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new sc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yr(i.x,i.y,{format:he,type:ne,minFilter:E,magFilter:E,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new pl(i.x,i.y,te),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=de,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=C,d.map.depthTexture.magFilter=C}else l.isPointLight?(d.map=new lf(i.x),d.map.depthTexture=new ml(i.x,ee)):(d.map=new yr(i.x,i.y),d.map.depthTexture=new pl(i.x,i.y,ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=de,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=E,d.map.depthTexture.magFilter=E):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=C,d.map.depthTexture.magFilter=C);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),p_.setFromMatrixPosition(l.matrixWorld),e.position.copy(p_),m_.copy(e.position),m_.add(u_[t]),e.up.copy(d_[t]),e.lookAt(m_),e.updateMatrixWorld(),n.makeTranslation(-p_.x,-p_.y,-p_.z),f_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(f_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yr(i.x,i.y,{format:he,type:ne}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function g_(e,t){let n=new function(){let t=!1,n=new _r,r=null,i=new _r(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new _r().fromArray(te),ie=new _r().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new W(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function __(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch(e){}function _(e,t){return g?new OffscreenCanvas(e,t):pn(`canvas`)}function v(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?cn:or.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let se=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Te(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),b=j(o.internalFormat,g,_,o.normalized,o.colorSpace),x=o.isVideoTexture!==!0,S=u.__version===void 0||c===!0,C=l.dataReady,w=N(o,h),T;if(me(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(b=M(o.format===fe,o.type),S){if(x)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,b,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,h.width,h.height,0,g,_,null)}}else if(f){x&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,w,b,h.width,h.height);for(let t=0;t<6;t++){T=m[t].mipmaps;for(let r=0;r<T.length;r++){let i=T[r];o.format===1023?x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?C&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,i.data)}}}else{if(T=o.mipmaps,x&&S){T.length>0&&w++;let t=Ee(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,w,b,t.width,t.height)}for(let t=0;t<6;t++)if(p){x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<T.length;r++){let i=T[r].image[t].image;x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,i.width,i.height,0,g,_,i.data)}}else{x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,g,_,m[t]);for(let r=0;r<T.length;r++){let i=T[r];x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ue={[b]:e.REPEAT,[x]:e.CLAMP_TO_EDGE,[S]:e.MIRRORED_REPEAT},de={[C]:e.NEAREST,[w]:e.NEAREST_MIPMAP_NEAREST,[T]:e.NEAREST_MIPMAP_LINEAR,[E]:e.LINEAR,[D]:e.LINEAR_MIPMAP_NEAREST,[O]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_n(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=C,s=s!==1003&&s!==1006&&a.mipmaps.length>0?w:C),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=or.getPrimaries(or.workingColorSpace),r=o.colorSpace===``?null:or.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=Te(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let g,_=o.mipmaps,b=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,C=N(o,r);if(o.isDepthTexture)h=M(o.format===fe,o.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,C,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,C,h,r.width,r.height),S&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(b){if(S){if(o.layerUpdates.size>0){let r=of(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,C,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,h,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=of(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,C,h,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,C,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<C;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(x||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(b&&x){let t=Ee(_[0]);n.texStorage2D(e.TEXTURE_2D,C,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(b){if(x){let t=Ee(r);n.texStorage2D(e.TEXTURE_2D,C,h,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ce(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);we(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Ce(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)we(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function xe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(i.__webglFramebuffer[0],t,0):be(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ye(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ye(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Se=[];function Ce(e){return Math.min(i.maxSamples,e.samples)}function we(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(or.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&xe(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&we(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ce(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&xe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(we(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Se.length=0,Se.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Se.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Se))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}m.clear(),d.clear()}}function v_(e,t){return{convert:function(n,r=``){let i,a=or.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,x_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nu({vertexShader:y_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sc(new bl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S_=class extends yn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new x_,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new B,C=null,w=null,T=new md;T.viewport=new _r;let E=new md;E.viewport=new _r;let D=[T,E],O=new xd,A=null,j=null;function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ne(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ei,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,te),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?fe:de,a=_.stencil?ae:ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yr(d.textureWidth,d.textureHeight,{format:ue,type:k,depthTexture:new pl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yr(f.framebufferWidth,f.framebufferHeight,{format:ue,type:k,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(A!==O.near||j!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),A=O.near,j=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ne(O,i);for(let e=0;e<a.length;e++)ne(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Sn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new sf;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new md,o.layers.enable(n),o.viewport=new _r,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new hl,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},C_=new U,w_=new H;w_.set(-1,0,0,0,1,0,0,0,1);function T_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(w_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function E_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t1=null,n1=class{constructor(e={}){let{canvas:t=function(){let e=pn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=k}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([_e,ge,me]),g=new Set([k,ee,M,ae,re,ie]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,C=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,A=!1,j=null,N=null,te=null,oe=null;this._outputColorSpace=on;let se=0,ce=0,le=null,ue=-1,de=null,fe=new _r,pe=new _r,ve=null,ye=new W(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new _r(0,0,xe,Se),et=new _r(0,0,xe,Se),tt=!1,nt=new ll,rt=new dl,it=!1,at=!1,ot=new U,st=new V,ct=new _r,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return le===null?Ce:1}let P=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,F,ht,I,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an,sn,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,mn,!1),t.addEventListener(`webglcontextcreationerror`,gn,!1),P===null){let t=`webgl2`;if((P=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),R(`WebGLRenderer: `+e.message),e}function ln(){pt=new dp(P),pt.init(),an=new v_(P,pt),mt=new Ef(P,pt,e,an),F=new g_(P,pt),mt.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),N=P.createFramebuffer(),te=P.createFramebuffer(),oe=P.createFramebuffer(),ht=new mp(P),I=new wg,gt=new __(P,pt,F,I,mt,an,ht),_t=new up(D),vt=new cf(P),sn=new wf(P,vt),yt=new fp(P,vt,ht,sn),bt=new gp(P,yt,vt,sn,ht),tn=new hp(P,mt,gt),Tt=new ep(I),xt=new Cg(D,_t,pt,mt,sn,Tt),St=new T_(D,I),Ct=new t_,wt=new s_(pt),en=new Cf(D,_t,F,bt,p,s),Et=new h_(D,bt,mt),cn=new E_(P,ht,mt,F),nn=new Tf(P,pt,ht),rn=new pp(P,pt,ht),ht.programs=xt.programs,D.capabilities=mt,D.extensions=pt,D.properties=I,D.renderLists=Ct,D.shadowMap=Et,D.state=F,D.info=ht}m!==1009&&(T=new vp(m,t.width,t.height,o,r,i));let un=new S_(D,P);function dn(e){e.preventDefault(),hn(`WebGLRenderer: Context Lost.`),A=!0}function mn(){hn(`WebGLRenderer: Context Restored.`),A=!1;let e=ht.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;ln(),ht.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function gn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _n(e){let t=e.target;t.removeEventListener(`dispose`,_n),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){xt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&xt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function vn(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),it===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=un,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){un.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.viewport(fe.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),F.scissor(pe.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){F.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=h.has(t)}if(e){let e=le.texture.type,t=g.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,mn,!1),t.removeEventListener(`webglcontextcreationerror`,gn,!1),T!==null&&T.dispose(),en.dispose(),Ct.dispose(),wt.dispose(),gt.dispose(),I.dispose(),_t.dispose(),bt.dispose(),yt.dispose(),sn.dispose(),cn.dispose(),xt.dispose(),un.dispose(),un.removeEventListener(`sessionstart`,bn),un.removeEventListener(`sessionend`,xn),Sn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),gt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?D.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:or.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=_t.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=S.state.lights;if(it===!0&&(at===!0||e!==de)){let t=e===de&&r.id===ue;Tt.setState(r,e,t)}let C=!1,w=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?C=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?C=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===B(S.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(w=!0):C=!0:C=!0:(C=!0,v.__version=r.version);let T=v.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):er(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,T,v));let O=!1,k=!1,A=!1,M=T.getUniforms(),N=v.uniforms;if(F.useProgram(T.program)&&(A=k=O=!0),r.id!==ue&&(ue=r.id,k=!0),O||de!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),M.setValue(P,`projectionMatrix`,e.projectionMatrix),M.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=M.map.cameraPosition;t!==void 0&&t.setValue(P,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&M.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&M.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,A=k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&M.setValue(P,`sunShadowMap`,b.state.sunShadowMap,gt),b.state.directionalShadowMap.length>0&&M.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,gt),b.state.spotShadowMap.length>0&&M.setValue(P,`spotShadowMap`,b.state.spotShadowMap,gt),b.state.pointShadowMap.length>0&&M.setValue(P,`pointShadowMap`,b.state.pointShadowMap,gt)),i.isSkinnedMesh){M.setOptional(P,i,`bindMatrix`),M.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),M.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(M.setOptional(P,i,`batchingTexture`),M.setValue(P,`batchingTexture`,i._matricesTexture,gt),M.setOptional(P,i,`batchingIdTexture`),M.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),M.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&M.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&tn.update(i,n,T),(k||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,M.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(t1===null&&(t1=new bc(e1,16,16,he,ne),t1.name=`DFG_LUT`,t1.minFilter=E,t1.magFilter=E,t1.wrapS=x,t1.wrapT=x,t1.generateMipmaps=!1,t1.needsUpdate=!0),t1)),k){if(M.setValue(P,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,A),a&&r.fog===!0&&St.refreshFogUniforms(N,a),St.refreshMaterialUniforms(N,r,Ce,Se,S.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of S.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}Th.upload(P,tr(v),N,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Th.upload(P,tr(v),N,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&M.setValue(P,`center`,i.center),M.setValue(P,`modelViewMatrix`,i.modelViewMatrix),M.setValue(P,`normalMatrix`,i.normalMatrix),M.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,T),cn.bind(n,T)}}return T}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=yt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;sn.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=vt.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*dt()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*dt()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?vt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),S=wt.get(n),S.init(t),w.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),j!==null&&j.updateLights(S.state.lightsArray),at=this.localClippingEnabled,(it=Tt.init(this.clippingPlanes,at))===!0&&Tt.setGlobalState(this.clippingPlanes,t),j!==null&&Et.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vn(o,n,t,e),r.add(o)}else vn(i,n,t,e),r.add(i)}}),S=w.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yn=null;function bn(){Sn.stop()}function xn(){Sn.start()}let Sn=new sf;function Cn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=bt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=bt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ct.z,s,t)}}else a.visible&&b.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Cn(i[e],t,n,r)}function z(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),it===!0&&Tt.setGlobalState(D.clippingPlanes,n),r&&F.viewport(fe.copy(r)),i.length>0&&Tn(i,t,n),a.length>0&&Tn(a,t,n),o.length>0&&Tn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function wn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new yr(1,1,{generateMipmaps:!0,type:e?ne:k,minFilter:O,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:or.workingColorSpace})}let a=S.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(ye),(be=D.getClearAlpha())<1&&D.setClearColor(0xffffff,.5),D.clear(),ut&&en.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),it===!0&&Tt.setGlobalState(D.clippingPlanes,r),Tn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(ye,be),d!==void 0&&(r.viewport=d),D.toneMapping=u}function Tn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function B(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=lt);let r=I.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=xt.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),c=xt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_n),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=xt.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,D),d=xt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=B(S.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Th.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function H(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}Sn.setAnimationLoop(function(e){yn&&yn(e)}),typeof self<`u`&&Sn.setContext(self),this.setAnimationLoop=function(e){yn=e,un.setAnimationLoop(e),e===null?Sn.stop():Sn.start()},un.addEventListener(`sessionstart`,bn),un.addEventListener(`sessionend`,xn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=un.enabled===!0&&un.isPresenting===!0,r=T!==null&&(le===null||n)&&T.begin(D,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),un.enabled===!0&&un.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(un.cameraAutoUpdate===!0&&un.updateCamera(t),t=un.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,le),S=wt.get(e,w.length),S.init(t),S.state.textureUnits=gt.getTextureUnits(),w.push(S),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,fn,t.reversedDepth),at=this.localClippingEnabled,it=Tt.init(this.clippingPlanes,at),b=Ct.get(e,C.length),b.init(),C.push(b),this.info.render.frame++,un.enabled===!0&&un.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&Cn(e,t,-1/0,D.sortObjects)}Cn(e,t,0,D.sortObjects),b.finish(),j!==null&&j.updateLights(S.state.lightsArray),D.sortObjects===!0&&b.sort(we,Te),(ut=un.enabled===!1||un.isPresenting===!1||un.hasDepthSensing()===!1)&&en.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&Tt.beginShadows();let i=S.state.shadowsArray;if(Et.render(i,e,t),it===!0&&Tt.endShadows(),(r&&T.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)wn(n,r,e,i[t]);ut&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];z(b,e,n,n.viewport)}}else r.length>0&&wn(n,r,e,t),ut&&en.render(e),z(b,e,t)}le!==null&&ce===0&&(gt.updateMultisampleRenderTarget(le),gt.updateRenderTargetMipmap(le)),r&&T.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),sn.resetDefaultState(),ue=-1,de=null,w.pop(),w.length>0?(S=w[w.length-1],gt.setTextureUnits(S.state.textureUnits),it===!0&&Tt.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,C.pop(),b=C.length>0?C[C.length-1]:null,j!==null&&j.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),ve=e.scissorTest,F.viewport(fe),F.scissor(pe),F.setScissorTest(ve),ue=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),ve=e.scissorTest}else fe.copy(Ee).multiplyScalar(Ce).round(),pe.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=N),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(fe),F.scissor(pe),F.setScissorTest(ve),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=H(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=H(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,te),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,F.reset(),sn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=or._getDrawingBufferColorSpace(e),t.unpackColorSpace=or._getUnpackColorSpace()}},r1={legFrontLeft:0,legFrontRight:1,legHindLeft:2,legHindRight:3},i1=e=>r1[e],a1=[0,.5],o1={cadence:.55,duty:.68,stride:.8,reach:0,rise:0,lands:[.25,.75,0,.5],upright:a1},s1={cadence:.32,duty:.76,stride:.6,reach:0,rise:0,lands:[.25,.75,0,.5],upright:a1},c1={cadence:1.05,duty:.42,stride:.86,reach:.12,rise:.05,lands:[.5,1,0,.5],upright:a1},l1={cadence:1.1,duty:.3,stride:.96,reach:.2,rise:.12,lands:[.42,.56,0,.14],upright:a1},u1={cadence:1.55,duty:.2,stride:1,reach:.22,rise:.16,lands:[.5,.6,0,.1],upright:a1},d1={cadence:.78,duty:.44,stride:.62,reach:.1,rise:.62,lands:[0,.02,.05,.07],upright:[0,.03]},f1={cadence:.68,duty:.62,stride:.72,reach:.05,rise:.05,lands:[.25,.75,0,.5],upright:a1},p1=[.5,.56,0,.02];function m1(e,t,n){return t===`upright`?n<2?0:e.upright[n-2]:t===`hops`&&e!==d1&&e.duty<.5?p1[n]:e.lands[n]}(({stride:e,cadence:t,duty:n})=>e*t/n)(o1);var h1=e=>e-Math.floor(e);function g1(e,{duty:t,stride:n,reach:r},i={z:0,lift:0}){if(e<t)return i.z=n*(.5-e/t),i.lift=0,i;let a=(e-t)/(1-t),o=a*a*(3-2*a),s=n*(1-t)/t*r*a*(1-a)*(1-2*a);return i.z=n*(o-.5)-s,i.lift=Math.sin(Math.PI*a)**2,i}function _1(e,{duty:t,stride:n},r){if(e<t)return r.share=-1,r;let i=n/t;return r.from=-n/2-(e-t)*i,r.to=n/2+(1-e)*i,r.share=(e-t)/(1-t),r}var v1=[[`stand`,`Stehend`],[`slow`,`Langsam`],[`walk`,`Normal`],[`trot`,`Trabend`],[`gallop`,`Galoppierend`],[`race`,`Rasend schnell`],[`jump`,`Springend`],[`stumble`,`Stolpernd`],[`roll`,`Rollend`],[`fall`,`Fallend`],[`fly`,`Fliegend`],[`hover`,`Schwebend`],[`swim`,`Schwimmend`],[`dive`,`Tauchend`]],y1=v1.map(([e])=>e),b1=e=>y1.includes(e),x1=Object.fromEntries(y1.map((e,t)=>[e,t])),S1=e=>x1[e],C1=y1.map(e=>{var t;return(t={slow:s1,walk:o1,trot:c1,gallop:l1,race:u1,jump:d1,stumble:f1}[e])==null?null:t}),w1=y1.map((e,t)=>{var n,r,i;return(n=(r=(i=C1[t])==null?void 0:i.cadence)==null?{fall:.56,fly:.9,swim:.75,dive:.27}[e]:r)==null?0:n}),T1=y1.map(e=>{var t;return(t={fly:3.4,swim:1.1,dive:1.7}[e])==null?0:t}),E1=y1.map(e=>{var t;return(t={walk:1.6,trot:2,gallop:2.4,race:2.8,jump:2.2,stumble:2.2,roll:1.4,fall:3.2,fly:2.4,hover:1.3,swim:1.8,dive:1.5}[e])==null?1:t}),e0=x1.stand,t0=x1.roll,n0=3.7,r0=.95,i0=1.3,a0=.8,o0=e=>e*e*(3-2*e);function s0(e=`stand`,t={}){var n;let r=x1[e],i=new Float32Array(y1.length);return i[r]=1,l({time:0,phase:0,beat:(n=t.time)==null?0:n,ground:0,turn:0,mix:i,from:i.slice(),target:r,progress:1,calm:!1},t)}var c0=()=>s0();function l0(e,t){t.share=t.cadence=t.duty=t.stride=t.reach=t.rise=0;for(let n=0;n<e.length;n++){let r=C1[n],i=e[n];r&&i!==0&&(t.share+=i,t.cadence+=i*r.cadence,t.duty+=i*r.duty,t.stride+=i*r.stride,t.reach+=i*r.reach,t.rise+=i*r.rise)}return t.share>0?(t.cadence/=t.share,t.duty/=t.share,t.reach/=t.share,t.rise/=t.share):t.duty=o1.duty,t}var u0={share:0,cadence:0,duty:0,stride:0,reach:0,rise:0};function d0(e,t=1){l0(e,u0);let n=u0.share>0?u0.stride*u0.cadence*t/u0.duty:0;return e.reduce((e,t,n)=>e+t*T1[n],n)}function f0(e,t,n,r=1,i=1){let{mix:a,from:o,calm:s}=e,c=x1[n],l=1;if(e.target!==c&&(e.target===t0&&e.turn>1&&Math.PI*2-e.turn>i0?l=1.6:(o.set(a),e.target=c,e.progress=0)),e.progress<1){e.progress=Math.min(1,e.progress+t/a0);let n=o0(e.progress);for(let t=0;t<a.length;t++)a[t]=o[t]+(+(t===e.target)-o[t])*n}let u=1-a[e0]-a[x1.slow]-a[x1.walk]-a[x1.hover],d=s?1+-.44999999999999996*u:1;l0(a,u0);let[f,p,m,h]=[0,0,0,0];for(let e=0;e<a.length;e++)w1[e]>0&&(f+=a[e]*w1[e],p+=a[e]),m+=a[e]*T1[e],h+=a[e]*E1[e];f=p>0?f/p*d*i:0,m=m*d+(u0.share>0?u0.stride*f*r/u0.duty:0);let g=e.turn;if(s)e.turn=0;else if(e.target===t0)e.turn=(g+t*n0*l*a[t0])%(Math.PI*2),m+=n0*l*a[t0]*r0;else if(g>0){let n=Math.PI*2-g;e.turn=g<=1?Math.max(0,g-t*n0*Math.max(.35,g)):n<=t*n0*Math.max(.35,n/i0)?0:g+t*n0*Math.max(.35,n/i0)}return e.time+=t,e.beat+=t*h,e.phase=p>0?e.phase+t*f:0,e.ground+=t*m,e}var p0=[1,2,4,8,16],m0=e=>e.averageFps>=29.5,h0=class extends Error{},g0=700,_0=3e3;async function v0(e,t,n=()=>{}){let r=()=>{if(t.aborted)throw new h0},i=async()=>{let t=await e.nextFrame();return r(),t},a=async()=>{e.setCameraPath(0);let t=await i();for(;await i()-t<g0;);let n=await i(),r=n,a=[];for(;r-n<_0;){e.setCameraPath((r-n)/_0);let t=await i();a.push(t-r),r=t}return function(e){if(e.length===0)return{averageFps:0,p95:0};let t=e.reduce((e,t)=>e+t,0),n=[...e].sort((e,t)=>e-t);return{averageFps:e.length*1e3/t,p95:n[Math.ceil(n.length*.95)-1]}}(a)};try{r();let t=[];for(let i of[`performance`,`highQuality`]){e.setAnimalCount(1),n(i,1);let{triangles:o,buildMs:s}=await e.prepare(i);r();let c=await a(),l=+!!m0(c);for(let t of p0.slice(1)){if(l===0||(e.setAnimalCount(t),n(i,t),!m0(await a())))break;l=t}t.push({mode:i,single:c,triangles:o,buildMs:s,maxAnimals:l})}return t}finally{e.restore()}}function y0(e,t){let n=[],r=[];for(let i=0;i<e.length-1;i++){let a=`seg${i}`;n.push({name:a,parent:i>0?`seg${i-1}`:void 0,at:e[i]}),r.push({kind:`capsule`,bone:a,from:e[i],to:e[i+1],radii:[t[i],t[i+1]]})}return{bones:n,shapes:r}}var b0={frequency:.3,amplitude:1};function q(e){var t,n,r,i,a;let[o,s]=e.chest,[c,u]=e.belly,[d,f]=e.rump,p=(t=e.tuck)==null?0:t,m={surface:e.surface,motion:b0,bones:[]};return{chest:l(l({},m),{},{traits:{form:e.forms[0],surface:e.coat,motion:`Hebt und senkt sich ruhig`},shapes:[{kind:`ellipsoid`,bone:`chest`,center:[0,s*-.02,0],radii:[o,s,.68]}],chest:{legX:o*.64,neck:[0,s*.3,.3]}}),belly:l(l({},m),{},{traits:{form:e.forms[1],surface:e.coat,motion:u>.7?`Schwingt weit nach`:`Schwingt kaum nach`},shapes:[{kind:`ellipsoid`,bone:`spine`,center:[0,p,0],radii:[c,u,.95*((n=e.span)==null?1:n)]},...(r=(i=e.back)==null?void 0:i.shapes)==null?[]:r],details:(a=e.back)==null?void 0:a.details,span:e.span}),rump:l(l({},m),{},{traits:{form:e.forms[2],surface:e.coat,motion:`Wiegt sich beim Gehen`},shapes:[{kind:`ellipsoid`,bone:`pelvis`,center:[0,.02,.08],radii:[d,f,.6]}],rump:{legX:d*.62,tail:[0,f*.4,-.42]}})}}var x0={whip:{points:[[0,0,.05],[0,-.08,-.35],[0,-.3,-.7],[0,-.42,-1.1],[0,-.3,-1.45]],radii:[.12,.08,.065,.055,.04],frequency:.5,amplitude:22},slim:{points:[[0,0,.05],[0,-.2,-.17],[0,-.55,-.24],[0,-.88,-.25],[0,-1.12,-.24]],radii:[.1,.06,.045,.04,.035],frequency:.45,amplitude:16},stub:{points:[[0,0,.05],[0,.03,-.08],[0,.07,-.16],[0,.1,-.22]],radii:[.12,.15,.15,.1],frequency:1.6,amplitude:8},bushy:{points:[[0,0,.05],[0,-.06,-.3],[0,-.16,-.65],[0,-.16,-1.02],[0,-.05,-1.35]],radii:[.11,.13,.2,.2,.05],frequency:.6,amplitude:18},dock:{points:[[0,0,.08],[0,0,-.16],[0,-.16,-.3]],radii:[.1,.09,.06],frequency:.5,amplitude:14},reptile:{points:[[0,-.08,.2],[0,-.16,-.4],[0,-.26,-.95],[0,-.3,-1.5],[0,-.26,-2.1]],radii:[.36,.28,.19,.11,.03],frequency:.35,amplitude:16},curl:{points:[[0,0,.05],[0,.1,-.12],[.1,.2,-.16],[.04,.27,-.1],[-.06,.2,-.14]],radii:[.07,.05,.045,.04,.03],frequency:1.4,amplitude:10},fan:{points:[[0,0,.1],[0,.03,-.12],[0,.05,-.25]],radii:[.17,.12,.07],frequency:.5,amplitude:8},fluke:{points:[[0,-.02,.25],[0,-.08,-.35],[0,-.08,-.9],[0,-.02,-1.3]],radii:[.36,.27,.15,.08],frequency:.5,amplitude:14},fish:{points:[[0,0,.25],[0,0,-.25],[0,0,-.6],[0,0,-.8]],radii:[.36,.23,.11,.07],frequency:.7,amplitude:20}};function S0(e,t){var n,r,i,a,o,s;let c={form:t.form,surface:t.coat,motion:(n=t.motion)==null?`Pendelt`:n};if(e===`none`)return{traits:l(l({},c),{},{motion:`–`}),surface:t.surface,motion:{frequency:.5,amplitude:0},bones:[],shapes:[]};let{points:u,radii:d,frequency:f,amplitude:p}=x0[e],m=(r=t.size)==null?1:r,h=u.map(([e,t,n])=>[e*m,t*m,n*m]),g=h[h.length-1],_=`seg${h.length-2}`,v=(i=t.accent)==null?2762019:i,y=[...(a=t.details)==null?[]:a],b=(e,t)=>y.push({kind:`sheet`,bone:_,color:v,tipColor:t,rows:e});if(e===`fan`&&b([0,.5,1].map(e=>[-1,-.6,-.2,.2,.6,1].map(t=>[t*(.07+.3*e)*m,g[1]+(.02+.14*e)*m,g[2]-.62*e*(1-.18*t*t)*m+.04])),t.accentTip),e===`fluke`)for(let e of[1,-1])b([0,.5,1].map(t=>[.5,0,-.5].map(n=>[e*(.02+.52*t)*m,g[1],g[2]+(n*.36*(1-.8*t)-.3*t+.02)*m])),t.accentTip);if(e===`fish`)for(let e of[1,-1])b([0,.5,1].map(t=>[.5,0,-.5].map(n=>[0,g[1]+e*(.01+.5*t)*m,g[2]+(n*.34*(1-.7*t)-.38*t+.03)*m])),t.accentTip);return{traits:c,surface:t.surface,motion:{frequency:(o=t.frequency)==null?f:o,amplitude:(s=t.amplitude)==null?p:s},bones:h.slice(0,-1).map((e,t)=>({name:`seg${t}`,parent:t>0?`seg${t-1}`:void 0,at:e})),shapes:h.slice(0,-1).map((e,t)=>({kind:`capsule`,bone:`seg${t}`,from:e,to:h[t+1],radii:[d[t]*m,d[t+1]*m]})),details:y}}function C0(e,t,n,r=`Hartes Horn`){let i=t.flatMap(({points:e,radii:t,color:n,both:r=!0})=>(r?[1,-1]:[1]).map(r=>({kind:`tube`,bone:`base`,color:n,radii:t,points:e.map(([e,t,n])=>[e*r,t,n])})));return{traits:{form:n,surface:r,motion:`Unbewegt`},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[{name:`base`,at:[0,0,0]}],shapes:[],details:i,hornPlace:e}}var w0=(e=`Keine`)=>({traits:{form:e,surface:`–`,motion:`–`},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[],shapes:[]});function T0(e,t,n,r,i,a){let o=r,s=e===`leather`,c=e===`flipper`?.2:e===`short`?.62:1,l=[[0,0,0],[.3,.26,.05],[.62,.5,.1],[1,.62,-.04],[1.4,.68,-.26],[1.75,.62,-.55]],u=s?[.55,.75,.82,.8,.55,.05]:[.5,.72,.85,.92,.85,.42],d=l.map(([t,n,r],i)=>[0,.33,.66,1].map(a=>{let l=s&&a===1&&i%2==1?.75:1;return[t*c*o,(n*(e===`flipper`?-1.5:1)-.1*a)*o,(r-u[i]*a*l*(e===`flipper`?.45:1))*o]})),f=[{kind:`sheet`,bone:`arm`,bones:d.map((e,t)=>t<2?`arm`:t<4?`hand`:`tip`),color:t,tipColor:n,rows:d}];return f.push({kind:`tube`,bone:`arm`,color:s?t:n,points:d.slice(0,3).map(e=>e[0]),radii:[.06*o,.05*o,.045*o]}),f.push({kind:`tube`,bone:`hand`,color:s?t:n,points:d.slice(2,5).map(e=>e[0]),radii:[.045*o,.035*o,.02*o]}),{traits:{form:i,surface:a,motion:`Flattern leicht`},surface:`mouthInside`,motion:{frequency:e===`short`?1.1:.55,amplitude:e===`flipper`?10:14},bones:[{name:`arm`,at:[0,0,0]},{name:`hand`,parent:`arm`,at:d[2][0]},{name:`tip`,parent:`hand`,at:d[4][0]}],shapes:[],details:f}}var E0=new Map;function ev(e,t){return E0.set(e,l({fade:t.kind===`wet`||t.kind===`smooth`?.05:.35},t)),e}function tv(e){let t=E0.get(e);if(!t)throw Error(`Unknown surface: ${e}`);return t}var nv=ev(`mouthInside`,{kind:`wet`,color:6169385});function rv(e,t,n,r){let i=Math.sin(n*3.1+r*1.7)+Math.sin(r*2.9-t*2.3+n*1.3);switch(e){case`stripes`:{let e=iv(1.35,.95,n);return iv(-.1,.25,Math.sin((r*(1-e)+n*e)*24+1.5*i))}case`spots`:return iv(.3,.42,Math.sin(t*15+i)*Math.sin(n*15-i*1.3)*Math.sin(r*15+i*.9)+.1*i);case`net`:{let e=Math.abs(Math.sin(n*7.5+1.1*i)),t=Math.abs(Math.sin(r*7-.9*i+n*2));return iv(.26,.14,Math.min(e,t))}case`patches`:return iv(.05,.2,Math.sin(r*3.9+1.3)*Math.sin(n*4.6+t*2.1+.4)+.32*Math.sin(t*6.1+r*5.3))}}function iv(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function av(e,t){if(e==null)return{};var n,r,i=function(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}var ov=[`color`],sv=e=>ev(`hair-${e.toString(16)}`,{kind:`fur`,color:e,fade:.1});function J(e,t,n,r,i,a=`Schwingt weich mit`){return{traits:{form:e,surface:t,motion:a},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[],shapes:[],hair:i.map(e=>{let{color:t=n}=e;return l(l({},av(e,ov)),{},{surface:sv(t),tip:t===n?r:void 0})})}}var cv=[0,0,0],Y={mane:(e,t=[.015,1])=>[{place:`neck`,along:[-.08,.92],rows:18,around:[2,34],columns:2,mirror:!1,length:[e*.85,e*1.1],comb:[1,-.1,-.2],lift:.3,droop:1,soft:.75,full:2.1,wave:t},{place:`neck`,along:[-.05,.9],rows:16,around:[-16,0],columns:1,mirror:!1,length:e*.42,comb:[-1,0,-.2],lift:.35,droop:.9,soft:.5,full:2.1},{place:`crown`,along:[12,84],rows:3,around:[115,180],columns:3,length:e*.7,comb:[.7,-.3,-.7],lift:.2,droop:.8,soft:.5,full:2,wave:t},{place:`crown`,along:[58,86],rows:2,around:[-40,40],columns:5,mirror:!1,length:e*.72,comb:[.1,-.2,1],lift:.3,droop:.8,soft:.6,full:1.8,wave:t}],upright:(e,t)=>[{place:`neck`,along:[-.14,.97],rows:t,around:[-4,4],columns:1,mirror:!1,length:e,comb:[0,0,-1],lift:.93,droop:0,soft:.12,full:2.6}],collar:e=>[{place:`neck`,along:[-.16,.8],rows:6,around:[0,180],columns:11,length:[e*.75,e*1.15],comb:[.3,-.5,-.8],lift:.55,droop:.45,soft:.42,full:2}],tuft:(e,t=[0,0])=>[{place:`crown`,along:[42,88],rows:4,around:[0,180],columns:6,length:e,comb:[.2,0,-1],lift:.3,droop:.5,soft:.25,full:1.9,wave:t}],forelock:e=>[{place:`crown`,along:[48,84],rows:2,around:[-55,55],columns:6,mirror:!1,length:e,comb:[0,-.3,1],lift:.45,droop:.6,soft:.35,full:2.2,stout:.26,wave:[.02,1.5]}],wool:e=>[{place:`crown`,along:[26,88],rows:4,around:[0,180],columns:6,length:e,comb:[.5,.2,-.6],lift:.4,droop:.6,soft:.08,full:2.6,stout:.42,wave:[.02,1]}],haircut:e=>[{place:`crown`,along:[46,90],rows:4,around:[0,180],columns:8,length:e*1.15,comb:[.75,0,-.45],lift:.22,droop:.35,soft:.2,full:2.1},{place:`crown`,along:[2,46],rows:4,around:[76,180],columns:7,length:e,comb:[0,-.8,-.5],lift:.12,droop:.6,soft:.2,full:2.1},{place:`crown`,along:[-24,2],rows:2,around:[122,180],columns:4,length:e*.8,comb:[0,-1,-.2],lift:.08,droop:.6,soft:.2,full:2.1}],bristles:(e,t)=>[{place:`neck`,along:[-.2,1.1],rows:t,around:[-16,16],columns:2,mirror:!1,length:e,comb:[0,0,-1],lift:.6,droop:0,soft:.1,full:1.3}],throat:(e,t=.15)=>[{place:`neck`,along:[t,.95],rows:9,around:[128,180],columns:3,length:e,comb:[.1,-1,-.2],lift:.12,droop:.9,soft:.6,full:2}],beard:e=>[{place:`chin`,along:[.42,.98],rows:3,around:[-38,38],columns:5,mirror:!1,length:[e*.65,e],comb:[0,-1,.05],lift:.12,droop:1,soft:.7,full:1.7}],fullBeard:e=>[{place:`chin`,along:[.2,1.5],rows:4,around:[0,60],columns:5,length:e,comb:[.1,-1,.15],lift:.25,droop:.4,soft:.2,full:1.9},{place:`crown`,along:[-64,-30],rows:5,around:[48,94],columns:5,length:e*.8,comb:[0,-1,.35],lift:.12,droop:.4,soft:.12,full:1.9},{place:`crown`,along:[-30,6],rows:4,around:[78,94],columns:3,length:e*.7,comb:[0,-1,.1],lift:.1,droop:.4,soft:.1,full:1.9},{place:`lip`,along:[-7,1],rows:2,around:[0,34],columns:4,length:e*.8,comb:[1,-.4,0],lift:.15,droop:.5,soft:.15,full:2}],cheeks:e=>[{place:`crown`,along:[-48,2],rows:4,around:[84,118],columns:4,length:e,comb:[.35,-.7,-.6],lift:.35,droop:.4,soft:.3,full:2}],whiskers:(e,t=0xf3efe6,n=.0065)=>[{place:`snout`,along:[.7,.92],rows:1,around:[76,116],columns:4,length:e,comb:[.8,.08,-.7],lift:.55,droop:.05,soft:.05,fine:n,color:t}],threads:e=>[{place:`snout`,along:[.82,.86],rows:1,around:[82,82],columns:1,length:e,comb:[.9,.1,-.7],lift:.55,droop:.22,soft:.6,fine:.022,wave:[.05,1.4]}],brows:(e,t=1.25)=>[{place:`brow`,along:[0,.95],rows:5,around:[6,6],columns:1,length:e,comb:[1,.15,.1],lift:.25,droop:0,soft:.03,full:t}],lashes:e=>[{place:`brow`,along:[.1,1],rows:6,around:[-42,-42],columns:1,length:e,comb:[.35,.35,1],lift:.75,droop:0,soft:.03,fine:.007,color:1709074}],shag:(e,[t,n]=[.15,.9])=>[{place:`limb`,along:[t,n],rows:6,around:[-120,180],columns:8,length:e,comb:cv,lift:.22,droop:.4,soft:.45,full:2}],fetlock:e=>[{place:`limb`,along:[.8,.93],rows:2,around:[-150,150],columns:10,length:e,comb:[0,-1,-.25],lift:.35,droop:.7,soft:.4,full:2}],elbow:e=>[{place:`limb`,along:[.3,.62],rows:3,around:[-45,45],columns:4,length:e,comb:[0,-.8,-.6],lift:.25,droop:.6,soft:.5,full:1.9}],fringe:(e,t=6,n=138)=>[{place:`torso`,along:[.02,.86],rows:t,around:[n,180],columns:n<120?5:3,length:e,comb:[.12,-1,-.25],lift:.1,droop:1,soft:.65,full:2}],breeches:e=>[{place:`rump`,along:[-48,34],rows:5,around:[128,176],columns:5,length:e,comb:[.15,-1,-.3],lift:.18,droop:.8,soft:.45,full:2}],tassel:e=>[{place:`tail`,along:[.84,1.01],rows:3,around:[0,180],columns:4,length:e,comb:cv,lift:.18,droop:.9,soft:.6,full:2.6}],switch:e=>[{place:`tail`,along:[.25,1.05],rows:5,around:[0,180],columns:5,length:[e*.9,e],comb:[0,-.9,-.45],lift:.18,droop:.7,soft:.65,full:2.1,wave:[.025,1]}],brush:(e,t,n,r)=>[{place:`tail`,along:[t,n],rows:r,around:[0,180],columns:6,length:e,comb:cv,lift:.14,droop:.08,soft:.3,full:2.1}]};function lv(e,t={},n=`Leckt sich gelegentlich das Maul`,r=`Rosa, feucht`){return{traits:{form:e,surface:r,motion:n},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[],shapes:[],tongue:l({color:0xe56b76,length:1,width:1,tip:`round`,habit:`lick`,reach:.12,every:9},t)}}var uv=`Federt kaum`,dv=e=>J(`Schnurrhaare`,`Lange, feine Tasthaare`,0xf3efe6,void 0,Y.whiskers(e),uv),fv=(e=`Lange Wimpern`)=>J(e,`Feine dunkle Haare`,1709074,void 0,Y.lashes(.05),`Folgen dem Lid nicht, federn kaum`),pv=(e,t)=>lv(e,{habit:`pant`,reach:t,every:11},`Hechelt, hängt dabei über die Zähne`),mv=(e,t,n=0xcf7f85,r=`Rau, feucht`)=>lv(e,{habit:`curl`,reach:t,tip:`pointed`,color:n,every:8},`Greift weit heraus und rollt sich hoch`,r),hv=lv(`Schmal und spitz`,{tip:`pointed`,habit:`flick`,reach:.05,every:12,color:0xd87f7c},`Schnellt selten kurz hervor`),gv=(e,t,n,r)=>({hairHead:J(`Lange Mähne, fällt zur Seite`,r,e,t,Y.mane(n)),hairTail:J(`Langer Schweif`,r,e,t,Y.switch(1.15)),tongue:lv(`Lang und schmal`,{reach:.14,every:13})}),_v=6961688,vv=5058331,yv=8014890,bv=0xd9ccb4,xv=5124123,Sv=4994085,Cv=Object.fromEntries(Object.entries({elephant:{hairBrows:fv(),hairTail:J(`Dunkle Quaste`,`Drahtige Haare`,2762019,void 0,Y.tassel(.34)),tongue:lv(`Dick und kurz`,{color:0xd9757e,reach:.12,every:15},`Kommt selten hervor`)},mammoth:{hairHead:J(`Zottiger Schopf`,`Langes, grobes Haar`,vv,yv,[...Y.tuft(.42,[.02,1]),{place:`neck`,along:[0,.95],rows:6,around:[0,130],columns:7,length:.45,comb:[.35,-1,-.3],lift:.12,droop:.9,soft:.45,full:2}]),hairFace:J(`Zottiger Kinnbart`,`Langes, grobes Haar`,vv,yv,Y.beard(.4)),hairBrows:J(`Buschig`,`Grobes Haar`,vv,yv,Y.brows(.12,1.6),uv),hairArms:J(`Zotteln bis zum Fuß`,`Langes, grobes Haar`,vv,yv,Y.shag(.42,[.08,.86])),hairLegs:J(`Zotteln bis zum Fuß`,`Langes, grobes Haar`,vv,yv,Y.shag(.42,[.08,.86])),hairBelly:J(`Bodenlanger Behang`,`Langes, grobes Haar`,vv,yv,Y.fringe(.6,10,88)),hairRump:J(`Zottige Hosen`,`Langes, grobes Haar`,vv,yv,Y.breeches(.42)),hairTail:J(`Zottige Quaste`,`Langes, grobes Haar`,vv,yv,Y.brush(.34,.2,1.02,4)),tongue:lv(`Dick und kurz`,{color:0xd9757e,reach:.12,every:15},`Kommt selten hervor`)},dog:{hairFace:J(`Kurze Tasthaare`,`Feine dunkle Haare`,2825492,void 0,Y.whiskers(.2,2825492,.005),uv),tongue:pv(`Lang und breit`,.13)},cat:{hairFace:dv(.4),hairBrows:J(`Tasthaare über den Augen`,`Lange, feine Tasthaare`,0xf3efe6,void 0,[{place:`brow`,along:[.1,.9],rows:3,around:[10,10],columns:1,length:.2,comb:[.7,.6,.2],lift:.7,droop:0,soft:.05,fine:.005}],uv),tongue:lv(`Schmal und rau`,{width:.85,reach:.11,every:8})},fox:{hairFace:J(`Heller Backenbart, Tasthaare`,`Weiches Fell`,0xf0e4d6,void 0,[...Y.cheeks(.17),...Y.whiskers(.26,2825492,.005)]),hairRump:J(`Buschige Hosen`,`Rotes Fell`,0xc65f22,0xe09a5a,Y.breeches(.18)),hairTail:J(`Buschig, weiße Spitze`,`Dichtes Fell`,0xb85a22,void 0,[...Y.brush(.22,.3,.84,4),...Y.brush(.2,.84,1.03,2).map(e=>l(l({},e),{},{color:0xf0e4d6}))]),tongue:pv(`Schmal`,.18)},lion:{hairHead:J(`Prächtige Mähne`,`Langes dunkles Haar`,_v,0xa2662c,Y.collar(.42)),hairFace:J(`Schnurrhaare, Kinnbart`,`Feine Tasthaare, dunkles Haar`,_v,0xa2662c,[...Y.whiskers(.42),...Y.beard(.16)]),hairArms:J(`Locken am Ellbogen`,`Dunkles Haar`,_v,0xa2662c,Y.elbow(.24)),hairBelly:J(`Mähne bis zum Bauch`,`Dunkles Haar`,_v,0xa2662c,Y.fringe(.24,6,150)),hairTail:J(`Dunkle Quaste`,`Dunkles Haar`,5517338,void 0,Y.tassel(.32)),tongue:lv(`Breit und rau`,{reach:.16,every:8})},tiger:{hairFace:J(`Weißer Backenbart, Schnurrhaare`,`Dichtes Fell`,0xf4ead9,void 0,[...Y.cheeks(.2),...Y.whiskers(.42)]),tongue:lv(`Breit und rau`,{reach:.16,every:8})},bear:{hairHead:J(`Zotteliger Nacken`,`Dichtes braunes Fell`,xv,8016948,[{place:`neck`,along:[.05,1.05],rows:6,around:[0,115],columns:7,length:.26,comb:[.25,-.6,-.8],lift:.15,droop:.4,soft:.35,full:2}]),hairArms:J(`Zottelig`,`Dichtes braunes Fell`,xv,8016948,Y.shag(.2)),hairLegs:J(`Zottelig`,`Dichtes braunes Fell`,xv,8016948,Y.shag(.2)),hairBelly:J(`Zotteliger Bauch`,`Dichtes braunes Fell`,xv,8016948,Y.fringe(.24,6,130)),hairRump:J(`Zottelig`,`Dichtes braunes Fell`,xv,8016948,Y.breeches(.24)),tongue:lv(`Lang und beweglich`,{reach:.22,every:10})},panda:{tongue:lv(`Breit`,{reach:.08,every:12})},mouse:{hairFace:dv(.38),tongue:lv(`Winzig`,{width:.8,reach:.05,every:9})},rabbit:{hairFace:dv(.36),tongue:lv(`Klein und schmal`,{width:.8,reach:.06,every:10})},horse:l(l({},gv(2037009,3811872,.6,`Langes, glattes Haar`)),{},{hairArms:J(`Behang an den Fesseln`,`Langes Haar`,2037009,3811872,Y.fetlock(.2)),hairLegs:J(`Behang an den Fesseln`,`Langes Haar`,2037009,3811872,Y.fetlock(.2))}),zebra:l(l({},gv(1644053,1644053,.4,`Festes Haar`)),{},{hairHead:J(`Stehmähne`,`Kurz und borstig`,1644053,7035466,Y.upright(.2,24),uv)}),cow:{hairHead:J(`Stirnlocken`,`Krauses Haar`,0xe6ddcf,void 0,Y.forelock(.17)),hairBrows:fv(),hairTail:J(`Quaste`,`Dunkles Haar`,2762019,void 0,Y.tassel(.36)),tongue:mv(`Lang und kräftig`,.24)},pig:{hairHead:J(`Borstenkamm`,`Helle Borsten`,0xc98f7c,0xf0d9cc,Y.bristles(.1,13),uv),hairBrows:J(`Helle Wimpern`,`Feine Borsten`,0xf0d9cc,void 0,Y.lashes(.045).map(e=>l(l({},e),{},{color:0xf0d9cc})),uv),tongue:lv(`Breit`,{reach:.1,every:9})},sheep:{hairHead:J(`Wollschopf`,`Dichte Wolle`,0xeae3d3,void 0,Y.wool(.17),uv),hairLegs:J(`Wollige Hosen`,`Dichte Wolle`,0xeae3d3,void 0,Y.shag(.16,[.02,.4]).map(e=>l(l({},e),{},{stout:.3})),uv),hairArms:J(`Wollige Manschetten`,`Dichte Wolle`,0xeae3d3,void 0,Y.shag(.16,[.02,.4]).map(e=>l(l({},e),{},{stout:.3})),uv),tongue:lv(`Schmal`,{reach:.09,every:11})},goat:{hairHead:J(`Struppiger Schopf`,`Raues Fell`,bv,void 0,Y.forelock(.15)),hairFace:J(`Ziegenbart`,`Raues Haar`,bv,0xf0e8da,Y.beard(.42)),hairLegs:J(`Zottelige Hosen`,`Raues Fell`,bv,void 0,Y.shag(.2,[.05,.6])),hairBelly:J(`Zottelige Fransen`,`Raues Fell`,bv,void 0,Y.fringe(.24)),tongue:lv(`Schmal und flink`,{habit:`flick`,reach:.1,every:8},`Schnellt beim Meckern hervor`)},deer:{hairHead:J(`Halsmähne`,`Langes, dunkles Fell`,7225380,0x9a6238,Y.throat(.22,.3)),hairBrows:fv(),hairRump:J(`Heller Spiegel`,`Weiches helles Fell`,0xf0e2cc,void 0,[{place:`rump`,along:[-30,22],rows:4,around:[150,180],columns:3,length:.15,comb:[.35,-1,-.3],lift:.2,droop:.3,soft:.2,full:2}]),tongue:lv(`Schmal`,{reach:.1,every:11})},giraffe:{hairHead:J(`Kurze Stehmähne`,`Borstig, rotbraun`,8012576,0xa9672f,Y.upright(.17,34),uv),hairBrows:fv(`Sehr lange Wimpern`),hairTail:J(`Lange schwarze Quaste`,`Langes Haar`,2038295,void 0,Y.tassel(.5)),tongue:mv(`Sehr lange Greifzunge`,.42,6112616,`Blauschwarz, feucht`)},camel:{hairHead:J(`Schopf`,`Krause Wolle`,9398330,void 0,Y.tuft(.16)),hairFace:J(`Kehlmähne`,`Lange Wolle`,9398330,0xb48a54,Y.throat(.28)),hairBrows:J(`Buschig, lange Wimpern`,`Krauses Haar`,9398330,void 0,[...Y.brows(.07),...Y.lashes(.05)],uv),hairArms:J(`Zottelige Oberarme`,`Lange Wolle`,9398330,0xb48a54,Y.shag(.22,[0,.4])),hairTail:J(`Kleine Quaste`,`Langes Haar`,7163692,void 0,Y.tassel(.28)),tongue:lv(`Breit`,{reach:.13,every:10})},rhino:{hairTail:J(`Kleine Quaste`,`Drahtige Haare`,2762019,void 0,Y.tassel(.24)),tongue:lv(`Breit und kurz`,{reach:.08,every:14})},hippo:{hairFace:J(`Einzelne Borsten`,`Dicke Borsten`,3812396,void 0,Y.whiskers(.13,3812396,.008),uv),tongue:lv(`Breit und dick`,{reach:.1,every:14})},monkey:{hairHead:J(`Struppiger Haarschopf`,`Dunkelbraunes Fell`,Sv,8018498,Y.tuft(.17)),hairFace:J(`Backenbart`,`Dunkelbraunes Fell`,Sv,8018498,Y.cheeks(.16)),hairBrows:J(`Dicht und dunkel`,`Kurzes Haar`,3811099,void 0,Y.brows(.06),uv),hairArms:J(`Lang behaart`,`Dunkelbraunes Fell`,Sv,8018498,Y.shag(.2,[.05,.85])),hairLegs:J(`Behaart`,`Dunkelbraunes Fell`,Sv,8018498,Y.shag(.17,[.05,.8])),hairBelly:J(`Weiches Brusthaar`,`Dunkelbraunes Fell`,Sv,8018498,Y.fringe(.14)),hairRump:J(`Struppig`,`Dunkelbraunes Fell`,Sv,8018498,Y.breeches(.14)),tongue:lv(`Breit`,{reach:.09,every:8})},human:{hairHead:J(`Kurzhaarfrisur`,`Dunkelbraunes Haar`,4007704,5913638,Y.haircut(.15)),hairFace:J(`Vollbart`,`Dunkelbraunes Haar`,4007704,5913638,Y.fullBeard(.085),uv),hairBrows:J(`Geschwungen`,`Kurzes Haar`,4007704,void 0,Y.brows(.045),uv),hairArms:J(`Leichter Flaum`,`Feine Härchen`,7031347,void 0,[{place:`limb`,along:[.5,.95],rows:5,around:[-60,180],columns:5,length:.055,comb:[0,0,0],lift:.35,droop:.2,soft:.1,fine:.003}],uv),tongue:lv(`Kurz und rund`,{reach:.13,every:12})},chicken:{tongue:hv},eagle:{tongue:hv},penguin:{tongue:hv},ostrich:{hairHead:J(`Flaum`,`Feine Borsten`,5917248,void 0,[{place:`crown`,along:[20,88],rows:4,around:[0,180],columns:4,length:.085,comb:[0,.3,-1],lift:.7,droop:0,soft:.1,fine:.005}],uv),hairBrows:fv(`Sehr lange Wimpern`),tongue:hv},crocodile:{tongue:lv(`Breit, am Boden festgewachsen`,{reach:.015,every:16,color:0xd9a08a},`Kaum beweglich`)},turtle:{tongue:lv(`Dick und kurz`,{reach:.05,every:13})},frog:{tongue:lv(`Lange Klebezunge`,{habit:`shoot`,reach:.6,every:6,color:0xec8a94},`Schnellt blitzartig heraus`,`Rosa, klebrig`)},goldfish:{},shark:{},dolphin:{tongue:lv(`Kurz`,{reach:.03,every:14})},trex:{tongue:lv(`Kräftig, spitz`,{tip:`pointed`,reach:.16,every:10,color:0xcf6670})},triceratops:{tongue:lv(`Dick`,{reach:.07,every:13})},brachiosaurus:{tongue:mv(`Lang, zum Blätterpflücken`,.2)},stegosaurus:{tongue:lv(`Schmal`,{reach:.07,every:13})},dragon:{hairFace:J(`Lange Bartfäden, Kinnbart`,`Goldglänzend`,0xd9a24a,0xf0d08a,[...Y.threads(.95),...Y.beard(.26)]),tongue:lv(`Lang und gespalten`,{tip:`forked`,habit:`flick`,reach:.34,every:4.5,color:0xb52a40},`Züngelt`,`Dunkelrot, feucht`)},unicorn:l(l({},gv(0xd98ac4,0xf2c4e4,.56,`Langes rosa Haar`)),{},{hairHead:J(`Lange, wellige Mähne`,`Langes rosa Haar`,0xd98ac4,0xf2c4e4,Y.mane(.58,[.035,1.6])),hairFace:J(`Zarter Kinnbart`,`Rosa Haar`,0xd98ac4,0xf2c4e4,Y.beard(.24)),hairArms:J(`Langer Behang an den Fesseln`,`Rosa Haar`,0xd98ac4,0xf2c4e4,Y.fetlock(.26)),hairLegs:J(`Langer Behang an den Fesseln`,`Rosa Haar`,0xd98ac4,0xf2c4e4,Y.fetlock(.26))}),pegasus:gv(0xc9d3de,0xf4f6f8,.52,`Langes silbernes Haar`),griffin:{hairTail:J(`Löwenquaste`,`Dunkles Haar`,5517338,void 0,Y.tassel(.34)),tongue:hv}}).map(([e,t])=>[e,function(e){let t=w0(`Keine`);return l({hairHead:t,hairFace:t,hairBrows:t,hairArms:t,hairLegs:t,hairBelly:t,hairRump:t,hairTail:t,tongue:t},e)}(t)])),wv=Math.PI/180,Tv=(e,t)=>[16,8,0].reduce((n,r)=>n+(Math.min(255,Math.round((e>>r&255)*t))<<r),0);function Ev({foot:e,shapes:t,details:n},r){let i=([e,t,n])=>[e*r,t*r,n*r];return{foot:l(l({},e),{},{neck:[e.neck[0]*r,e.neck[1]*r],radius:e.radius*r}),shapes:t.map(e=>e.kind===`capsule`?l(l({},e),{},{from:i(e.from),to:i(e.to),radii:[e.radii[0]*r,e.radii[1]*r]}):l(l({},e),{},{center:i(e.center),radii:i(e.radii)})),details:n.map(e=>{switch(e.kind){case`limb`:case`tube`:return l(l({},e),{},{points:e.points.map(i),radii:e.radii.map(e=>e*r)});case`sheet`:return l(l({},e),{},{rows:e.rows.map(e=>e.map(i))});case`stud`:return l(l({},e),{},{from:i(e.from),radii:i(e.radii)});default:throw Error(`Feet have no ${e.kind}`)}})}}function ey(e,t){var n;let{foot:r,shapes:i,details:a}=Ev(function(e){let{style:t,surface:n,nail:r=2827297,claw:i=1}=e,a=tv(n).color,o=(e,t,n,r=n)=>({kind:`capsule`,bone:`foot`,from:e,to:t,radii:[n,r]}),s=(e,t,n=1,r={})=>l({kind:`limb`,bone:`foot`,color:a,points:e,radii:t,flat:n},r),c=({x:e,z:t,y:n=.04,angle:i=0,length:a,r:o,lift:c=.05,claw:l=0,bulb:u=.85})=>{let d=(n,r)=>[e+Math.sin(i*wv)*n,r,t+Math.cos(i*wv)*n],f=o*u,p=[s([d(0,n),d(a*.5,c),d(a,f*1.02)],[o*1.05,o,f])];return l>0&&p.push({kind:`tube`,bone:`foot`,color:r,points:[d(a+f*.35,f*1.3),d(a+f*.6+l*.55,f*1.15),d(a+f*.6+l,.003)],radii:[f*.62,f*.45,.0015]}),p},u=e=>e.flatMap(c),d=(e,t,n=a)=>({kind:`sheet`,bone:`foot`,color:n,rows:[.1,.45,.8,1].map(n=>e.flatMap(({x:r,z:i,angle:a=0,length:o},s)=>{var c;let l=(e,t=a,o=r,s=i)=>[o+Math.sin(t*wv)*e,.012+.018*(1-n),s+Math.cos(t*wv)*e],u=e[s+1],d=l(o*t*n);return u?[d,l((o+u.length)/2*t*n*(1-.16*n),(a+((c=u.angle)==null?0:c))/2,(r+u.x)/2,(i+u.z)/2)]:[d]}))});switch(t){case`paw`:case`longPaw`:{let e=t===`paw`?0:.09;return{foot:{neck:[.05,0],radius:.056},shapes:[o([0,.048,0],[0,.036,.03+e],.056,.05)],details:u([[-.055,-11,.078],[-.019,-3,.1],[.019,3,.1],[.055,11,.078]].map(([t,n,r])=>({x:t,z:.04+e,y:.044,angle:n,length:r,r:.03,lift:.052,claw:.036*i,bulb:.92})))}}case`bear`:return{foot:{neck:[.06,.01],radius:.06},shapes:[o([0,.05,-.03],[0,.044,.07],.056,.06)],details:u([-.056,-.028,0,.028,.054].map(e=>({x:e,z:.09,y:.04,angle:e*170,length:.05-Math.abs(e+.01)*.25,r:.022,lift:.042,claw:.075*i})))};case`mouseHand`:case`mouseFoot`:{let e=t===`mouseFoot`,n=e?.13:.05,r=e?[[-.036,-16,.07],[-.018,-6,.095],[0,0,.1],[.018,6,.095],[.036,16,.07]]:[[-.036,-26,.075],[-.013,-8,.095],[.013,8,.095],[.036,26,.075]];return{foot:{neck:[.05,0],radius:.042},shapes:[o([0,.045,0],[0,.035,.03],.042,.036)],details:[s([[0,.04,0],[0,.034,n*.6],[0,.026,n]],[.04,.048,.05],.55),...u(r.map(([e,t,r])=>({x:e,z:n,y:.026,angle:t,length:r,r:.0145,lift:.032,claw:.018})))]}}case`hoof`:return{foot:{neck:[.12,0],radius:.044},shapes:[o([0,.12,0],[0,.092,.012],.046,.054)],details:[s([[0,.122,.004],[0,.1,.012],[0,.055,.028],[0,0,.042]],[.034,.063,.078,.09],1.1,{color:r,level:!0})]};case`cloven`:return{foot:{neck:[.12,0],radius:.044},shapes:[o([0,.12,0],[0,.094,.01],.046,.054)],details:[1,-1].flatMap(e=>[s([[.02*e,.118,.004],[.03*e,.096,.014],[.039*e,.05,.034],[.045*e,0,.052]],[.016,.034,.038,.041],1.95,{color:r,level:!0}),s([[.026*e,.12,-.035],[.036*e,.085,-.068]],[.017,.013],1,{color:r})])};case`camel`:return{foot:{neck:[.07,.01],radius:.056},shapes:[o([0,.055,-.01],[0,.046,.045],.056,.058)],details:[1,-1].flatMap(e=>[s([[.03*e,.045,-.035],[.05*e,.044,.05],[.055*e,.036,.125]],[.05,.056,.046],.78),{kind:`tube`,bone:`foot`,color:r,points:[[.055*e,.052,.145],[.056*e,.036,.178],[.056*e,.014,.192]],radii:[.024,.02,.004]}])};case`column`:{let{nails:t=[-56,-28,0,28,56],nailSize:n=1,round:i=.14}=e;return{foot:{neck:[.06,.03],radius:i},shapes:[o([0,.06,.03],[0,.055,.034],i)],details:t.map(e=>({kind:`stud`,bone:`foot`,color:r,from:[0,.045*Math.min(1.25,n),.03],yaw:e,radii:[.034*n,.03*Math.min(1.3,n),.013*n]}))}}case`chicken`:case`talon`:case`webbed`:{let e=t===`talon`,n=e?.026:.02,r=t===`webbed`?27:33,a=t===`webbed`?.17:.19,s=e?.085:t===`webbed`?.03:.045,c=[-r,0,r].map(t=>({x:t*4e-4,z:.005,y:.036,angle:t,length:a*(t?.86:1),r:n,lift:e?.052:.03,claw:s*i}));return{foot:{neck:[.035,0],radius:.036},shapes:[o([0,.035,0],[0,.032,.02],.036,.03)],details:[...u(c),...u([{x:0,z:-.005,y:.036,angle:180,length:t===`webbed`?.055:.1,r:n*.95,lift:e?.048:.03,claw:s*i*.9}]),...t===`webbed`?[d(c,.98)]:[]]}}case`ostrich`:return{foot:{neck:[.05,0],radius:.036},shapes:[o([0,.045,0],[0,.036,.02],.038,.034)],details:u([{x:-.012,z:0,y:.042,angle:-5,length:.22,r:.034,lift:.036,claw:.055},{x:.02,z:0,y:.036,angle:27,length:.14,r:.022,lift:.028,claw:.012}])};case`raptor`:return{foot:{neck:[.05,0],radius:.04},shapes:[o([0,.045,0],[0,.038,.03],.042,.038)],details:u([...[-30,0,30].map(e=>({x:e*6e-4,z:.01,y:.04,angle:e,length:e?.135:.165,r:.028,lift:.04,claw:.055*i})),{x:-.01,z:-.01,y:.045,angle:-165,length:.05,r:.017,lift:.04,claw:.03}])};case`claws`:return{foot:{neck:[.05,0],radius:.045},shapes:[o([0,.05,0],[0,.045,.03],.045,.042)],details:u([{x:-.022,z:.03,y:.045,angle:-13,length:.13,r:.026,lift:.052,claw:.085},{x:.024,z:.03,y:.045,angle:13,length:.11,r:.023,lift:.05,claw:.075}])};case`crocodile`:case`crocodileWeb`:{let e=t===`crocodileWeb`,n=(e?[-34,-11,12,36]:[-62,-30,0,28,56]).map((t,n)=>({x:t*8e-4,z:.045,y:.034,angle:t,length:(e?.14:.105)-Math.abs(t)*4e-4,r:.02,lift:.036,claw:n<3?.045:.02}));return{foot:{neck:[.06,0],radius:.055},shapes:[o([0,.05,-.02],[0,.038,.035],.055,.05)],details:[s([[0,.045,-.03],[0,.036,.04],[0,.026,.08]],[.034,.066,.058],.5),...u(n),...e?[d(n,.95,Tv(a,.8))]:[]]}}case`turtle`:return{foot:{neck:[.06,.01],radius:.07},shapes:[o([0,.055,0],[0,.045,.04],.07,.066)],details:u([-48,-24,0,24,48].map(e=>({x:e*.0011,z:.05,y:.035,angle:e,length:.05,r:.021,lift:.034,claw:.05})))};case`frogHand`:case`frogFoot`:{let e=t===`frogFoot`,n=(e?[[-48,.13],[-26,.19],[-5,.24],[16,.28],[38,.22]]:[[-52,.1],[-18,.135],[15,.145],[46,.12]]).map(([t,n])=>({x:t*7e-4,z:e?.05:.03,y:.03,angle:t,length:n,r:.0155,lift:.03,bulb:1.45}));return{foot:{neck:[.05,0],radius:.042},shapes:[o([0,.045,0],[0,.034,.03],.044,.038)],details:[s([[0,.042,-.02],[0,.032,.03],[0,.024,e?.08:.055]],[.026,.05,.046],.55),...u(n),...e?[d(n,.8,Tv(a,1.18))]:[]]}}case`hand`:case`apeHand`:{let e=t===`apeHand`,n=e?.115:.1,r=e?1.25:1;return{foot:{neck:[.045,0],radius:.042,hand:!0},shapes:[o([0,.045,0],[0,.04,.02],.042,.04)],details:[s([[0,.046,-.03],[0,.045,.005],[-.002,.044,n*.5],[0,.036,n]],[.024,.041,.06,.061],.52),s([[-.03,.036,.005],[-.066,.034,.048*r],[-.09,.029,.085],[-.1,.02,e?.1:.125]],[.028,.025,.0185,.016]),...u([[-.044,-8,.1],[-.0145,-2,.115],[.0155,4,.107],[.0445,11,.083]].map(([e,t,i])=>({x:e,z:n,y:.036,angle:t,length:i*r,r:.0168,lift:.042,bulb:.86})))]}}case`foot`:return{foot:{neck:[.07,.005],radius:.05},shapes:[o([0,.046,-.035],[0,.046,.03],.046,.046)],details:[s([[0,.115,-.02],[0,.088,.015],[0,.062,.075],[0,.043,.15]],[.03,.043,.051,.059],.72),...u([{x:-.037,z:.145,y:.028,angle:1,length:.056,r:.0235,lift:.028,bulb:.95},...[[-.005,.055],[.0165,.046],[.036,.034],[.0525,.018]].map(([e,t])=>({x:e,z:.148,y:.024,angle:e*90,length:t,r:.0145,lift:.024,bulb:.95}))])]};case`apeFoot`:return{foot:{neck:[.06,0],radius:.046},shapes:[o([0,.046,-.03],[0,.044,.03],.045,.045)],details:[s([[0,.075,-.02],[0,.066,.015],[0,.05,.065],[.004,.034,.125]],[.028,.042,.052,.054],.62),s([[-.026,.038,.02],[-.07,.036,.06],[-.1,.028,.1],[-.108,.022,.13]],[.03,.026,.021,.019]),...u([[-.033,-5,.085],[-.008,0,.095],[.018,5,.088],[.043,11,.07]].map(([e,t,n])=>({x:e,z:.12,y:.034,angle:t,length:n,r:.0165,lift:.04,bulb:.9})))]};case`fan`:{let t=[-52,-26,0,26,52].map(e=>({x:e*6e-4,z:.01,y:.034,angle:e,length:.27-Math.abs(e)*9e-4,r:.008,lift:.026,bulb:.5}));return{foot:{neck:[.045,0],radius:.042},shapes:[o([0,.045,0],[0,.036,.02],.044,.04)],details:[...u(t).map(e=>l(l({},e),{},{color:r})),l(l({},d(t,1.04)),{},{tipColor:e.tip})]}}case`flipper`:return{foot:{neck:[.05,0],radius:.05},shapes:[o([0,.048,0],[0,.04,.03],.05,.046)],details:[s([[0,.05,-.035],[0,.036,.06],[.012,.028,.15],[.045,.02,.24],[.085,.012,.3]],[.035,.076,.078,.052,.018],.32)]}}}(e),(n=e.size)==null?1:n);return{traits:{form:e.form,surface:e.coat,motion:`Folgt dem Bein`},surface:e.surface,motion:{frequency:.5,amplitude:0},bones:[],shapes:i,details:a,foot:l(l({},r),{},{wrist:t})}}var ty=0xefe6d0,ny=0xc0666c,ry=([e,t,n])=>[-e,t,n];function iy({bone:e,y:t,up:n,back:r,corner:i,front:a,length:o,notches:s,canine:c}){let u=t-n*.012,d=[[r[0],u,r[1]],[i[0],u,i[1]]],f=[];if(a)for(let e=0;e<=6;e++){let t=(1-e/3)*.95;f.push([Math.sin(t)*a.radius,u,a.z+Math.cos(t)*a.radius])}let p=a?[[...d,...f,...d.map(ry).reverse()]]:[d,d.map(ry)],m={kind:`teeth`,bone:e,color:ty},h=p.flatMap(r=>[l(l({},m),{},{shape:`row`,points:r,notches:s,length:n*(o+.012),width:.012}),{kind:`tube`,bone:e,color:ny,points:r.map(([e,,n])=>[e,t,n]),radii:r.map(()=>.015),gum:!0}]);if(c)for(let e of[c.x,-c.x])h.push(l(l({},m),{},{shape:`canine`,points:[[e,u,c.z]],notches:0,length:n*(c.length+.012),width:c.width}));return h}ev(`dogFur`,{kind:`fur`,color:0xa56a38}),ev(`dogLip`,{kind:`wet`,color:4008482,fade:.1}),ev(`dogNose`,{kind:`wet`,color:1775899});var ay=`Braunes Kurzfell`,oy=e=>({kind:`stud`,bone:`tip`,color:328965,from:[.05*e,.01,.05],yaw:22*e,radii:[.026,.02,.012]}),sy={traits:{form:`Schlank, Pfote mit vier Zehen`,surface:ay,motion:`Federnd, deutliche Beugung`},surface:`dogFur`,motion:{frequency:.5,amplitude:38},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.42,-.06]},{name:`foot`,parent:`lower`,at:[0,-.86,0]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,.02],to:[0,-.42,-.06],radii:[.16,.08]},{kind:`capsule`,bone:`lower`,from:[0,-.42,-.06],to:[0,-.86,0],radii:[.075,.052]}],end:{radius:.054,depth:.05},softness:.5,tone:.4,muscles:[{role:`flexor`,from:[0,.06,.13],to:[0,-.42,0],height:.036,reach:.088},{role:`extensor`,from:[0,.08,-.1],to:[0,-.42,-.1],height:.045,reach:.1},{role:`carrier`,from:[0,-.42,-.05],to:[0,-.8,0],height:.022,reach:.075}]},cy={traits:{form:`Gewinkelt mit Sprunggelenk, Pfote`,surface:ay,motion:`Federnd, starke Beugung`},surface:`dogFur`,motion:{frequency:.5,amplitude:46},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.36,.1]},{name:`foot`,parent:`lower`,at:[0,-.7,-.13]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,-.36,.1],radii:[.2,.1]},{kind:`capsule`,bone:`lower`,from:[0,-.36,.1],to:[0,-.7,-.13],radii:[.09,.05]}],end:{radius:.048,depth:-.03},softness:.5,tone:.4,muscles:[{role:`flexor`,from:[0,.08,-.17],to:[0,-.42,.02],height:.042,reach:.105},{role:`extensor`,from:[0,.1,.12],to:[0,-.38,.13],height:.048,reach:.105},{role:`carrier`,from:[0,-.36,.06],to:[0,-.66,-.12],height:.027,reach:.08}]},ly=ey({style:`paw`,form:`Pfote, vier Zehen mit Krallen`,coat:ay,surface:`dogFur`},.054),uy=ey({style:`paw`,form:`Pfote, vier Zehen mit Krallen`,coat:ay,surface:`dogFur`},.048),dy={traits:{form:`Dreieckig, hängend`,surface:ay,motion:`Zucken, schwingen nach`},surface:`dogFur`,motion:{frequency:.8,amplitude:10,ears:`twitch`},bones:[{name:`base`,at:[0,0,0]},{name:`tip`,parent:`base`,at:[.22,-.12,.03]}],shapes:[{kind:`ellipsoid`,bone:`base`,center:[.11,0,.02],radii:[.16,.2,.24]},{kind:`capsule`,bone:`tip`,from:[.22,-.08,.03],to:[.27,-.55,.08],radii:[.15,.06]}]},fy=y0([[0,0,.05],[0,.05,-.3],[0,.2,-.6],[0,.42,-.82],[0,.62,-.92]],[.13,.1,.09,.07,.04]),py={label:`Hund`,group:`Säugetiere`,added:`2026-12-25`,stance:4,upright:72,parts:l({legFrontLeft:sy,legFrontRight:sy,legHindLeft:cy,legHindRight:cy,footFrontLeft:ly,footFrontRight:ly,footHindLeft:uy,footHindRight:uy,earLeft:dy,earRight:dy,tail:l({traits:{form:`Mittellang, leicht gebogen`,surface:ay,motion:`Wedelt schnell`},surface:`dogFur`,motion:{frequency:2.2,amplitude:24}},fy),nose:{traits:{form:`Kurzer Nasenspiegel`,surface:`Schwarz, feucht glänzend`,motion:`Schnuppert leicht`},surface:`dogNose`,motion:{frequency:1.5,amplitude:4},bones:[{name:`tip`,at:[0,0,0]}],shapes:[{kind:`ellipsoid`,bone:`tip`,center:[0,0,.02],radii:[.14,.11,.13]}],details:[oy(1),oy(-1)]},mouth:{traits:{form:`Längliche Schnauze mit Lefzen`,surface:`Braunes Kurzfell, dunkle Lefzen`,motion:`Hechelt leicht`},surface:`dogFur`,motion:{frequency:1.8,amplitude:4,open:19},jaw:{bone:`jaw`,hinge:[0,-.06,.04],restAngle:34,fine:!0},bones:[{name:`snout`,at:[0,.1,0]},{name:`jaw`,at:[0,-.06,.04]}],shapes:[{kind:`capsule`,bone:`snout`,from:[0,.1,0],to:[0,.06,.6],radii:[.27,.17]},{kind:`capsule`,bone:`snout`,from:[.14,-.03,.12],to:[.09,-.03,.57],radii:[.1,.075],surface:`dogLip`},{kind:`capsule`,bone:`snout`,from:[-.14,-.03,.12],to:[-.09,-.03,.57],radii:[.1,.075],surface:`dogLip`},{kind:`capsule`,bone:`jaw`,from:[0,-.13,.02],to:[0,-.12,.55],radii:[.21,.14]}],details:[...iy({bone:`snout`,y:-.06,up:-1,length:.032,notches:15,back:[.125,.15],corner:[.078,.5],front:{radius:.062,z:.55},canine:{x:.064,z:.54,length:.078,width:.021}}),...iy({bone:`jaw`,y:-.06,up:1,length:.027,notches:15,back:[.1,.14],corner:[.058,.49],front:{radius:.044,z:.54},canine:{x:.048,z:.55,length:.074,width:.018}})],bed:{points:[[0,-.07,.1],[0,-.05,.2],[0,-.042,.3],[0,-.038,.38],[0,-.036,.46],[0,-.038,.52],[0,-.044,.56]],widths:[.05,.06,.055,.048,.044,.041,.036],thickness:.032},noseAnchor:{bone:`snout`,at:[0,.16,.74]}},eyes:{traits:{form:`Mittelgroß, nach vorn gerichtet`,surface:`Dunkelbraun, runde Pupille`,motion:`Blinzeln häufiger`},surface:`dogFur`,motion:{frequency:.3,amplitude:90},bones:[],shapes:[],eye:{placement:`front`,yaw:28,radius:.08,color:3874574,lidColor:7226662,bulge:[.1,.1,.09]}},chest:{traits:{form:`Schmal und tief`,surface:ay,motion:`Hebt und senkt sich ruhig`},surface:`dogFur`,motion:{frequency:.4,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`chest`,center:[0,-.04,-.02],radii:[.42,.62,.68]},{kind:`ellipsoid`,bone:`chest`,center:[0,-.02,.34],radii:[.3,.42,.34]}],chest:{legX:.28,neck:[0,.22,.26]}},belly:{traits:{form:`Schlank, nach hinten hochgezogen`,surface:ay,motion:`Schwingt kaum nach`},surface:`dogFur`,motion:{frequency:.4,amplitude:1},bones:[],shapes:[{kind:`capsule`,bone:`spine`,from:[0,.1,.6],to:[0,.22,-.65],radii:[.44,.35]}]},rump:{traits:{form:`Schmal und fest`,surface:ay,motion:`Wiegt sich beim Gehen`},surface:`dogFur`,motion:{frequency:.4,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`pelvis`,center:[0,.04,.08],radii:[.39,.46,.56]}],rump:{legX:.25,tail:[0,.22,-.4]}},head:{traits:{form:`Rund mit flacher Stirn, aufrechter Hals`,surface:ay,motion:`Nickt ruhig`},surface:`dogFur`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`head`,center:[0,.1,.1],radii:[.34,.33,.4]},{kind:`ellipsoid`,bone:`head`,center:[0,-.06,.2],radii:[.29,.26,.32]}],head:{at:[0,.6,.6],neckRadii:[.38,.32,.27],eyesSide:[.15,.1,.2],eyesFront:[.14,.13,.3],ear:[.15,.2,.02],mouth:[0,-.08,.34],nose:[0,.05,.42],brow:[0,.25,.2]}},horns:w0(),wings:w0()},Cv.dog)};ev(`elephantSkin`,{kind:`skin`,color:9538179}),ev(`elephantTrunk`,{kind:`folds`,color:9275008});var my=0xe9dfc4,hy=e=>({kind:`tube`,bone:`skull`,color:my,points:[[.2,.1,0],[.25,-.1,.28],[.27,-.2,.55],[.26,-.18,.8],[.24,-.08,.98]].map(([t,n,r])=>[t*e,n,r]),radii:[.07,.066,.055,.038,.012]}),gy=`Graue, faltige Haut`,_y={traits:{form:`Säulenförmig, runder Fuß mit Nägeln`,surface:gy,motion:`Steif, geringe Beugung`},surface:`elephantSkin`,motion:{frequency:.5,amplitude:14},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.5,.03]},{name:`foot`,parent:`lower`,at:[0,-.88,0]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,-.5,.03],radii:[.2,.145]},{kind:`capsule`,bone:`lower`,from:[0,-.5,.03],to:[0,-.88,0],radii:[.14,.12]}],end:{radius:.13,depth:0},softness:.9,tone:.1,muscles:[{role:`flexor`,from:[0,.05,-.14],to:[0,-.5,-.09],height:.018,reach:.13},{role:`extensor`,from:[0,.05,.13],to:[0,-.5,.12],height:.018,reach:.13},{role:`carrier`,from:[0,-.45,.02],to:[0,-.86,.01],height:.011,reach:.12}]},vy={traits:{form:`Säulenförmig, ovaler Fuß mit Nägeln`,surface:gy,motion:`Steif, leichte Kniebeugung`},surface:`elephantSkin`,motion:{frequency:.5,amplitude:20},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.48,.07]},{name:`foot`,parent:`lower`,at:[0,-.88,-.03]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,-.48,.07],radii:[.23,.145]},{kind:`capsule`,bone:`lower`,from:[0,-.48,.07],to:[0,-.88,-.03],radii:[.135,.11]}],end:{radius:.12,depth:.01},softness:.95,tone:.1,muscles:[{role:`flexor`,from:[0,.08,-.16],to:[0,-.5,-.03],height:.019,reach:.14},{role:`extensor`,from:[0,.08,.15],to:[0,-.46,.15],height:.02,reach:.14},{role:`carrier`,from:[0,-.44,.05],to:[0,-.84,-.01],height:.012,reach:.12}]},yy=ey({style:`column`,form:`Runder Säulenfuß mit Nägeln`,coat:gy,surface:`elephantSkin`,nail:0xc9bda6,nails:[-64,-32,0,32,64],round:.145},.13),by=ey({style:`column`,form:`Runder Säulenfuß mit Nägeln`,coat:gy,surface:`elephantSkin`,nail:0xc9bda6,nails:[-48,-16,16,48],round:.125},.12),xy={traits:{form:`Groß, flach, fächerförmig`,surface:`Dünne graue Haut`,motion:`Fächern langsam`},surface:`elephantSkin`,motion:{frequency:.3,amplitude:18,ears:`fan`},bones:[{name:`base`,at:[0,0,0]},{name:`tip`,parent:`base`,at:[.33,-.4,-.26]}],shapes:[{kind:`capsule`,bone:`base`,from:[-.06,0,.02],to:[.24,-.1,-.17],radii:[.08,.05]},{kind:`disc`,bone:`base`,center:[.355,-.18,-.277],radii:[.045,.58,.5],yaw:-52},{kind:`disc`,bone:`tip`,center:[.284,-.55,-.222],radii:[.04,.4,.33],yaw:-52}]},Sy=y0([[0,0,0],[0,-.25,-.14],[0,-.65,-.2],[0,-1,-.2],[0,-1.3,-.18]],[.1,.06,.045,.04,.035]),Cy=y0([[0,0,0],[0,-.35,.3],[0,-.8,.45],[0,-1.25,.5],[0,-1.7,.51],[0,-2.1,.6],[0,-2.25,.8]],[.27,.22,.18,.15,.125,.105,.09]),wy={label:`Elefant`,group:`Säugetiere`,added:`2026-12-25`,stance:4,upright:72,parts:l({legFrontLeft:_y,legFrontRight:_y,legHindLeft:vy,legHindRight:vy,footFrontLeft:yy,footFrontRight:yy,footHindLeft:by,footHindRight:by,earLeft:xy,earRight:xy,tail:l({traits:{form:`Lang und dünn`,surface:gy,motion:`Pendelt langsam`},surface:`elephantSkin`,motion:{frequency:.35,amplitude:14}},Sy),nose:l({traits:{form:`Langer, sich verjüngender Rüssel`,surface:`Haut mit Querfalten`,motion:`Schlackert, mehrgliedrig`},surface:`elephantTrunk`,motion:{frequency:.4,amplitude:12}},Cy),mouth:{traits:{form:`Kurzer Unterkiefer, zwei Stoßzähne`,surface:`Haut, Elfenbein`,motion:`Kaum bewegt`},surface:`elephantSkin`,motion:{frequency:.2,amplitude:2.5,open:7},jaw:{bone:`jaw`,hinge:[0,-.06,-.12],restAngle:34},bones:[{name:`jaw`,at:[0,-.06,-.12]},{name:`skull`,at:[0,.1,0]}],details:[hy(1),hy(-1),...iy({bone:`skull`,y:-.06,up:-1,length:.02,notches:3,back:[.09,0],corner:[.075,.08]}),...iy({bone:`jaw`,y:-.06,up:1,length:.018,notches:3,back:[.09,0],corner:[.075,.08]})],shapes:[{kind:`capsule`,bone:`jaw`,from:[0,-.13,-.05],to:[0,-.13,.1],radii:[.19,.1]}],bed:{points:[[0,-.075,-.06],[0,-.06,0],[0,-.056,.05],[0,-.056,.1],[0,-.062,.14]],widths:[.045,.055,.05,.036,.03],thickness:.026},noseAnchor:{at:[0,.25,.1]}},eyes:{traits:{form:`Klein, seitlich`,surface:`Braun, runde Pupille`,motion:`Blinzeln selten`},surface:`elephantSkin`,motion:{frequency:.12,amplitude:90},bones:[],shapes:[],eye:{placement:`side`,yaw:72,radius:.07,color:5911831,lidColor:7827819,bulge:[.08,.08,.1]}},chest:{traits:{form:`Breit und tief`,surface:gy,motion:`Hebt und senkt sich ruhig`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`chest`,center:[0,0,-.05],radii:[.68,.82,.75]}],chest:{legX:.42,neck:[0,.25,.3]}},belly:{traits:{form:`Rund und schwer`,surface:gy,motion:`Schwingt weit nach`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`spine`,center:[0,0,0],radii:[.78,.86,1.1]}]},rump:{traits:{form:`Breit und rund`,surface:gy,motion:`Wiegt sich beim Gehen`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`pelvis`,center:[0,0,.1],radii:[.68,.78,.8]}],rump:{legX:.4,tail:[0,.3,-.6]}},head:{traits:{form:`Hoch, zwei Stirnbeulen, kurzer Hals`,surface:gy,motion:`Nickt ruhig`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`head`,center:[0,.15,.2],radii:[.42,.5,.48]},{kind:`ellipsoid`,bone:`head`,center:[0,-.15,.3],radii:[.34,.38,.38]},{kind:`ellipsoid`,bone:`head`,center:[.15,.45,.18],radii:[.22,.22,.26]},{kind:`ellipsoid`,bone:`head`,center:[-.15,.45,.18],radii:[.22,.22,.26]}],head:{at:[0,.3,.6],neckRadii:[.52,.47,.42],eyesSide:[.2,.08,.4],eyesFront:[.24,.2,.42],ear:[.2,.25,.02],mouth:[0,-.3,.45],nose:[0,-.05,.55],brow:[0,.35,.2]}},horns:w0(),wings:w0()},Cv.elephant)};ev(`mammothFur`,{kind:`fur`,color:6044194}),ev(`mammothTrunk`,{kind:`fur`,color:5518367});var Ty=`Dichtes braunes Fell`,Ey=wy.parts,e2=(e,t=e.traits.form,n={})=>l(l({},e),{},{surface:e.surface===`elephantTrunk`?`mammothTrunk`:`mammothFur`,traits:l(l({},e.traits),{},{form:t,surface:Ty})},n),t2=e=>[e[0]*.48,e[1]*.45,e[2]*.48],n2=e2(Ey.earLeft,`Klein, dicht behaart`,{bones:Ey.earLeft.bones.map(e=>l(l({},e),{},{at:t2(e.at)})),shapes:Ey.earLeft.shapes.map(e=>e.kind===`capsule`?l(l({},e),{},{from:t2(e.from),to:t2(e.to),radii:[.07,.05]}):l(l({},e),{},{center:t2(e.center),radii:[.045,e.radii[1]*.45,e.radii[2]*.48]}))}),r2=e=>({kind:`tube`,bone:`skull`,color:0xe4d6b6,points:[[.2,.1,0],[.28,-.18,.28],[.4,-.42,.6],[.5,-.46,1],[.5,-.24,1.36],[.38,.1,1.54],[.24,.32,1.52]].map(([t,n,r])=>[t*e,n,r]),radii:[.085,.082,.076,.066,.052,.034,.01]}),i2=l(l({},wy),{},{label:`Mammut`,added:`2026-12-26`,parts:l(l({},Ey),{},{legFrontLeft:e2(Ey.legFrontLeft),legFrontRight:e2(Ey.legFrontRight),legHindLeft:e2(Ey.legHindLeft),legHindRight:e2(Ey.legHindRight),footFrontLeft:e2(Ey.footFrontLeft),footFrontRight:e2(Ey.footFrontRight),footHindLeft:e2(Ey.footHindLeft),footHindRight:e2(Ey.footHindRight),tail:e2(Ey.tail,`Kurz und dünn`),nose:e2(Ey.nose,`Langer, behaarter Rüssel`),mouth:e2(Ey.mouth,`Kurzer Unterkiefer, zwei gewundene Stoßzähne`,{details:[r2(1),r2(-1),...Ey.mouth.details.filter(e=>e.kind!==`tube`||e.gum)]}),earLeft:n2,earRight:n2,chest:e2(Ey.chest),belly:e2(Ey.belly),rump:e2(Ey.rump),head:e2(Ey.head,`Hoher Schädel, zwei Stirnbeulen`),eyes:l(l({},Ey.eyes),{},{eye:l(l({},Ey.eyes.eye),{},{lidColor:4861724})})},Cv.mammoth)});function a2({surface:e,size:[t,n,r],at:i,neck:a,extra:o=[],details:s,anchors:c,form:u,coat:d,motion:f=`Nickt ruhig`}){return{traits:{form:u,surface:d,motion:f},surface:e,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`head`,center:[0,n*.3,r*.25],radii:[t,n,r]},{kind:`ellipsoid`,bone:`head`,center:[0,-n*.2,r*.5],radii:[t*.84,n*.78,r*.8]},...o],details:s,head:l({at:i,neckRadii:a,eyesSide:[t*.42,n*.35,r*.55],eyesFront:[t*.4,n*.42,r*.75],ear:[t*.4,n*.75,r*.05],mouth:[0,-n*.24,r*.85],nose:[0,n*.05,r*1.1],brow:[0,n*.6,r*.5]},c)}}function o2(e,t,n,r,i,a={}){let{yaw:o=e===`front`?26:74,frequency:s=.25,look:c=`Runde Pupille`}=a;return{traits:{form:i,surface:c,motion:s>.2?`Blinzeln häufiger`:`Blinzeln selten`},surface:`mouthInside`,motion:{frequency:s,amplitude:90},bones:[],shapes:[],eye:{placement:e,yaw:o,radius:t,color:n,lidColor:r,bulge:[t*1.15,t*1.15,t*1.15]}}}function s2(e){var t,n,r;let{width:i,length:a,surface:o,lips:s=o,canine:c=0}=e,l=(e,t,n)=>[e*i,t*i,n*a],u=.55*a,d=a>=.6;return{traits:{form:e.form,surface:e.coat,motion:e.motion},surface:o,motion:{frequency:(t=e.frequency)==null?.3:t,amplitude:(n=e.amplitude)==null?2:n,open:e.open},jaw:{bone:`jaw`,hinge:l(0,-.06,.04),restAngle:34,fine:d},bones:[{name:`snout`,at:l(0,.1,0)},{name:`jaw`,at:l(0,-.06,.04)}],shapes:[{kind:`capsule`,bone:`snout`,from:l(0,.1,0),to:l(0,.06,.6),radii:[.27*i,.17*i]},{kind:`capsule`,bone:`snout`,from:l(.13,-.03,.12),to:l(.085,-.03,.57),radii:[.1*i,.078*i],surface:s},{kind:`capsule`,bone:`snout`,from:l(-.13,-.03,.12),to:l(-.085,-.03,.57),radii:[.1*i,.078*i],surface:s},{kind:`capsule`,bone:`jaw`,from:l(0,-.13,.02),to:l(0,-.12,.55),radii:[.21*i,.14*i]}],details:[...iy({bone:`snout`,y:-.06*i,up:-1,length:.03,notches:13,back:[.115*i,.17*a],corner:[.072*i,u*.9],front:{radius:.055*i,z:u*.97},canine:c>0?{x:.06*i,z:u*.96,length:c,width:c*.27}:void 0}),...iy({bone:`jaw`,y:-.06*i,up:1,length:.025,notches:13,back:[.09*i,.16*a],corner:[.054*i,u*.88],front:{radius:.04*i,z:u*.95},canine:c>0?{x:.045*i,z:u*.98,length:c*.92,width:c*.24}:void 0}),...(r=e.details)==null?[]:r],bed:{points:[l(0,-.07,.1),l(0,-.05,.2),l(0,-.042,.3),l(0,-.038,.38),l(0,-.036,.46),l(0,-.038,.52),l(0,-.044,.55)],widths:[.05,.058,.053,.046,.042,.039,.034].map(e=>e*i),thickness:.03*i},noseAnchor:{bone:`snout`,at:l(0,.13,.72)}}}function c2({surface:e,length:t,width:n,hook:r,form:i,coat:a=`Glattes Horn`,open:o=5}){let[s,c]=[t*1.3+.06,n*1.1];return{traits:{form:i,surface:a,motion:`Klappert gelegentlich`},blend:.05,surface:e,motion:{frequency:.5,amplitude:o*.8,open:o},jaw:{bone:`jaw`,hinge:[0,-.02,0],restAngle:34},bones:[{name:`snout`,at:[0,.04,0]},{name:`jaw`,at:[0,-.02,0]}],shapes:[{kind:`capsule`,bone:`snout`,from:[0,.03,-.06],to:[0,.03-r*.3,s*.7],radii:[c,c*.55]},{kind:`capsule`,bone:`snout`,from:[0,.03-r*.3,s*.7],to:[0,-r,s],radii:[c*.55,c*.16]},{kind:`capsule`,bone:`jaw`,from:[0,-.06,-.05],to:[0,-.05,s*.72],radii:[c*.8,c*.28]}],bed:{points:[[0,-.045,.02],[0,-.035,s*.3],[0,-.034,s*.62]],widths:[c*.5,c*.36,c*.16],thickness:c*.14},noseAnchor:{bone:`snout`,at:[0,.03+c*.7,s*.25]}}}function l2(e,t,n,r,i){let a=(e,t,r,i=.022)=>[1,-1].map(a=>({kind:`stud`,bone:`tip`,color:788488,from:[e*a*n,t*n,r*n],yaw:24*a,radii:[i*n,i*.85*n,.012]})),o={leather:{shapes:[{kind:`ellipsoid`,bone:`tip`,center:[0,.02,.02],radii:[.13*n,.1*n,.12*n]}],details:a(.05,.02,.05)},disc:{shapes:[{kind:`capsule`,bone:`tip`,from:[0,-.07,-.12],to:[0,-.07,0],radii:[.17*n,.2*n]}],details:a(.075,-.06,.1,.04)},nostrils:{shapes:[{kind:`ellipsoid`,bone:`tip`,center:[0,-.07,0],radii:[.14*n,.1*n,.1*n]}],details:a(.075,-.05,.02,.03)},human:{shapes:[{kind:`capsule`,bone:`tip`,from:[0,.14*n,-.08],to:[0,0,.05*n],radii:[.035*n,.055*n]},{kind:`ellipsoid`,bone:`tip`,center:[.045*n,-.01,.01],radii:[.035*n,.035*n,.045*n]},{kind:`ellipsoid`,bone:`tip`,center:[-.045*n,-.01,.01],radii:[.035*n,.035*n,.045*n]}],details:[]}};return l({traits:{form:r,surface:i,motion:`Schnuppert leicht`},surface:t,motion:{frequency:1.5,amplitude:4},bones:[{name:`tip`,at:[0,0,0]}],blend:e===`human`||e===`disc`?.05:void 0},o[e])}var u2={paw:{front:{knee:[-.42,-.06],ankle:[-.86,0],radii:[.16,.08,.075,.052],sole:.05,amplitude:38},hind:{knee:[-.36,.1],ankle:[-.7,-.13],radii:[.2,.1,.09,.05],sole:-.03,amplitude:46}},hoof:{front:{knee:[-.32,-.06],ankle:[-.6,0],radii:[.17,.09,.075,.05],sole:0,amplitude:40,stretchAbove:-.88},hind:{knee:[-.3,.1],ankle:[-.58,-.13],radii:[.21,.11,.085,.05],sole:-.0325,amplitude:40,stretchAbove:-.88}},sole:{front:{knee:[-.43,-.04],ankle:[-.87,0],radii:[.15,.1,.095,.07],sole:0,amplitude:24},hind:{knee:[-.45,.05],ankle:[-.88,-.02],radii:[.18,.115,.105,.07],sole:-.02,amplitude:26}},column:{front:{knee:[-.5,.03],ankle:[-.88,0],radii:[.2,.145,.14,.12],sole:0,amplitude:14},hind:{knee:[-.48,.07],ankle:[-.88,-.03],radii:[.23,.145,.135,.11],sole:-.03,amplitude:20}},bird:{front:{knee:[-.3,.1],ankle:[-.62,-.12],radii:[.15,.08,.045,.034],sole:0,amplitude:40},hind:{knee:[-.3,.1],ankle:[-.62,-.12],radii:[.17,.09,.045,.034],sole:0,amplitude:40}}};function d2(e,t,n,r,i){let a=r*(e===`front`?.5:.28);return{traits:{form:i,surface:`Dünne Flossenhaut`,motion:`Rudert sanft`},surface:`mouthInside`,motion:{frequency:.7,amplitude:22},bones:[{name:`upper`,at:[0,0,0]}],shapes:[],details:[{kind:`sheet`,bone:`upper`,color:t,tipColor:n,rows:[0,.35,.7,1].map(e=>{let t=.32*Math.sin(Math.PI*(.25+.72*e))+.02;return[.5,.17,-.17,-.5].map(n=>[(-.05+e)*a,-.35*e*a,(n*t*1.7-.35*e)*a])})}],standing:!1}}var f2=(e=`Keine`)=>({traits:{form:e,surface:`–`,motion:`–`},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[],shapes:[],standing:!1}),p2=`2026-12-26`;function m2(e,t){var n,r,i,a,o,s,c,u;let d=e=>{var n,r;let i=(n=t.legs)==null?void 0:n[e];return i?`traits`in i?i:function(e,t){let{style:n,surface:r,footSurface:i=r,thick:a=1,reach:o,softness:s=.5,tone:c=.4}=t,l=u2[n][e],[u,d,f,p]=l.radii.map(e=>e*a);return{traits:{form:t.form,surface:t.coat,motion:t.motion},surface:r,motion:{frequency:.5,amplitude:l.amplitude},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,...l.knee]},{name:`foot`,parent:`lower`,at:[0,...l.ankle]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,...l.knee],radii:[u,d]},{kind:`capsule`,bone:`lower`,from:[0,...l.knee],to:[0,...l.ankle],radii:[f,p],surface:n===`bird`?i:r}],end:{radius:p,depth:l.sole,surface:i},muscles:n===`bird`?[]:function(e,t,n){let r=.4+n,[i,a]=t.knee;return e?[{role:`flexor`,from:[0,.06,.13],to:[0,i,a+.06],height:.036*r,reach:.088},{role:`extensor`,from:[0,.08,-.1],to:[0,i,a-.05],height:.045*r,reach:.1},{role:`carrier`,from:[0,i,a],to:[0,i+(t.ankle[0]-i)*.85,t.ankle[1]],height:.022*r,reach:.075}]:[{role:`flexor`,from:[0,.08,-.17],to:[0,i-.05,a-.08],height:.042*r,reach:.105},{role:`extensor`,from:[0,.1,.12],to:[0,i,a+.03],height:.048*r,reach:.105},{role:`carrier`,from:[0,i,a-.03],to:[0,i+(t.ankle[0]-i)*.85,t.ankle[1]],height:.027*r,reach:.08}]}(e===`front`,l,c),softness:s,tone:c,reach:o,stretchAbove:l.stretchAbove,armLength:t.armLength}}(e,l(l({motion:`Federnd`},i),{},{surface:(r=i.surface)==null?t.body:r,coat:t.coat})):f2()},[f,p]=[d(`front`),d(`hind`)],m=(n=(r=(i=f.end)==null?p.end:i)==null?void 0:r.radius)==null?.06:n,[h,g]=[t.feet.front,(a=t.feet.hind)==null?t.feet.front:a].map((e,n)=>{var r,i;return ey(l({surface:t.body,coat:t.coat},e),(r=(i=[f,p][n].end)==null?void 0:i.radius)==null?m:r)}),[_,v,y,b=t.body]=t.ears,x=function(e,t,n,r,i){let a=(e,t,r)=>[e*n,t*n,r*n],o={kind:`capsule`,bone:`base`,from:[-.05,0,0],to:a(.06,.04,0),radii:[.07*n,.06*n]},s={round:{tip:a(.08,.16,0),shapes:[o,{kind:`ellipsoid`,bone:`tip`,center:a(.08,.17,0),radii:a(.17,.19,.06)}]},pointed:{tip:a(.05,.16,0),shapes:[o,{kind:`capsule`,bone:`base`,from:a(.02,.02,0),to:a(.05,.18,0),radii:[.13*n,.1*n]},{kind:`capsule`,bone:`tip`,from:a(.05,.18,0),to:a(.09,.4,.02),radii:[.1*n,.02*n]}]},long:{tip:a(.03,.4,-.05),shapes:[o,{kind:`capsule`,bone:`base`,from:a(.01,0,0),to:a(.04,.42,-.06),radii:[.07*n,.1*n]},{kind:`capsule`,bone:`tip`,from:a(.04,.42,-.06),to:a(.07,.86,-.14),radii:[.1*n,.045*n]}]},hanging:{tip:a(.22,-.12,.03),shapes:[{kind:`ellipsoid`,bone:`base`,center:a(.11,0,.02),radii:a(.16,.2,.24)},{kind:`capsule`,bone:`tip`,from:a(.22,-.08,.03),to:a(.27,-.55,.08),radii:[.15*n,.06*n]}]},sideways:{tip:a(.2,.03,-.03),shapes:[o,{kind:`capsule`,bone:`base`,from:a(0,0,0),to:a(.2,.04,-.03),radii:[.06*n,.1*n]},{kind:`capsule`,bone:`tip`,from:a(.2,.04,-.03),to:a(.42,.03,-.06),radii:[.1*n,.03*n]}]},human:{tip:a(.04,.02,-.02),shapes:[{kind:`ellipsoid`,bone:`base`,center:a(.03,0,-.02),radii:a(.045,.12,.075)}]},none:{tip:a(0,.02,0),shapes:[]}}[e];return{traits:{form:r,surface:i,motion:e===`none`||e===`human`?`Unbewegt`:`Zucken, schwingen nach`},surface:t,motion:{frequency:.8,amplitude:e===`long`?14:10,ears:e===`none`||e===`human`?`still`:`twitch`},bones:[{name:`base`,at:[0,0,0]},{name:`tip`,parent:`base`,at:s.tip}],shapes:s.shapes,details:e===`none`?[{kind:`ball`,bone:`base`,color:1709330,center:[.035,0,0],radii:[.012,.03,.03]}]:[]}}(_,b,v,y,t.coat);return{label:t.label,group:t.group,added:t.added,stance:(o=t.stance)==null?4:o,upright:(s=t.upright)==null?72:s,parts:l(l({legFrontLeft:f,legFrontRight:f,legHindLeft:p,legHindRight:p,footFrontLeft:h,footFrontRight:h,footHindLeft:g,footHindRight:g,tail:t.tail,nose:t.nose,mouth:t.mouth,eyes:t.eyes,earLeft:x,earRight:x},t.torso),{},{head:t.head,horns:(c=t.horns)==null?w0():c,wings:(u=t.wings)==null?w0():u},Cv[e])}}var X=(e,t,n,r,i)=>ev(e,{kind:t,color:n,under:r,pattern:i&&{kind:i[0],color:i[1]}}),h2=ev(`blackNose`,{kind:`wet`,color:1775899}),g2=ev(`pinkNose`,{kind:`wet`,color:0xc47f7c}),_2=(e,t,n,r)=>({kind:`ellipsoid`,bone:e,center:t,radii:n,surface:r}),v2=(e,t,n,r,i,a=i,o=-.1)=>({kind:`sheet`,bone:e,color:i,tipColor:a,rows:[0,.5,1].map(e=>Array.from({length:6},(i,a)=>{let s=a/5,c=e*r*(.55+.45*Math.sin(Math.PI*(.1+.8*s)))-.06;return[.04*e*(a%2?1:-1),t[1]+(n[1]-t[1])*s+c,t[2]+(n[2]-t[2])*s+o*e]}))}),y2=X(`cat`,`fur`,0xd08a45,0xefd9bd,[`stripes`,0x9c5a24]),b2=X(`fox`,`fur`,0xc65f22,0xf0e4d6),x2=X(`foxDark`,`fur`,3351325),S2=X(`lion`,`fur`,0xc99a55,0xe6cfa3),C2=X(`tiger`,`fur`,0xd97a25,0xf4ead9,[`stripes`,1905680]),w2=X(`bear`,`fur`,5978658),T2=X(`pandaWhite`,`fur`,0xeeece6),E2=X(`pandaBlack`,`fur`,2302243),e4=X(`mouse`,`fur`,9406336,0xcfc6bd),t4=X(`mouseSkin`,`soft`,0xd49a90),n4=X(`rabbit`,`fur`,0xa58a6c,0xe9dfd0),r4=(e,t,n,r={})=>l({style:`paw`,form:e,thick:t,reach:n},r),i4={cat:m2(`cat`,{label:`Katze`,group:`Säugetiere`,added:p2,coat:`Getigertes Fell`,body:y2,torso:q({surface:y2,coat:`Getigertes Fell`,chest:[.36,.48],belly:[.36,.42],rump:[.37,.45],tuck:.06,span:1.05,forms:[`Schmal und geschmeidig`,`Schlank`,`Rund und beweglich`]}),head:a2({surface:y2,size:[.36,.34,.33],at:[0,.38,.62],neck:[.32,.27,.25],form:`Rund und klein`,coat:`Getigertes Fell`}),legs:{front:r4(`Schlank, weiche Pfote`,.82,.82),hind:r4(`Sprungstark, weiche Pfote`,.86,.84)},feet:{front:{style:`paw`,size:.84,claw:.55,form:`Weiche Pfote, feine Krallen`}},tail:S0(`whip`,{surface:y2,form:`Lang und biegsam`,coat:`Getigertes Fell`,motion:`Schlängelt langsam`}),ears:[`pointed`,.9,`Spitz und aufrecht`],nose:l2(`leather`,g2,.45,`Kleine Stupsnase`,`Rosa, feucht`),mouth:s2({surface:y2,width:.78,length:.42,canine:.045,open:2,form:`Kurze Schnauze, spitze Eckzähne`,coat:`Helles Fell`,motion:`Maunzt selten`}),eyes:o2(`front`,.095,8367676,0xb8763a,`Groß, grün`,{look:`Leuchtend, große Pupille`})}),fox:m2(`fox`,{label:`Fuchs`,group:`Säugetiere`,added:p2,coat:`Rotes Fell`,body:b2,torso:q({surface:b2,coat:`Rotes Fell, heller Bauch`,chest:[.36,.5],belly:[.34,.42],rump:[.35,.44],tuck:.08,forms:[`Schmal`,`Schlank`,`Schmal`]}),head:a2({surface:b2,size:[.33,.3,.34],at:[0,.42,.62],neck:[.34,.29,.25],form:`Keilförmig`,coat:`Rotes Fell`}),legs:{front:r4(`Zierlich, dunkle Pfote`,.8,.88,{footSurface:x2}),hind:r4(`Zierlich, dunkle Pfote`,.82,.9,{footSurface:x2})},feet:{front:{style:`paw`,size:.84,surface:x2,coat:`Dunkles Fell`,form:`Schmale dunkle Pfote`}},tail:S0(`bushy`,{surface:b2,size:1.15,form:`Lang und buschig`,coat:`Dichtes Fell`}),ears:[`pointed`,1.15,`Groß und spitz`,b2],nose:l2(`leather`,h2,.6,`Schmaler Nasenspiegel`,`Schwarz, feucht`),mouth:s2({surface:b2,width:.68,length:.8,canine:.05,open:3,form:`Spitz zulaufend`,coat:`Helles Fell`,motion:`Hechelt selten`}),eyes:o2(`front`,.07,0xb5761c,9061142,`Schräg, bernsteinfarben`)}),lion:m2(`lion`,{label:`Löwe`,group:`Säugetiere`,added:p2,coat:`Sandfarbenes Fell`,body:S2,torso:q({surface:S2,coat:`Sandfarbenes Fell`,chest:[.5,.64],belly:[.44,.5],rump:[.44,.52],tuck:.1,span:1.1,forms:[`Mächtig`,`Straff`,`Muskulös`]}),head:a2({surface:S2,size:[.42,.4,.42],at:[0,.38,.62],neck:[.5,.46,.4],form:`Breit, kräftiger Nacken`,coat:`Sandfarbenes Fell`,anchors:{ear:[.24,.34,.12]}}),legs:{front:r4(`Stark, große Pranke`,1.25,.88,{tone:.6}),hind:r4(`Stark, große Pranke`,1.15,.88,{tone:.6})},feet:{front:{style:`paw`,size:1.24,claw:1.1,form:`Große Pranke, vier Zehen`}},tail:S0(`slim`,{surface:S2,size:1.05,form:`Lang und schlank`,coat:`Kurzes Fell`}),ears:[`round`,.85,`Rund und klein`],nose:l2(`leather`,g2,.85,`Breiter Nasenspiegel`,`Rosabraun, feucht`),mouth:s2({surface:S2,width:1.05,length:.68,canine:.11,open:8,amplitude:5,form:`Breites Maul, lange Reißzähne`,coat:`Helles Fell`,motion:`Gähnt gelegentlich`}),eyes:o2(`front`,.075,0xc98f2b,0xa87c43,`Goldgelb, ruhig`)}),tiger:m2(`tiger`,{label:`Tiger`,group:`Säugetiere`,added:p2,coat:`Gestreiftes Fell`,body:C2,torso:q({surface:C2,coat:`Schwarze Streifen auf Orange`,chest:[.46,.6],belly:[.43,.5],rump:[.43,.52],tuck:.08,span:1.15,forms:[`Kräftig`,`Lang gestreckt`,`Muskulös`]}),head:a2({surface:C2,size:[.42,.39,.4],at:[0,.34,.66],neck:[.44,.39,.34],form:`Breit und kräftig`,coat:`Gestreiftes Fell`}),legs:{front:r4(`Stark, große Pranke`,1.2,.86,{tone:.6}),hind:r4(`Stark, große Pranke`,1.12,.86,{tone:.6})},feet:{front:{style:`paw`,size:1.2,claw:1.15,form:`Große Pranke, vier Zehen`}},tail:S0(`whip`,{surface:C2,size:1.1,form:`Lang, geringelt`,coat:`Gestreiftes Fell`}),ears:[`round`,.85,`Rund, dunkel gerandet`],nose:l2(`leather`,g2,.8,`Breiter Nasenspiegel`,`Rosa, feucht`),mouth:s2({surface:C2,width:1,length:.66,canine:.115,open:6,amplitude:4,form:`Breites Maul, lange Reißzähne`,coat:`Helles Fell`,motion:`Brummt gelegentlich`}),eyes:o2(`front`,.075,0xd6a32c,0xb2631f,`Gelb, durchdringend`)}),bear:m2(`bear`,{label:`Bär`,group:`Säugetiere`,added:p2,coat:`Dichtes braunes Fell`,body:w2,upright:68,torso:q({surface:w2,coat:`Dichtes braunes Fell`,chest:[.6,.68],belly:[.64,.68],rump:[.6,.64],forms:[`Breit, mit Buckel`,`Rund`,`Rund und massig`],back:{shapes:[_2(`spine`,[0,.45,.55],[.4,.32,.45])]}}),head:a2({surface:w2,size:[.44,.4,.42],at:[0,.22,.64],neck:[.5,.45,.4],form:`Massig, breite Stirn`,coat:`Dichtes braunes Fell`}),legs:{front:{style:`sole`,form:`Dick, lange Krallen`,thick:1.45,reach:.78,softness:.8},hind:{style:`sole`,form:`Dick, Sohlengänger`,thick:1.35,reach:.78,softness:.8}},feet:{front:{style:`bear`,size:1.35,nail:1840916,claw:1.15,form:`Breite Tatze, fünf lange Krallen`}},tail:S0(`stub`,{surface:w2,size:.7,form:`Stummel`,coat:`Dichtes Fell`}),ears:[`round`,.8,`Klein und rund`],nose:l2(`leather`,h2,.85,`Großer Nasenspiegel`,`Schwarz, feucht`),mouth:s2({surface:w2,width:.92,length:.72,canine:.08,open:4,form:`Lange, breite Schnauze`,coat:`Helleres Fell`,motion:`Brummt selten`}),eyes:o2(`front`,.055,3810322,4861724,`Klein, dunkel`)}),panda:m2(`panda`,{label:`Panda`,group:`Säugetiere`,added:p2,coat:`Schwarz-weißes Fell`,body:T2,upright:68,torso:(()=>{let e=q({surface:T2,coat:`Weißes Fell`,chest:[.58,.64],belly:[.66,.68],rump:[.6,.62],forms:[`Breit, schwarzer Schulterstreif`,`Kugelrund`,`Rund`]});return l(l({},e),{},{chest:l(l({},e.chest),{},{surface:E2})})})(),head:a2({surface:T2,size:[.46,.42,.4],at:[0,.26,.6],neck:[.46,.42,.38],form:`Groß und rund`,coat:`Weißes Fell`,extra:[_2(`head`,[.19,.12,.33],[.11,.12,.09],E2),_2(`head`,[-.19,.12,.33],[.11,.12,.09],E2)]}),legs:{front:{style:`sole`,surface:E2,form:`Dick und schwarz`,thick:1.4,reach:.7,softness:.85},hind:{style:`sole`,surface:E2,form:`Dick und schwarz`,thick:1.35,reach:.7,softness:.85}},feet:{front:{style:`bear`,size:1.3,claw:.6,surface:E2,coat:`Schwarzes Fell`,form:`Breite Tatze, fünf Zehen`}},tail:S0(`stub`,{surface:T2,size:.7,form:`Stummel`,coat:`Weißes Fell`}),ears:[`round`,.9,`Rund und schwarz`,E2],nose:l2(`leather`,h2,.65,`Kleiner Nasenspiegel`,`Schwarz, feucht`),mouth:s2({surface:T2,width:.82,length:.48,canine:.04,open:4,amplitude:4,frequency:1.1,form:`Kurz und rund`,coat:`Weißes Fell`,motion:`Kaut gemütlich`}),eyes:o2(`front`,.06,2759184,2302243,`Dunkel, in schwarzen Flecken`)}),mouse:m2(`mouse`,{label:`Maus`,group:`Säugetiere`,added:p2,coat:`Graues Fell`,body:e4,torso:q({surface:e4,coat:`Graues Fell`,chest:[.4,.44],belly:[.5,.52],rump:[.5,.54],span:.9,forms:[`Zart`,`Rund`,`Rund und breit`]}),head:a2({surface:e4,size:[.36,.33,.38],at:[0,.14,.58],neck:[.38,.34,.3],form:`Spitz, große Ohren`,coat:`Graues Fell`}),legs:{front:{style:`sole`,surface:e4,footSurface:t4,form:`Winzig, rosa Füßchen`,thick:.7,reach:.42},hind:{style:`sole`,surface:e4,footSurface:t4,form:`Kurz, lange Füßchen`,thick:.8,reach:.44}},feet:{front:{style:`mouseHand`,size:.8,nail:0xe9cfc8,surface:t4,coat:`Rosa Haut`,form:`Händchen mit vier dünnen Fingern`},hind:{style:`mouseFoot`,size:.8,nail:0xe9cfc8,surface:t4,coat:`Rosa Haut`,form:`Langes Füßchen, fünf Zehen`}},tail:S0(`whip`,{surface:t4,size:1.2,form:`Lang und nackt`,coat:`Rosa Haut`}),ears:[`round`,1.5,`Sehr groß und rund`,t4],nose:l2(`leather`,g2,.45,`Spitzes Näschen`,`Rosa`),mouth:s2({surface:e4,width:.66,length:.55,open:2,amplitude:2,frequency:2.4,form:`Spitz, Nagezähne`,coat:`Graues Fell`,motion:`Knabbert schnell`}),eyes:o2(`side`,.075,985866,8024684,`Schwarze Knopfaugen`)}),rabbit:m2(`rabbit`,{label:`Hase`,group:`Säugetiere`,added:p2,coat:`Graubraunes Fell`,body:n4,torso:q({surface:n4,coat:`Graubraunes Fell`,chest:[.38,.46],belly:[.45,.5],rump:[.52,.6],span:.85,forms:[`Schmal`,`Weich`,`Rund, sprungkräftig`]}),head:a2({surface:n4,size:[.33,.34,.38],at:[0,.34,.54],neck:[.34,.3,.26],form:`Oval`,coat:`Graubraunes Fell`}),legs:{front:r4(`Kurz und zart`,.75,.6),hind:r4(`Lange Sprungbeine`,1.15,.66)},feet:{front:{style:`paw`,size:.76,claw:.7,form:`Kleine Pfote`},hind:{style:`longPaw`,size:1.05,claw:.6,form:`Lange Sprungpfote`}},tail:S0(`stub`,{surface:X(`rabbitTail`,`fur`,0xf2ede4),form:`Weiße Blume`,coat:`Flauschig`}),ears:[`long`,1.05,`Sehr lang, aufrecht`],nose:l2(`leather`,g2,.42,`Schnuppernase`,`Rosa`),mouth:s2({surface:n4,width:.74,length:.4,open:2,amplitude:2,frequency:2.6,form:`Kurz, Hasenscharte`,coat:`Helles Fell`,motion:`Mümmelt schnell`}),eyes:o2(`side`,.09,3809811,9204824,`Groß, seitlich`)})},a4=X(`horse`,`fur`,8013090),o4=X(`zebra`,`fur`,0xf1ede4,void 0,[`stripes`,1644053]),s4=X(`cow`,`fur`,0xf0ebe2,void 0,[`patches`,2760732]),c4=X(`pig`,`soft`,0xe3a79b,0xedbdb0),l4=X(`sheepWool`,`fur`,0xeae3d3),u4=X(`sheepFace`,`fur`,3879469),d4=X(`goat`,`fur`,0xcbb494,0xe8dcc8),f4=X(`deer`,`fur`,0xa5673a,0xe8d6bd),p4=X(`giraffe`,`fur`,0xb8702c,void 0,[`net`,0xf0ddb0]),m4=X(`camel`,`fur`,0xc59c64),h4=X(`rhino`,`folds`,8749179),g4=X(`hippo`,`soft`,8219244,0xb98d86),_4=(e,t,n,r={})=>l({style:`hoof`,form:e,thick:t,reach:n},r),v4=(e,t)=>l2(`nostrils`,e,t,`Weiche Nüstern`,`Samtig`),y4=(e,t,n,r,i,a={})=>m2(e,l({label:n,group:r,added:p2,coat:i,body:t,torso:q({surface:t,coat:i,chest:[.46,.62],belly:[.48,.55],rump:[.5,.6],tuck:.04,forms:[`Tief und breit`,`Straff`,`Kräftige Kruppe`]}),head:a2({surface:t,size:[.27,.32,.4],at:[0,.92,.66],neck:[.42,.32,.25],form:`Länglich, hoher Hals`,coat:i}),legs:{front:_4(`Lang und sehnig, Huf`,1,1.02),hind:_4(`Lang und sehnig, Huf`,1,1.02)},feet:{front:{style:`hoof`,nail:3813418,coat:`Dunkles Horn`,form:`Runder Huf`}},tail:S0(`dock`,{surface:t,form:`Kurze Schweifrübe`,coat:i,motion:`Schlägt nach Fliegen`}),ears:[`pointed`,.8,`Spitz, beweglich`],nose:v4(t,.95),mouth:s2({surface:t,width:.72,length:.98,open:1.5,amplitude:1.5,form:`Langes Maul, breite Zähne`,coat:i,motion:`Schnaubt selten`}),eyes:o2(`side`,.075,2824461,5911064,`Groß, seitlich`,{look:`Dunkel, sanft`})},a)),b4={horse:y4(`horse`,a4,`Pferd`,`Huftiere`,`Glänzendes braunes Fell`),zebra:y4(`zebra`,o4,`Zebra`,`Huftiere`,`Schwarz-weiße Streifen`),cow:m2(`cow`,{label:`Kuh`,group:`Huftiere`,added:p2,coat:`Geflecktes Fell`,body:s4,torso:q({surface:s4,coat:`Schwarz-weiß gefleckt`,chest:[.52,.66],belly:[.62,.68],rump:[.55,.6],tuck:-.02,forms:[`Tief`,`Breit und schwer`,`Kantig`],back:{shapes:[_2(`spine`,[0,-.6,-.55],[.24,.2,.26],g2)]}}),head:a2({surface:s4,size:[.33,.36,.42],at:[0,.34,.74],neck:[.44,.38,.31],form:`Lang und breit`,coat:`Geflecktes Fell`}),legs:{front:_4(`Stämmig, gespaltener Huf`,1.15,.86),hind:_4(`Stämmig, gespaltener Huf`,1.15,.86)},feet:{front:{style:`cloven`,size:1.15,nail:3813418,coat:`Dunkles Horn`,form:`Gespaltener Huf, breit`}},tail:S0(`slim`,{surface:s4,size:1.05,form:`Lang und dünn`,coat:`Kurzes Fell`}),ears:[`sideways`,1,`Seitlich abstehend`],nose:l2(`nostrils`,g2,1.05,`Breites Flotzmaul`,`Rosa, feucht`),mouth:s2({surface:s4,width:.92,length:.82,open:4,amplitude:4,frequency:.9,form:`Breites Maul`,coat:`Geflecktes Fell`,motion:`Kaut wieder`}),eyes:o2(`side`,.08,2299148,4864560,`Groß und sanft`),horns:C0(`brow`,[{color:0xd9ccb0,points:[[.16,-.1,-.12],[.36,.04,-.12],[.48,.2,-.06],[.46,.36,0]],radii:[.07,.06,.04,.008]}],`Kurze, geschwungene Hörner`)}),pig:m2(`pig`,{label:`Schwein`,group:`Huftiere`,added:p2,coat:`Rosa Haut`,body:c4,torso:q({surface:c4,coat:`Rosa Haut, Borsten`,chest:[.54,.58],belly:[.62,.64],rump:[.58,.6],forms:[`Rund`,`Rund und schwer`,`Praller Schinken`]}),head:a2({surface:c4,size:[.4,.38,.4],at:[0,.02,.66],neck:[.52,.48,.42],form:`Dick, kaum Hals`,coat:`Rosa Haut`}),legs:{front:_4(`Kurz, Klauen`,1.05,.55,{softness:.8}),hind:_4(`Kurz, Klauen`,1.1,.55,{softness:.8})},feet:{front:{style:`cloven`,size:1.05,nail:9071196,coat:`Helles Horn`,form:`Klauen mit Afterklauen`}},tail:S0(`curl`,{surface:c4,form:`Ringelschwanz`,coat:`Rosa Haut`,motion:`Wackelt`}),ears:[`hanging`,.62,`Schlappohren`],nose:l2(`disc`,c4,.95,`Rüsselscheibe`,`Rosa, feucht`),mouth:s2({surface:c4,width:.9,length:.62,canine:.05,open:3,amplitude:3,frequency:1.2,form:`Kurz unter der Rüsselscheibe`,coat:`Rosa Haut`,motion:`Schmatzt`}),eyes:o2(`side`,.05,3810325,0xd49a8e,`Klein`)}),sheep:m2(`sheep`,{label:`Schaf`,group:`Huftiere`,added:p2,coat:`Dichte Wolle`,body:l4,torso:q({surface:l4,coat:`Dichte Wolle`,chest:[.6,.62],belly:[.68,.66],rump:[.62,.62],span:.85,forms:[`Wollig`,`Rund und wollig`,`Wollig`],back:{shapes:[[.42,.34,.5],[-.42,.34,.5],[.46,.3,-.1],[-.46,.3,-.1],[.4,.34,-.6],[-.4,.34,-.6],[0,.52,.3],[0,.54,-.35]].map(([e,t,n])=>_2(`spine`,[e,t,n],[.24,.2,.26],l4))}}),head:a2({surface:u4,size:[.26,.29,.36],at:[0,.42,.62],neck:[.46,.4,.3],form:`Schmal`,coat:`Dunkles Gesicht`,extra:[_2(`nape`,[0,0,0],[.4,.42,.4],l4)]}),legs:{front:_4(`Dünn und dunkel`,.85,.68,{surface:u4}),hind:_4(`Dünn und dunkel`,.85,.68,{surface:u4})},feet:{front:{style:`cloven`,size:.85,nail:2761760,surface:u4,coat:`Dunkles Horn`,form:`Kleiner gespaltener Huf`}},tail:S0(`stub`,{surface:l4,form:`Kurz und wollig`,coat:`Dichte Wolle`}),ears:[`sideways`,.85,`Seitlich, hängend`,u4],nose:v4(u4,.7),mouth:s2({surface:u4,width:.68,length:.66,open:4,amplitude:4,frequency:1.3,form:`Schmales Maul`,coat:`Dunkles Gesicht`,motion:`Kaut seitlich`}),eyes:o2(`side`,.065,0xb88b32,2892832,`Gelb`,{look:`Querliegende Pupille`}),horns:C0(`brow`,[{color:9402972,points:[[.12,-.12,0],[.3,.02,-.14],[.46,-.16,-.24],[.46,-.4,-.1],[.4,-.42,.12],[.46,-.28,.2]],radii:[.09,.1,.09,.07,.045,.01]}],`Eingerollte Widderhörner`)}),goat:m2(`goat`,{label:`Ziege`,group:`Huftiere`,added:p2,coat:`Raues Fell`,body:d4,torso:q({surface:d4,coat:`Raues helles Fell`,chest:[.4,.54],belly:[.5,.54],rump:[.42,.5],span:.9,forms:[`Schmal`,`Gewölbt`,`Eckig`]}),head:a2({surface:d4,size:[.25,.29,.35],at:[0,.6,.56],neck:[.34,.28,.23],form:`Schmal`,coat:`Raues Fell`}),legs:{front:_4(`Trittsicher`,.82,.82),hind:_4(`Trittsicher`,.82,.82)},feet:{front:{style:`cloven`,size:.84,nail:3813418,coat:`Dunkles Horn`,form:`Trittsicherer gespaltener Huf`}},tail:S0(`stub`,{surface:d4,size:.8,form:`Kurz, aufgestellt`,coat:`Raues Fell`}),ears:[`sideways`,.95,`Länglich, seitlich`],nose:v4(d4,.66),mouth:s2({surface:d4,width:.64,length:.7,open:5,amplitude:4,frequency:1.2,form:`Schmales Maul`,coat:`Raues Fell`,motion:`Meckert und kaut`}),eyes:o2(`side`,.068,0xc99a35,0xa9946f,`Gelb`,{look:`Querliegende Pupille`}),horns:C0(`brow`,[{color:9402972,points:[[.09,-.12,0],[.12,.16,-.08],[.18,.4,-.3],[.26,.48,-.58]],radii:[.06,.055,.04,.008]}],`Nach hinten gebogen`)}),deer:m2(`deer`,{label:`Hirsch`,group:`Huftiere`,added:p2,coat:`Rotbraunes Fell`,body:f4,torso:q({surface:f4,coat:`Rotbraunes Fell`,chest:[.38,.54],belly:[.38,.46],rump:[.4,.5],tuck:.08,forms:[`Schlank`,`Hochgezogen`,`Heller Spiegel`]}),head:a2({surface:f4,size:[.25,.29,.36],at:[0,.84,.6],neck:[.34,.27,.22],form:`Schmal und edel`,coat:`Rotbraunes Fell`}),legs:{front:_4(`Sehr schlank`,.78,1.04),hind:_4(`Sehr schlank`,.82,1.04)},feet:{front:{style:`cloven`,size:.8,nail:2169624,coat:`Schwarzes Horn`,form:`Schmaler gespaltener Huf`}},tail:S0(`stub`,{surface:f4,size:.8,form:`Kurzer Wedel`,coat:`Rotbraunes Fell`}),ears:[`sideways`,1.05,`Groß, seitlich`],nose:l2(`leather`,h2,.6,`Nasenspiegel`,`Schwarz, feucht`),mouth:s2({surface:f4,width:.62,length:.76,open:2,form:`Schmales Maul`,coat:`Helles Fell`,motion:`Kaum bewegt`}),eyes:o2(`side`,.08,2364683,8145448,`Groß und dunkel`),horns:C0(`brow`,function(e){return[{color:e,points:[[.08,-.12,-.05],[.18,.2,-.12],[.4,.5,-.18],[.5,.86,-.06],[.42,1.1,.08]],radii:[.05,.045,.04,.03,.006]},{color:e,points:[[.16,.14,-.1],[.2,.24,.1],[.22,.42,.22]],radii:[.035,.028,.005]},{color:e,points:[[.36,.45,-.17],[.5,.56,-.02],[.56,.76,.06]],radii:[.032,.026,.005]},{color:e,points:[[.48,.78,-.08],[.62,.92,-.12],[.68,1.08,-.12]],radii:[.028,.022,.005]}]}(0x9c7f58),`Verzweigtes Geweih`,`Raues Geweih`)}),giraffe:m2(`giraffe`,{label:`Giraffe`,group:`Huftiere`,added:p2,coat:`Netzmuster`,body:p4,torso:q({surface:p4,coat:`Braune Flecken mit hellem Netz`,chest:[.42,.62],belly:[.42,.5],rump:[.4,.5],tuck:.05,span:.8,forms:[`Hoch und schmal`,`Kurz`,`Abfallend`]}),head:a2({surface:p4,size:[.24,.27,.36],at:[0,2.3,.95],neck:[.4,.27,.21],form:`Klein auf sehr langem Hals`,coat:`Netzmuster`}),legs:{front:_4(`Sehr lang`,.92,1.42),hind:_4(`Sehr lang`,.92,1.26)},feet:{front:{style:`cloven`,size:1.05,nail:4864556,coat:`Dunkles Horn`,form:`Großer gespaltener Huf`}},tail:S0(`slim`,{surface:p4,size:1.1,form:`Lang und dünn`,coat:`Kurzes Fell`}),ears:[`sideways`,.85,`Schmal, seitlich`],nose:v4(p4,.66),mouth:s2({surface:p4,width:.6,length:.8,open:4,amplitude:3,frequency:.8,form:`Lang, bewegliche Lippen`,coat:`Helles Fell`,motion:`Kaut langsam`}),eyes:o2(`side`,.08,2102027,9394726,`Groß und dunkel`),horns:C0(`brow`,[{color:5978652,points:[[.09,-.1,-.08],[.1,.12,-.1],[.11,.26,-.11],[.11,.3,-.11]],radii:[.045,.04,.055,.03]}],`Zwei Knochenzapfen`,`Mit Fell überzogen`)}),camel:m2(`camel`,{label:`Kamel`,group:`Huftiere`,added:p2,coat:`Sandfarbene Wolle`,body:m4,torso:q({surface:m4,coat:`Sandfarbene Wolle`,chest:[.46,.62],belly:[.48,.54],rump:[.42,.52],tuck:.06,forms:[`Tief`,`Mit zwei Höckern`,`Schmal`],back:{shapes:[_2(`spine`,[0,.62,.42],[.26,.42,.3]),_2(`spine`,[0,.62,-.42],[.26,.42,.3])]}}),head:a2({surface:m4,size:[.25,.28,.38],at:[0,.82,1],neck:[.36,.27,.24],form:`Flach, gebogener Hals`,coat:`Sandfarbene Wolle`}),legs:{front:{style:`sole`,form:`Lang, breite Schwielensohle`,thick:.95,reach:1.1},hind:{style:`sole`,form:`Lang, breite Schwielensohle`,thick:.92,reach:1.1}},feet:{front:{style:`camel`,size:1.05,nail:4864556,form:`Breite Schwielensohle, zwei Zehen`}},tail:S0(`slim`,{surface:m4,size:.85,form:`Dünn`,coat:`Kurzes Haar`}),ears:[`round`,.6,`Klein und rund`],nose:v4(m4,.74),mouth:s2({surface:m4,width:.72,length:.76,open:6,amplitude:5,frequency:.8,form:`Hängende, gespaltene Lippe`,coat:`Helle Wolle`,motion:`Mahlt seitlich`}),eyes:o2(`side`,.07,2824717,0xa07c4c,`Halb geschlossen`,{frequency:.12})}),rhino:m2(`rhino`,{label:`Nashorn`,group:`Huftiere`,added:p2,coat:`Panzerartige Haut`,body:h4,torso:q({surface:h4,coat:`Dicke graue Haut`,chest:[.66,.74],belly:[.72,.74],rump:[.66,.7],forms:[`Gewaltig, mit Nackenbuckel`,`Tonnenförmig`,`Breit`],back:{shapes:[_2(`spine`,[0,.55,.6],[.42,.3,.42])]}}),head:a2({surface:h4,size:[.36,.36,.5],at:[0,-.05,.86],neck:[.52,.46,.38],form:`Lang, tief getragen`,coat:`Dicke graue Haut`}),legs:{front:{style:`column`,form:`Säulenförmig, drei Zehen`,thick:.95,reach:.74,softness:.95,tone:.1},hind:{style:`column`,form:`Säulenförmig, drei Zehen`,thick:.92,reach:.74,softness:.95,tone:.1}},feet:{front:{style:`column`,round:.133,nail:0xb8ab95,nails:[-50,0,50],nailSize:1.55,form:`Rund, drei breite Zehen`}},tail:S0(`slim`,{surface:h4,size:.75,form:`Kurz und dünn`,coat:`Dicke Haut`}),ears:[`pointed`,.72,`Tütenförmig`],nose:l2(`nostrils`,h4,1.15,`Breite Nüstern`,`Dicke graue Haut`),mouth:s2({surface:h4,width:.95,length:.74,open:3,amplitude:2,form:`Breites Maul`,coat:`Dicke graue Haut`,motion:`Kaum bewegt`}),eyes:o2(`side`,.05,2824978,7235940,`Klein, seitlich`,{frequency:.12}),horns:C0(`nose`,[{both:!1,color:4866618,points:[[0,-.12,.04],[0,.18,.08],[0,.44,.02],[0,.68,-.14]],radii:[.15,.12,.07,.01]},{both:!1,color:4866618,points:[[0,-.1,-.3],[0,.12,-.32],[0,.3,-.4]],radii:[.11,.08,.01]}],`Zwei Nasenhörner`)}),hippo:m2(`hippo`,{label:`Nilpferd`,group:`Huftiere`,added:p2,coat:`Glatte dicke Haut`,body:g4,torso:q({surface:g4,coat:`Glatte dicke Haut`,chest:[.7,.72],belly:[.82,.8],rump:[.72,.72],forms:[`Tonnenförmig`,`Riesig und rund`,`Rund`]}),head:a2({surface:g4,size:[.42,.38,.46],at:[0,0,.78],neck:[.62,.56,.48],form:`Riesig, Augen oben`,coat:`Glatte dicke Haut`,anchors:{eyesSide:[.2,.3,.2]}}),legs:{front:{style:`column`,form:`Kurz und dick`,thick:.95,reach:.5,softness:1,tone:.1},hind:{style:`column`,form:`Kurz und dick`,thick:.92,reach:.5,softness:1,tone:.1}},feet:{front:{style:`column`,round:.133,nail:5982794,nails:[-57,-19,19,57],nailSize:1.25,form:`Rund, vier Zehen`}},tail:S0(`stub`,{surface:g4,size:.8,form:`Kurzer Stummel`,coat:`Glatte Haut`}),ears:[`round`,.5,`Winzig, wackeln`],nose:l2(`nostrils`,g4,1.7,`Verschließbare Nüstern`,`Glatte Haut`),mouth:s2({surface:g4,width:1.35,length:.95,canine:.17,open:14,amplitude:10,frequency:.12,form:`Riesiges Maul, Hauer`,coat:`Glatte Haut`,motion:`Reißt es weit auf`}),eyes:o2(`side`,.06,3810325,7101020,`Klein, hoch sitzend`)})},x4=X(`monkey`,`fur`,6111536),S4=X(`monkeySkin`,`soft`,0xc79a7a),C4=X(`human`,`soft`,0xd9a47f),w4=X(`shirt`,`smooth`,4161446),T4=X(`trousers`,`smooth`,3883602),E4={monkey:m2(`monkey`,{label:`Affe`,group:`Menschen und Affen`,added:p2,stance:2,upright:58,coat:`Dunkelbraunes Fell`,body:x4,torso:q({surface:x4,coat:`Dunkelbraunes Fell`,chest:[.44,.38],belly:[.4,.36],rump:[.38,.36],span:.62,forms:[`Breite Schultern`,`Rundlich`,`Schmal`]}),head:a2({surface:x4,size:[.36,.38,.36],at:[0,.4,.34],neck:[.26,.22,.22],form:`Rund, nacktes Gesicht`,coat:`Fell und helle Haut`,extra:[_2(`head`,[0,.02,.26],[.27,.28,.18],S4)]}),legs:{front:{style:`sole`,footSurface:S4,form:`Lange Greifarme`,thick:.75,reach:.95,armLength:.95},hind:{style:`sole`,footSurface:S4,form:`Kurz, Greiffuß`,thick:.85,reach:.72}},feet:{front:{style:`apeHand`,size:1.12,surface:S4,coat:`Helle Haut`,form:`Greifhand, lange Finger`},hind:{style:`apeFoot`,size:1.15,surface:S4,coat:`Helle Haut`,form:`Greiffuß, abstehender großer Zeh`}},tail:S0(`whip`,{surface:x4,size:1.2,form:`Langer Greifschwanz`,coat:`Dunkelbraunes Fell`,motion:`Ringelt sich`}),ears:[`human`,1.4,`Rund, abstehend`,S4],nose:l2(`human`,S4,.6,`Flach, breite Löcher`,`Helle Haut`),mouth:s2({surface:S4,width:.72,length:.36,canine:.05,open:4,amplitude:4,frequency:.7,form:`Vorgewölbt`,coat:`Helle Haut`,motion:`Schnattert`}),eyes:o2(`front`,.07,4860436,0xa87c60,`Groß, nach vorn`,{yaw:12})}),human:m2(`human`,{label:`Mensch`,group:`Menschen und Affen`,added:p2,stance:2,upright:86,coat:`Haut`,body:C4,torso:(()=>{let e=q({surface:w4,coat:`Blaues Hemd`,chest:[.44,.3],belly:[.36,.27],rump:[.38,.3],span:.62,forms:[`Aufrecht, breite Schultern`,`Flach`,`Schmal`]});return l(l({},e),{},{rump:l(l({},e.rump),{},{surface:T4,traits:l(l({},e.rump.traits),{},{surface:`Dunkle Hose`})})})})(),head:a2({surface:C4,size:[.28,.37,.32],at:[0,.78,.2],neck:[.17,.14,.14],form:`Oval`,coat:`Haut`,extra:[_2(`head`,[0,.16,-.04],[.27,.27,.29])],anchors:{eyesFront:[.115,.1,.2],mouth:[0,-.17,.2],nose:[0,0,.2],ear:[.14,.03,.06]}}),legs:{front:{style:`sole`,surface:C4,form:`Arm`,thick:.68,reach:.95,armLength:.82},hind:{style:`sole`,surface:T4,form:`Langes Standbein, Hosenbein`,thick:.92,reach:1.1}},feet:{front:{style:`hand`,size:1.15,form:`Hand mit vier Fingern und Daumen`},hind:{style:`foot`,size:1.2,form:`Nackter Fuß, fünf Zehen`}},tail:S0(`none`,{surface:C4,form:`Keiner`,coat:`–`}),ears:[`human`,.95,`Muschelförmig`],nose:l2(`human`,C4,.8,`Gerade Nase`,`Haut`),mouth:s2({surface:C4,lips:ev(`lips`,{kind:`soft`,color:0xb9605a,fade:.05}),width:.5,length:.24,open:2,amplitude:2,form:`Kleiner Mund, Lippen`,coat:`Haut`,motion:`Lächelt und spricht`}),eyes:o2(`front`,.052,4157327,0xcf9a76,`Mandelförmig, blau`,{yaw:6})})},e3=X(`hen`,`feathers`,0xb86a34,0xd9a066),t3=X(`eagle`,`feathers`,4862498),n3=X(`eagleHead`,`feathers`,0xf1ede4),r3=X(`penguin`,`feathers`,2303533,0xf1efe9),i3=X(`ostrich`,`feathers`,2762276),a3=X(`ostrichSkin`,`soft`,0xcba99a),o3=ev(`ostrichLeg`,{kind:`scales`,color:0xc9a08e}),s3=ev(`birdLeg`,{kind:`scales`,color:0xe0a02c}),c3=ev(`beakYellow`,{kind:`smooth`,color:0xe8b13a}),l3=ev(`beakDark`,{kind:`smooth`,color:3814706}),u3=e=>l({},l2(`nostrils`,e,.4,`Zwei Nasenlöcher im Schnabel`,`Glattes Horn`)),d3=(e,t,n,r,i=s3)=>({front:f2(`Keine, dafür Flügel`),hind:{style:`bird`,form:e,thick:t,reach:n,surface:r,footSurface:i}}),f3={chicken:m2(`chicken`,{label:`Huhn`,group:`Vögel`,added:p2,stance:2,upright:26,coat:`Braune Federn`,body:e3,torso:q({surface:e3,coat:`Braune Federn`,chest:[.48,.52],belly:[.52,.54],rump:[.42,.44],span:.5,forms:[`Gewölbt`,`Rund`,`Aufgestellt`]}),head:a2({surface:e3,size:[.24,.26,.25],at:[0,.68,.3],neck:[.34,.24,.2],form:`Klein, roter Kamm`,coat:`Federn`,motion:`Ruckt beim Gehen`,details:[v2(`head`,[0,.27,.3],[0,.3,-.16],.26,0xc9302c,0xe0483f,-.03),...[1,-1].map(e=>({kind:`ball`,bone:`head`,color:0xc9302c,center:[.06*e,-.2,.3],radii:[.045,.1,.05]}))]}),legs:d3(`Dünn, vier Zehen`,1,.62,e3),feet:{front:{style:`chicken`,surface:s3,coat:`Gelbe Schuppen`,form:`Vogelfuß, vier dünne Zehen`}},tail:S0(`fan`,{surface:e3,size:1.1,accent:5910296,accentTip:1907234,form:`Aufgestellte Federn`,coat:`Lange Federn`}),ears:[`none`,1,`Kleine Ohrscheiben`],nose:u3(c3),mouth:c2({surface:c3,length:.3,width:.1,hook:.05,form:`Kurzer Schnabel, Kehllappen`}),eyes:o2(`side`,.05,0xd9742a,0xb86a34,`Klein, orange`),wings:T0(`short`,0xa9602f,3810328,.8,`Kurze Flügel`,`Braune Federn`)}),eagle:m2(`eagle`,{label:`Adler`,group:`Vögel`,added:p2,stance:2,upright:48,coat:`Dunkle Federn`,body:t3,torso:q({surface:t3,coat:`Dunkle Federn`,chest:[.44,.46],belly:[.4,.42],rump:[.34,.36],span:.55,forms:[`Breit`,`Kompakt`,`Schmal`]}),head:a2({surface:n3,size:[.27,.27,.3],at:[0,.44,.36],neck:[.32,.27,.24],form:`Weiß, flache Stirn`,coat:`Weiße Federn`}),legs:d3(`Befiedert, scharfe Fänge`,1.35,.58,t3),feet:{front:{style:`talon`,size:1.25,surface:s3,coat:`Gelbe Schuppen`,form:`Fänge mit Dolchkrallen`}},tail:S0(`fan`,{surface:t3,size:1.15,accent:0xe9e4d8,accentTip:0xffffff,form:`Breiter weißer Fächer`,coat:`Lange Federn`}),ears:[`none`,1,`Unter Federn verborgen`],nose:u3(c3),mouth:c2({surface:c3,length:.36,width:.13,hook:.17,form:`Kräftiger Hakenschnabel`}),eyes:o2(`front`,.06,0xe8b52a,0xcfc8b8,`Gelb, scharf`,{yaw:48}),wings:T0(`feathers`,4862498,2037265,1.25,`Riesige Schwingen`,`Dunkle Schwungfedern`)}),penguin:m2(`penguin`,{label:`Pinguin`,group:`Vögel`,added:p2,stance:2,upright:84,coat:`Dichte kurze Federn`,body:r3,torso:q({surface:r3,coat:`Schwarz, weißer Bauch`,chest:[.44,.42],belly:[.5,.48],rump:[.42,.4],span:.5,forms:[`Stromlinienförmig`,`Rund und weiß`,`Breit`]}),head:a2({surface:r3,size:[.27,.28,.3],at:[0,.46,.24],neck:[.34,.28,.25],form:`Rund, gelber Fleck`,coat:`Schwarze Federn`}),legs:d3(`Sehr kurz, Schwimmhäute`,1.5,.3,r3),feet:{front:{style:`webbed`,size:1.3,surface:s3,coat:`Gelbe Haut`,form:`Watschelfuß, Schwimmhäute`}},tail:S0(`stub`,{surface:r3,size:.8,form:`Kurzer Stützschwanz`,coat:`Steife Federn`}),ears:[`none`,1,`Unter Federn verborgen`],nose:u3(l3),mouth:c2({surface:l3,length:.36,width:.085,hook:.05,form:`Schlanker Schnabel`}),eyes:o2(`side`,.05,5910296,2303533,`Dunkel`),wings:T0(`flipper`,2303533,3817290,1.05,`Steife Flossenflügel`,`Dichte kurze Federn`)}),ostrich:m2(`ostrich`,{label:`Strauß`,group:`Vögel`,added:p2,stance:2,upright:14,coat:`Lockere Federn`,body:i3,torso:q({surface:i3,coat:`Schwarze lockere Federn`,chest:[.5,.52],belly:[.56,.56],rump:[.5,.5],span:.5,forms:[`Rund`,`Rund und flauschig`,`Buschig`]}),head:a2({surface:a3,size:[.2,.19,.25],at:[0,1.85,.5],neck:[.22,.13,.12],form:`Winzig auf langem Hals`,coat:`Fast nackte Haut`}),legs:d3(`Sehr lang und stark, zwei Zehen`,1.35,1.12,a3,o3),feet:{front:{style:`ostrich`,size:1.2,surface:o3,coat:`Rosa Schuppen`,form:`Laufbein mit zwei Zehen`}},tail:S0(`fan`,{surface:i3,size:1,accent:0xf1ece0,form:`Weiße Schmuckfedern`,coat:`Lockere Federn`}),ears:[`none`,1,`Kleine Öffnungen`],nose:u3(l3),mouth:c2({surface:ev(`beakPink`,{kind:`smooth`,color:0xc78d78}),length:.27,width:.1,hook:.02,form:`Flacher, breiter Schnabel`}),eyes:o2(`side`,.075,3809811,0xb8917f,`Riesig`),wings:T0(`short`,2762276,0xf1ece0,.95,`Kurz, zum Balancieren`,`Schwarz-weiße Federn`)})},p3=X(`croc`,`scales`,6253372,0xc9c48f),m3=X(`turtle`,`scales`,8161868),h3=X(`shell`,`scales`,7033648,void 0,[`net`,4140827]),g3=ev(`frog`,{kind:`wet`,color:6268986,under:0xe4e6a8,pattern:{kind:`patches`,color:3633183},fade:.3}),_3=X(`goldfish`,`scales`,0xe8741f,0xf4c26b),v3=X(`shark`,`soft`,7175306,0xe9ecec),y3=X(`dolphin`,`soft`,6255752,0xdfe5e8),b3=(e,t,n)=>({style:`sole`,form:e,thick:t,reach:n,softness:.6}),x3=(e,t,n,r=.4)=>[{kind:`sheet`,bone:`spine`,color:e,rows:[0,.4,.75,1].map(e=>[.5,.15,-.2,-.5].map(i=>[0,r-.06+t*e,n+i*.62*(1-.86*e)-.34*e*e]))}],S3={crocodile:m2(`crocodile`,{label:`Krokodil`,group:`Reptilien und Frösche`,added:p2,coat:`Gepanzerte Schuppen`,body:p3,torso:q({surface:p3,coat:`Gepanzerte Schuppen`,chest:[.5,.38],belly:[.56,.4],rump:[.46,.36],span:1.25,forms:[`Flach`,`Flach und breit`,`Flach`],back:{details:[v2(`spine`,[.16,.32,1],[.16,.32,-1.1],.16,4871472),v2(`spine`,[-.16,.32,1],[-.16,.32,-1.1],.16,4871472)]}}),head:a2({surface:p3,size:[.34,.24,.4],at:[0,.02,.66],neck:[.38,.35,.32],form:`Flach, Augenhöcker`,coat:`Gepanzerte Schuppen`,anchors:{eyesSide:[.14,.17,.05]}}),legs:{front:b3(`Kurz, Krallen`,.95,.32),hind:b3(`Kurz, Schwimmhäute`,1,.34)},feet:{front:{style:`crocodile`,size:1.05,nail:2763296,form:`Fünf gespreizte Finger, Krallen`},hind:{style:`crocodileWeb`,size:1.1,nail:2763296,form:`Vier Zehen, Schwimmhäute`}},tail:S0(`reptile`,{surface:p3,size:1.05,form:`Mächtiger Ruderschwanz`,coat:`Gepanzerte Schuppen`,details:[]}),ears:[`none`,1,`Schlitze hinter den Augen`],nose:l2(`nostrils`,p3,.7,`Nüstern auf der Schnauzenspitze`,`Schuppen`),mouth:s2({surface:p3,width:.82,length:1.75,canine:.09,open:9,amplitude:7,frequency:.15,form:`Sehr lang, viele Zähne`,coat:`Gepanzerte Schuppen`,motion:`Klappt langsam auf`}),eyes:o2(`side`,.07,0xc7a52a,5595183,`Gelb, hoch sitzend`,{look:`Senkrechte Pupille`,frequency:.1})}),turtle:m2(`turtle`,{label:`Schildkröte`,group:`Reptilien und Frösche`,added:p2,coat:`Schuppige Haut`,body:m3,torso:q({surface:m3,coat:`Schuppige Haut`,chest:[.5,.34],belly:[.6,.36],rump:[.5,.34],span:.75,forms:[`Im Panzer verborgen`,`Unter gewölbtem Panzer`,`Im Panzer verborgen`],back:{shapes:[_2(`spine`,[0,.16,0],[.92,.66,1.12],h3),_2(`spine`,[0,-.08,0],[1,.2,1.2],h3)]}}),head:a2({surface:m3,size:[.26,.24,.3],at:[0,.28,.9],neck:[.24,.2,.19],form:`Klein, faltiger Hals`,coat:`Schuppige Haut`}),legs:{front:b3(`Stämmig, Krallen`,1.15,.36),hind:b3(`Stämmig, Krallen`,1.15,.36)},feet:{front:{style:`turtle`,size:1.1,nail:3947048,form:`Stummelfuß, fünf Krallen`}},tail:S0(`stub`,{surface:m3,size:.8,form:`Kurz und spitz`,coat:`Schuppige Haut`}),ears:[`none`,1,`Nicht sichtbar`],nose:u3(m3),mouth:c2({surface:ev(`turtleBeak`,{kind:`smooth`,color:9275992}),length:.2,width:.15,hook:.06,form:`Zahnloser Hornschnabel`,open:4}),eyes:o2(`side`,.055,2759952,7240258,`Klein, dunkel`,{frequency:.12})}),frog:m2(`frog`,{label:`Frosch`,group:`Reptilien und Frösche`,added:p2,coat:`Feuchte Haut`,body:g3,torso:q({surface:g3,coat:`Feuchte grüne Haut`,chest:[.52,.42],belly:[.58,.46],rump:[.44,.38],span:.45,forms:[`Breit`,`Weich und rund`,`Schmal`]}),head:a2({surface:g3,size:[.5,.3,.42],at:[0,.12,.44],neck:[.48,.46,.44],form:`Breit und flach`,coat:`Feuchte grüne Haut`,anchors:{eyesSide:[.26,.26,.12],eyesFront:[.24,.26,.2]}}),legs:{front:{style:`sole`,form:`Kurz, Finger ohne Krallen`,thick:.68,reach:.42},hind:{style:`paw`,form:`Lange Sprungbeine`,thick:1.05,reach:.5}},feet:{front:{style:`frogHand`,size:.95,form:`Vier Finger mit Haftballen`},hind:{style:`frogFoot`,size:1.05,form:`Sehr lange Zehen, Schwimmhäute`}},tail:S0(`none`,{surface:g3,form:`Keiner`,coat:`–`}),ears:[`none`,1.4,`Trommelfell`],nose:l2(`nostrils`,g3,.45,`Zwei Löcher`,`Feuchte Haut`),mouth:s2({surface:g3,width:1.35,length:.36,open:3,amplitude:3,frequency:.5,form:`Sehr breit, zahnlos`,coat:`Feuchte Haut`,motion:`Quakt`}),eyes:o2(`side`,.13,0xd9a92a,5213999,`Kugelig, oben`,{yaw:52,look:`Waagerechte Pupille`})})},C3={goldfish:m2(`goldfish`,{label:`Goldfisch`,group:`Wassertiere`,added:p2,coat:`Goldene Schuppen`,body:_3,torso:q({surface:_3,coat:`Goldene Schuppen`,chest:[.4,.58],belly:[.42,.62],rump:[.32,.46],span:.6,forms:[`Seitlich abgeflacht`,`Rund`,`Schmal`],back:{details:x3(0xf08a2c,.55,0)}}),head:a2({surface:_3,size:[.32,.38,.36],at:[0,-.06,.4],neck:[.4,.4,.36],form:`Stumpf`,coat:`Goldene Schuppen`}),legs:{front:d2(`front`,0xf08a2c,0xffd08a,1,`Brustflosse`),hind:d2(`hind`,0xf08a2c,0xffd08a,1.1,`Bauchflosse`)},feet:{front:{style:`fan`,nail:0xf08a2c,tip:0xffd9a0,coat:`Dünne Flossenhaut`,form:`Fächerflosse`}},tail:S0(`fish`,{surface:_3,size:1.15,accent:0xf08a2c,accentTip:0xffd9a0,form:`Schleierflosse`,coat:`Dünne Flossenhaut`,motion:`Schlägt hin und her`}),ears:[`none`,.6,`Kiemendeckel`],nose:l2(`nostrils`,_3,.35,`Kleine Gruben`,`Schuppen`),mouth:s2({surface:_3,width:.52,length:.34,open:9,amplitude:8,frequency:.9,form:`Klein und rund`,coat:`Schuppen`,motion:`Schnappt nach Luft`}),eyes:o2(`side`,.1,1708556,0xd06a1c,`Groß, lidlos`,{frequency:.05})}),shark:m2(`shark`,{label:`Hai`,group:`Wassertiere`,added:p2,coat:`Raue graue Haut`,body:v3,torso:q({surface:v3,coat:`Raue graue Haut, weißer Bauch`,chest:[.48,.5],belly:[.48,.5],rump:[.38,.4],span:1.1,forms:[`Stromlinienförmig`,`Lang gestreckt`,`Schmal`],back:{details:x3(6122360,.62,.1)}}),head:a2({surface:v3,size:[.38,.32,.56],at:[0,-.02,.62],neck:[.48,.46,.4],form:`Spitz zulaufend`,coat:`Raue graue Haut`,anchors:{mouth:[0,-.18,.2]}}),legs:{front:d2(`front`,6122360,4674140,1.7,`Lange Brustflosse`),hind:d2(`hind`,6122360,4674140,1.2,`Bauchflosse`)},feet:{front:{style:`flipper`,size:1.15,coat:`Raue Haut`,form:`Spitze, steife Flosse`}},tail:S0(`fish`,{surface:v3,size:1.35,accent:6122360,accentTip:4674140,form:`Sichelförmige Flosse`,coat:`Raue Haut`,motion:`Schlägt kraftvoll`}),ears:[`none`,.5,`Kiemenspalten`],nose:l2(`nostrils`,v3,.5,`Empfindliche Schnauzenspitze`,`Raue Haut`),mouth:s2({surface:v3,width:1,length:.62,canine:.075,open:12,amplitude:5,frequency:.3,form:`Unterständig, Zahnreihen`,coat:`Raue Haut`,motion:`Leicht geöffnet`}),eyes:o2(`side`,.055,723724,6122360,`Schwarz und starr`,{frequency:.05})}),dolphin:m2(`dolphin`,{label:`Delfin`,group:`Wassertiere`,added:p2,coat:`Glatte Haut`,body:y3,torso:q({surface:y3,coat:`Glatte blaugraue Haut`,chest:[.44,.46],belly:[.43,.45],rump:[.34,.36],span:.95,forms:[`Stromlinienförmig`,`Glatt und hell`,`Schmal`],back:{details:x3(5268599,.46,-.05)}}),head:a2({surface:y3,size:[.36,.36,.42],at:[0,.02,.56],neck:[.44,.42,.38],form:`Gewölbte Melone`,coat:`Glatte Haut`}),legs:{front:d2(`front`,5268599,4149601,1.25,`Brustflosse`),hind:f2(`Keine`)},feet:{front:{style:`flipper`,size:.95,coat:`Glatte Haut`,form:`Runde Paddelflosse`}},tail:S0(`fluke`,{surface:y3,size:1.1,accent:5268599,accentTip:4149601,form:`Waagerechte Fluke`,coat:`Glatte Haut`,motion:`Schlägt auf und ab`}),ears:[`none`,.4,`Kaum sichtbar`],nose:l2(`nostrils`,y3,.4,`Blasloch auf dem Kopf`,`Glatte Haut`),mouth:s2({surface:y3,width:.58,length:.85,open:5,amplitude:4,frequency:.6,form:`Schmaler Schnabel, Dauerlächeln`,coat:`Glatte Haut`,motion:`Schnattert`}),eyes:o2(`side`,.055,1839888,5268599,`Freundlich, seitlich`)})},w3=X(`trex`,`scales`,7297594,0xb9a27a,[`stripes`,4601632]),T3=X(`tricera`,`scales`,8220494,0xb7a988),E3=X(`brachio`,`folds`,7306602,0xa9b39a),e6=X(`stego`,`scales`,7174719,0xb7b17c),t6={trex:m2(`trex`,{label:`Tyrannosaurus Rex`,group:`Dinosaurier`,added:p2,stance:2,upright:12,coat:`Schuppige Haut`,body:w3,torso:q({surface:w3,coat:`Schuppige Haut, dunkle Streifen`,chest:[.5,.58],belly:[.48,.56],rump:[.46,.56],span:.62,forms:[`Tief`,`Gewölbt`,`Kräftige Hüfte`]}),head:a2({surface:w3,size:[.4,.42,.52],at:[0,.6,.66],neck:[.44,.38,.34],form:`Riesig, S-förmiger Hals`,coat:`Schuppige Haut`}),legs:{front:{style:`sole`,form:`Winzige Ärmchen, zwei Krallen`,thick:.75,reach:1,armLength:.32},hind:{style:`bird`,form:`Gewaltige Laufbeine, drei Krallen`,thick:2.1,reach:1.08,footSurface:w3,softness:.6}},feet:{front:{style:`claws`,size:1.05,nail:1972756,form:`Zwei Finger, Hakenkrallen`},hind:{style:`raptor`,size:1.9,nail:1972756,form:`Gewaltiger Raubfuß, drei Krallen`}},tail:S0(`reptile`,{surface:w3,size:1.2,form:`Langer Balanceschwanz`,coat:`Schuppige Haut`,motion:`Schwingt zum Ausgleich`}),ears:[`none`,1,`Kleine Öffnungen`],nose:l2(`nostrils`,w3,.95,`Große Nüstern`,`Schuppige Haut`),mouth:s2({surface:w3,width:1.2,length:1.15,canine:.15,open:14,amplitude:9,frequency:.25,form:`Gewaltiges Maul, Dolchzähne`,coat:`Schuppige Haut`,motion:`Brüllt gelegentlich`}),eyes:o2(`front`,.065,0xd98f1e,5982768,`Klein, bernsteinfarben`,{yaw:44,look:`Senkrechte Pupille`})}),triceratops:m2(`triceratops`,{label:`Triceratops`,group:`Dinosaurier`,added:p2,coat:`Dicke Schuppenhaut`,body:T3,torso:q({surface:T3,coat:`Dicke Schuppenhaut`,chest:[.62,.68],belly:[.7,.72],rump:[.62,.66],forms:[`Mächtig`,`Tonnenförmig`,`Hoch gewölbt`]}),head:a2({surface:T3,size:[.4,.38,.5],at:[0,.02,.86],neck:[.5,.45,.38],form:`Großer Nackenschild`,coat:`Dicke Schuppenhaut`,extra:[{kind:`ellipsoid`,bone:`head`,center:[0,.38,-.2],radii:[.76,.66,.13],surface:ev(`frill`,{kind:`scales`,color:0x9a7a4a,fade:.2})}],anchors:{ear:[.2,.05,.1]}}),legs:{front:{style:`column`,form:`Stämmig, stumpfe Nägel`,thick:.98,reach:.68,softness:.8,tone:.2},hind:{style:`column`,form:`Stämmig, stumpfe Nägel`,thick:1,reach:.78,softness:.8,tone:.2}},feet:{front:{style:`column`,round:.137,nail:5917752,nails:[-52,-17,17,52],nailSize:1.4,form:`Rund, stumpfe Hufnägel`}},tail:S0(`reptile`,{surface:T3,size:.75,form:`Kurz und dick`,coat:`Dicke Schuppenhaut`}),ears:[`none`,1,`Kleine Öffnungen`],nose:l2(`nostrils`,T3,.9,`Große Nasenhöhlen`,`Schuppenhaut`),mouth:c2({surface:ev(`triBeak`,{kind:`smooth`,color:5917752}),length:.42,width:.23,hook:.16,form:`Papageienschnabel`,open:4}),eyes:o2(`side`,.06,9067036,6905153,`Klein, geschützt`),horns:C0(`brow`,[{color:0xd8c9a6,points:[[.18,-.12,.06],[.24,.16,.24],[.28,.36,.52],[.27,.42,.86]],radii:[.1,.085,.055,.008]},{both:!1,color:0xd8c9a6,points:[[0,-.3,.42],[0,-.02,.5],[0,.14,.62]],radii:[.08,.055,.008]}],`Drei Hörner`)}),brachiosaurus:m2(`brachiosaurus`,{label:`Brachiosaurus`,group:`Dinosaurier`,added:p2,coat:`Faltige Haut`,body:E3,torso:q({surface:E3,coat:`Faltige graugrüne Haut`,chest:[.62,.72],belly:[.68,.72],rump:[.56,.62],forms:[`Riesig und hoch`,`Tonnenförmig`,`Abfallend`]}),head:a2({surface:E3,size:[.25,.26,.32],at:[0,2.7,1.5],neck:[.52,.34,.22],form:`Winzig auf riesigem Hals`,coat:`Faltige Haut`}),legs:{front:{style:`column`,form:`Lange Säulen`,thick:.98,reach:1.12,softness:.95,tone:.1},hind:{style:`column`,form:`Säulen, kürzer als vorn`,thick:.96,reach:.95,softness:.95,tone:.1}},feet:{front:{style:`column`,round:.137,nail:4933180,nails:[-42,0,42],nailSize:1.2,form:`Säulenfuß, kleine Nägel`}},tail:S0(`reptile`,{surface:E3,size:1.45,form:`Sehr lang, peitschenförmig`,coat:`Faltige Haut`}),ears:[`none`,.7,`Kleine Öffnungen`],nose:l2(`nostrils`,E3,.6,`Hoch auf der Stirn`,`Faltige Haut`),mouth:s2({surface:E3,width:.68,length:.55,open:4,amplitude:4,frequency:.6,form:`Breit, Löffelzähne`,coat:`Faltige Haut`,motion:`Kaut Blätter`}),eyes:o2(`side`,.055,3811862,6253659,`Klein und friedlich`)}),stegosaurus:m2(`stegosaurus`,{label:`Stegosaurus`,group:`Dinosaurier`,added:p2,coat:`Grüne Schuppen`,body:e6,torso:q({surface:e6,coat:`Grüne Schuppen`,chest:[.46,.5],belly:[.58,.64],rump:[.54,.6],tuck:.12,forms:[`Niedrig`,`Hochgewölbt, Rückenplatten`,`Hoch`],back:{details:function(e,t){return Array.from({length:9},(n,r)=>{let i=r/8,a=1.15-2.3*i,o=.2+.34*Math.sin(Math.PI*(.12+.8*i)),s=(r%2?1:-1)*.11,c=.42+.2*Math.sin(Math.PI*i);return{kind:`sheet`,bone:`spine`,color:e,tipColor:t,rows:[[0,.42],[.45,.6],[.85,.3],[1.1,.02]].map(([e,t])=>[-1,0,1].map(n=>[s*(1+e*.6),c+e*o*1.15,a+n*t*o]))}})}(9067052,0xd98a3a)}}),head:a2({surface:e6,size:[.23,.22,.32],at:[0,-.02,.86],neck:[.36,.28,.23],form:`Winzig, tief getragen`,coat:`Grüne Schuppen`}),legs:{front:{style:`column`,form:`Kurz und stämmig`,thick:.85,reach:.58,softness:.8,tone:.2},hind:{style:`column`,form:`Lang und stämmig`,thick:.92,reach:.86,softness:.8,tone:.2}},feet:{front:{style:`column`,round:.12,nail:4146480,nails:[-45,0,45],nailSize:1.45,form:`Kurzer Fuß, drei Hufnägel`}},tail:S0(`reptile`,{surface:e6,size:1,form:`Mit vier Stacheln`,coat:`Grüne Schuppen`,details:[0,1].flatMap(e=>[1,-1].map(t=>({kind:`tube`,bone:`seg3`,color:0xe3d6b4,points:[[0,-.28,-1.65-e*.22],[.2*t,-.14,-1.75-e*.22],[.46*t,.06,-1.9-e*.22]],radii:[.06,.05,.006]})))}),ears:[`none`,.7,`Kleine Öffnungen`],nose:l2(`nostrils`,e6,.5,`Schmale Nüstern`,`Schuppen`),mouth:c2({surface:ev(`stegoBeak`,{kind:`smooth`,color:5001776}),length:.3,width:.12,hook:.05,form:`Schmaler Hornschnabel`,open:3}),eyes:o2(`side`,.05,6965786,6055733,`Klein`)})},n6=X(`dragon`,`scales`,9380640,0xd9a24a),r6=X(`unicorn`,`fur`,0xf4f0f3),i6=X(`pegasus`,`fur`,0xe9edf2),a6=X(`griffinBody`,`fur`,0xb98a4a,0xd8b886),o6=X(`griffinHead`,`feathers`,7031340),s6={dragon:m2(`dragon`,{label:`Drache`,group:`Fabelwesen`,added:p2,coat:`Rote Schuppen`,body:n6,torso:q({surface:n6,coat:`Rote Schuppen, goldener Bauch`,chest:[.52,.6],belly:[.48,.54],rump:[.46,.54],span:1.05,tuck:.04,forms:[`Mächtig`,`Goldene Bauchplatten`,`Kräftig`],back:{details:[v2(`spine`,[0,.5,.9],[0,.48,-.9],.34,0xd9a24a,5903892,-.16)]}}),head:a2({surface:n6,size:[.35,.33,.45],at:[0,1,.82],neck:[.42,.33,.28],form:`Gehörnt, langer Hals`,coat:`Rote Schuppen`,anchors:{brow:[0,.18,.05]}}),legs:{front:r4(`Stark, gebogene Krallen`,1.3,.86,{tone:.6}),hind:r4(`Stark, gebogene Krallen`,1.35,.88,{tone:.6})},feet:{front:{style:`talon`,size:1.45,nail:0xe8dcc0,coat:`Rote Schuppen`,form:`Drachenklaue, helle Krallen`}},tail:S0(`reptile`,{surface:n6,size:1.25,form:`Lang, mit Pfeilspitze`,coat:`Rote Schuppen`,motion:`Peitscht langsam`,details:[{kind:`sheet`,bone:`seg3`,color:0xd9a24a,tipColor:5903892,rows:[[-.05,.05],[-.28,.28],[0,0]].map(([e,t],n)=>[e,0,t].map(e=>[e,-.32,-2.55-n*.22]))}]}),ears:[`pointed`,.8,`Spitze Schuppenohren`],nose:l2(`nostrils`,n6,.85,`Rauchende Nüstern`,`Rote Schuppen`),mouth:s2({surface:n6,width:.95,length:1.05,canine:.12,open:10,amplitude:7,frequency:.3,form:`Lang, Reißzähne`,coat:`Rote Schuppen`,motion:`Faucht gelegentlich`}),eyes:o2(`front`,.075,0xf2c12e,7215640,`Glühend gelb`,{yaw:42,look:`Senkrechte Pupille`}),horns:C0(`brow`,[{color:0xe0d0ac,points:[[.14,-.1,-.05],[.22,.16,-.24],[.3,.28,-.56],[.34,.46,-.84]],radii:[.085,.07,.045,.008]}],`Lang, nach hinten geschwungen`),wings:T0(`leather`,8002843,0xc97a35,1.45,`Gewaltige Lederschwingen`,`Dünne Flughaut`)}),unicorn:y4(`unicorn`,r6,`Einhorn`,`Fabelwesen`,`Schimmernd weißes Fell`,{horns:C0(`brow`,[{both:!1,color:0xf0d890,points:[[0,-.12,.02],[0,.18,.14],[0,.5,.27],[0,.86,.42]],radii:[.075,.06,.04,.006]}],`Ein langes Horn`,`Goldglänzend`)}),pegasus:y4(`pegasus`,i6,`Pegasus`,`Fabelwesen`,`Silberweißes Fell`,{wings:T0(`feathers`,0xf4f6f8,0xc3cfdb,1.4,`Große weiße Schwingen`,`Weiße Federn`)}),griffin:m2(`griffin`,{label:`Greif`,group:`Fabelwesen`,added:p2,coat:`Löwenfell und Federn`,body:a6,torso:(()=>{let e=q({surface:a6,coat:`Goldenes Löwenfell`,chest:[.5,.62],belly:[.44,.5],rump:[.44,.52],tuck:.08,forms:[`Breit, gefiedert`,`Straff`,`Muskulös`]});return l(l({},e),{},{chest:l(l({},e.chest),{},{surface:o6,traits:l(l({},e.chest.traits),{},{surface:`Braune Federn`})})})})(),head:a2({surface:o6,size:[.33,.33,.37],at:[0,.6,.58],neck:[.44,.37,.31],form:`Adlerkopf`,coat:`Braune Federn`}),legs:{front:{style:`bird`,surface:o6,footSurface:s3,form:`Adlerfänge`,thick:1.8,reach:.92},hind:r4(`Löwenpranken`,1.15,.9,{tone:.6})},feet:{front:{style:`talon`,size:1.5,surface:s3,coat:`Gelbe Schuppen`,form:`Adlerfänge`},hind:{style:`paw`,size:1.16,form:`Löwenpranke`}},tail:S0(`slim`,{surface:a6,size:1.1,form:`Löwenschwanz`,coat:`Kurzes Fell`}),ears:[`pointed`,.7,`Spitze Federohren`,o6],nose:u3(c3),mouth:c2({surface:c3,length:.44,width:.17,hook:.2,form:`Großer Hakenschnabel`,open:7}),eyes:o2(`front`,.07,0xe8a52a,5914148,`Goldgelb, scharf`,{yaw:44}),wings:T0(`feathers`,7031340,0xd8b886,1.4,`Große Adlerschwingen`,`Braune Schwungfedern`)})},c6=l(l(l(l(l(l(l(l({},i4),b4),E4),f3),S3),C3),t6),s6),l6=`legFrontLeft.legFrontRight.legHindLeft.legHindRight.footFrontLeft.footFrontRight.footHindLeft.footHindRight.tail.nose.mouth.eyes.earLeft.earRight.chest.belly.rump.head.horns.wings.hairHead.hairFace.hairBrows.hairArms.hairLegs.hairBelly.hairRump.hairTail.tongue`.split(`.`),u6=`elephant.dog.cat.fox.lion.tiger.bear.panda.mouse.rabbit.horse.zebra.cow.pig.sheep.goat.deer.giraffe.camel.rhino.hippo.monkey.human.chicken.eagle.penguin.ostrich.crocodile.turtle.frog.goldfish.shark.dolphin.trex.triceratops.brachiosaurus.stegosaurus.dragon.unicorn.pegasus.griffin.mammoth`.split(`.`),d6=[`chest`,`belly`,`rump`,`head`],f6=e=>d6.includes(e),p6=[`legFrontLeft`,`legFrontRight`,`legHindLeft`,`legHindRight`],m6=[`footFrontLeft`,`footFrontRight`,`footHindLeft`,`footHindRight`],h6=e=>m6.includes(e),g6=e=>p6.includes(e),_6=e=>m6[p6.indexOf(e)],v6=e=>p6[m6.indexOf(e)],y6=[`hairHead`,`hairFace`,`hairBrows`,`hairArms`,`hairLegs`,`hairBelly`,`hairRump`,`hairTail`],b6=e=>y6.includes(e),x6=e=>b6(e)||e===`tongue`,S6={footFrontLeft:`legFrontLeft`,footFrontRight:`legFrontRight`,footHindLeft:`legHindLeft`,footHindRight:`legHindRight`,hairHead:`head`,hairBrows:`head`,hairFace:`mouth`,tongue:`mouth`,hairArms:`legFrontLeft`,hairLegs:`legHindLeft`,hairBelly:`belly`,hairRump:`rump`,hairTail:`tail`},C6=e=>l6.filter(t=>S6[t]===e),w6=.5,T6=1.7,E6={removed:[],sizes:{}},eb=[`pose`,`weights`],tb=`body.torso.back.neck.nape.head.tail0.tail1.tail2.trunk0.trunk1.trunk2.earLeft.earRight.wingLeft.wingRight.wingTipLeft.wingTipRight.stepFrontLeft.stepFrontRight.stepHindLeft.stepHindRight.kneeFrontLeft.kneeFrontRight.kneeHindLeft.kneeHindRight.armLeft.armRight.elbowLeft.elbowRight.finFrontLeft.finFrontRight.finHindLeft.finHindRight`.split(`.`),nb=[0,0],Z=e=>[-e,e],rb={ear:[Z(60),Z(60),Z(75)],wing:[Z(50),Z(60),[-60,75]],wingTip:[Z(40),Z(65),Z(70)],step:[[-30,42],[0,45],Z(42)],arm:[[-125,65],[-70,70],[-15,105]],fin:[Z(50),Z(50),Z(60)]},ib=([e,t,n])=>[e,[-t[1],-t[0]],[-n[1],-n[0]]],ab=[[-42,30],rb.step[1],rb.step[2]],ob=[[-35,65],nb,nb],sb=[[-12,105],nb,nb],cb={body:[Z(20),[-45,8],Z(24)],torso:[Z(32),Z(16),Z(12)],back:[Z(22),Z(20),Z(10)],neck:[[-50,45],Z(45),Z(25)],nape:[Z(45),Z(40),Z(25)],head:[Z(50),Z(55),Z(35)],tail0:[[-55,75],Z(70),Z(35)],tail1:[Z(100),Z(95),Z(35)],tail2:[Z(100),Z(95),Z(35)],trunk0:[[-100,40],Z(50),Z(35)],trunk1:[Z(105),Z(60),Z(35)],trunk2:[Z(105),Z(60),Z(35)],earLeft:rb.ear,earRight:ib(rb.ear),wingLeft:rb.wing,wingRight:ib(rb.wing),wingTipLeft:rb.wingTip,wingTipRight:ib(rb.wingTip),stepFrontLeft:rb.step,stepFrontRight:ab,stepHindLeft:rb.step,stepHindRight:ab,kneeFrontLeft:ob,kneeFrontRight:ob,kneeHindLeft:ob,kneeHindRight:ob,armLeft:rb.arm,armRight:ib(rb.arm),elbowLeft:sb,elbowRight:sb,finFrontLeft:rb.fin,finFrontRight:ib(rb.fin),finHindLeft:rb.fin,finHindRight:ib(rb.fin)},lb=e=>e===`body`||e.startsWith(`step`),ub=e=>lb(e)?2:1,db=(e,t,n)=>{let[r,i]=cb[e][t];return Math.min(i,Math.max(r,n))};function fb(e){let t=tb.flatMap(t=>{let n=e==null?void 0:e[t];if(!n)return[];let r=ub(t),i=n.map((e,n)=>Math.round(db(t,n,e)*r)/r+0);return t.startsWith(`step`)&&i[1]<5&&(i[1]=0),i.some(e=>e!==0)?[[t,i]]:[]});return t.length>0?Object.fromEntries(t):void 0}var pb=[`head`,`nose`,`earLeft`,`earRight`,`chest`,`belly`,`rump`,`tail`,`wings`,`legFrontLeft`,`legFrontRight`,`legHindLeft`,`legHindRight`,`footFrontLeft`,`footFrontRight`,`footHindLeft`,`footHindRight`];function mb(e){let t=pb.flatMap(t=>{var n;let r=Math.round(Math.min(4,Math.max(-4,(n=e==null?void 0:e[t])==null?0:n)));return r===0?[]:[[t,r]]});return t.length>0?Object.fromEntries(t):void 0}function hb(e,{pose:t,weights:n}){let{pose:r,weights:i}=e,a=av(e,eb),[o,s]=[fb(t),mb(n)];return l(l(l({},a),o&&{pose:o}),s&&{weights:s})}var gb=[`swapped`],_b=l({elephant:wy,dog:py,mammoth:i2},c6);function vb(e){return Object.fromEntries(l6.map(t=>[t,e]))}var yb=e=>m6[(m6.indexOf(e)+2)%4],bb=(e,t=_b)=>t[e].parts.footFrontLeft.traits.form!==t[e].parts.footHindLeft.traits.form;function xb(e,t,n,r=_b){var i;let a=h6(e)&&((i=n.swapped)==null?void 0:i.includes(e));return r[t[e]].parts[a?yb(e):e]}function Sb(e,t,{swapped:n}){let r=S6[e];return r!==void 0&&t[e]===t[r]&&!(n!=null&&n.includes(e))}var Cb=({shapes:e,details:t,hair:n,tongue:r,eye:i})=>e.length===0&&!(t!=null&&t.length)&&!n&&!r&&!i,wb=(e,t=_b)=>u6.filter(n=>!x6(e)||!Cb(t[n].parts[e]));function Tb(e,t,{removed:n},r=_b){let i=e=>!n.includes(e)&&r[t[e]].parts[e].end!==void 0;return h6(e)?i(v6(e)):e===`hairArms`?i(`legFrontLeft`)||i(`legFrontRight`):e===`hairLegs`?i(`legHindLeft`)||i(`legHindRight`):e!==`tongue`&&e!==`hairFace`||!n.includes(`mouth`)}function Eb(e,t,n,r=!1){let{shaping:i}=e,a=l(l({},e.selection),{},{[t]:n});for(let r of C6(t))Sb(r,e.selection,i)&&(a[r]=n);if(!h6(t))return{selection:a,shaping:i};let{swapped:o=[]}=i,s=av(i,gb),c=m6.filter(e=>e===t?r&&bb(n):o.includes(e));return{selection:a,shaping:c.length>0?l(l({},s),{},{swapped:c}):s}}var e8=1.75,t8={fuseWith:[`chest`,`spine`],blend:.35},n8={fuseWith:[`pelvis`,`spine`],blend:.35},r8=[`head`],i8={fuseWith:[],blend:.35},a8={fuseWith:[],blend:.3},o8={legFrontLeft:t8,legFrontRight:l(l({},t8),{},{mirror:!0}),legHindLeft:n8,legHindRight:l(l({},n8),{},{mirror:!0}),footFrontLeft:i8,footFrontRight:l(l({},i8),{},{mirror:!0}),footHindLeft:i8,footHindRight:l(l({},i8),{},{mirror:!0}),tail:{fuseWith:[`pelvis`],blend:.15},nose:{fuseWith:r8,blend:.18},mouth:{fuseWith:r8,blend:.2},eyes:{fuseWith:r8,blend:.08},earLeft:{fuseWith:r8,blend:.12},earRight:{fuseWith:r8,blend:.12,mirror:!0},chest:a8,belly:a8,rump:a8,head:a8,horns:{fuseWith:r8,blend:.1},wings:{fuseWith:[`chest`],blend:.1},hairHead:a8,hairFace:a8,hairBrows:a8,hairArms:a8,hairLegs:a8,hairBelly:a8,hairRump:a8,hairTail:a8,tongue:a8};function s8(e,t,n,r,i=0){if(e.kind===`capsule`){let a=e.to[0]-e.from[0],o=e.to[1]-e.from[1],s=e.to[2]-e.from[2],c=t-e.from[0],l=n-e.from[1],u=r-e.from[2],d=a*a+o*o+s*s,f=d>0?Math.min(1,Math.max(0,(c*a+l*o+u*s)/d)):0,p=c-a*f,m=l-o*f,h=u-s*f,g=e.radii[0]+(e.radii[1]-e.radii[0])*f;return Math.sqrt(p*p+m*m+h*h)-Math.max(g,i)}let a=t-e.center[0],o=n-e.center[1],s=r-e.center[2];if(e.pitch!==0){let t=Math.cos(e.pitch),n=Math.sin(e.pitch),r=o*t-s*n;s=o*n+s*t,o=r}if(e.yaw!==0){let t=Math.cos(e.yaw),n=Math.sin(e.yaw),r=a*t-s*n;s=a*n+s*t,a=r}if(e.kind===`disc`){let t=Math.max(e.radii[0],i),n=function(e,t,n,r){let i=Math.hypot(e/n,t/r);return i<1e-6?-Math.min(n,r):Math.max(i*(i-1)/Math.hypot(e/(n*n),t/(r*r)),Math.abs(e)-n,Math.abs(t)-r)}(o,s,Math.max(e.radii[1]-t,.01),Math.max(e.radii[2]-t,.01));return Math.hypot(a,Math.max(n,0))-t}let c=Math.max(e.radii[0],i),l=Math.max(e.radii[1],i),u=Math.max(e.radii[2],i),d=a/c,f=o/l,p=s/u,m=Math.sqrt(d*d+f*f+p*p);if(m<1e-6)return-Math.min(c,l,u);let h=d/c,g=f/l,_=p/u;return m*(m-1)/Math.sqrt(h*h+g*g+_*_)}var c8=.25,l8=.035,u8=.1,d8=.35,f8=.08,p8=.4;function m8(e,t,n){if(e===1/0)return t;if(t===1/0)return e;let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25}function h8(e,{min:t,max:n}){return e.slot!==`mouth`&&e.slot!==`nose`&&e.slot!==`eyes`?!1:(e.kind===`capsule`?[e.from,e.to]:[e.center]).every(e=>e.every((e,r)=>e>=t[r]-.25&&e<=n[r]+.25))}function g8(e,t){return t>l8-e?e:-m8(-e,t,l8)}var _8=class{constructor(e,t,n=t){this.body=[],this.mouth=l6.indexOf(`mouth`),this.radii=Float32Array.from(e.shapes,r=>h8(r,e.face)?n:t),this.rim=.006+.1*n,this.shapes=e.shapes;let r=this.jaw=e.jaw;this.fixed=Uint8Array.from(this.shapes,e=>r&&e.bone===r.bone?0:1),this.surface=Int32Array.from(this.shapes,t=>e.surfaces.indexOf(t.surface)),this.fades=Float32Array.from(this.shapes,e=>tv(e.surface).fade),this.boneScore=new Float32Array(e.bones.length),this.bodyBlend=e.bodyBlend,this.surfaceCount=e.surfaces.length,this.inside=e.surfaces.indexOf(nv),this.d=new Float64Array(this.shapes.length),this.owner=new Int32Array(this.shapes.length),this.parts=l6.map(t=>{var n,r;return{slot:t,shapes:[],body:[],carrier:t===`nose`?l6.indexOf(`mouth`):-1,blend:(n=(r=e.frames[t])==null?void 0:r.blend)==null?o8[t].blend:n}}),this.partDistance=new Float64Array(this.parts.length),this.shapes.forEach((t,n)=>{let r=t.slot?l6.indexOf(t.slot):-1;if(this.owner[n]=r,r>=0){this.parts[r].shapes.push(n);return}this.body.push(n);let i=e.bones[t.bone].name;for(let e of this.parts)o8[e.slot].fuseWith.includes(i)&&e.body.push(n)}),this.all=this.group(this.shapes.map((e,t)=>t))}distance(e,t,n,r=this.all){let{d:i,partDistance:a}=this,{all:o,parts:s}=r;for(let r=0;r<o.length;r++)i[o[r]]=s8(this.shapes[o[r]],e,t,n,this.radii[o[r]]);let c=this.jawGap(t,n),l=g8(this.fuse(r.body,this.bodyBlend),c);for(let e=0;e<s.length;e++)a[s[e].index]=this.fuse(s[e].shapes,f8);for(let e=0;e<s.length;e++){let t=s[e],n=a[t.index],r=this.fuse(t.body,this.bodyBlend);t.carrier>=0&&(r=m8(r,this.fuse(t.carrierShapes,f8),this.parts[t.carrier].blend));let i=m8(g8(r,c),n,t.blend);l=Math.min(l,t.index===this.mouth?g8(i,c):i)}return Math.max(l,-t)}activeShapes(e,t,n,r){this.distance(e,t,n);let i=1/0;for(let e of this.all.all)i=Math.min(i,this.d[e]);let a=i+2.6*r+p8;return this.group(this.all.all.filter(e=>this.d[e]<=a))}weights(e,t,n,r,i,a,o,s){this.distance(e,t,n,r);let{d:c,owner:l,boneScore:u}=this,{all:d}=r,f=d[0],p=-1;for(let e=0;e<d.length;e++){let t=d[e];c[t]<c[f]&&(f=t),l[t]<0&&(p<0||c[t]<c[p])&&(p=t)}let m=l[f],h=1,g=1;if(this.jaw&&(m<0||m===this.mouth)){let{angle:e}=this.jaw,r=t-this.jaw.y,i=n-this.jaw.z,a=Math.min(1,Math.max(0,i/u8)),o=0;for(let e of d)this.fixed[e]||(o=Math.max(o,1-(c[e]-c[f])/c8));let s=1/0;for(let e of d)l[e]<0&&!this.parts[this.mouth].body.includes(e)&&(s=Math.min(s,c[e]));let u=Math.min(1,Math.max(0,(s-c[f])/.07)),p=Math.min(1,Math.max(0,.5-(r*Math.cos(e/2)+i*Math.sin(e/2))/.03));h=u*(1-a*(1-p)),g=1-u*a*p*Math.min(1,o*3)}else this.jaw&&(h=0);let _=i*this.surfaceCount,v=0;u.fill(0);for(let e=0;e<d.length;e++){let t=d[e],n=c[t]-c[f];if(n>=d8||!this.connected(m,l[t],t,p))continue;if(n<c8){let e=this.shapes[t].bone;u[e]=Math.max(u[e],(1-n/c8)**2*(this.fixed[t]?g:h))}let r=Math.min(this.fades[t],this.fades[f]);if(n<r){let e=(1-n/r)**2;s[_+this.surface[t]]+=e,v+=e}}for(let e=0;e<this.surfaceCount;e++)s[_+e]/=v;if(m<0||m===this.mouth){let e=(this.jaw?Math.min(1,Math.max(0,(n-this.jaw.z)/.06)):0)*(1-Math.min(1,Math.max(0,(this.jawGap(t,n)-this.rim)/.02)));for(let t=0;t<this.surfaceCount;t++)s[_+t]*=1-e;s[_+this.inside]+=e}let y=0,b=i*4;for(let e=0;e<4;e++){let t=0;for(let e=1;e<u.length;e++)u[e]>u[t]&&(t=e);if(u[t]===0)break;a[b+e]=t,o[b+e]=u[t],y+=u[t],u[t]=0}for(let e=0;e<4;e++)o[b+e]/=y}jawGap(e,t){if(!this.jaw)return 1/0;let n=e-this.jaw.y,r=t-this.jaw.z;return Math.max(n,-(n*Math.cos(this.jaw.angle)+r*Math.sin(this.jaw.angle)))}group(e){let t=new Set(e),n=e=>e.filter(e=>t.has(e)),r=this.parts.map((e,t)=>({index:t,shapes:n(e.shapes),body:n(e.body),carrier:e.carrier,carrierShapes:e.carrier>=0?n(this.parts[e.carrier].shapes).filter(e=>this.fixed[e]):[],blend:e.blend})).filter(e=>e.shapes.length>0);for(let e of r)r.some(t=>t.index===e.carrier)||(e.carrier=-1);return{all:e,body:n(this.body),parts:r}}connected(e,t,n,r){return e===t?!0:e<0?this.parts[t].body.includes(r):t<0?this.parts[e].body.includes(n):this.parts[e].carrier===t||this.parts[t].carrier===e}fuse(e,t){let n=1/0;for(let r=0;r<e.length;r++)n=m8(n,this.d[e[r]],t);return n}},v8=.157,y8=1.45,b8=1.05;function x8(e,[t,n,r]){let{kind:i,length:a,width:o,ankle:s}=e;switch(i){case`leg`:{if(n>0||!s)return[t*o,n*o,r*o];let[e,i]=s,c=Math.min(o,.6*a/(1+e));return n>=e?[t*o,n/e*(-a+(1+e)*c),r*a]:[t*o,-a+(1+n)*c,i*a+(r-i)*o]}case`foot`:{let{rise:i=o,wrist:s}=e;if(s===void 0)return[t*o,n*i,r*a];let[c,l,u]=[t*o,(n-s)*i,r*a],d=u*Math.sin(y8)-l*Math.cos(y8),f=l*Math.sin(y8)+u*Math.cos(y8);return[c*Math.cos(b8)+f*Math.sin(b8),-d,f*Math.cos(b8)-c*Math.sin(b8)]}case`chain`:return[t*a,n*a,r*a];case`ear`:return[t*o,n*a,r*o];case`mouth`:case`torso`:return[t*o,n*o,r*a];case`whole`:return[t*o,n*o,r*o]}}function S8(e,t){let{origin:n,scale:r,side:i,pitch:a=0,spread:o=0}=e,[s,c,l]=x8(e,t);o!==0&&([s,c]=[s*Math.cos(o)-c*Math.sin(o),c*Math.cos(o)+s*Math.sin(o)]);let[u,d]=[c*Math.cos(a)+l*Math.sin(a),l*Math.cos(a)-c*Math.sin(a)];return[n[0]+s*r*i,n[1]+u*r,n[2]+d*r]}function C8([e,t,n],{origin:r,pivot:i=r,side:a,spread:o=0}){if(o===0)return[e,t,n];let s=-a*(o-v8),[c,l]=[e-i[0],t-i[1]];return[i[0]+c*Math.cos(s)-l*Math.sin(s),i[1]+l*Math.cos(s)+c*Math.sin(s),n]}var w8=({scale:e,width:t},n)=>n*e*t,T8=.65,E8=(e,t)=>f6(e)?t:`${h6(e)?v6(e):e}.${t}`;function ex([e,t,n],r){if(!r)return[e,t,n];let i=Math.cos(r.angle),a=Math.sin(r.angle),o=t-r.y,s=n-r.z;return[e,r.y+o*i-s*a,r.z+o*a+s*i]}function tx({frame:e,turn:t},n){return ex(S8(e,n),t)}function nx({frames:e,bones:t,legs:n},r){let i=e[r];if(!i)return[0,0,0];let a=S8(i,[0,.05,.05]),{rest:o}=t[n[v6(r)].foot];return[a[0]-o[0],a[1]-o[1],a[2]-o[2]]}var rx=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,ix=e=>[rx((e>>16)/255),rx((e>>8&255)/255),rx((e&255)/255)],ax=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],ox=(e,t)=>[e[0]*t[0],e[1]*t[1],e[2]*t[2]],sx=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],cx=([e,t,n])=>.2126*e+.7152*t+.0722*n,lx=(e,t=1)=>{let[n,r,i]=e.map(e=>Math.round(255*(e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)(Math.min(1,Math.max(0,e)))));return t<1?`rgba(${n},${r},${i},${t})`:`rgb(${n},${r},${i})`};function ux(e){let t=e;return()=>(t=t*48271%0x7fffffff)/0x7fffffff}var dx={period:48,flat:!0,height:()=>0,base:()=>0,afloat:!1,swell:0,medium:`land`,ridge:0},fx=dx,px=l(l({},dx),{},{swell:.035}),mx=l(l({},dx),{},{swell:.12,medium:`under`}),hx=l(l({},dx),{},{afloat:!0,swell:.05,medium:`surface`}),gx=(e,t)=>((e+t/2)%t+t)%t-t/2,_x=.16,vx=36,yx=(()=>{let e=ux(4711),t=[],n=(n,r,i,a)=>{let o=e()*Math.PI,s=Array.from({length:7},(t,n)=>{let r=o+(n+.3*e())/7*Math.PI*2;return{nx:Math.cos(r),nz:Math.sin(r),distance:i*(.86+.22*e())}});t.push({x:n,z:r,height:a,edges:s,shade:e()})};for(let t=0;t<29;t++){for(let r=0;r<3;r++)n((r-1)*1.24+(t%2?.3:-.3)+.16*(e()-.5),(t+.2*(e()-.5))/29*vx,.6+.08*e(),.1+.15*e());t%2&&n((t%4==1?1:-1)*(3.1+3.4*e()),t/29*vx,.6+.5*e(),.15+.3*e())}return t})();function bx({x:e,z:t,height:n,edges:r},i,a){let o=i-e,s=gx(a-t,vx);if(o*o+s*s>2.6)return 0;let c=1/0;for(let{nx:e,nz:t,distance:n}of r)c=Math.min(c,n-e*o-t*s);return c<=0?0:n*Math.min(1,c/_x)}var xx=Array.from({length:vx},(e,t)=>yx.filter(({z:e})=>Math.abs(gx(e-t-.5,vx))<1.9)),Sx=l(l({},px),{},{period:vx,flat:!1,height(e,t){let n=0,r=Math.floor((t%vx+vx)%vx);for(let i of xx[Math.min(r,35)])n=Math.max(n,bx(i,e,t));return n},base:()=>.09,ridge:.16}),Cx=[-17,-13,-9.5,-7,-5,-3.4,-2.2,-1.1,0,1.1,2.2,3.4,5,7,10,14,17],wx=48,Tx=1.15,Ex=-3.2,e5=e=>Tx*Math.sin(e/wx*Math.PI*2),t5=(()=>{let e=ux(99),t=new Float32Array(Cx.length*32);for(let n=0;n<32;n++)Cx.forEach((r,i)=>{let a=Math.max(0,Math.abs(r)-2.2),o=Math.abs(r)>=17,s=r<0?.24*a**1.15:-.2*a**1.1;t[n*Cx.length+i]=o?Ex:e5(n/32*wx)+s+(e()-.5)*(.09+.24*Math.min(4,a))});return t})(),n5=(e,t)=>t5[(t%32+32)%32*Cx.length+e],r5=l(l({},px),{},{period:wx,flat:!1,height(e,t){let n=Cx.length-2,r=0;for(;r<n&&e>Cx[r+1];)r++;let i=Math.min(1,Math.max(0,(e-Cx[r])/(Cx[r+1]-Cx[r]))),a=t/wx*32,o=Math.floor(a),s=a-o,[c,l,u,d]=[n5(r,o),n5(r+1,o),n5(r,o+1),n5(r+1,o+1)];return i+s<=1?c+(l-c)*i+(u-c)*s:d+(u-d)*(1-i)+(l-d)*(1-s)},base:e5,ridge:.05}),i5=Math.tan(20*Math.PI/180),a5=e=>Math.min(i5,Math.max(-i5,e));function o5(e,t,n,{front:r,back:i,side:a,give:o},s){if(s.y=s.across=s.along=0,e.flat)return s;let[c,l,u,d]=[0,0,0,0];for(let o=0;o<9;o++){let s=(Math.floor(o/3)-1)*a,f=[-i,0,r][o%3],p=s5[o]=e.height(t+s,n+f);f>0&&(c+=p/3),f<0&&(l+=p/3),s>0&&(u+=p/3),s<0&&(d+=p/3)}s.along=o*a5((c-l)/(r+i)),s.across=o*a5((u-d)/(2*a)),s.y=-1/0;for(let e=0;e<9;e++){let t=(Math.floor(e/3)-1)*a,n=[-i,0,r][e%3];s.y=Math.max(s.y,s5[e]-s.across*t-s.along*n)}return s}var s5=new Float64Array(9);function c5({shapes:e,details:t,bones:n},r,[i,,a],o){let[s,c,l]=[.08,.08,.06];for(let t of e)t.bone===r&&(t.kind===`capsule`?[t.from,t.to]:[t.center]).forEach((e,n)=>{let[r,o]=t.kind===`capsule`?[t.radii[n],t.radii[n]]:[t.radii[0],t.radii[2]];s=Math.max(s,e[2]+o-a),c=Math.max(c,a-e[2]+o),l=Math.max(l,Math.abs(e[0]-i)+r)});for(let e of t){let{detail:t,frame:o,slot:u}=e;t.kind===`limb`&&n[r].name===E8(u,t.bone)&&t.points.forEach((n,r)=>{let u=tx(e,n),d=w8(o,t.radii[r]);s=Math.max(s,u[2]+d-a),c=Math.max(c,a-u[2]+d),l=Math.max(l,Math.abs(u[0]-i)+d)})}return{front:Math.min(.5,s*.8),back:Math.min(.4,c*.8),side:Math.min(.32,l*.75),give:Math.min(1,.2/Math.max(.01,o))}}function l5(e,t){let n=t=>{let[n,r]=[1/0,-1/0];for(let i of e){if(!t.includes(i.part))continue;let e=i.kind===`capsule`?Math.max(...i.radii):i.radii[1];for(let t of i.kind===`capsule`?[i.from,i.to]:[i.center])n=Math.min(n,t[1]-e),r=Math.max(r,t[1]+e)}return[n,r]},[r,i]=n([`chest`,`belly`,`rump`]);if(t)return r+.68*(i-r);let[a]=n([`mouth`,`eyes`]);return Math.max(r+.15*(i-r),Math.min(r+.5*(i-r),Number.isFinite(a)?Math.max(a,r+.3*(i-r)):1/0))}function u5(e,t){let[n,r,i]=[-1/0,1/0,.2];for(let a of e){if(![`chest`,`belly`,`rump`].includes(a.part))continue;let[e,o]=a.kind===`capsule`?[Math.max(...a.radii),Math.max(...a.radii)]:[a.radii[1],a.radii[2]];for(let s of a.kind===`capsule`?[a.from,a.to]:[a.center]){let c=1-((s[1]-t)/e)**2;c<=0||(n=Math.max(n,s[2]+o*Math.sqrt(c)),r=Math.min(r,s[2]-o*Math.sqrt(c)),i=Math.max(i,Math.abs(s[0])+(a.kind===`capsule`?e:a.radii[0])*Math.sqrt(c)))}}return n<=r?{z:0,halfWidth:i,halfLength:.5}:{z:(n+r)/2,halfWidth:i,halfLength:(n-r)/2}}var d5=.8,f5=.25,p5=.45,m5=.8,h5=22,g5=.25;function _5({target:e,distance:t,azimuth:n,polar:r}){return new V(Math.sin(r)*Math.sin(n),Math.cos(r),Math.sin(r)*Math.cos(n)).multiplyScalar(t).add(e)}function v5(e,t){let n=35*Math.PI/360,r=Math.min(n,Math.atan(Math.tan(n)*t));return e/Math.sin(r)}function y5(e){return l(l({},e),{},{distance:Math.max(m5,e.distance)})}var b5=class{constructor(e){this.progress=1,this.clearance=()=>1/0,this.floor=()=>0,this.from=this.to=y5(e)}get view(){if(this.progress>=1)return this.constrain(this.to);let e=o0(this.progress),t=(t,n)=>t+(n-t)*e;return this.constrain({target:this.from.target.clone().lerp(this.to.target,e),distance:t(this.from.distance,this.to.distance),azimuth:t(this.from.azimuth,this.to.azimuth),polar:t(this.from.polar,this.to.polar)})}setClearance(e){this.clearance=e}setFloor(e){this.floor=e}glideTo(e){let t=this.view,n=y5(e),r=Math.PI*2,i=t.azimuth-Math.round((t.azimuth-n.azimuth)/r)*r;this.from=l(l({},t),{},{azimuth:i}),this.to=n,this.progress=0}jumpTo(e){this.from=this.to=y5(e),this.progress=1}get goal(){return this.to}get gliding(){return this.progress<1}update(e){this.progress=Math.min(1,this.progress+e/d5)}orbit(e,t){let{distance:n}=this.progress>=1?this.to:this.view,r=this.view;this.jumpTo(l(l({},r),{},{distance:n,azimuth:r.azimuth+e,polar:r.polar+t}))}zoom(e){let t=this.view;this.jumpTo(l(l({},t),{},{distance:Math.min(Math.max(h5,t.distance),t.distance*e)}))}refit(e,t){let n=v5(1,t)/v5(1,e),r=e=>l(l({},e),{},{distance:e.distance*n});[this.from,this.to]=[r(this.from),r(this.to)]}constrain(e){let{distance:t}=e,n=t=>{let n=e.polar;for(let r=0;r<4;r++){let r=_5(l(l({},e),{},{distance:t,polar:n})),i=this.floor(r.x,r.z)+f5;if(r.y>=i)break;n=Math.min(n,Math.acos(Math.max(-1,Math.min(1,(i-e.target.y)/t))))}return Math.max(g5,n)},r=n(t);for(let i=0;i<120&&t<h5;i++){let i=_5(l(l({},e),{},{distance:t,polar:r}));if(this.clearance(i.x,i.y,i.z)>=p5)break;t+=.1,r=n(t)}return{target:e.target,azimuth:e.azimuth,distance:t,polar:r}}},x5=[[`meadow`,`Wiese`],[`steppe`,`Steppe`],[`desert`,`Wüste`],[`stones`,`Auf Steinen`],[`mountains`,`Auf den Bergen`],[`water`,`Auf dem Wasser`],[`underwater`,`Unter Wasser`],[`city`,`Stadt`],[`stable`,`Stall`],[`apartment`,`Wohnung`],[`plain`,`Einfarbig`]],S5=[[`dawn`,`Morgendämmerung`],[`day`,`Tag`],[`dusk`,`Abenddämmerung`],[`night`,`Nacht`]],C5=[[`none`,`Keine`],[`few`,`Wenige`],[`many`,`Viele`]],w5=[[`none`,`Trocken`],[`leaves`,`Blätter`],[`rain`,`Regen`],[`snow`,`Schnee`]],T5=[[`auto`,`Je nach Zeit`],[`sun`,`Sonne`],[`moon`,`Mond`],[`mars`,`Mars`],[`mushroom`,`Atompilz`],[`none`,`Nichts`]],E5={backdrop:`meadow`,color:`#8fc7d8`,time:`day`,clouds:`few`,weather:`none`,body:`auto`},e7=({backdrop:e})=>e!==`plain`&&e!==`underwater`,t7=({backdrop:e})=>e===`stable`||e===`apartment`,n7=({body:e,time:t})=>e===`auto`?t===`night`?`moon`:`sun`:e;function r7(e){let t=typeof e==`object`&&e?e:{},n=(e,n)=>{var r,i;return(r=(i=e.find(([e])=>e===t[n]))==null?void 0:i[0])==null?E5[n]:r};return{backdrop:n(x5,`backdrop`),color:typeof t.color==`string`&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color.toLowerCase():E5.color,time:n(S5,`time`),clouds:n(C5,`clouds`),weather:n(w5,`weather`),body:n(T5,`body`)}}var i7=`zoo.scenery`,a7={day:{sky:[0xe2f0f6,0xbfe0f1,9422570,6203100],tint:0xffffff,fill:[0xe6f1ff,9144931,1.7],sun:[0xfff1da,2.3],from:[5,9,6],glow:0},dawn:{sky:[0xffe6c4,0xf8cfc6,0xbfc9e6,8825304],tint:0xe6d6dc,fill:[0xf3e3ee,9075306,1.6],sun:[0xffdcb4,2.2],from:[7,6,4],glow:.35},dusk:{sky:[0xffb26b,0xee8a76,0x9a6aa0,4673676],tint:0xecc2b0,fill:[0xe9cfe0,8018512,1.45],sun:[0xffbd84,2.4],from:[7,5.5,5],glow:.75},night:{sky:[4215946,2833003,1713488,791603],tint:6583460,fill:[0xb4c6f2,3818080,1.25],sun:[0xcfdcff,1.7],from:[5,9,6],glow:1}},o7={day:[4169656,5223110,7655384,0xc4f3ee],dawn:[4886182,5939122,9420996,0xf0dccb],dusk:[4157326,5208728,9408422,0xf0b890],night:[1520218,1916265,2905216,6262716]},s7={water:1924988,underwater:3112856};function c7(e,t=!1){let n=a7[e.time],{backdrop:r}=e,i=t?1.12:1,a={tint:ix(n.tint),glow:n.glow,snow:0,fill:{sky:ix(n.fill[0]),ground:ix(n.fill[1]),intensity:n.fill[2]*(t?.88:1)},sun:{color:ix(n.sun[0]),intensity:n.sun[1]*i*(t?1.12:1),from:n.from}};if(r===`plain`){let t=ix(parseInt(e.color.slice(1),16));return l(l({},a),{},{sky:[t,t,t,t],below:t,fog:[500,501]})}if(r===`underwater`){let[t,r,i,o]=o7[e.time].map(ix);return l(l({},a),{},{sky:[t,r,i,o],below:sx(t,.8),fog:[9,34],glow:Math.max(.25,n.glow),tint:ax(a.tint,ix(9426656),.45),fill:l(l({},a.fill),{},{sky:ax(a.fill.sky,ix(0xa8ecf2),.5)}),sun:l(l({},a.sun),{},{color:ax(a.sun.color,ix(0xc8f6f4),.5),from:[2,11,4]})})}let o=Math.min(.75,(e.clouds===`many`?.3:0)+{none:0,leaves:0,rain:.5,snow:.35}[e.weather]),s=e=>{let t=cx(e)*.88;return ax(e,[t*.95,t,t*1.06],o)},[c,u,d,f]=n.sky.map(e=>s(ix(e))),p=t7(e);return l(l({},a),{},{sky:[c,u,d,f],below:s7[r]===void 0?c:ax(ix(s7[r]),[0,0,0],.55*n.glow),fog:p?[40,120]:[18,84],tint:p?ax(a.tint,ix(0xfff0dc),.45+.25*n.glow):sx(a.tint,1-.12*o),snow:!p&&e7(e)&&e.weather===`snow`&&r!==`water`?.8:0,fill:l(l({},a.fill),{},{sky:p?ax(a.fill.sky,ix(0xffecd4),.8*n.glow):a.fill.sky,intensity:a.fill.intensity*(p?1.12:1)}),sun:l(l({},a.sun),{},{intensity:a.sun.intensity*(1-.35*o),color:p?ax(a.sun.color,ix(0xffe8cc),.8*n.glow):ax(a.sun.color,[.9,.95,1],o*.5)})})}var l7={Still:0,Strip:1,Prop:2,Swimmer:3},u7=(1+Math.sqrt(5))/2,d7=[[-1,u7,0],[1,u7,0],[-1,-u7,0],[1,-u7,0],[0,-1,u7],[0,1,u7],[0,-1,-u7],[0,1,-u7],[u7,0,-1],[u7,0,1],[-u7,0,-1],[-u7,0,1]].map(([e,t,n])=>[e/1.902,t/1.902,n/1.902]),f7=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],p7=class{constructor(){this.data={position:[],normal:[],color:[],place:[],trait:[]},this.x=0,this.z=0,this.piece={kind:l7.Still,ground:0,sway:0,block:0,turn:0,size:1},this.cos=1,this.sin=0,this.glow=0}at(e,t,{kind:n=l7.Prop,ground:r=0,sway:i=0,block:a=0,turn:o=0,size:s=1}={}){return[this.x,this.z]=[e,t],this.piece={kind:n,ground:r,sway:i,block:a,turn:o,size:s},this.cos=Math.cos(o)*s,this.sin=Math.sin(o)*s,this}tri(e,t,n,r,i){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(...s);if(c<1e-9)return;let l=i!==void 0&&s[0]*i[0]+s[1]*i[1]+s[2]*i[2]<0;s=[s[0]/c,s[1]/c,s[2]/c],l&&(s=[-s[0],-s[1],-s[2]]);let u=typeof r==`number`?ix(r):r,{size:d,ground:f,kind:p,sway:m,block:h}=this.piece;for(let r of l?[e,n,t]:[e,t,n])this.data.position.push(r[0]*this.cos+r[2]*this.sin,r[1]*d,r[2]*this.cos-r[0]*this.sin),this.data.normal.push((s[0]*this.cos+s[2]*this.sin)/d,s[1],(s[2]*this.cos-s[0]*this.sin)/d),this.data.color.push(...u),this.data.place.push(this.x,this.z,f,p),this.data.trait.push(m,this.glow,h*d)}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}box([e,t,n],[r,i,a],o,s=`-y`){let c=s.split(` `),l=(e,t,n,r,i,a)=>c.includes(e)||this.quad(t,n,r,i,o,a);l(`+x`,[r,t,n],[r,i,n],[r,i,a],[r,t,a],[1,0,0]),l(`-x`,[e,t,n],[e,i,n],[e,i,a],[e,t,a],[-1,0,0]),l(`+y`,[e,i,n],[r,i,n],[r,i,a],[e,i,a],[0,1,0]),l(`-y`,[e,t,n],[r,t,n],[r,t,a],[e,t,a],[0,-1,0]),l(`+z`,[e,t,a],[r,t,a],[r,i,a],[e,i,a],[0,0,1]),l(`-z`,[e,t,n],[r,t,n],[r,i,n],[e,i,n],[0,0,-1])}tube(e,t,n,r,i,a,o=!1){let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=Math.hypot(...s),[l,u,d]=s.map(e=>e/c),f=Math.abs(u)>.9?[1,0,0]:[d,0,-l],p=Math.hypot(...f),m=Math.abs(u)>.9?m7([1-l*l,-l*u,-l*d]):[f[0]/p,0,f[2]/p],h=[u*m[2]-d*m[1],d*m[0]-l*m[2],l*m[1]-u*m[0]],g=(e,t,n)=>{let r=n/i*Math.PI*2;return[0,1,2].map(n=>e[n]+t*(Math.cos(r)*m[n]+Math.sin(r)*h[n]))};for(let c=0;c<i;c++){let l=(c+.5)/i*Math.PI*2,u=[0,1,2].map(e=>Math.cos(l)*m[e]+Math.sin(l)*h[e]);n>0&&this.tri(g(e,n,c),g(e,n,c+1),g(t,r,c+1),a,u),r>0&&this.tri(g(e,n,c),g(t,r,c+1),g(t,r,c),a,u),o&&r>0&&this.tri(t,g(t,r,c),g(t,r,c+1),a,s)}}ball([e,t,n],[r,i,a],o){let s=d7.map(([o,s,c])=>[e+o*r,t+s*i,n+c*a]);for(let r=0;r<f7.length;r+=3){let[i,a,c]=[s[f7[r]],s[f7[r+1]],s[f7[r+2]]];this.tri(i,a,c,o,[(i[0]+a[0]+c[0])/3-e,(i[1]+a[1]+c[1])/3-t,(i[2]+a[2]+c[2])/3-n])}}blade(e,t,n,r){this.tri(e,t,n,r),this.tri(e,n,t,r)}build(){let{position:e,normal:t,color:n,place:r,trait:i}=this.data;return{position:Float32Array.from(e),normal:Float32Array.from(t),color:Float32Array.from(n),place:Float32Array.from(r),trait:Float32Array.from(i)}}};function m7([e,t,n]){let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]}var h7=.006,g7=.85+Math.PI+.13,_7=Math.PI/180,v7=class{constructor(){this.position=[],this.color=[],this.drift=[],this.discs=[],this.stops=[],this.drifting=0}vertex(e,t,n,r){let i=t*_7;this.position.push(Math.sin(e)*Math.cos(i)*80,Math.sin(i)*80,Math.cos(e)*Math.cos(i)*80),this.color.push(...n,r),this.drift.push(this.drifting)}dome(e,t){this.stops=e;for(let n=0;n<t;n++){let[r,i]=[n/t*Math.PI*2,(n+1)/t*Math.PI*2];for(let t=1;t<e.length;t++){let[[n,a],[o,s]]=[e[t-1],e[t]];for(let[e,t,c]of[[r,n,a],[i,n,a],[i,o,s],[r,n,a],[i,o,s],[r,o,s]])this.vertex(e,t,c,1)}}}disc(e,t,n,r,i,a,o=1,s=1,c=1){this.discs.push({azimuth:e,elevation:t,radius:n,top:r,bottom:i,middle:o,rim:s,squash:c,drifting:this.drifting>0});let l=1/Math.cos(t*_7),u=(n,a)=>{let[u,d]=[Math.sin(n)*a,Math.cos(n)*a*c];this.vertex(e-u*_7*l,t+d,ax(i,r,.5+.5*Math.cos(n)*(a>0)),a>0?s:o)};for(let e=0;e<a;e++)u(0,0),u(e/a*Math.PI*2,n),u((e+1)/a*Math.PI*2,n)}};function y7(e,t){let n=new v7,[r,i,a,o]=t.sky,s=t.below;if(!e7(e)){if(n.dome([[-90,s],[-25,s],[0,r],[12,i],[30,a],[90,o]],24),e.backdrop===`underwater`){n.disc(g7-.1,17,26,o,o,28,.75,0,.7);for(let e=0;e<5;e++)x7(n,g7-.42+e*.15,o)}return b7(n)}n.dome([[-90,s],[-8,s],[-3,r],[0,r],[5,i],[14,a],[45,o],[90,o]],24);let c=ux(77);if(e.time===`night`){let t={none:110,few:90,many:20}[e.clouds];for(let e=0;e<t;e++)n.disc(c()*Math.PI*2,2+62*c()**1.5,.1+.13*c(),[1,1,.9],[1,1,.9],4,1,.7)}return S7(n,e,t),C7(n,e,t,c),b7(n)}var b7=({position:e,color:t,drift:n,stops:r,discs:i})=>({position:Float32Array.from(e),color:Float32Array.from(t),drift:Float32Array.from(n),stops:r,discs:i});function x7(e,t,n){for(let[r,i,a]of[[t,30,.4],[t+.05,30,.4],[t-.12,-4,0],[t+.05,30,.4],[t-.02,-4,0],[t-.12,-4,0]])e.vertex(r,i,n,a)}function S7(e,t,{sky:[,,n]}){let r=n7(t),i=t.time===`dusk`||t.time===`dawn`,a=g7,o=t.weather===`rain`||t.weather===`snow`?.55:1;if(r===`sun`){let[n,r]=i?[4.4,2.9]:t.time===`night`?[2.6,2.7]:[7,2],s=ix({day:0xfffbe0,dawn:0xfff0b8,dusk:0xffd070,night:0xff9a50}[t.time]),c=ix({day:0xfff3b0,dawn:0xffd38a,dusk:0xff9a50,night:0xe0582c}[t.time]);e.disc(a,n,r*5,c,c,28,.6*o,0),e.disc(a,n,r*1.9,c,c,28,.9*o,0),e.disc(a,n,r,s,ax(s,c,.5),28,o,o)}else if(r===`moon`){let r=ix(0xf7f3e2),i=t.time===`day`?.75:1;e.disc(a,7,7.5,r,r,24,.3*o,0),e.disc(a,7,2.1,ax(n,r,i),ax(n,sx(r,.82),i),28,o,o);for(let[t,r,s]of[[-.8,.5,.45],[.5,.95,.3],[.65,-.4,.55],[-.35,-.95,.35]]){let c=ax(n,ix(0xcfcab6),i);e.disc(a-t*_7,7+r,s,sx(c,.86),c,12,o,o)}}else if(r===`mars`){let[t,n]=[ix(0xe88a55),ix(0xa8482c)];e.disc(a,7.4,7.5,t,t,24,.28*o,0),e.disc(a,7.4,2.7,t,n,30,o,o);for(let[t,r,i,s]of[[-.9,.35,.95,.42],[.95,-.5,1,.35],[-.3,-1.4,.8,.3]])e.disc(a-t*_7,7.4+r,i,n,n,12,.7*o,.7*o,s);e.disc(a,9.72,.85,ix(0xfff4ec),ix(0xfff4ec),12,o,o,.33)}else r===`mushroom`&&function(e,t,n){let[r,i,a,o]=[0xfff0a0,0xf6a04a,0xb0604a,9067096].map(ix),s=(r,i,a,o,s,c=.85)=>e.disc(t-r*.85*_7,i*.78,a*.83,o,s,12,n,n,c);e.disc(t,5,15,i,i,24,.55*n,0);for(let e of[-4.4,-2.7,2.7,4.4])s(e,.6,1.5,i,a,.6);s(0,.7,2.6,i,a,.55);for(let e=1.2;e<7;e+=.8)s(.18*Math.sin(e*4),e,1.25-.05*e,i,a,.9);for(let e of[-1.5,1.5])s(e,4.3,.75,i,a,.5);s(0,4.2,1.6,r,i,.35);for(let[e,t,n]of[[-3.4,7.2,1.5],[3.4,7.2,1.5],[-1.7,6.9,1.6],[1.7,6.9,1.6]])s(e,t,n,a,o);for(let[e,t,n]of[[-2.5,8.5,1.9],[2.5,8.5,1.9],[0,8.2,2.4]])s(e,t,n,i,a);for(let[e,t,n]of[[-1.2,9.6,1.6],[1.3,9.7,1.5]])s(e,t,n,r,i)}(e,a,o)}function C7(e,t,{sky:[n]},r){if(t.clouds===`none`)return;let i=t.clouds===`many`,a=t.weather===`rain`?.6:t.weather===`snow`?.82:i?.93:1,o=ix({day:0xffffff,dawn:0xfff0e6,dusk:0xffc9a6,night:6978734}[t.time]),s=ix({day:0xc3d4e4,dawn:0xe0b4b8,dusk:0xa0708e,night:3490682}[t.time]),[c,l]=[ax(n,sx(o,a),.94),ax(n,sx(s,a),.9)];e.drifting=1;let u=i?19:6;for(let t=0;t<u;t++){let n=g7-.24+t/u*Math.PI*2+.2*(r()-.5),a=i?4+11*(t*.618%1):6+9*(t*.618%1),o=(i?1.5:1.15)*(.8+.5*r());for(let[t,i,s]of[[-3.2,0,1.3],[3.1,0,1.4],[-1.5,.9,1.7],[1.4,.7,1.8],[0,.1,2.2]])e.disc(n-t*o*_7,a+i*o,s*o*(.9+.25*r()),c,l,9,1,1,.62)}}var w7=class extends p7{constructor(e,t,n=48){super(),this.next=e,this.high=t,this.period=n}scatter(e,t,n,r){let i=this.high?Math.round(e*1.8):e;for(let e=0;e<i;e++)r((e%2?1:-1)*(t+(n-t)*this.next()**.8),((e+.7*this.next())/i-.5)*this.period,e)}floor(e,t=0){this.at(0,0,{kind:l7.Still});for(let[n,r,i]of e)this.quad([n,t,-70],[r,t,-70],[r,t,70],[n,t,70],i,[0,1,0])}ring(e,t,n,r,i,a=i,o=-1.5){this.at(0,0,{kind:l7.Still});let s=Array.from({length:t},(e,i)=>{let a=Math.abs(((i/t*Math.PI*2-g7)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI),o=Math.min(1,Math.max(0,1.1-a));return(n+(r-n)*this.next())*(1-.75*o)}),c=(n,r)=>[Math.sin(n/t*Math.PI*2)*e,r,Math.cos(n/t*Math.PI*2)*e];for(let e=0;e<t;e++){let[n,l]=[s[e],s[(e+1)%t]],u=c(e+.5,0).map(e=>-e),d=e=>a===i?e:Math.min(e,o+(r-o)*.62);this.quad(c(e,o),c(e+1,o),c(e+1,d(l)),c(e,d(n)),i,u),(d(n)<n||d(l)<l)&&this.quad(c(e,d(n)),c(e+1,d(l)),c(e+1,l),c(e,n),a,u)}}tuft(e,t,n,r={},i=3,a=.3){this.at(e,t,l({sway:.1,turn:this.next()*6,size:.7+.7*this.next()},r));for(let e=0;e<i;e++){let t=e/i*Math.PI*2,[r,o]=[Math.cos(t),Math.sin(t)];this.blade([-o*.05,0,r*.05],[o*.05,0,-r*.05],[r*.14,a*(1-e%2*.2),o*.14],n)}}flower(e,t,n,r=0){this.at(e,t,{sway:.12,ground:r,turn:this.next()*6,size:.8+.5*this.next()}),this.blade([-.02,0,0],[.02,0,0],[0,.3,0],6262597);for(let e=0;e<3;e++){let t=e/3*Math.PI*2;this.tri([0,.3,0],[Math.cos(t)*.11,.35,Math.sin(t)*.11],[Math.cos(t+1.5)*.11,.35,Math.sin(t+1.5)*.11],n,[0,1,0])}}tree(e,t,n,r,i=0){this.at(e,t,{sway:.025,block:1.3,size:n,ground:i,turn:this.next()*6}),this.tube([0,0,0],[0,1.6,0],.24,.17,5,8018492),this.ball([0,2.6,0],[1.2,1.2,1.2],r),this.ball([.75,2.1,.3],[.8,.75,.8],r),this.high&&this.ball([-.7,2.2,-.35],[.75,.7,.75],r)}pine(e,t,n,r=0,i=4156236){this.at(e,t,{sway:.02,block:1,size:n,ground:r}),this.tube([0,0,0],[0,.7,0],.16,.14,4,7031860),this.tube([0,.6,0],[0,2,0],1,.3,6,i),this.tube([0,1.6,0],[0,3.2,0],.72,0,6,i)}rock(e,t,n,r,i=0){this.at(e,t,{size:n,ground:i,block:n>.7?.9:0,turn:this.next()*6}),this.ball([0,.22,0],[.8,.55,.6],r)}};function T7(e,{x:t,z:n,height:r,edges:i,shade:a}){e.at(t,n);let o=(e,t,n)=>{let r=i[e%i.length],a=i[(e+1)%i.length],o=r.nx*a.nz-r.nz*a.nx,[s,c]=[r.distance-t,a.distance-t];return[(s*a.nz-c*r.nz)/o,n,(r.nx*c-a.nx*s)/o]},s=ax(ix(0xa9aaa2),ix(0xc7bfae),a);for(let t=0;t<i.length;t++){let n=i[(t+1)%i.length];e.quad(o(t,0,0),o(t+1,0,0),o(t+1,_x,r),o(t,_x,r),sx(s,.72),[n.nx,.5,n.nz]),t>0&&t<i.length-1&&e.tri(o(0,_x,r),o(t,_x,r),o(t+1,_x,r),s,[0,1,0])}}function E7(e,t,n,r,i){let a=e.period/2-r/2,o=Math.round(e.period/r),[s,c,l]=i.window;for(let a of[-1,1]){let u=[-a,0,0];for(let d=0;d<o;d++){e.at(a*t,(d+.5)*r,{kind:l7.Strip});let o=(t,n,r,i,a,o=0)=>e.quad([o,r,t],[o,r,n],[o,i,n],[o,i,t],a,u),[f,p]=[r/2,l/2];o(-f,f,0,s*.75,i.low),o(-f,f,s*.75,s,i.wall),o(-f,f,c,n,i.wall),o(-f,-p,s,c,i.wall),o(p,f,s,c,i.wall);let m=-a*.06;o(-p-.14,p+.14,s-.14,s,i.frame,m),o(-p-.14,p+.14,c,c+.14,i.frame,m);for(let e of[-p-.14,-.05,p])o(e,e+(e===-.05?.1:.14),s,c,i.frame,m);o(-p,p,(s+c)/2-.05,(s+c)/2+.05,i.frame,m)}}e.at(0,0,{kind:l7.Still});for(let r of[-1,1])e.quad([-t,0,r*a],[t,0,r*a],[t,s*.75,r*a],[-t,s*.75,r*a],i.low,[0,0,-r]),e.quad([-t,s*.75,r*a],[t,s*.75,r*a],[t,n,r*a],[-t,n,r*a],i.wall,[0,0,-r]);e.quad([-t,n,-a],[t,n,-a],[t,n,a],[-t,n,a],i.ceiling,[0,-1,0])}var e9={meadow:{draw:function(e){e.floor([[-70,70,0x9fbf6c]]),e.ring(44,30,2.4,6,8826218),e.ring(56,24,5,10,8364937),e.scatter(130,1.2,11,(t,n,r)=>e.tuft(t,n,r%3?8364111:9416280)),e.scatter(80,1.5,9,(t,n,r)=>e.flower(t,n,[0xffffff,0xf4c63d,0xe8707e,9404374][r%4])),e.scatter(9,9,18,(t,n,r)=>e.tree(t,n,1+.5*e.next(),[7313996,8366672,6261840][r%3])),e.scatter(8,5,10,(t,n)=>{e.at(t,n,{sway:.03,size:.8+.5*e.next(),block:.8}),e.ball([0,.4,0],[.8,.6,.7],7115848)})},terrain:px},steppe:{draw:function(e){e.floor([[-70,70,0xcdb471]]),e.ring(50,18,1.5,7.5,0xb98f62),e.ring(43,26,.6,2,0xc3a263),e.scatter(120,1.2,12,(t,n,r)=>e.tuft(t,n,r%3?0xb3924a:0xdcc684,{sway:.16},3,.5)),e.scatter(9,9,18,(t,n)=>{e.at(t,n,{sway:.015,block:2,size:1+.35*e.next(),turn:e.next()*6}),e.tube([0,0,0],[.25,2,0],.19,.12,5,8085315),e.tube([.15,1.4,0],[-1,2.7,.2],.1,.06,4,8085315),e.tube([.25,2,0],[1,2.8,-.2],.1,.06,4,8085315),e.ball([.9,3,-.1],[1.5,.35,1.3],9083466),e.ball([-1,2.9,.2],[1.3,.32,1.1],8228678)}),e.scatter(6,5,10,(t,n)=>{e.at(t,n,{block:.7,size:.8+.5*e.next()}),e.tube([0,0,0],[.1,1.7,0],.55,.12,6,0xa5714a,!0),e.tube([.35,0,.2],[.5,1,.25],.35,.08,5,0xa5714a,!0)}),e.scatter(12,2.5,9,(t,n)=>e.rock(t,n,.3+.4*e.next(),0xb39a78))},terrain:px},desert:{draw:function(e){e.floor([[-70,70,0xe8cd92]]),e.ring(38,16,1,4.2,0xe0be7c),e.ring(54,14,3,9.5,0xd9b072),e.at(-15,-52,{kind:l7.Still,turn:.5}),e.tube([0,-1,0],[0,11,0],12,0,4,0xdcb873),e.at(-52,-7,{kind:l7.Still,turn:.2}),e.tube([0,-1,0],[0,7.5,0],8,0,4,0xd6b06a),e.scatter(15,4.5,15,(t,n)=>{e.at(t,n,{block:.9,size:.8+.5*e.next(),turn:e.next()*6,sway:.006});let r=6262872;e.tube([0,0,0],[0,2.3,0],.27,.22,6,r),e.tube([0,2.3,0],[0,2.5,0],.22,.05,6,r,!0);for(let[t,n]of[[1,.9],[-1,1.25]])e.tube([.2*t,n,0],[.68*t,n+.08,0],.13,.14,5,r),e.tube([.66*t,n,0],[.66*t,n+.75,0],.15,.09,5,r,!0)}),e.scatter(22,1.6,10,(t,n)=>e.rock(t,n,.16+.4*e.next(),0xc79a63)),e.scatter(70,.2,11,(t,n)=>{e.at(t,n,{turn:.25*(e.next()-.5),size:.7+.8*e.next()}),e.quad([-.8,.012,0],[0,.012,-.06],[.8,.012,.03],[0,.012,.05],0xd8b877,[0,1,0])}),e.scatter(4,3.2,6,(t,n)=>{e.at(t,n,{turn:e.next()*6}),e.tube([-.4,.07,0],[.4,.07,0],.05,.05,4,0xf3ead6);for(let[t,n]of[[-.45,.06],[-.45,-.06],[.45,.06],[.45,-.06]])e.ball([t,.07,n],[.08,.07,.08],0xf3ead6)})},terrain:px},stones:{draw:function(e){e.floor([[-70,70,8227427]]),e.ring(42,24,1.5,5,8033384),e.ring(55,18,4,11,9083540);for(let t of yx)T7(e,t);e.scatter(34,2.8,11,(t,n)=>e.rock(t,n,.25+.6*e.next(),9934991)),e.scatter(40,2.6,10,(t,n)=>e.tuft(t,n,7178828)),e.scatter(6,9,17,(t,n)=>e.pine(t,n,1.1+.6*e.next()))},terrain:Sx},mountains:{draw:function(e){e.floor([[-70,70,9149048]],Ex);let t=ux(5);for(let n=0;n<32;n++){let r=e.period/32;for(let i=0;i+1<Cx.length;i++){e.at(0,n*r,{kind:l7.Strip});let[a,o]=[Cx[i],Cx[i+1]],[s,c,l,u]=[n5(i,n),n5(i+1,n),n5(i,n+1),n5(i+1,n+1)],d=Math.abs(a+o)<3?ax(ix(0xb7a688),ix(0xa99a80),t()):ax(ix(9412719),ix(0x9b9a88),t());e.tri([a,s,0],[o,c,0],[a,l,r],d,[0,1,0]),e.tri([o,u,r],[o,c,0],[a,l,r],sx(d,.95),[0,1,0])}}e.ring(40,22,4,9,8359818,8359818,-5),e.ring(56,26,8,19,8360872,0xffffff,-5);let n=(e,t)=>r5.height(e,t);e.scatter(26,2.6,11,(t,r)=>e.rock(t,r,.25+.75*e.next(),0x9a978e,n(t,r))),e.scatter(13,6,13,(t,r)=>e.pine(t,r,.9+.6*e.next(),n(t,r)-.1)),e.scatter(36,1.8,8,(t,r)=>e.tuft(t,r,8362581,{ground:n(t,r)-.02})),e.scatter(18,1.7,6,(t,r,i)=>e.flower(t,r,i%2?0xffffff:9078496,n(t,r)-.02))},terrain:r5},water:{draw:function(e){e.ring(57,20,-1,4.5,7183494);for(let[t,n,r]of[[-34,-22,1.25],[-19,-36,1],[30,-30,1.1],[-38,14,1]]){e.at(t,n,{kind:l7.Still,size:r}),e.ball([0,-.6,0],[6.5,1.8,5],0xecd79c),e.ball([-.6,.2,0],[4,1.7,3],8826204);for(let[t,n]of[[-1,-.9],[1.5,1]]){e.tube([t,1.2,0],[t+n,5,0],.2,.13,4,9071176);for(let r=0;r<6;r++){let i=r/6*Math.PI*2;e.blade([t+n,5.1,0],[t+n+Math.cos(i)*1.1-Math.sin(i)*.4,5.4,Math.sin(i)*1.1+Math.cos(i)*.4],[t+n+Math.cos(i)*2,4.3,Math.sin(i)*2],5214026)}}}e.scatter(4,11,17,(t,n,r)=>{e.at(t,n,{block:2,turn:.4*(r-1.5)}),e.quad([-.7,-.2,-1.3],[-.7,-.2,1.3],[-.9,.7,1.7],[-.9,.7,-1.7],0xd95f43,[-1,0,0]),e.quad([.7,-.2,-1.3],[.7,-.2,1.3],[.9,.7,1.7],[.9,.7,-1.7],0xd95f43,[1,0,0]),e.quad([-.7,-.2,1.3],[.7,-.2,1.3],[.9,.7,1.7],[-.9,.7,1.7],0xc4523a,[0,0,1]),e.quad([-.7,-.2,-1.3],[.7,-.2,-1.3],[.9,.7,-1.7],[-.9,.7,-1.7],0xc4523a,[0,0,-1]),e.quad([-.9,.6,-1.7],[.9,.6,-1.7],[.9,.6,1.7],[-.9,.6,1.7],0xb98a5c,[0,1,0]),e.tube([0,.5,.2],[0,4.4,.2],.06,.04,4,8018492),e.blade([0,4.3,.1],[0,1,.1],[0,1,-1.8],0xfff8ea),e.blade([0,3.8,.3],[0,1,.3],[0,1,1.5],r%2?0xf4c63d:0x9fd0e6)}),e.scatter(7,4.2,8,(t,n,r)=>{e.at(t,n,{block:.4});let i=r%2?0xe2503c:0xf4c63d;e.tube([0,-.2,0],[0,.45,0],.42,.32,7,i),e.tube([0,.45,0],[0,1.15,0],.32,.07,7,0xffffff,!0),e.glow=1,e.ball([0,1.22,0],[.11,.11,.11],0xffe9a0),e.glow=0}),e.scatter(10,6,15,(t,n)=>{e.at(t,n,{turn:e.next()*6}),e.ball([0,.1,0],[.17,.13,.3],0xffffff),e.ball([0,.33,.24],[.09,.1,.1],0xffffff),e.tube([0,.32,.31],[0,.3,.46],.035,0,3,0xf0a030)})},terrain:hx},underwater:{draw:function(e){e.floor([[-70,70,0xd9cc98]]),e.ring(27,22,1,5,6262678),e.scatter(26,2.6,13,(t,n,r)=>{e.at(t,n,{sway:.13,block:.4,turn:e.next()*6,size:.8+.7*e.next()});let i=r%3?5020252:8367690;for(let[t,n]of[[0,3],[.3,2.2],[-.28,1.7]])e.blade([t-.1,0,0],[t+.1,0,.03],[t+.13,n*.55,.12],i),e.blade([t-.12,n*.5,.02],[t+.13,n*.55,.12],[t,n,0],i),e.blade([t-.1,0,0],[t+.13,n*.55,.12],[t-.12,n*.5,.02],i)}),e.scatter(15,2.7,11,(t,n,r)=>{e.at(t,n,{size:.7+.8*e.next(),turn:e.next()*6,block:.6});let i=[0xf0785f,0xe58ab8,0xf2b04a,0xb983d6][r%4];if(r%2)e.ball([0,.25,0],[.55,.42,.55],i);else{e.tube([0,0,0],[0,.6,0],.13,.11,5,i);for(let[t,n]of[[.5,.1],[-.4,.3],[0,-.45]])e.tube([0,.45,0],[t,1.15,n],.1,.07,4,i,!0)}}),e.scatter(20,1.8,12,(t,n)=>e.rock(t,n,.25+.6*e.next(),9214612)),e.scatter(7,1.7,5,(t,n,r)=>{e.at(t,n,{turn:e.next()*6,size:.9});for(let t=0;t<5;t++){let n=t/5*Math.PI*2,i=(e,t,n)=>[Math.cos(e)*t,n,Math.sin(e)*t];e.tri([0,.08,0],i(n-.5,.12,.02),i(n,.32,.02),r%2?0xf08a4a:0xe0566a,[0,1,0]),e.tri([0,.08,0],i(n+.5,.12,.02),i(n,.32,.02),r%2?0xf08a4a:0xe0566a,[0,1,0])}}),e.scatter(20,3.6,13,(t,n,r)=>{e.at(t,n,{kind:l7.Swimmer,block:.5,ground:.7+3.4*e.next(),size:.7+.6*e.next(),sway:.05});let i=[0xffa63d,5222630,0xf6e05a,0xf47c9a][r%4];e.ball([0,0,0],[.1,.2,.34],i),e.blade([0,0,-.28],[0,.2,-.56],[0,-.2,-.56],i),e.blade([0,.15,.1],[0,.32,-.12],[0,.12,-.2],0xffffff)})},terrain:mx},city:{draw:function(e){let[t,n,r]=[9409690,0xc9c6bd,0x9db080];e.floor([[-70,-6.4,r],[-6.4,-3.6,n],[-3.6,3.6,t],[3.6,6.4,n],[6.4,70,r]]);for(let t=0;t<16;t++)e.at(0,(t/16-.5)*e.period,{kind:l7.Strip}),e.quad([-.09,.012,-.8],[.09,.012,-.8],[.09,.012,.8],[-.09,.012,.8],0xf4f2ea,[0,1,0]);for(let t=0;t<34;t++){let n=t/34*Math.PI*2;e.at(Math.sin(n)*50,Math.cos(n)*50,{kind:l7.Still,turn:n});let[r,i]=[3+3*e.next(),5+11*e.next()**2],a=[0x9fb0bf,0xb3b8c4,0xa7b9bd][t%3];e.quad([-r,-1,0],[r,-1,0],[r,i,0],[-r,i,0],a,[0,0,-1]),e.glow=1;for(let t=0;t<3;t++){let[t,n]=[(e.next()-.5)*r*1.5,1.5+(i-2.5)*e.next()];e.quad([t-.3,n,-.1],[t+.3,n,-.1],[t+.3,n+.8,-.1],[t-.3,n+.8,-.1],0xdfe6e6,[0,0,-1])}e.glow=0}for(let t=0;t<12;t++){let n=t%2?1:-1,r=((Math.floor(t/2)+(n>0?.5:.1))/6-.5)*e.period;e.at(n*10.2,r,{block:3.6,turn:n>0?Math.PI:0});let i=4.6+1.5*Math.floor(3*e.next()),a=[0xe9b48a,0xe6d3a0,0xa9c7c2,0xd99a8c,0xb9bfdc,0xd8e0c0][t%6];e.box([-2.4,0,-3.1],[2.4,i,3.1],a,`-y +y`),e.quad([2.7,i-.05,-3.3],[2.7,i-.05,3.3],[0,i+1.7,3.3],[0,i+1.7,-3.3],0xa85842,[1,1,0]),e.quad([-2.7,i-.05,-3.3],[-2.7,i-.05,3.3],[0,i+1.7,3.3],[0,i+1.7,-3.3],0xa85842,[-1,1,0]),e.tri([2.4,i,3.1],[-2.4,i,3.1],[0,i+1.6,3.1],a,[0,0,1]),e.tri([2.4,i,-3.1],[-2.4,i,-3.1],[0,i+1.6,-3.1],a,[0,0,-1]),e.quad([2.42,0,-.5],[2.42,0,.5],[2.42,1.9,.5],[2.42,1.9,-.5],7031352,[1,0,0]);for(let t=0;t*1.5+2<i;t++)for(let n of[-2.2,0,2.2]){let r=.9+t*1.5;(t!==0||n!==0)&&(e.glow=e.next()<.7?1:.1,e.quad([2.42,r,n-.45],[2.42,r,n+.45],[2.42,r+.95,n+.45],[2.42,r+.95,n-.45],0xcfe4ea,[1,0,0]),e.glow=0)}}e.scatter(8,4.3,4.3,(t,n)=>{e.at(t,n,{block:.3,turn:t>0?Math.PI:0}),e.tube([0,0,0],[0,3.8,0],.09,.06,5,5003872),e.box([-.05,3.7,-.06],[.9,3.8,.06],5003872),e.glow=1,e.ball([.85,3.6,0],[.24,.17,.2],0xfff2c4),e.glow=0}),e.scatter(5,5.6,5.8,(t,n)=>e.tree(t,n+2,.75,8234071)),e.scatter(6,3.1,3.2,(t,n,r)=>{e.at(t,n+3,{block:.9,turn:t>0?0:Math.PI});let i=[0xd9503f,4163512,0xf2c14a,6989162][r%4];e.box([-.55,.2,-1.2],[.55,.68,1.2],i),e.box([-.48,.68,-.75],[.48,1.12,.5],0xcfe0e6,`-y +y`),e.box([-.48,1.12,-.75],[.48,1.17,.5],i);for(let t of[-.75,.75])for(let n of[-.56,.56])e.tube([n*.8,.22,t],[n*1.04,.22,t],.22,.22,7,3093560,!0)})},terrain:px},stable:{draw:function(e){let[t,n]=[8.5,6.4];e.floor([[-70,-t,0x9fbf6c],[-t,t,0xd3b06c],[t,70,0x9fbf6c]]),E7(e,t,n,5,{wall:0xa9764a,low:9067835,frame:7030060,ceiling:8214072,window:[2,4,1.9]});for(let r=0;r<6;r++){let i=r*5;e.at(0,i,{kind:l7.Strip}),e.box([-t,n-.5,-.17],[t,n,.17],7030060,`+y -x +x`);for(let r of[-1,1]){e.at(r*(t-.2),i,{block:.6}),e.box([-.18,0,-.2],[.18,n,.2],7030060,`-y +y`),e.at(r*(t-1.7),i,{block:1.7});for(let t of[.35,.95,1.55])e.box([-1.5,t,-.06],[1.5,t+.3,.06],9659967,``);e.box([-1.62,0,-.1],[-1.42,2,.1],7030060)}r%2||(e.at((r%4?1:-1)*3.6,i+1,{block:.4}),e.tube([0,n-.5,0],[0,4.6,0],.02,.02,3,4863270),e.glow=1,e.ball([0,4.45,0],[.2,.26,.2],0xffe2a0),e.glow=0)}e.scatter(9,5.6,7.2,(t,n,r)=>{e.at(t,n,{block:.9,turn:e.next()}),r%3==2?(e.tube([0,0,0],[0,.62,0],.32,.4,7,8362662),e.tube([0,.5,0],[0,.52,0],.36,.36,7,7321302,!0)):(e.box([-.75,0,-.45],[.75,.75,.45],0xe3bf5c),e.box([-.5,0,-.46],[-.42,.76,.46],0xa57c38),e.box([.42,0,-.46],[.5,.76,.46],0xa57c38),r%2&&e.box([-.6,.75,-.4],[.7,1.4,.42],0xdcb550))}),e.scatter(80,.2,7,(t,n)=>{e.at(t,n,{turn:e.next()*6,size:.7+.6*e.next()}),e.quad([-.25,.015,-.015],[.25,.015,-.015],[.25,.04,.02],[-.25,.015,.02],0xf0d389,[0,1,0])})},terrain:px,period:30,walls:8.5},apartment:{draw:function(e){let[t,n]=[8.5,6.6];e.floor([[-70,-t,0x9fbf6c],[-t,t,0xc69a6b],[t,70,0x9fbf6c]]),E7(e,t,n,5,{wall:0xf1dfc2,low:0xcfe0d2,frame:0xffffff,ceiling:0xfaf6ec,window:[2,4.6,2.4]});for(let t=0;t<30;t++){e.at(0,t,{kind:l7.Strip});let n=t%2?.5:-.4;for(let t of[-6.6,-5,-3.6,3.6,5,6.6])e.quad([t+n,.01,0],[t+n+.03,.01,0],[t+n+.03,.01,1],[t+n,.01,1],0xa87c50,[0,1,0]);e.quad([-2.3,.014,0],[2.3,.014,0],[2.3,.014,1],[-2.3,.014,1],[6262682,7314854,6262682,0xe4d5b0,0xd08a62,0xe4d5b0][t%6],[0,1,0])}for(let n=0;n<12;n++){let r=n%2?1:-1;e.at(r*(t-.75),Math.floor(n/2)*5+(n%2?0:.02),{block:1.3,turn:r>0?Math.PI:0});let i=(Math.floor(n/2)+n%2*2)%4;if(i===0){let t=r>0?0xd9705a:6260400;e.box([-.7,.15,-1.5],[.7,.72,1.5],t),e.box([-.7,.72,-1.5],[-.28,1.6,1.5],t);for(let n of[-1.7,1.45])e.box([-.7,.1,n],[.7,1.05,n+.27],t);e.box([-.25,.75,-.9],[.05,1.25,-.35],0xf4d27a,``)}else if(i===1){e.box([-.6,0,-1.1],[-.1,4,1.1],0x9a6f49);for(let t=0;t<4;t++){let n=.3+t*.95;for(let r=0;r<4;r++)e.box([-.1,n,-.95+r*.48],[.06,n+.45+.15*e.next(),-.62+r*.48],[0xd9503f,4163512,0xf2c14a,6989162,9404374][(r+t)%5],`-y -x`)}}else if(i===2){e.tube([0,0,0],[0,.75,0],.32,.45,7,0xd07a4f);for(let t=0;t<7;t++){let n=t/7*Math.PI*2,[r,i]=[Math.cos(n),Math.sin(n)];e.blade([-i*.2+r*.35,1.9,r*.2+i*.35],[r*.8,2.7-t%2*.3,i*.8],[i*.2+r*.35,1.9,-r*.2+i*.35],6068826),e.blade([-i*.2+r*.35,1.9,r*.2+i*.35],[i*.2+r*.35,1.9,-r*.2+i*.35],[0,.7,0],5212752)}}else e.tube([0,0,0],[0,.08,0],.4,.36,8,5196357,!0),e.tube([0,0,0],[0,2.8,0],.05,.05,4,5196357),e.glow=.9,e.tube([0,2.6,0],[0,3.35,0],.62,.36,8,0xffe6ac,!0),e.glow=0}for(let t of[-1,1]){e.at(0,0,{kind:l7.Still});let n=t*(e.period/2-2.5-.06);e.quad([-1.9,2.3,n],[1.9,2.3,n],[1.9,4.9,n],[-1.9,4.9,n],9067835,[0,0,-t]),e.quad([-1.7,2.5,n-t*.02],[1.7,2.5,n-t*.02],[1.7,4.7,n-t*.02],[-1.7,4.7,n-t*.02],t>0?0xf4c98a:0x9fd0e6,[0,0,-t]),e.tri([-1.7,2.5,n-t*.04],[1.7,2.5,n-t*.04],[.4,3.9,n-t*.04],7314034,[0,0,-t])}},terrain:px,period:30,walls:8.5}};function t9(e,t){if(e===`plain`)return{terrain:fx,mesh:null,period:fx.period,walls:0};let{draw:n,terrain:r,period:i=r.period,walls:a=0}=e9[e],o=new w7(ux(e.length*7919+e.charCodeAt(1)),t,i);return n(o),{terrain:r,mesh:o.build(),period:i,walls:a}}var n9={rain:270,snow:260,leaves:70,bubbles:60},r9={rain:[0xa9c4dc],snow:[0xffffff],leaves:[0xe8a23a,0xd9673a,0xc2442f,0xa8b04a,0xf0c74f],bubbles:[0xffffff]};function i9({backdrop:e,weather:t}){return e===`plain`?null:e===`underwater`?`bubbles`:t===`none`?null:t}var a9=.55;function o9(e,t,n,[r,i]){let a=r*r+i*i;if(n===0||a<.01)return 1;let o=(e*r+t*i)/a;if(o<.12)return 1;let s=Math.hypot(e-r*o,t-i*o);return s9(n+1,n+2.4,s)}var s9=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function c9({position:e,place:t,trait:n},r,i){let[a,o,s]=[e[r*3],e[r*3+1],e[r*3+2]],[c,l,u,d]=t.subarray(r*4,r*4+4),[f,,p]=n.subarray(r*3,r*3+3),m=l;if(d>l7.Still&&(m=gx(l-i.travel+(d===l7.Swimmer?i.time*a9:0),i.period)),d>=l7.Prop){let e=Math.min(1,(i.period/2-Math.abs(m))/3)*o9(c,m,p,i.eye);a=a*e+Math.sin(i.time*1.4+c+l)*f*o*e,o*=e,s=s*e+Math.cos(i.time*1.1+c*2)*f*.6*o,o+=i.swell*Math.sin(i.time*1.2+c*.7+l)}return[c+a,o+u+i.lift,m+s]}var l9=`
attribute vec4 place;
attribute vec3 trait;
uniform float travel, time, period, lift, swell;
uniform vec2 eye;
vec3 passingBy(vec3 p) {
  float along = place.y;
  if (place.w > 0.5) {
    float moved = place.y - travel + (place.w > 2.5 ? time * ${a9} : 0.0);
    along = mod(moved + period * 0.5, period) - period * 0.5;
  }
  if (place.w > 1.5) {
    float size = min(1.0, (period * 0.5 - abs(along)) / ${3 .toFixed(1)});
    float square = dot(eye, eye);
    vec2 at = vec2(place.x, along);
    float t = dot(at, eye) / max(square, 0.01);
    if (trait.z > 0.0 && square > 0.01 && t >= 0.12) size *= smoothstep(trait.z + 1.0, trait.z + 2.4, distance(at, eye * t));
    p *= size;
    p.x += sin(time * 1.4 + place.x + place.y) * trait.x * p.y;
    p.z += cos(time * 1.1 + place.x * 2.0) * trait.x * 0.6 * p.y;
    p.y += swell * sin(time * 1.2 + place.x * 0.7 + place.y);
  }
  return vec3(place.x + p.x, p.y + place.z + lift, along + p.z);
}`,u9=.8,d9=Math.PI/180,f9=class{constructor(e){this.scenery=e,this.atmosphere=c7(e),this.landscape=t9(e.backdrop,!1)}get terrain(){return this.landscape.terrain}drawBehind(e,t){this.drawSky(e,t);let{scenery:n}=this;t7(n)&&this.drawParticles(e,t,1.2),n.backdrop===`water`&&this.drawSea(e,t),this.drawLand(e,t)}drawBefore(e,t){let{scenery:n,atmosphere:r}=this;if(n.backdrop===`water`){let{width:n,height:i,metre:a,hull:o,level:s,center:c}=t,l=this.down(t,s,t.distance),u=e=>l+a*.035*Math.sin(e/(a*.23));e.fillStyle=lx(ax(r.below,r.sky[2],.25),.72),e.beginPath(),e.moveTo(0,i);for(let t=0;t<=n+6;t+=6)e.lineTo(t,u(t));e.lineTo(n,i),e.fill();let d=n/2+(c[0]-o.z)*a;e.strokeStyle=lx(ax(r.sky[0],[1,1,1],.5),.9),e.lineCap=`round`;for(let[n,r,i]of t.wet?[[1.12,0,.05],[.8,.16,.035],[.5,.29,.03]]:[]){let t=o.halfLength*a*n;e.lineWidth=a*i,e.beginPath();for(let n=d-t;n<=d+t;n+=5)e.lineTo(n,u(n)+r*a);e.stroke()}}t7(n)||this.drawParticles(e,t,1)}down({free:e,center:t,metre:n,distance:r},i,a){return e/2+(t[1]-i)*n*r/a}drawSky(e,t){let{width:n,height:r,free:i,metre:a,distance:o,time:s}=t,{stops:c,discs:l}=y7(this.scenery,this.atmosphere),u=a*o,d=-Math.PI/2+.76*Math.atan(n/2/u)-g7,f=e=>i/2-Math.tan(Math.min(80,Math.max(-80,e))*d9)*u,p=e.createLinearGradient(0,0,0,r);for(let e=c.length-1;e>0;e--){let[[t,n],[i,a]]=[c[e-1],c[e]],[o,s]=[f(i),f(t)];for(let e of[Math.max(0,Math.min(r,o)),Math.max(0,Math.min(r,s))])p.addColorStop(e/r,lx(ax(a,n,s>o?Math.min(1,Math.max(0,(e-o)/(s-o))):0)))}e.fillStyle=p,e.fillRect(0,0,n,r);for(let t of l){let r=t.azimuth+d+(t.drifting?s*h7:0),a=-Math.sin(r);if(a<.3)continue;let o=n/2-Math.cos(r)/a*u,c=i/2-Math.tan(t.elevation*d9)/a*u,l=Math.tan(t.radius*d9)*u;if(o<-l||o>n+l)continue;let f=ax(t.bottom,t.top,.5),p;t.middle===t.rim?(p=e.createLinearGradient(0,-l,0,l),p.addColorStop(0,lx(t.top,t.rim*.999)),p.addColorStop(1,lx(t.bottom,t.rim*.999))):(p=e.createRadialGradient(0,0,0,0,0,l),p.addColorStop(0,lx(f,t.middle*.999)),p.addColorStop(1,lx(f,t.rim*.999))),e.save(),e.translate(o,c),e.scale(1,t.squash),e.fillStyle=p,e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.fill(),e.restore()}}drawSea(e,t){let{width:n,height:r,metre:i,level:a,distance:o}=t,{sky:s,below:c,fog:l}=this.atmosphere,u=this.down(t,a,l[1]),d=e.createLinearGradient(0,u,0,r);d.addColorStop(0,lx(s[0])),d.addColorStop(.25,lx(ax(c,s[2],.55))),d.addColorStop(1,lx(ax(c,s[2],.25))),e.fillStyle=d,e.fillRect(0,u,n,r-u);let f=ux(12);e.strokeStyle=lx(ax(s[0],[1,1,1],.4),.55),e.lineCap=`round`;for(let r=0;r<44;r++){let r=o+14*f()**1.4-3,s=i*o/r,[c,l]=[f()*n,this.down(t,a,r)];e.lineWidth=s*.035,e.beginPath(),e.moveTo(c-s*.3,l),e.quadraticCurveTo(c,l-s*.09,c+s*.3,l),e.stroke()}}drawLand(e,t){let{width:n,height:r,free:i,metre:a,distance:o,center:s,travel:c,time:l,level:u}=t,{landscape:d,atmosphere:f,scenery:p}=this,{mesh:m,terrain:h,period:g}=d,_=p.backdrop===`water`;if(m){let d={travel:c,time:l,period:g,lift:_?u:-h.base(c),eye:[o,0],swell:0},{sky:p,tint:v,fog:y,snow:b,glow:x,fill:S,sun:C}=f,w=ax([1,1,1],sx(S.sky,1/Math.max(.2,cx(S.sky))),.35),T=[],E=(e,t)=>ax(e,p[0],Math.min(1,Math.max(0,(t-y[0])/(y[1]-y[0]))));for(let c=0;c<m.position.length/3;c+=3){let[l,u,f]=m.normal.subarray(c*3,c*3+3),p=m.place[c*4+3],h=[0,1,2].map(e=>c9(m,c+e,d)),[g,y,S]=h;if(l*(o-g[0])+u*(s[1]-g[1])+f*(s[0]-g[2])<=0||p>=l7.Prop&&o9(m.place[c*4],y[2],m.trait[c*3+2],d.eye)<.5)continue;let D=[0,1,2].map(e=>(g[e]+y[e]+S[e])/3),O=o-D[0],k=p9(h.map(([e,t,n])=>[o-e,t,n]));if(k.length<3)continue;let A=k.map(([e,t,r])=>[n/2+(s[0]-r)*a*o/e,i/2+(s[1]-t)*a*o/e]),[j,M]=[Math.min(...A.map(([e])=>e)),Math.max(...A.map(([e])=>e))],[N,ee]=[Math.min(...A.map(([,e])=>e)),Math.max(...A.map(([,e])=>e))];if(M<0||j>n||ee<0||N>r||(M-j)*(ee-N)<3)continue;let te=ox(ox([m.color[c*3],m.color[c*3+1],m.color[c*3+2]],v),w);b>0&&u>.55&&(te=ax(te,sx(v,.95),b));let ne=p===l7.Still?0:1-Math.min(1,Math.hypot(D[0]/1.5,(D[2]-.2)/2.7));te=sx(te,(.8+.2*u+.08*l)*(_||D[1]>.6?1:1-.45*ne)*Math.min(1.05,.45+.24*C.intensity));let re=m.trait[c*3+1]*x;re>0&&(te=ax(te,[1,.8,.42],Math.min(1,re)));let ie=p===l7.Still;T.push({depth:O,still:ie,points:A,color:ie&&u>.99?this.floorPaint(e,t,D[1],e=>lx(E(te,e))):lx(E(te,O))})}T.sort((e,t)=>Number(t.still)-Number(e.still)||t.depth-e.depth);let D=!_;for(let{still:n,points:r,color:i}of T){D&&!n&&h.flat&&(this.drawShadow(e,t),D=!1),e.fillStyle=e.strokeStyle=i,e.lineWidth=.8,e.beginPath();for(let[t,n]of r)e.lineTo(t,n);e.closePath(),e.fill(),e.stroke()}D&&h.flat&&this.drawShadow(e,t)}else this.drawShadow(e,t)}floorPaint(e,t,n,r){let i=[90,70,50,38,28,20,14,9],a=i.map(e=>this.down(t,n,e)),o=e.createLinearGradient(0,a[0],0,a[a.length-1]);return a.forEach((e,t)=>o.addColorStop((e-a[0])/(a[a.length-1]-a[0]),r(i[t]))),o}drawShadow(e,{width:t,free:n,metre:r,center:i}){e.fillStyle=`rgba(20, 28, 24, 0.3)`,e.beginPath(),e.ellipse(t/2+(i[0]-.1)*r,n/2+i[1]*r,r*2.3,r*.16,0,0,Math.PI*2),e.fill()}drawParticles(e,{width:t,height:n,metre:r},i){let a=i9(this.scenery);if(!a)return;let o=ux(8),s=Math.round({rain:150,snow:150,leaves:34,bubbles:34}[a]*i);e.lineCap=`round`;for(let i=0;i<s;i++){let[s,c,l]=[o()*t,o()*n,r*(.7+.8*o())];if(e.beginPath(),a===`rain`)e.strokeStyle=`rgba(200, 220, 238, 0.6)`,e.lineWidth=Math.max(1,l*.02),e.moveTo(s,c),e.lineTo(s,c+l*.36),e.stroke();else if(a===`bubbles`)e.strokeStyle=`rgba(240, 255, 255, 0.75)`,e.lineWidth=Math.max(1,l*.015),e.arc(s,c,l*.06,0,Math.PI*2),e.stroke();else{let t=[0xe8a23a,0xd9673a,0xc2442f,0xa8b04a,0xf0c74f][i%5];e.fillStyle=a===`snow`?`rgba(255, 255, 255, 0.92)`:lx(ix(t)),e.ellipse(s,c,l*(a===`snow`?.045:.12),l*.045,a===`snow`?0:o()*Math.PI,0,Math.PI*2),e.fill()}}}};function p9(e){let t=[];return e.forEach((n,r)=>{let i=e[(r+1)%e.length];if(n[0]>=u9&&t.push(n),n[0]>=u9!=i[0]>=u9){let e=(u9-n[0])/(i[0]-n[0]);t.push([u9,n[1]+(i[1]-n[1])*e,n[2]+(i[2]-n[2])*e])}}),t}var m9=Math.PI*2,{sin:Q,cos:h9,max:g9,min:_9,abs:v9}=Math,y9=(e,t,n)=>_9(n,g9(t,e)),b9=new V(1,0,0),x9=c1.lands,[S9,C9,w9,T9,E9,eS,tS,nS,rS,iS,aS,oS,sS,cS]=y1.map(S1);function lS({legs:e,bones:t},n){let{upper:r,lower:i,foot:a}=e[n],[o,s,c]=[r,i,a].map(e=>t[e].rest);return Math.hypot(o[0]-s[0],o[1]-s[1],o[2]-s[2])+Math.hypot(s[0]-c[0],s[1]-c[1],s[2]-c[2])}function uS(e,t){if(e>=t){let n=(e-t)/(1-t);return 4*n*(1-n)}return-.42*(1-v9(2*e/t-1)**(2*t/(.42*(1-t))))}var dS=class{constructor(e){this.gait={share:0,cadence:0,duty:0,stride:0,reach:0,rise:0},this.steps=new Float32Array(4),this.aside=new Float32Array(4),this.lift=0,this.bounce=0,this.shift=0,this.pitch=0,this.roll=0,this.yaw=0,this.curl=0,this.neck=0,this.wriggle=0,this.air=0,this.touch=0,this.footing=0,this.limbs=new Float32Array(16),this.arms=new Float32Array(8),this.wings=0,this.fins=0,this.wingFold=0,this.earFlap=0,this.earsBack=0,this.tail=0,this.tailWave=0,this.fluke=0,this.trunk=0,this.gape=0,this.effort=0,this.crouch=0,this.spin=0,this.room=1,this.plan=function(e){let{selection:t,legSlots:n,stance:r,pitch:i,swims:a,shapes:o,bones:s}=e,c=r===2,l=n.filter(e=>e.startsWith(`legFront`)).length,u=n.length-l,d=n.reduce((e,n)=>e+_b[t[n]].parts[n].motion.amplitude,0)/g9(1,n.length),f=[`legHindLeft`,`legHindRight`].every(e=>n.includes(e)&&(t[e]===`frog`||t[e]===`rabbit`)),p=g9(0,i-.14),m=new V(...s[0].rest),h=new er().setFromAxisAngle(b9,p),[g,_,v]=[0,0,0];for(let e of o){if(![`chest`,`belly`,`rump`].includes(e.part))continue;let t=e.kind===`capsule`?g9(...e.radii):_9(...e.radii);for(let n of e.kind===`capsule`?[e.from,e.to]:[e.center]){let e=new V(...n).sub(m).applyQuaternion(h).y;g=g9(g,t-e),_-=e,v++}}_/=g9(1,v);let y=e=>s.find(t=>t.name===e).rest,[b,x]=[y(`neck`),y(`head`)],S=Math.hypot(x[1]-b[1],x[2]-b[2]),C=g9(0,Math.atan2(x[1]-b[1],x[2]-b[2])-i);return{style:c?`upright`:f?`hops`:`steps`,upright:c,swims:a,prone:p,belly:g,winged:s.some(e=>e.name.startsWith(`wings.`)),crawls:n.length===0&&!a,drags:!c&&!a&&(l===0||u===0),legs:_9(1,...n.map(t=>lS(e,t)/1.45)),agility:n.length>0?y9((d-8)/32,.15,1):.6,middle:_,afloat:c?_9(0,l5(o,a)-.12-m.y+_):0,rootHeight:m.y,tuck:_9(2.9,1.45+1.5*C*_9(1,S/.8)),porpoise:t.tail===`dolphin`,single:n.length===1?p6.indexOf(n[0]):-1,wingFrequency:_b[t.wings].parts.wings.motion.frequency}}(e)}compose(e,t){let{plan:n,gait:r,steps:i}=this,{mix:a}=e;this.lift=this.bounce=this.shift=this.pitch=this.roll=this.yaw=this.curl=this.neck=this.wriggle=0,this.air=this.touch=this.earFlap=this.earsBack=this.tail=this.tailWave=this.fluke=this.trunk=this.gape=this.effort=this.crouch=this.wingFold=this.spin=this.footing=0,this.wings=.55,this.fins=.5,this.room=1,this.limbs.fill(0),this.arms.fill(0),this.aside.fill(0),l0(a,r);for(let t=0;t<4;t++){let o=0;for(let e=0;e<a.length;e++){let r=C1[e];r&&a[e]>0&&(o+=a[e]*m1(r,n.style,t))}i[t]=h1(e.phase-(r.share>0?o/r.share:0))}a[S9]>0&&this.stand(a[S9],e);for(let t of[C9,w9])a[t]>0&&this.walk(a[t],e,t===C9?.7:1);if(a[T9]>0&&this.trot(a[T9],e),a[E9]>0&&this.gallop(a[E9],e),a[eS]>0&&this.race(a[eS],e),a[tS]>0&&this.jump(a[tS],e,t),a[nS]>0&&this.stumble(a[nS],e),(a[rS]>0||e.turn>0)&&this.tumble(a[rS],e,t),a[iS]>0&&this.fall(a[iS],e,t),a[aS]>0&&this.fly(a[aS],e,t),a[oS]>0&&this.hover(a[oS],e,t),a[sS]>0&&this.swim(a[sS],e,t),a[cS]>0&&this.dive(a[cS],e,t),this.air>0){for(let e=0;e<16;e++)this.limbs[e]/=this.air;this.air=_9(1,this.air)}}limb(e,t,n,r,i,a){let{limbs:o}=this;o[e*4]+=t*n,o[e*4+1]+=t*r,o[e*4+2]+=t*i,o[e*4+3]+=t*a}limbAt(e,t,n,r,i,a){this.limb(e,t,n*Q(r),n*h9(r)*h9(i),n*h9(r)*Q(i),a)}folded(e){return 1-e*(.11+.14*this.plan.agility)}arm(e,t,n,r,i,a=0){let{arms:o}=this;o[e*4]+=t*n,o[e*4+1]+=t*r,o[e*4+2]+=t*i,o[e*4+3]+=t*a}swingArms(e,t,n,r,i){for(let a of[0,1]){let o=h9(m9*(this.steps[2+a]-this.gait.duty/2+.25));this.arm(a,e,n*o+.035*Q(t.time*1.26+a),v8,r+i*(1-o))}}stand(e,t){for(let n of[0,1])this.arm(n,e,.035*Q(t.time*1.26-n),v8,.28)}walk(e,t,n){let{plan:r}=this,i=m9*t.phase;this.effort+=e*n,this.neck+=e*.035*n*Q(i*2),this.bounce-=e*(.03+.014*h9(i*2))*n,this.roll+=e*.019*n*Q(i),this.shift+=e*.018*n*Q(i-.6),this.wings+=e*.45*n,this.fins+=e*.5*n,this.swingArms(e,t,.42*n,.28,.21*n),r.single>=0&&this.oneLeg(e,.13),r.crawls&&this.crawl(e*n,t,1),r.swims&&this.glide(e*n,t,1)}trot(e,t){let{plan:n}=this,r=this.airborne(t,.46);this.effort+=e*1.15,this.bounce+=e*(.05*r-.05)*this.freedom,this.roll+=e*.02*Q(m9*t.phase),this.neck+=e*(.03*r-.06),this.tail+=e*.18,this.wings+=e*.6,n.upright&&(this.pitch+=e*.1),this.swingArms(e,t,.62,1.1,.12),n.single>=0&&this.oneLeg(e,.2),n.crawls&&this.crawl(e,t,1.4),n.swims&&this.glide(e,t,1.5)}gallop(e,t){let{plan:n}=this,r=m9*t.phase;if(this.effort+=e*1.3,this.earsBack+=e*.35,this.wings+=e*.9,this.tail+=e*(.45+.12*Q(r)),n.upright){let n=this.airborne(t,.4);this.bounce+=e*(.075*n-.03)*this.freedom,this.pitch+=e*.17,this.neck-=e*.18,this.roll+=e*.03*Q(r)}else{let t=h9(r-m9*.2),i=h9(r-m9*.93);this.bounce+=e*(.08*i-.07)*this.freedom,this.pitch-=e*(.12*t-.01)*this.freedom,this.curl+=e*(.05+.1*n.agility)*i*n.legs,this.neck+=e*(.09*t+.05)}this.swingArms(e,t,.85,1.45,.1),this.room+=e*.05,n.single>=0&&this.oneLeg(e,.26),n.crawls&&this.crawl(e,t,1.8),n.swims&&this.glide(e,t,2)}race(e,t){let{plan:n}=this,r=m9*t.phase;if(this.effort+=e*1.5,this.earsBack+=e*.9,this.gape+=e*.1,this.wings+=e*.7,this.wingFold+=e*.35,this.tail+=e*.75,n.upright){let n=this.airborne(t,.35);this.bounce+=e*(.07*n-.05)*this.freedom,this.pitch+=e*.3,this.neck-=e*.32,this.roll+=e*.035*Q(r)}else{let t=h9(r-m9*.9);this.bounce+=e*(.05*h9(r*2-m9*.8)-.12)*this.freedom,this.pitch-=e*.075*h9(r-m9*.2)*this.freedom,this.curl+=e*(.07+.24*n.agility)*t*n.legs,this.neck+=e*(.2-.08*t)}this.swingArms(e,t,1.05,1.6,.08),this.room+=e*.08,n.single>=0&&this.oneLeg(e,.3),n.crawls&&this.crawl(e,t,2.2),n.swims&&this.glide(e,t,2.6)}jump(e,t,n){let{plan:r}=this,i=h1(t.phase),a=(n===`under`?.95:.72)*(t.calm?.45:1),o=uS(i,.5);this.effort+=e*1.4,this.crouch+=e*(.35+.5*r.agility),this.wings+=e*1.3,this.lift+=e*a*o*(o<0?this.freedom:r.drags?.6:1);let s=i>.5?h9(m9*(i-.5)):-h9(m9*i);this.pitch-=e*.16*s*this.freedom*(r.upright?-.4:1),this.curl+=e*(.1+.12*r.agility)*g9(0,o)*r.legs,this.neck+=e*.12*s,this.tail+=e*.5*o,this.earsBack-=e*.5*s;for(let t of[0,1])this.arm(t,e,-.5-1.1*o,.35+.4*g9(0,o),.7-.4*o);r.swims&&(this.glide(e,t,1.6),this.pitch-=e*.4*s),r.crawls&&(this.curl+=e*.25*-_9(0,o)),this.room+=e*.1}stumble(e,t){let{plan:n,steps:r}=this,i=m9*t.phase,a=t.phase%3-1.1,o=a>0&&a<1.2?o0(_9(1,a/.24))*o0(_9(1,(1.2-a)/.75)):0,s=Q(i*.5)*.6+Q(i*1.31+1)*.4,c=t.calm?.5:1;this.effort+=e*(1+.4*o),this.bounce-=e*(.05+.014*h9(i*2)),this.lift-=e*c*o*(n.upright?.14:.3)*this.freedom,this.pitch+=e*c*o*(n.upright?.55:.31)*this.freedom,this.roll+=e*c*(.055*s+.1*o*Q(i*1.31)),this.yaw+=e*.05*s,this.shift+=e*c*.07*s,this.neck+=e*(.05*Q(i*2)-.35*o),this.tail+=e*o*.8,this.earsBack-=e*o*.6,this.gape+=e*o*.25,this.wings+=e*o*1.6;for(let n=0;n<4;n++){let i=Math.floor(t.phase-r[n]+.01),a=o0(y9((r[n]-this.gait.duty)/(1-this.gait.duty),0,1));this.aside[n]+=e*c*.13*(fS(i+n*7)*(1-a)+fS(i+1+n*7)*a)}for(let t of[0,1]){let n=t?-1:1;this.arm(t,e,.4*Q(i+t*Math.PI)-1.2*o,.3+.9*o+.25*s*n,.4+.3*o,.35*o*Q(i*3))}n.single>=0&&this.oneLeg(e,.15),n.crawls&&this.crawl(e,t,1.2),n.swims&&(this.glide(e,t,1),this.pitch+=e*.4*o)}tumble(e,t,n){let{plan:r}=this,i=t.calm?.3*Q(t.time*1.4)*e:t.turn;this.pitch+=i,this.spin+=e,this.air+=e,this.touch+=n===`surface`?0:e,this.footing+=e,this.curl+=e*(.35+.25*r.agility),this.neck+=e*r.tuck,this.tail-=e*2.1,this.trunk+=e*.8,this.earsBack+=e*.3,this.effort+=e*.7;let a=Q(i);for(let t=0;t<4;t++){let n=t>=2;this.limbAt(t,e,this.folded(.95-.1*a),n?.06:.16,n?.12:.2,.45)}for(let t of[0,1])this.arm(t,e,-.9,.12,1.7);this.wings-=e*.45,this.wingFold+=e*1.1,this.room+=e*.12}fall(e,t,n){let{plan:r}=this,i=h1(t.phase),a=(n===`under`?1.4:2.5)*(t.calm?.35:1),o=uS(i,.16),s=n===`surface`?r.afloat-.1:r.belly-r.rootHeight+.02,c=i>.16?(i-.16)/.84:0,l=g9(0,o),u=i<.16?Q(Math.PI*i/.16):0;this.touch+=n===`surface`?0:e*u;let d=Math.floor(t.phase),f=Q(Math.PI*c)**2*(t.calm?.35:1);this.spin+=e*.7,this.air+=e,this.lift+=e*(s+a*g9(o,n===`surface`?-1:-.02)),this.pitch+=e*(r.prone+.4*f*fS(d)+.1*l),this.roll+=e*.55*f*fS(d+11),this.yaw+=e*.4*f*fS(d+23),this.neck-=e*(.35*r.prone+.3*l),this.curl-=e*.12*l,this.tail+=e*(.9*l+.1),this.trunk-=e*1.35,this.earFlap+=e*.5*l,this.gape+=e*.35*l,this.wings+=e*1.2*l,this.fins+=e*1.5,this.wriggle+=e*.5*l*Q(t.beat*7),this.effort+=e*.5;for(let n=0;n<4;n++){let i=Q(t.time*8.5+n*2.1);r.upright?this.limbAt(n,e,.95-.06*l,.3+.12*i*l,.02+.4*i*l-.3*l,.9):this.limbAt(n,e,.86-.12*i*l,1+.35*u+.16*i*l,(n<2?.35:-.35)+.4*l*h9(t.time*8.5+n*2.1),.3)}for(let n of[0,1])this.arm(n,e,-1.2*l,1.35,.35+.3*l,.55*l*Q(t.time*9+n*2));this.room+=e*.22}fly(e,t,n){let{plan:r}=this,i=m9*t.phase;this.air+=e;let a=r.winged?m9*r.wingFrequency*t.beat:i;this.lift+=e*(this.dry(n)+1.15-.13*Q(a-.4)-(r.upright?.25:0)),this.pitch+=e*(r.prone-.05+.04*h9(i));let o=Q(t.time*.6);this.roll+=e*.1*o*(t.calm?.4:1),this.yaw+=e*.07*Q(t.time*.6+.7),this.neck-=e*.72*r.prone,this.tail+=e*.35,this.earsBack+=e*.2,this.fins+=e*2,this.wriggle+=e*.5*Q(i),this.effort+=e*.6,this.wings+=e*2,r.winged||(this.earFlap+=e*Q(i));for(let t=0;t<4;t++){let n=t>=2;if(r.upright)this.limbAt(t,e,.93-.05*Q(i+t*Math.PI),.06,-.12+.16*Q(i*2+t*Math.PI),.9);else if(r.winged)this.limbAt(t,e,this.folded(n?.55:1),.08,(n?-.85:.35)+.1*Q(i+t),n?.7:.9);else{let r=i-(n?.9:0);this.limbAt(t,e,.9+.08*h9(r),.95+.42*Q(r),(n?-.2:.2)+.35*h9(r),.5-.25*h9(r))}}for(let t of[0,1])r.winged?this.arm(t,e,.5,.2,.9):this.arm(t,e,-.1,1.45,.25+.2*h9(i),.55*Q(i));this.room+=e*.16}hover(e,t,n){let{plan:r}=this,{time:i}=t;this.air+=e,this.lift+=e*(this.dry(n)+.75+.13*Q(i*.95)),this.pitch+=e*(.25*r.prone+.08*Q(i*.53+.5)),this.roll+=e*.09*Q(i*.41),this.yaw+=e*.14*Q(i*.29),this.shift+=e*.1*Q(i*.37),this.neck-=e*(.1+.06*Q(i*.7)),this.tail+=e*(.35+.15*Q(i*.8)),this.trunk-=e*.3,this.wings+=e*.5,this.fins+=e*.6;for(let t=0;t<4;t++){let n=i*.8+t*1.9;this.limbAt(t,e,this.folded(.35+.2*Q(n)),.2+.08*Q(n*.8),(t<2?.28:-.24)+.16*h9(n),.55)}for(let t of[0,1])this.arm(t,e,-.75+.2*Q(i*.8+t*2),.65+.12*Q(i*.6+t),.55);this.room+=e*.1}swim(e,t,n){let{plan:r}=this,i=m9*t.phase;this.air+=e,this.lift+=e*(n===`surface`?r.afloat-.04:n===`under`?.55:.42),this.lift+=e*.05*Q(i*2),n!==`surface`&&(this.lift+=e*.1*Q(t.time*.8)),this.pitch+=e*(r.prone*.92-(r.swims?0:.07)+.035*Q(i*2+1)),this.roll+=e*.05*Q(i),this.neck-=e*(.7*r.prone+(r.swims?0:.12)),this.tail+=e*.25,this.effort+=e*.8,this.wingFold+=e*.5,this.trunk-=e*.75,this.glide(e,t,r.swims?1.9:.5);for(let t=0;t<4;t++)if(r.upright)this.limbAt(t,e,.95,.05,-.05+.24*Q(i*2+t*Math.PI),.95);else{let n=i-m9*x9[t];this.limbAt(t,e,this.folded(.5-.5*Q(n)),.1,.05+.6*h9(n),.35-.35*Q(n))}for(let t of[0,1]){let n=i+t*Math.PI;this.arm(t,e,-1.55+1.25*h9(n),.25+.55*g9(0,Q(n)),.2+.5*g9(0,Q(n)))}this.room+=e*.05}dive(e,t,n){let{plan:r}=this,i=m9*t.phase,a=t.calm?.5:1,[o,s]=n===`surface`?[r.afloat-.62,.85]:n===`under`?[1.05,.7]:[1.15,.65];this.air+=e,this.lift+=e*(o+a*s*h9(i)),this.pitch+=e*(r.prone+a*.62*Q(i)),this.curl+=e*.14*h9(i)*a,this.neck-=e*(.42*r.prone-.12-.18*Q(i+.7)),this.roll+=e*.07*Q(i*.5),this.tail+=e*.12,this.earsBack+=e*.9,this.effort+=e*.6,this.wings-=e*.3,this.wingFold+=+e,this.trunk-=e*1.7,this.glide(e,t,r.swims?1.9:1);for(let t=0;t<4;t++){let n=Q(i*4+(t<2?0:1));r.upright?this.limbAt(t,e,.97,.04,-.1+.16*Q(i*4+t*.4),1):this.limbAt(t,e,.9-.06*n,.14,-1+.16*n,.8)}for(let t of[0,1])this.arm(t,e,-2.75+.1*Q(i),.1,.05);this.room+=e*.1}dry(e){return e===`surface`?.65+(this.plan.upright?this.plan.afloat*.5:0):0}get freedom(){return this.plan.drags||this.plan.crawls?.2:this.plan.legs}airborne(e,t){return h9(2*m9*(e.phase-t))}oneLeg(e,t){this.lift+=e*t*uS(this.steps[this.plan.single],_9(.6,this.gait.duty))}crawl(e,t,n){let r=m9*t.phase;this.air+=e,this.touch+=e,this.curl+=e*.16*Q(r),this.neck-=e*.22*(.5+.5*Q(r-.8)),this.wriggle+=e*.18*n*Q(r),this.tailWave+=e*.3}glide(e,t,n){let r=m9*t.phase,i=e*n**.5;this.plan.porpoise?(this.curl+=.16*i*Q(r),this.fluke+=.42*i):(this.wriggle+=.3*i*Q(r),this.tailWave+=.42*i),this.fins+=e*.5*n}};function fS(e){return h1(Q(e*12.9898+4.1)*43758.5453)*2-1}function pS({bones:e,shapes:t,frames:n},r){let{name:i,rest:a,parent:o}=e[r];if(i===`head`){var s,c;let t=e.find(e=>e.name===`mouth.snout`||e.name===`nose.tip`||e.name===`nose.seg0`),r=n.mouth&&S8(n.mouth,[0,0,0]),i=(s=(c=t==null?void 0:t.rest)==null?r:c)==null?[a[0],a[1],a[2]+.4]:s;return[0,i[1],i[2]]}let l=i.split(`.`)[0],u=e.find(e=>e.parent===r&&(l===i?!e.name.includes(`.`):e.name.startsWith(`${l}.`)));if(u)return u.rest;let d=t.filter(e=>e.bone===r).pop();if((d==null?void 0:d.kind)===`capsule`)return d.to;let f=e[Math.max(0,o)].rest,p=a.map((e,t)=>(e-f[t])*(l===`wings`?.6:.85));return l.startsWith(`leg`)?[a[0]+Math.sign(a[0]||1)*.45,a[1]-.12,a[2]-.12]:[a[0]+p[0],a[1]+p[1],a[2]+p[2]]}var mS=e=>/^(neck|nape|head)$/.test(e)?`head`:/^trunk/.test(e)?`trunk`:/^tail/.test(e)?`tail`:/^(arm|elbow|fin)/.test(e)?`arms`:/^wing/.test(e)?`wings`:/^ear/.test(e)?`ears`:`stand`,hS=[`stand`,`head`,`trunk`,`tail`,`arms`,`wings`,`ears`],gS=.004,_S=.02,vS=.7,yS=[10,20,30,42,55,70,85],bS=[s0(`stand`),...[[`walk`,9],[`stumble`,5],[`gallop`,9],[`race`,9],[`jump`,11]].flatMap(([e,t])=>Array.from({length:t},(n,r)=>s0(e,{phase:(e===`stumble`?1.3:.02)+r/t})))],xS=class{constructor(e,t=e.shaping.weights){this.skeleton=e,this.weights=t,this.samples=[],this.point=new V,this.seen=new V,this.back=new er,this.problem=`stand`,this.poser=new gT(e,void 0,null),this.collect(),this.poser.heft.calm=!0,this.poser.setPosture({weights:t},!1),this.poser.update(bS[0]);for(let e of this.samples)e.natural=Math.min(0,this.clearance(e)),e.height=Math.min(0,this.height(e))}collect(){let{bones:e,shapes:t,legSlots:n,legs:r}=this.skeleton,i=t.filter(e=>e.part===`chest`||e.part===`belly`||e.part===`rump`),a=t.filter(t=>e[t.bone].name===`head`),o=t.filter(e=>n.some(t=>r[t].upper===e.bone||r[t].lower===e.bone)),s=(t,n,r,i,a)=>{let{rest:o}=e[n];this.samples.push({group:t,bone:n,at:new V(r[0]-o[0],r[1]-o[1],r[2]-o[2]),radius:i,obstacles:a,natural:0,height:0})},c=e=>e.kind===`capsule`?[[e.to,e.radii[1]]]:[[e.center,Math.min(...e.radii)]];for(let r of t){let[t,l=``]=e[r.bone].name.split(`.`),u=Number(l.slice(3))>=1;for(let[e,d]of c(r))t===`head`||t===`mouth`?s(`head`,r.bone,e,d,i):t===`nose`&&u?s(`trunk`,r.bone,e,d,[...i,...a,...o]):t===`tail`&&u?s(`tail`,r.bone,e,d,[...i,...o]):i.includes(r)?s(`stand`,r.bone,e,d,[]):t.startsWith(`leg`)&&!n.some(e=>e===t)&&l!==`upper`&&s(`arms`,r.bone,e,d,[...i,...a])}for(let[t,{name:n}]of e.entries()){let e=()=>pS(this.skeleton,t);/^wings\.(hand|tip)/.test(n)&&s(`wings`,t,e(),.04,i),/^ear.*tip$/.test(n)&&s(`ears`,t,e(),.02,[...a,...i]),/^leg.*upper$/.test(n)&&!r[n.split(`.`)[0]]&&s(`arms`,t,e(),.04,i)}for(let i of n){let a=t.filter(e=>n.some(t=>t!==i&&(r[t].lower===e.bone||r[t].upper===e.bone))),o=e[r[i].lower].rest,c=t.find(e=>e.bone===r[i].lower&&e.kind===`capsule`);s(`stand`,r[i].lower,[o[0],o[1],o[2]],c?c.radii[0]:.1,a)}}height({bone:e,at:t,radius:n}){let{worldRotation:r,worldPosition:i}=this.poser;return this.point.copy(t).applyQuaternion(r[e]).add(i[e]).y-n}clearance({bone:e,at:t,radius:n,obstacles:r}){let{worldRotation:i,worldPosition:a}=this.poser,o=this.point.copy(t).applyQuaternion(i[e]).add(a[e]),s=1/0;for(let e of r){let{rest:t}=this.skeleton.bones[e.bone],n=this.seen.copy(o).sub(a[e.bone]).applyQuaternion(this.back.copy(i[e.bone]).invert());s=Math.min(s,s8(e,n.x+t[0],n.y+t[1],n.z+t[2]))}return s-.6*n}fits(e,t=null,n=1){let{poser:r}=this;r.setPosture({pose:e,weights:this.weights},!1),r.update(bS[0]);for(let e of this.samples)if(!(t&&e.group!==t)&&(this.height(e)<e.height-_S*n||e.obstacles.length>0&&this.clearance(e)<e.natural-_S*n))return this.refuse(e.group);return t&&t!==`stand`||this.feetHold(gS*n)||this.refuse(`stand`)}refuse(e){return this.problem=e,!1}giveWay(e,t){let n=e;for(let r of yS){let[i,a]=[this.problem===`trunk`,this.problem===`tail`];if(!i&&!a)return null;let o=(t,n)=>{var r,i,a,o,s,c;return{[t]:[db(t,0,((r=(i=e[t])==null?void 0:i[0])==null?0:r)+n),(a=(o=e[t])==null?void 0:o[1])==null?0:a,(s=(c=e[t])==null?void 0:c[2])==null?0:s]}};if(n=l(l({},n),i?l(l({},o(`trunk1`,-.8*r)),o(`trunk2`,-r)):o(`tail0`,.8*r)),this.fits(n,null,t))return n}return null}feetHold(e){let{poser:t,skeleton:n}=this;for(let r of bS){t.update(r);let i=C1[r.target];for(let a of n.legSlots){let n=i1(a);if(!(t.rig.raised[n]>0)&&!(i&&h1(r.phase-m1(i,t.figure.plan.style,n))>=i.duty)&&t.missing(a)>e)return!1}}return!0}fit(e){var t;if(!e||this.fits(e))return e;let n={},r=this.giveWay(e,1);if(r)return r;for(let t of hS){let r=tb.filter(n=>e[n]&&mS(n)===t);if(r.length===0)continue;let i=t=>l(l({},n),Object.fromEntries(r.map(n=>[n,e[n].map(e=>e*t)]))),[a,o]=[0,1];if(this.fits(i(1),t))a=1;else for(let e=0;e<6;e++){let e=(a+o)/2;this.fits(i(e),t)?a=e:o=e}n=i(a)}return this.fits(n)||(t=this.giveWay(n,1))==null?n:t}between(e,t){if(this.fits(t,null,vS))return t;let n=this.giveWay(t,vS);if(n)return n;let r=tb.filter(n=>e[n]||t[n]),i=n=>Object.fromEntries(r.map(r=>[r,[0,1,2].map(i=>{var a,o,s,c;return((a=(o=e[r])==null?void 0:o[i])==null?0:a)*(1-n)+((s=(c=t[r])==null?void 0:c[i])==null?0:s)*n})])),[a,o]=[0,1];for(let e=0;e<4;e++){let e=(a+o)/2;this.fits(i(e),null,vS)?a=e:o=e}return a>0?i(a):e}},SS=new WeakMap;function CS(e){let{pose:t,weights:n}=e.shaping;if(!t)return{weights:n};let r=SS.get(e);if(r&&r.pose===t&&r.weights===n)return r.result;let i={pose:new xS(e).fit(t),weights:n};return SS.set(e,{pose:t,weights:n,result:i}),i}var wS=Math.PI/180,TS=62*wS,ES=.34,eC=.06,tC=.55,nC=e=>e.slice(3),rC=e=>`step${nC(e)}`,iC=e=>`knee${nC(e)}`,aC=e=>`fin${nC(e)}`,oC=e=>e===`legFrontLeft`?`armLeft`:`armRight`,sC=e=>e===`legFrontLeft`?`elbowLeft`:`elbowRight`;function cC({legs:e,legSlots:t,bones:n},r){return e[r]?t.includes(r)?`leg`:`arm`:n.some(e=>e.name===`${r}.upper`)?`fin`:null}function lC(e,t){return e.map((n,r)=>({bone:n,hinge:null,drives:t.flatMap((t,n)=>{let i=Math.min((r+1)/e.length,(n+1)/3)-Math.max(r/e.length,n/3);return i>1e-6?[{joint:t,share:i*3}]:[]})}))}var uC=class{constructor(e){this.active=!1,this.shift=new V,this.torso=new er,this.steps=[new V,new V,new V,new V],this.knees=new Float32Array(4),this.raised=new Float32Array(4),this.crouch=0,this.movers=[],this.lengths=new Float32Array(4),this.vector=new V;let{bones:t,legSlots:n,legs:r,stance:i,swims:a}=e,o=(e,n,r=1,i=null)=>{let a=(e=>t.findIndex(t=>t.name===e))(e);a>=0&&this.movers.push({bone:a,drives:[{joint:n,share:r}],hinge:i})};o(`spine`,`back`);for(let e of[`neck`,`nape`,`head`])o(e,e);let s=e=>t.flatMap((t,n)=>t.name.startsWith(e)?[n]:[]);this.movers.push(...lC(s(`tail.seg`),[`tail0`,`tail1`,`tail2`]),...lC(s(`nose.seg`),[`trunk0`,`trunk1`,`trunk2`]));for(let[e,t]of[[`Left`,`L`],[`Right`,`R`]])o(`ear${e}.base`,`ear${e}`,.65),o(`ear${e}.tip`,`ear${e}`,.5),o(`wings.arm${t}`,`wing${e}`),o(`wings.hand${t}`,`wingTip${e}`,.65),o(`wings.tip${t}`,`wingTip${e}`,.45);for(let t of p6){let n=cC(e,t),r=t.endsWith(`Left`)?1:-1;n===`fin`&&o(`${t}.upper`,aC(t)),n===`arm`&&(o(`${t}.upper`,oC(t)),o(`${t}.lower`,sC(t),1,new V(Math.cos(T8),r*Math.sin(T8),0)))}this.all=t.map(()=>null),this.turns=t.map(()=>null);for(let{bone:e}of this.movers)this.all[e]=new er;this.legs=n.map(e=>({slot:e,index:i1(e),side:e.endsWith(`Left`)?1:-1,contact:r[e].contact}));for(let{slot:e,index:n}of this.legs){let{upper:i,lower:a,foot:o}=r[e],[s,c,l]=[i,a,o].map(e=>new V(...t[e].rest));this.lengths[n]=s.distanceTo(c)+c.distanceTo(l)}this.length=n.length>0?Math.min(...this.legs.map(({index:e})=>this.lengths[e]))*1.1:e8;let c=new Set(n.map(e=>e.startsWith(`legFront`)));this.stands=!a&&(i===2?n.length>0:c.size===2),this.most=n.length>2?n.length-2:Math.max(0,n.length-1)}metres(e){return this.lengths[i1(e)]/100}set(e){let{turns:t,shift:n,torso:r,steps:i,knees:a,raised:o,vector:s}=this;this.active=e!==void 0&&Object.keys(e).length>0,t.fill(null),n.set(0,0,0),r.identity(),a.fill(0),o.fill(0);for(let e of i)e.set(0,0,0);if(this.crouch=0,!this.active||!e)return;for(let{bone:n,drives:r,hinge:i}of this.movers){s.set(0,0,0);for(let{joint:t,share:n}of r){let r=e[t];r&&(s.x+=r[0]*n*wS,s.y+=r[1]*n*wS,s.z+=r[2]*n*wS)}let a=s.length();if(a<1e-6)continue;let o=t[n]=this.all[n];i?o.setFromAxisAngle(i,-s.x):o.setFromAxisAngle(s.divideScalar(a),r.length>1||r[0].share!==1?Math.min(TS,a):a)}let{torso:c,body:l}=e;if(c){s.set(this.stands?c[0]:0,c[1],this.stands?c[2]:0).multiplyScalar(wS);let e=s.length();e>1e-6&&r.setFromAxisAngle(s.divideScalar(e),e)}this.placeFeet(e),this.stands&&l&&(n.x+=l[0]/100*this.length,n.y+=l[1]/100*this.length,n.z+=l[2]/100*this.length),this.crouch=Math.min(1,Math.max(0,-n.y)/.2+(c?Math.abs(c[0])/20:0)+(e.back?Math.abs(e.back[0])/14:0))}placeFeet(e){let{legs:t,steps:n,knees:r,raised:i,lengths:a,shift:o}=this,s=0;for(let{slot:o,index:c,side:l,contact:u}of t){let t=e[rC(o)],d=e[iC(o)];if(d&&(r[c]=d[0]*wS),!t)continue;let f=a[c]/100;n[c].set(t[0]*f,t[1]*f,t[2]*f),n[c].x=l*Math.max(eC,l*(u[0]+n[c].x))-u[0],t[1]<=0||(i[c]=1,s++)}for(;s>this.most;){let e=-1;for(let{index:r}of t)i[r]>0&&(e<0||n[r].y<n[e].y)&&(e=r);i[e]=0,n[e].y=0,s--}for(let e of t){if(e.index>1)continue;let r=t.find(({index:t})=>t===e.index+2);if(!r||!n[e.index].lengthSq()&&!n[r.index].lengthSq())continue;let i=e.contact[2]-r.contact[2],a=Math.min(ES,i)-(i+n[e.index].z-n[r.index].z);if(a<=0)continue;let[o,s]=[Math.abs(n[e.index].z),Math.abs(n[r.index].z)],c=o/Math.max(1e-6,o+s);n[e.index].z+=a*c,n[r.index].z-=a*(1-c)}let[c,l,u,d,f]=[0,0,0,0,0];for(let{index:e,contact:r}of t)d+=r[0]/t.length,f+=r[2]/t.length,i[e]>0||(c+=r[0]+n[e].x,l+=r[2]+n[e].z,u++);u!==0&&this.stands&&(o.x=(c/u-d)*tC,o.z=(l/u-f)*tC)}};function dC({stride:e,legSlots:t},n){var r,i,a,o,s,c,l,u;if(!n)return e;let[d,f]=[0,0];for(let e of t)d=Math.max(d,Math.abs((r=(i=n[rC(e)])==null?void 0:i[2])==null?0:r));return f=Math.max(0,-((a=(o=n.body)==null?void 0:o[1])==null?0:a))+Math.abs((s=(c=n.body)==null?void 0:c[2])==null?0:s)*.7+Math.abs((l=(u=n.torso)==null?void 0:u[0])==null?0:l)*.4,e*Math.max(.45,1-.011*d-.004*f)}var fC={knee:[.18,.82],ankle:[.15,.7]};function pC(e,t,n,r,i,a,o,s,c,[l,u],d){let f=mC(a[1]-o[1],a[2]-o[2]),p=mC(s[1]-o[1],s[2]-o[2]),m=hC(f,p,c),h=m>Math.PI*1.05?d*.3:d;return{index:e,slot:t,kind:n,upper:r,lower:i,pivot:o,up:f,down:p,turn:c,angle:m,from:fC[n][0],to:fC[n][1],radius:l,radiusAbove:u,length:Math.hypot(a[1]-o[1],a[2]-o[2]),softness:h}}function mC(e,t){let n=Math.hypot(e,t)||1;return[e/n,t/n]}function hC(e,t,n){let r=Math.atan2(e[0]*t[1]-e[1]*t[0],e[0]*t[0]+e[1]*t[1])*n;return r<0?r+Math.PI*2:r}function gC({selection:e,frames:t,legSlots:n}){return n.flatMap(n=>{var r;let i=t[n],a=_b[e[n]].parts[n];return((r=a.muscles)==null?[]:r).map(e=>{var t;return{slot:n,role:e.role,from:S8(i,e.from),to:S8(i,e.to),height:w8(i,e.height),reach:w8(i,e.reach),tone:(t=a.tone)==null?0:t}})})}var _C=[0,-1,0];function vC([e,t,n],r){let i=r*(T8-v8);return[e*Math.cos(i)-t*Math.sin(i),t*Math.cos(i)+e*Math.sin(i),n]}function yC([e,t,n],{jaw:r}){var i;let a=(i=r==null?void 0:r.angle)==null?0:i;return[e,t*Math.cos(a)-n*Math.sin(a),n*Math.cos(a)+t*Math.sin(a)]}var bC=24,xC=bC+2,SC=xC+10,CC=Math.ceil((SC+1)/4),wC=.07,TC=1/120,EC={rise:.32,roll:.45},ew=class{constructor(e,t){this.frequency=e,this.damping=t,this.value=0,this.speed=0,this.pace=1}step(e){let t=this.frequency*this.pace*Math.PI*2;this.speed-=e,this.speed-=(t*t*this.value+2*this.damping*t*this.speed)*TC,this.value+=this.speed*TC}reset(){this.value=this.speed=0}},tw={frequency:1.15,damping:.28},nw={frequency:.4,damping:.8},rw={gain:.13,most:1.15},iw=1.7,aw=S1(`fall`),ow=S1(`fly`),sw=class{constructor(e){this.fastest=e,this.last=NaN,this.slope=0,this.speed=0}moveTo(e,t){let n=Number.isNaN(this.last)||!(t>0)?0:(e-this.last)/t;this.slope=this.fastest*Math.tanh(n/this.fastest),this.last=e}kick(){let e=(this.slope-this.speed)*.25;return this.speed+=e,e}reset(e){this.last=e,this.slope=this.speed=0}};function cw(e,t){if(e>=t)return 0;let n=e/t;return o0(Math.max(0,Math.min(1,Math.min(n,1-n)*6)))}var lw=class{constructor(e){this.data=new Float32Array(CC*16),this.ears=[0,0],this.heft={belly:0,loose:0},this.springs={bellyY:new ew(1.9,.2),bellyX:new ew(1.6,.2),looseY:new ew(2.4,.22),looseX:new ew(2.1,.22),earLeft:new ew(2.2,.25),earRight:new ew(2.2,.25)},this.wind=new V,this.step=new V,this.calm=new V,this.turned=new er,this.hairLeft=0,this.ground=NaN,this.time=NaN,this.left=0,this.height=new sw(EC.rise),this.side=new sw(EC.roll),this.between=new er,this.down=[0,0],this.joints=function(e){return e.legSlots.flatMap(t=>{var n;let r=p6.indexOf(t)*2,{upper:i,lower:a,foot:o,contact:s}=e.legs[t],c=t=>e.bones[t].rest,l=(n=_b[e.selection[t]].parts[t].softness)==null?.5:n,u=(t,n)=>{let r=e.shapes.find(e=>e.bone===t&&e.kind===`capsule`);return r?r.radii[n]:.1*e8},d=c(i)[2]+(c(o)[2]-c(i)[2])*(c(a)[1]-c(i)[1])/(c(o)[1]-c(i)[1]),f=c(a)[2]>=d?-1:1;return[pC(r,t,`knee`,i,a,c(i),c(a),c(o),f,[u(i,1),u(i,0)],l),pC(r+1,t,`ankle`,a,o,c(a),c(o),[s[0],s[1],s[2]+.04],-1,[u(a,1),u(a,0)],l*.6)]})}(e),this.muscles=gC(e),this.looseness=.6+this.joints.reduce((e,{softness:t})=>e+t,0)/Math.max(1,this.joints.length),this.chest=e.bones.findIndex(e=>e.name===`chest`),this.setWeights(e.shaping.weights),this.hair=function(e){let{bones:t,legs:n,legSlots:r,jaw:i}=e,a=e=>t.findIndex(t=>t.name===e),o=t.reduce((e,t,n)=>t.name.startsWith(`tail.`)?n:e,-1);return[{bone:a(`head`),down:_C},{bone:a(`nape`),down:_C},i&&{bone:i.bone,down:yC(_C,e)},{bone:a(`spine`),down:_C},{bone:a(`pelvis`),down:_C},{bone:o<0?a(`pelvis`):o,down:_C},...p6.map(e=>n[e]?{bone:n[e].lower,down:r.includes(e)?_C:vC(_C,e.endsWith(`Left`)?1:-1)}:null)]}(e).flatMap((e,t)=>e?[l(l({},e),{},{index:t,pull:new V,speed:new V,last:new V})]:[])}setWeights(e){var t,n,r;let{heft:i,springs:a}=this;i.belly=((t=e==null?void 0:e.belly)==null?0:t)/4,i.loose=(((n=e==null?void 0:e.chest)==null?0:n)+((r=e==null?void 0:e.rump)==null?0:r))/8,a.bellyY.pace=a.bellyX.pace=2**(-.7*i.belly),a.looseY.pace=a.looseX.pace=2**(-.6*i.loose)}update(e,t){let n=t.time-this.time,r=!(n>=0&&n<.5);this.time=t.time,this.updateJoints(e),this.updateMuscles(e,t,r?1:1-Math.exp(-n/wC)),this.updateSprings(e,r?NaN:n),this.updateHair(e,t,r?NaN:n)}updateHair(e,t,n){let{wind:r,step:i,turned:a,calm:o}=this,s=e.terrain.medium===`under`,c=Number.isNaN(n),l=c||n===0?d0(t.mix,e.stride):(t.ground-this.ground)/n;this.ground=t.ground;let u=Math.min(rw.most,Math.max(0,l)*rw.gain)*(t.calm?.6:1);r.set(0,-1+1.9*t.mix[aw],-u-.35*t.mix[ow]);let{frequency:d,damping:f}=s?nw:tw,p=d*Math.PI*2;c||(this.hairLeft+=n);let m=c?0:Math.floor((this.hairLeft+1e-6)/TC);this.hairLeft-=m*TC,c&&(this.hairLeft=0);for(let{index:t,bone:n,down:l,pull:d,speed:h,last:g}of this.hair){let _=e.worldPosition[n],v=o.copy(r);if(s&&v.set(l[0],l[1],l[2]).applyQuaternion(e.worldRotation[n]).multiplyScalar(.7).add(i.set(0,.3,-.35-.9*u)),c)d.copy(v),h.set(0,0,0);else if(m>0){i.copy(_).sub(g).divideScalar(-.45*m);let e=i.length();e>.035&&i.multiplyScalar(.035/e);for(let e=0;e<m;e++)d.add(i),h.addScaledVector(d,-p*p*TC).addScaledVector(v,p*p*TC).multiplyScalar(1-2*f*p*TC),d.addScaledVector(h,TC)}(c||m>0)&&g.copy(_),i.copy(d),i.z-=.1*Math.max(0,.6-i.length());let y=i.length(),b=i.multiplyScalar(Math.min(1.25,Math.max(.8,y))/Math.max(y,.001)).applyQuaternion(a.copy(e.worldRotation[n]).invert()),[x,S,C]=[b.x-l[0],b.y-l[1],b.z-l[2]],w=Math.hypot(x,S,C),T=w>1e-6?iw*Math.tanh(w/iw)/w:0,E=(xC+t)*4;this.data[E]=x*T,this.data[E+1]=S*T,this.data[E+2]=C*T}this.data[SC*4]=t.time*(s?.9:1.7),this.data[SC*4+1]=(s?.3:.02+.06*u)*(t.calm?.5:1)}flexion(e){return this.data[e*8+3]}tensionOf(e){return this.data[64+e]}updateJoints(e){this.joints.forEach(t=>{let n=t.index,r=this.between.copy(e.worldRotation[t.upper]).invert().multiply(e.worldRotation[t.lower]),[i,a]=t.down,{x:o,y:s,z:c,w:l}=r,u=this.down;u[0]=(1-2*(o*o+c*c))*i+2*(s*c-l*o)*a,u[1]=2*(s*c+l*o)*i+(1-2*(o*o+s*s))*a;let d=hC(t.up,u,t.turn),f=e.worldPosition[t.lower],p=e.worldRotation[t.lower];this.data.set([f.x,f.y,f.z,t.angle-d],n*8),this.data.set([1-2*(p.y*p.y+p.z*p.z),2*(p.x*p.y+p.w*p.z),2*(p.x*p.z-p.w*p.y),0],n*8+4)})}updateMuscles({figure:e},t,n){let r=t.still?0:e.effort,i=e.gait.share*(1-e.air);this.muscles.forEach((t,a)=>{let o=this.flexion(p6.indexOf(t.slot)*2),s=function(e,t,n,r){let i=Math.min(1,Math.max(-.3,t/.8)),a=e===`flexor`?1.35*i-.3*n*r:e===`extensor`?.55*n*r-1.2*i:(1.25*n-.45)*r;return Math.min(1,Math.max(-1,a))}(t.role,o,i*cw(e.steps[i1(t.slot)],e.gait.duty),r),c=s>0?t.tone+(1-t.tone)*s:t.tone*(1+s)+s,l=64+a;this.data[l]+=(c-this.data[l])*n})}updateSprings(e,t){let{springs:n,height:r,side:i,looseness:a,heft:o}=this,[s,c]=[1+.8*o.belly,1+.7*o.loose],l=e.worldRotation[this.chest],u=2*(l.x*l.y+l.w*l.z);if(Number.isNaN(t)){for(let e of Object.values(n))e.reset();r.reset(e.rootOffset),i.reset(u),this.left=0}else for(r.moveTo(e.rootOffset,t),i.moveTo(u,t),this.left+=t;this.left>=.008332333333333334;){this.left-=TC;let e=r.kick()*a,t=i.kick()*a;n.bellyY.step(11*e*s),n.bellyX.step(-11*t*s),n.looseY.step(13*e*c),n.looseX.step(-14*t*c),n.earLeft.step(34*e-12*t),n.earRight.step(34*e+12*t)}let d=(e,t)=>t*Math.tanh(e/t),f=bC*4;this.data[f]=d(n.bellyX.value,.115),this.data[f+1]=d(n.bellyY.value,.115)-(o.belly>0?.075:.03)*o.belly,this.data[f+4]=d(n.looseX.value,.09),this.data[f+5]=d(n.looseY.value,.09)-.03*o.loose,this.ears[0]=d(n.earLeft.value,.32),this.ears[1]=d(n.earRight.value,.32)}},{min:uw,max:dw,abs:fw,asin:pw,sqrt:mw}=Math,hw=1/120,gw=.12,_w=1.5,vw={side:.2,front:.12},yw=.06,bw={neck:1.3,tail:1.5,nose:1.1,ear:.95,wing:.95,arm:.5,fin:.8};function xw(e){return e.reduce((e,t)=>{if(t.kind!==`capsule`)return e+4/3*Math.PI*t.radii[0]*t.radii[1]*t.radii[2];let n=Math.hypot(t.to[0]-t.from[0],t.to[1]-t.from[1],t.to[2]-t.from[2]),r=(t.radii[0]+t.radii[1])/2;return e+Math.PI*r*r*(n+r)},.02)}var Sw=class{constructor(e){this.skeleton=e,this.active=!1,this.tempo=1,this.waves={},this.whip={},this.lifts=new Float32Array([1,1,1,1]),this.calm=!1,this.measuring=!1,this.chains=[],this.legs=new Float32Array(4),this.lean={side:0,front:0,sink:0},this.time=NaN,this.left=0,this.steps=0,this.still=!0,this.direction=new V,this.axis=new V,this.goal=new V,this.kick=new V,this.turn=new er,this.links=e.bones.map(()=>null);let t=e.legSlots.length;this.bearing={stands:t>0&&!e.swims,legs:Math.min(1,e.stride)},this.set(void 0)}set(e){let{skeleton:t,links:n,waves:r,whip:i,lifts:a,legs:o,lean:s}=this;this.active=e!==void 0&&Object.values(e).some(e=>e),n.fill(null),a.fill(1),o.fill(0);let c=this.chains;this.chains=[],s.side=s.front=s.sink=0,this.tempo=1;for(let e of[`tail`,`nose`,`earLeft`,`earRight`,`wings`])r[e]=1,i[e]=0;if(!this.active||!e)return;let u=t=>{var n;return((n=e[t])==null?0:n)/4},{bones:d,shapes:f}=t,p=(e,r,i,a)=>{let o=d.flatMap((e,t)=>a(e.name)?[t]:[]);if(r===0||o.length===0)return;let s=Math.max(-1,Math.min(1,r)),u=c.find(e=>e.first===o[0]),p=u?l(l({},u),{},{heft:s}):{slot:e,heft:s,first:o[0],pull:new V,speed:new V,last:new V};u||Cw(p,p.pull),this.chains.push(p);for(let r of o){let a=new V(...pS(t,r)).sub(this.goal.set(...d[r].rest)),s=a.length();if(s<1e-4)continue;let c=f.filter(e=>e.bone===r),l=e===`head`?d[r].name===`head`?.3:.12:c.length>0?Math.min(.3,...c.map(e=>Math.max(...e.radii))):.05;n[r]={chain:p,first:r===o[0],direction:a.divideScalar(s),length:s,thick:l,give:i/o.length}}};p(`head`,u(`head`)+.35*u(`nose`)+.15*(u(`earLeft`)+u(`earRight`)),bw.neck,e=>e===`neck`||e===`nape`||e===`head`),p(`tail`,u(`tail`),bw.tail,e=>e.startsWith(`tail.`)),p(`nose`,u(`nose`),bw.nose,e=>e.startsWith(`nose.seg`)),p(`earLeft`,u(`earLeft`),bw.ear,e=>e.startsWith(`earLeft.`)),p(`earRight`,u(`earRight`),bw.ear,e=>e.startsWith(`earRight.`));for(let e of[`L`,`R`])p(`wings`,u(`wings`),bw.wing,t=>t.startsWith(`wings.`)&&t.endsWith(e));for(let e of p6){let n=cC(t,e);(n===`arm`||n===`fin`)&&p(e,u(e)+.6*u(_6(e)),bw[n],t=>t===`${e}.upper`||t===`${e}.lower`)}for(let e of[`tail`,`nose`,`earLeft`,`earRight`,`wings`]){let t=u(e);r[e]=t>0?1-.5*t:1-.9*t,i[e]=dw(0,-t)}let m=0;for(let[e,n]of p6.entries()){if(!t.legSlots.includes(n))continue;let r=o[e]=Math.max(-1,Math.min(1,u(n)+.7*u(_6(n))));a[e]=r>0?1-.55*r:1-.75*r,m+=r/t.legSlots.length}let[h,g,_,v,y]=[0,0,0,0,0],b=new Map;for(let e of f){var x;let t=e.part===`mouth`||e.part===`horns`||e.part===`eyes`?`head`:e.part;b.set(t,[...(x=b.get(t))==null?[]:x,e])}t.frames.wings&&b.set(`wings`,[]);for(let[t,n]of b){var S;let r=t===`wings`?.06:xw(n),i=r*(2**(((S=e[t])==null?0:S)/2)-1),a=n.map(e=>e.kind===`capsule`?[(e.from[0]+e.to[0])/2,(e.from[2]+e.to[2])/2]:[e.center[0],e.center[2]]),[o,s]=[0,1].map(e=>a.reduce((t,n)=>t+n[e],0)/dw(1,a.length));h+=r,y+=r*s,v+=i,g+=i*o,_+=i*s}let C=h+v,w=(y+_)/C-y/h;s.side=vw.side*Math.tanh(5*g/C/vw.side),s.front=this.bearing.stands?vw.front*Math.tanh(.32*w/vw.front):0,s.sink=this.bearing.stands?.13*this.bearing.legs*Math.tanh(dw(0,v/h)*.8):0,this.tempo=2**(-.6*m-.12*Math.tanh(v/h))}influence(e,t){this.measuring||this.advance(t),this.active&&this.lead(e)}advance(e){let t=e-this.time;this.time=e,this.still=this.calm||!(t>=0&&t<.5),this.left=this.still?0:this.left+t,this.steps=Math.floor((this.left+1e-6)/hw),this.left-=this.steps*hw}lead(e){let{lean:t,legs:n}=this,r=1-.75*uw(1,e.touch);e.roll-=t.side*r,e.pitch+=t.front*(1-e.air),e.lift-=t.sink*(1-e.air);let{gait:i,steps:a}=e,o=i.share*(1-e.air);if(!(o<=0))for(let t=0;t<4;t++){let r=n[t];if(r===0)continue;let s=cw(a[t],i.duty);r>0?(e.bounce-=o*.06*r*s*this.bearing.legs,e.roll-=o*.05*r*s*(t%2?-1:1)):e.bounce-=o*.018*r*(1-s)}}bend(e,t,n,r,i,a){let o=this.links[e];if(!o)return;let{chain:s,give:c,length:l,thick:u}=o;o.first&&!this.measuring&&this.swing(s,i);let{direction:d,axis:f}=this,p=this.measuring?Cw(s,this.goal):s.pull;d.copy(o.direction).applyQuaternion(n),f.crossVectors(d,p);let m=f.length();if(m<1e-5)return;let h=c*Math.tanh(m);if(p.y<0&&a>-1/0){let e=pw(dw(-1,uw(1,(a+yw+u-i.y)/l))),t=pw(dw(-1,uw(1,d.y)));h=uw(h,dw(0,t-e))}h!==0&&(n.premultiply(this.turn.setFromAxisAngle(f.divideScalar(m),h)),r.copy(t).invert().multiply(n))}swing(e,t){let{goal:n,kick:r,still:i,steps:a}=this,{pull:o,speed:s,last:c,heft:l}=e;if(Cw(e,n),i){o.copy(n),s.set(0,0,0),c.copy(t);return}if(a===0)return;let u=(l>0?1.25-.6*l:2-1.4*l)*Math.PI*2,d=l>0?.2:.16,f=(l>0?2.7:1.8)*mw(fw(l));r.copy(t).sub(c).multiplyScalar(-f/a);let p=r.length();p>gw&&r.multiplyScalar(gw/p),c.copy(t);for(let e=0;e<a;e++)o.add(r),s.addScaledVector(o,-u*u*hw).addScaledVector(n,u*u*hw).multiplyScalar(1-2*d*u*hw),o.addScaledVector(s,hw);let m=o.distanceTo(n);m>_w&&o.sub(n).multiplyScalar(_w/m).add(n)}};function Cw({heft:e},t){return t.set(0,e>0?-1.15*e:-.4*e,0)}var ww={pant:{seconds:3.4,open:15,curl:0},lick:{seconds:1.7,open:13,curl:62},flick:{seconds:1.1,open:7,curl:0},shoot:{seconds:.6,open:17,curl:8},curl:{seconds:2.8,open:11,curl:75}},Tw=19;function Ew(e,{habit:t,every:n},{angle:r,pant:i,pants:a},o,s){let{seconds:c,open:l,curl:u}=ww[t],d=(e+.55*n)%n/c,f=t===`shoot`?.3:t===`flick`?.2:.3,p=d<1?o0(Math.min(1,d/f,(1-d)/f)):0,m=t===`pant`,h=m&&a?0:p;s.out=Math.max(h,m?i:0,.8*o),s.open=Math.max(h*(l+(m?3*Math.sin(e*11):0)),o*Math.max(0,Tw-r)),s.hang=Math.max(m?s.out:0,.7*o*(1-h));let g=t===`flick`?26*Math.sin(e*30)*s.out:0;return s.curl=u*h*o0(Math.min(1,Math.max(0,1.6*d-.3)))+g,s}var eT=new V(1,0,0),tT=new V(0,1,0),nT=new V(0,0,1),rT=Math.PI/180,iT=.2,aT=10,oT=3.5,sT=122*rT,cT={front:.4,back:.4,side:.3,give:1},lT=.24,uT=.55,dT={y:0,across:0,along:0},fT={y:0,across:0,along:0},pT=s0(`stand`),mT={from:0,to:0,share:-1};function hT(e,{frequency:t,amplitude:n,open:r=0}){let i=o0(Math.min(1,Math.max(0,1.6+2.2*Math.sin(e*.62+.9)))),a=Math.sin(e*t*Math.PI*2),o=r>=aT?i*(.88+.12*a):0;return{angle:i*Math.max(0,r+n*a)-oT*(1-i),pant:o,pants:r>=aT}}var gT=class{constructor(e,t=fx,n=CS(e)){this.skeleton=e,this.terrain=t,this.rootOffset=0,this.stand={height:0,lean:0},this.carry=new V,this.ease=1,this.rootAt=new V,this.rootTurn=new er,this.bodyTurn=new er,this.moving=new er,this.showTongue=!1,this.shown=0,this.shownAt=NaN,this.tongueMove={out:0,open:0,hang:0,curl:0},this.tongueOffset=new V,this.footWorld=new er,this.upperWorld=new er,this.lowerWorld=new er,this.target=new V,this.sideways=new V,this.knee=new V,this.shin=new V,this.parentTurn=new er,this.footAir=new er,this.turnA=new er,this.heart=new V,this.hull=[],this.legAt=new Map,this.legBones=new Set;let{bones:r,legs:i}=e,a=r.map(e=>new V(...e.rest));this.local=r.map(()=>new er),this.slide=new Float32Array(r.length),this.push=new Float32Array(r.length),this.tongueBones=r.flatMap((e,t)=>e.name.startsWith(`tongue.`)?[t]:[]),this.worldRotation=r.map(()=>new er),this.worldPosition=a.map(e=>e.clone()),this.offsets=r.map((e,t)=>e.parent<0?a[t].clone():a[t].clone().sub(a[e.parent])),this.figure=new dS(e),this.drivers=r.map(e=>this.driverFor(e.name));for(let t of e.legSlots){let{upper:n,lower:r,foot:o,contact:s}=i[t],c=a[r].clone().sub(a[n]),l=a[o].clone().sub(a[r]),u=a[o].clone().sub(a[n]),d=a[n].z+u.z*(a[r].y-a[n].y)/u.y;this.legAt.set(n,{slot:t,upper:n,lower:r,foot:o,index:i1(t),side:t.endsWith(`Left`)?1:-1,contact:new V(...s),natural:new V(...s),ankle:a[o].clone().sub(new V(...s)),restLength:u.length(),hipZ:a[n].z,restDir:u.clone().normalize(),upperLength:c.length(),lowerLength:l.length(),shortest:Math.sqrt(c.lengthSq()+l.lengthSq()+2*c.length()*l.length()*Math.cos((92+28*this.figure.plan.agility)*rT)),upperDir:c.normalize(),lowerDir:l.normalize(),bend:Math.sign(a[r].z-d)||1,amplitude:this.motionOf(t).amplitude*rT,sole:c5(e,o,s,a[o].y),step:{z:0,lift:0},rest:{y:0,across:0,along:0}});for(let e of[n,r,o])this.legBones.add(e)}this.heart.set(0,(e.belly[0]+e.chest[0])/2-a[0].y,(e.belly[1]+a[1].z+e.chest[1])/3-a[0].z),this.collectHull(a),this.rig=new uC(e),this.heft=new Sw(e),this.stride=e.stride,this.rootAt.copy(this.offsets[0]),(n!=null&&n.pose||n!=null&&n.weights)&&this.setPosture(n)}setPosture({pose:e,weights:t},n=!0){let{rig:r,heft:i,skeleton:a}=this;r.set(e),i.set(t),this.stride=dC(a,e);for(let e of this.legAt.values())e.contact.copy(e.natural).add(r.steps[e.index]),e.hipZ=a.bones[e.upper].rest[2];if(r.active){for(let e=0;e<a.bones.length;e++)this.placeStill(e);for(let e of this.legAt.values())e.hipZ=this.hipOf(e,a.bones[e.upper].parent,this.knee).z}if(!n||(this.rootAt.copy(this.offsets[0]),this.rootTurn.identity(),!r.active&&!i.active))return;let{tongueMove:o,shown:s,shownAt:c}=this,{out:l,open:u,hang:d,curl:f}=o;i.measuring=!0,this.update(pT),i.measuring=!1,this.rootAt.copy(this.worldPosition[0]),this.rootTurn.copy(this.worldRotation[0]),Object.assign(o,{out:l,open:u,hang:d,curl:f}),this.shown=s,this.shownAt=c}placeStill(e){let{rig:t,worldPosition:n,worldRotation:r,offsets:i}=this,{parent:a}=this.skeleton.bones[e];if(a<0){n[e].copy(i[e]).add(t.shift),r[e].copy(t.torso);return}n[e].copy(i[e]).applyQuaternion(r[a]).add(n[a]),r[e].copy(r[a]);let o=t.turns[e];o&&r[e].multiply(o)}collectHull(e){let{shapes:t,details:n}=this.skeleton,r=(t,n,r,i=new er)=>{this.legBones.has(t)||this.hull.push({bone:t,at:n.sub(e[t]),radii:r,turn:i})};for(let e of t)e.part===`nose`||e.part===`tail`&&!this.skeleton.swims||(e.kind===`capsule`?[e.from,e.to].forEach((t,n)=>r(e.bone,new V(...t),new V().setScalar(e.radii[n]))):r(e.bone,new V(...e.center),new V(...e.radii),new er().setFromAxisAngle(eT,-e.pitch).multiply(this.turnA.setFromAxisAngle(tT,e.yaw))));for(let e of n){let{detail:t,slot:n}=e;if(t.kind!==`tube`||n===`wings`||n===`tail`||n===`nose`)continue;let i=this.skeleton.bones.findIndex(e=>e.name===E8(n,t.bone));i>=0&&r(i,new V(...tx(e,t.points[t.points.length-1])),new V().setScalar(.02))}}update(e){let{figure:t,stand:n,rig:r,heft:i}=this;t.compose(e,this.terrain.medium),i.influence(t,e.time),this.moveTongue(e.time);let a=.5+.5*Math.sin(e.time*1.5);this.standOn(e),this.rootOffset=n.height+t.lift+t.bounce-.012*a;let{bones:o}=this.skeleton,s=this.worldRotation[0].setFromAxisAngle(eT,-n.lean);t.yaw!==0&&s.multiply(this.turnA.setFromAxisAngle(tT,t.yaw)),s.multiply(this.turnA.setFromAxisAngle(eT,t.pitch)).multiply(this.turnA.setFromAxisAngle(nT,t.roll));let c=1-.95*Math.min(.5,Math.max(0,t.effort-1)),l=(1-t.air)*c;this.moving.copy(s),r.active&&s.multiply(this.bodyTurn.identity().slerp(r.torso,c*(1-.5*t.air))),this.local[0].copy(s),this.worldPosition[0].copy(this.offsets[0]),this.worldPosition[0].x+=t.shift,r.active&&(this.rootOffset+=r.shift.y*l,this.worldPosition[0].x+=r.shift.x*l,this.worldPosition[0].z+=r.shift.z*l),this.worldPosition[0].y+=this.rootOffset;let u=this.terrain.medium===`surface`?-1/0:t.air>0?this.floor:n.height;for(let n=1;n<o.length;n++){var d,f;if(this.legBones.has(n))continue;let a=o[n].parent;this.local[n].identity(),(d=(f=this.drivers)[n])==null||d.call(f,e,t,this.local[n]);let s=r.turns[n];s&&this.local[n].premultiply(s);let c=this.offsets[n];if(this.tongueBones.includes(n)){var p,m;let e=this.skeleton.tongue.reach*this.tongueMove.out/this.tongueBones.length,t=(p=(m=this.skeleton.jaw)==null?void 0:m.angle)==null?0:p;this.push[n]=e*Math.cos(t),this.slide[n]=-e*Math.sin(t),c=this.tongueOffset.copy(c),c.z+=this.push[n],c.y+=this.slide[n]}this.worldPosition[n].copy(c).applyQuaternion(this.worldRotation[a]).add(this.worldPosition[a]),this.worldRotation[n].multiplyQuaternions(this.worldRotation[a],this.local[n]),i.active&&i.bend(n,this.worldRotation[a],this.worldRotation[n],this.local[n],this.worldPosition[n],u)}this.carry.copy(this.heart).applyQuaternion(this.turnA.setFromAxisAngle(eT,n.lean).multiply(this.moving)).sub(this.heart),this.carry.x+=t.shift,this.carry.y+=t.lift+this.keepAboveGround(),t.air<1&&this.keepReachable(c);for(let e of this.legAt.values())this.solveLeg(e,o[e.upper].parent)}moveTongue(e){let{tongue:t}=this.skeleton;if(!t)return;let n=e-this.shownAt;this.shownAt=e;let r=+!!this.showTongue;this.shown+=(r-this.shown)*(n>=0&&n<.5?1-Math.exp(-n*6):1),Ew(e,t.def,hT(e,this.motionOf(`mouth`)),this.shown,this.tongueMove)}moveBody(e,t=0){this.rootOffset+=e;for(let n=0;n<this.worldPosition.length;n++)this.legBones.has(n)||(this.worldPosition[n].y+=e,this.worldPosition[n].z+=t)}keepReachable(e){let t=1-this.figure.air,[n,r]=[0,0];for(let t of this.legAt.values()){let i=1/(t.upperLength+t.lowerLength)**4,a=this.skeleton.bones[t.upper].rest[2];n+=i*(this.hipOf(t,this.skeleton.bones[t.upper].parent,this.knee).z-(t.hipZ===a?a:a+(t.hipZ-a)*e)),r+=i}r>0&&this.moveBody(0,-n/r*t);let i=0,a=0;for(let e of this.legAt.values()){let t=this.skeleton.bones[e.upper].parent,n=this.hipOf(e,t,this.knee).sub(this.groundTarget(e,this.shin)),r=(e.upperLength+e.lowerLength)*.98,o=Math.sqrt(Math.max(0,r*r-n.x*n.x-n.z*n.z)),s=(1-e.step.lift)**2;i=Math.max(i,(n.y-lT*.88-o)*s);let c=Math.sqrt(Math.max(0,(e.shortest*1.01)**2-n.x*n.x-n.z*n.z));this.rig.raised[e.index]===0&&(a=Math.max(a,(c-n.y-lT*.88)*s))}(i>0||a>0)&&this.moveBody((a-i)*t)}groundTarget({rest:e,ankle:t,contact:n,step:r,index:i,side:a},o){let{footWorld:s}=this;e.across===0&&e.along===0?s.identity():s.setFromUnitVectors(tT,o.set(-e.across,1,-e.along).normalize());let{knees:c,raised:l}=this.rig;return c[i]!==0&&s.multiply(this.turnA.setFromAxisAngle(tT,.6*a*c[i])),l[i]!==0&&s.multiply(this.turnA.setFromAxisAngle(eT,uT*l[i])),o.copy(t).applyQuaternion(s).add(n),o.x+=this.figure.aside[i],o.y+=e.y,o.z+=r.z,o}get floor(){return this.figure.plan.crawls?this.stand.height:this.terrain.ridge}keepAboveGround(){let{figure:e,terrain:t}=this;if(e.air===0||t.medium===`surface`)return 0;let n=1/0;for(let{bone:e,at:t,radii:r,turn:i}of this.hull){let a=this.footAir.multiplyQuaternions(this.worldRotation[e],i),o=this.knee.copy(t).applyQuaternion(this.worldRotation[e]).y+this.worldPosition[e].y,s=2*(a.x*a.y+a.w*a.z)*r.x,c=(1-2*(a.x*a.x+a.z*a.z))*r.y,l=2*(a.y*a.z-a.w*a.x)*r.z;n=Math.min(n,o-Math.sqrt(s*s+c*c+l*l))}if(e.footing>0){let t=n;for(let e of this.legAt.values()){let n=this.skeleton.bones[e.upper].parent,r=this.airTarget(e,n,this.hipOf(e,n,this.knee),this.shin);t=Math.min(t,r.y-e.ankle.y)}n+=(t-n)*e.footing}let r=this.floor-n,i=e.touch/e.air,a=e.air*(i*r+(1-i)*Math.max(0,r));return a===0?0:(this.moveBody(a),a)}hipOf(e,t,n){return n.copy(this.offsets[e.upper]).applyQuaternion(this.worldRotation[t]).add(this.worldPosition[t])}airTarget({index:e,side:t,restLength:n},r,i,a){let{limbs:o}=this.figure;return a.set(t*o[e*4],-o[e*4+1],o[e*4+2]).multiplyScalar(n),this.rig.active&&a.addScaledVector(this.rig.steps[e],.55),a.applyQuaternion(this.worldRotation[r]).add(i)}contactPoint(e){let{foot:t,contact:n}=this.skeleton.legs[e];return new V(...n).sub(new V(...this.skeleton.bones[t].rest)).applyQuaternion(this.worldRotation[t]).add(this.worldPosition[t])}missing(e){let t=this.legAt.get(this.skeleton.legs[e].upper);return this.groundTarget(t,this.shin).distanceTo(this.worldPosition[t.foot])}settle(e){let{height:t,lean:n}=this.stand;return n!==0&&e.sub(this.offsets[0]).applyAxisAngle(eT,-n).add(this.offsets[0]),e.y+=t,e}attach(e){return e.sub(this.rootAt),(this.rig.active||this.heft.active)&&e.applyQuaternion(this.turnA.copy(this.rootTurn).invert()),e.applyQuaternion(this.worldRotation[0]).add(this.worldPosition[0])}detach(e){return e.sub(this.worldPosition[0]).applyQuaternion(this.turnA.copy(this.worldRotation[0]).invert()).applyQuaternion(this.rootTurn).add(this.rootAt)}standOn(e){let{terrain:t,stand:n,skeleton:r}=this,{stride:i,rig:a}=this,{gait:o,steps:s,aside:c,air:l}=this.figure;for(let t of this.legAt.values())g1(s[t.index],o,t.step),t.step.z=(e.still?e.still.feet[t.slot]:t.step.z)*i,t.step.lift=e.still?0:t.step.lift*o.share,a.raised[t.index]>0&&(t.step.z*=.3,t.step.lift*=.35);if(t.afloat||r.swims){n.height=t.swell*Math.sin(e.time*1.25),n.lean=.35*t.swell*Math.sin(e.time*.9+1);for(let{rest:e,contact:t,step:r}of this.legAt.values())e.y=n.height+Math.sin(n.lean)*(t.z+r.z),e.across=e.along=0;return}if(t.flat){n.height=n.lean=0;return}let u=t.base(e.ground),[d,f,p,m,h,g]=[0,0,0,0,0,0];for(let n of this.legAt.values()){let{contact:r,rest:a,sole:l}=n,_=_1(s[n.index],o,mT),v=r.x+c[n.index],y=e.ground+r.z;if(_.share>=0&&!e.still&&o.share>0){let e=o0(_.share);o5(t,v,y+_.from*i,l,a),o5(t,v,y+_.to*i,l,fT),a.y+=(fT.y-a.y)*e,a.across+=(fT.across-a.across)*e,a.along+=(fT.along-a.along)*e}else o5(t,v,y+n.step.z,l,a);a.y-=u,n.slot.startsWith(`legFront`)?(d+=r.z,f+=a.y,p++):(m+=r.z,h+=a.y,g++)}if(r.stance===2){n.height=g>0?h/g*(1-l)+t.ridge*l:0,n.lean=0;return}let _=n=>o5(t,0,e.ground+n,cT,dT).y-u,v=r.bones[1].rest[2];[d,f]=p>0?[d/p,f/p]:[r.chest[1],_(r.chest[1])],[m,h]=g>0?[m/g,h/g]:[v,_(v)];let y=(f-h)/Math.max(.5,d-m),b=this.figure.plan.crawls?1:1-l;n.lean=Math.atan(y)*b,n.height=(h+y*(this.offsets[0].z-m))*b+t.ridge*(1-b)}solveLeg(e,t){let{figure:n,footWorld:r,upperWorld:i,lowerWorld:a,target:o,sideways:s,knee:c,shin:l,parentTurn:u}=this,{step:d,rest:f,index:p}=e,m=this.hipOf(e,t,this.worldPosition[e.upper]),{air:h,gait:g}=n;if(this.slide[e.upper]=0,h<1){this.groundTarget(e,o);let a=s.set(0,1,0).applyQuaternion(this.worldRotation[t]),l=c.copy(o).sub(m),u=l.dot(a),_=l.lengthSq()-u*u,v=e=>u+Math.sqrt(Math.max(0,e*e-_)),y=lT*(1-Math.max(n.crouch,.85*this.rig.crouch,this.rig.raised[p])),b=Math.max(Math.min(y,Math.max(-.24,v(e.restLength))),Math.min(lT,v(e.shortest*1.005)));this.slide[e.upper]=Math.max(-.24,Math.min(b,v((e.upperLength+e.lowerLength)*.995)))*(1-h),m.addScaledVector(a,this.slide[e.upper]),r.multiply(i.setFromAxisAngle(eT,d.lift*e.amplitude*Math.min(1.3,this.heft.lifts[p]))),o.copy(e.ankle).applyQuaternion(r).add(e.contact),o.x+=n.aside[p],o.z+=d.z,o.y+=f.y+d.lift*((.03+.33*e.amplitude)*Math.min(1,this.stride)+g.rise)*this.heft.lifts[p]}h>0&&(this.airTarget(e,t,m,c),h<1?o.lerp(c,h):o.copy(c),this.terrain.medium!==`surface`&&(o.y=Math.max(o.y,f.y*(1-h)+this.floor*h+e.ankle.y))),u.copy(this.worldRotation[t]).invert();let _=o.sub(m).applyQuaternion(u),v=e.upperLength,y=e.lowerLength,b=Math.max(e.shortest,Math.min(_.length(),(v+y)*.99999)),x=i.setFromUnitVectors(e.restDir,_.normalize()),S=this.rig.knees[p];S!==0&&x.premultiply(this.footAir.setFromAxisAngle(_,-e.side*e.bend*S)),_.copy(e.restDir);let C=(v*v-y*y+b*b)/(2*b),w=Math.sqrt(Math.max(0,v*v-C*C));s.set(0,0,e.bend),s.addScaledVector(_,-s.dot(_)).normalize(),c.copy(_).multiplyScalar(C).addScaledVector(s,w),l.copy(_).multiplyScalar(b).sub(c);let{local:T,worldRotation:E,worldPosition:D}=this;T[e.upper].setFromUnitVectors(e.upperDir,c.normalize()).premultiply(x),a.setFromUnitVectors(e.lowerDir,l.normalize()).premultiply(x),T[e.lower].copy(T[e.upper]).invert().multiply(a),E[e.upper].multiplyQuaternions(E[t],T[e.upper]),E[e.lower].multiplyQuaternions(E[e.upper],T[e.lower]),D[e.lower].copy(this.offsets[e.lower]).applyQuaternion(E[e.upper]).add(m),D[e.foot].copy(this.offsets[e.foot]).applyQuaternion(E[e.lower]).add(D[e.lower]);let O=i.setFromAxisAngle(eT,n.limbs[p*4+3]);h===1?T[e.foot].copy(O):(T[e.foot].copy(E[e.lower]).invert().multiply(r),h>0&&T[e.foot].slerp(O,h)),E[e.foot].multiplyQuaternions(E[e.lower],T[e.foot])}motionOf(e){return _b[this.skeleton.selection[e]].parts[e].motion}driverFor(e){let t=(e,t,n=0)=>Math.sin(e.time*t*Math.PI*2-n),n=new er,r=(e,t,r)=>r===0?e:e.multiply(n.setFromAxisAngle(t,r));switch(e){case`pelvis`:return(e,t,n)=>r(n.setFromAxisAngle(eT,-t.curl),tT,t.wriggle);case`spine`:return(e,t,n)=>r(n.setFromAxisAngle(eT,.3*t.curl),tT,-.2*t.wriggle);case`chest`:return(e,t,n)=>r(n.setFromAxisAngle(eT,.7*t.curl),tT,-.35*t.wriggle);case`neck`:case`nape`:return(e,n,r)=>r.setFromAxisAngle(eT,.4*rT*this.ease*t(e,.24)+.36*n.neck-.3*n.curl*(1-n.touch));case`head`:return(e,n,i)=>r(i.setFromAxisAngle(tT,2.5*(1-.6*Math.min(1,n.effort))*this.ease*t(e,.09)*rT+.3*n.wriggle),eT,.28*n.neck)}let[i,a]=e.split(`.`);if(!a)return;let o=i,{frequency:s,amplitude:c,ears:l}=this.motionOf(o),u=c*rT;if(o.startsWith(`leg`)){var d;if(this.skeleton.legSlots.includes(o))return;let e=o.endsWith(`Left`)?1:-1;if(!this.skeleton.bones.some(e=>e.name===`${o}.foot`))return(t,n,r)=>r.setFromAxisAngle(nT,e*u*n.fins*Math.sin(t.beat*s*Math.PI*2));let t=e>0?0:4,n=new V(Math.cos(T8),e*Math.sin(T8),0);if(a===`upper`){let{prone:n}=this.figure.plan,i=new V(0,Math.sin(n),Math.cos(n));return(n,{arms:a},o)=>{o.setFromAxisAngle(i,e*a[t+3]),r(r(o,eT,a[t]),nT,e*(a[t+1]-T8))}}if(a===`lower`)return(e,{arms:r},i)=>i.setFromAxisAngle(n,-r[t+2]);let i=((d=this.skeleton.frames[_6(o)])==null?void 0:d.wrist)!==void 0;return(e,t,r)=>r.setFromAxisAngle(n,(i?-8:62)*rT)}if(o===`wings`){let e=a.endsWith(`L`)?1:-1,t=a.startsWith(`arm`)?0:a.startsWith(`hand`)?1:2,n=u*[1,1.2,.8][t];return(i,a,o)=>r(o.setFromAxisAngle(tT,t===0?e*a.wingFold:0),nT,e*n*a.wings*this.ease*this.heft.waves.wings*Math.sin(i.beat*s*Math.PI*2-t*.7))}if(o===`tail`||o===`nose`&&a.startsWith(`seg`)){let{shapes:n,bones:i}=this.skeleton,c=i.findIndex(t=>t.name===e),l=n.find(e=>e.bone===c);if((l==null?void 0:l.kind)!==`capsule`)return;let d=new V(...l.to).sub(new V(...l.from)).normalize().cross(eT).normalize(),f=Number(a.slice(3)),p=i.filter(e=>e.name.startsWith(`${o}.seg`)).length,m=1.6*(f+1)/p/2,h=o===`nose`,g=(f+1)/p;return(e,n,i)=>{let a=u*m*this.ease*this.heft.waves[o];i.setFromAxisAngle(d,a*t(e,s,f*.55));let c=this.heft.whip[o];if(c>0&&r(i,d,.5*c*this.ease*g*g*t(e,2.6*Math.max(.5,s),f*1.1)*(.4+.6*Math.min(1.2,n.effort))),h){r(i,eT,a*(.45+.3*Math.min(1,n.effort))*t(e,s*.7,f*.7+1)+n.trunk/p);return}let l=Math.sin(e.phase*Math.PI*2-.9-f*.7);r(r(i,eT,n.tail/p+n.fluke*m*l),tT,n.tailWave*m*l)}}if(o===`nose`)return(e,n,r)=>r.setFromAxisAngle(eT,u*t(e,s)*Math.max(0,t(e,.15)));if(a===`jaw`){var f,p;let e=this.motionOf(`mouth`),t=(f=(p=this.skeleton.jaw)==null?void 0:p.angle)==null?0:f;return(n,r,i)=>i.setFromAxisAngle(eT,(hT(n.time,e).angle+this.tongueMove.open)*rT+r.gape-t)}if(o===`tongue`){let e=Number(a.slice(1)),[t,n]=[[-6,3,30][e]*rT,[0,.4,.6][e]*rT];return(e,r,i)=>i.setFromAxisAngle(eT,t*this.tongueMove.hang-n*this.tongueMove.curl)}if(l&&l!==`still`){let e=o===`earLeft`?1:-1,n=a===`tip`?.8:0,i=a===`tip`?.5:1;return l===`fan`?(c,l,d)=>{let f=c.still?a===`base`?c.still.ears*rT:0:-u*i*this.ease*this.heft.waves[o]*(.5+.5*t(c,s,n))+.45*i*l.earsBack;r(d.setFromAxisAngle(tT,e*f),nT,e*i*.8*l.earFlap)}:(a,c,l)=>{let d=Math.max(0,t(a,.17,e))**2,f=.5*Math.min(1.4,c.effort)*Math.sin(a.phase*Math.PI*4-n);r(l.setFromAxisAngle(nT,e*u*i*this.ease*this.heft.waves[o]*(d*t(a,s*2,n)+f)),eT,-.6*i*c.earsBack)}}if(a.endsWith(`Lid`)){let t=this.skeleton.details.find(({detail:t})=>t.kind===`eye`&&`${o}.${t.lidBone}`===e),n=(t==null?void 0:t.detail.kind)===`eye`?t.detail.yaw*t.frame.side*rT:0,r=new V(Math.cos(n),0,-Math.sin(n));return(e,t,n)=>n.setFromAxisAngle(r,-sT*(1-function(e,t){let n=(e+.4/t)%(1/t);return n<iT?Math.sin(Math.PI*n/iT):0}(e.time,s)))}}};function _T({bones:e},t){let n=e.map(({rest:e},n)=>new U().makeRotationFromQuaternion(t.worldRotation[n]).setPosition(t.worldPosition[n]).multiply(new U().makeTranslation(-e[0],-e[1],-e[2])).elements),r=(e,[t,r,i],a)=>{let o=n[e];return[o[0]*t+o[4]*r+o[8]*i+o[12]*a,o[1]*t+o[5]*r+o[9]*i+o[13]*a,o[2]*t+o[6]*r+o[10]*i+o[14]*a]};return{move:r,blend:({boneIndices:e,boneWeights:t},n,i,a)=>{let o=[0,0,0];for(let s=0;s<4;s++){let c=t[n*4+s];if(c===0)continue;let l=r(e[n*4+s],i,a);for(let e=0;e<3;e++)o[e]+=l[e]*c}return o}}}var vT=.6,yT=.34,bT=.55;function xT(e,t,n,r,i,a){let{fold:o,muscles:s}=e,c=Math.floor(o[t*4]),l=o[t*4]-c,u=i[c*8+3],d=Math.min(1.6,Math.max(yT,1-u*o[t*4+2])),f=(1/Math.sqrt(d)-1)*l,p=e=>{let n=i[64+s[t*4+e]];return n>0?n:n*vT},m=p(0),h=p(2),g=m*s[t*4+1]+h*s[t*4+3],_=[n[0]+r[0]*g,n[1]+r[1]*g,n[2]+r[2]*g],v=[0,1,2].map(n=>r[n]-m*e.muscleSlopeA[t*3+n]-h*e.muscleSlopeB[t*3+n]-f*e.foldSlope[t*3+n]),y=a(_,1);if(l>0){let e=i.subarray(c*8,c*8+3),n=i.subarray(c*8+4,c*8+7),r=[y[0]-e[0],y[1]-e[1],y[2]-e[2]],a=r[0]*n[0]+r[1]*n[1]+r[2]*n[2],s=o[t*4+1],d=Math.sqrt(1-2*s*(1-s)*(1-Math.cos(u))),p=(1-l+l/d)*(1+f*o[t*4+3]),m=1+f*bT*Math.max(0,o[t*4+3]);for(let t=0;t<3;t++){let i=n[t]*a;y[t]=e[t]+(r[t]-i)*p+i*m}}for(let n=0;n<2;n++){let r=e.sway[t*2+n];for(let e=0;e<3;e++)y[e]+=i[(bC+n)*4+e]*r}let b=a(v,0),x=Math.hypot(b[0],b[1],b[2])||1;return{position:y,normal:[b[0]/x,b[1]/x,b[2]/x]}}function ST({hair:e,guard:t},n,r,i){let[a,o,s,c]=e.subarray(n*4,n*4+4);if(a===0)return r;let l=(xC+o)*4,[u,d]=i.subarray(SC*4,SC*4+2),f=[(i[l]+d*Math.sin(u+s))*a,(i[l+1]+d*.6*Math.sin(u*.83+s*1.7))*a,(i[l+2]+d*Math.cos(u*.71+s))*a],p=t.subarray(n*3,n*3+3),m=Math.min(0,f[0]*p[0]+f[1]*p[1]+f[2]*p[2]+c);return[r[0]+f[0]-p[0]*m,r[1]+f[1]-p[1]*m,r[2]+f[2]-p[2]*m]}var CT=[58,48,44],wT=.74,TT=22,ET=.09,eE=s0(`walk`,{time:1,still:{feet:{legFrontLeft:.3,legFrontRight:-.38,legHindLeft:-.3,legHindRight:.38},ears:20}}),tE={trot:{phase:.96},gallop:{phase:.36},race:{phase:.38},jump:{phase:.68},stumble:{phase:1.42},roll:{turn:.9},fall:{phase:.45},fly:{phase:.1,beat:.35},hover:{time:1.6},swim:{phase:.1},dive:{phase:.17}};function nE(e){let t=tE[e];return t?s0(e,l({time:1},t)):eE}function rE(e,{terrain:t,travel:n,motion:r=`stand`},i){let a=new gT(e,t);a.update(l(l({},nE(r)),{},{ground:n}));let{carry:o,figure:s}=a;return l(l({},i),{},{target:i.target.clone().add(o),distance:i.distance*s.room})}function iE(e,t,{terrain:n,travel:r,motion:i=`stand`}={terrain:fx,travel:0}){let{skeleton:a,mesh:o,details:s}=e,c=new gT(a,n),u=l(l({},nE(i)),{},{ground:r});c.update(u);let d=new lw(a);d.update(c,u);let f=o.positions.length/3,p=f+s.bones.length,{positions:m,normals:h}=lE(e,c,d,p),[g,_,v,y]=[-1/0,1/0,-1/0,1/0];for(let e=0;e<p;e++)g=Math.max(g,m[e*3+2]),_=Math.min(_,m[e*3+2]),v=Math.max(v,m[e*3+1]),y=Math.min(y,m[e*3+1]);let b=Math.max(1,Math.round(t/95)),x=(b+2)/t;g+=x,v+=x;let S=Math.ceil((g-_+x)*t),C=Math.ceil((v-y+x)*t),w=new Float32Array(S*C).fill(-1/0),T=new Int32Array(S*C).fill(-1),E=new Float32Array(S*C),D=new Float32Array(S*C),O=o.indices.length/3,k=O+s.indices.length/3,A=(e,t)=>e<O?o.indices[e*3+t]:s.indices[(e-O)*3+t]+f;for(let e=0;e<k;e++){let[n,r,i]=[A(e,0)*3,A(e,1)*3,A(e,2)*3],a=(g-m[n+2])*t,o=(v-m[n+1])*t,s=(g-m[r+2])*t,c=(v-m[r+1])*t,l=(g-m[i+2])*t,u=(v-m[i+1])*t,d=(s-a)*(u-o)-(l-a)*(c-o);if(d===0)continue;let f=Math.min(S-1,Math.floor(Math.max(a,s,l))),p=Math.min(C-1,Math.floor(Math.max(o,c,u)));for(let t=Math.max(0,Math.ceil(Math.min(o,c,u)));t<=p;t++)for(let p=Math.max(0,Math.ceil(Math.min(a,s,l)));p<=f;p++){let f=((p-a)*(u-o)-(l-a)*(t-o))/d,h=((s-a)*(t-o)-(p-a)*(c-o))/d;if(f<0||h<0||f+h>1)continue;let g=m[n]*(1-f-h)+m[r]*f+m[i]*h,_=t*S+p;g<=w[_]||(w[_]=g,T[_]=e,E[_]=f,D[_]=h)}}let j=Uint8Array.from(a.bones,({name:e})=>+!!/Right\./.test(e)),M=new Uint8ClampedArray(S*C*4),N=a.surfaces.length,ee=a.surfaces.map(e=>{let{color:t,under:n=t,pattern:r}=tv(e);return{top:oE(t),under:oE(n),pattern:r&&{kind:r.kind,color:oE(r.color)}}});for(let e=0;e<C;e++)for(let t=0;t<S;t++){let n=e*S+t;if(aE(w,S,C,t,e,b)){M.set(CT,n*4),M[n*4+3]=255;continue}let r=T[n];if(r<0)continue;let[i,c,l]=[A(r,0),A(r,1),A(r,2)],u=E[n],d=D[n],p=1-u-d,m,g,_=1;if(r<O){let e=0,t=-1,n=0,r=0;for(let a=0;a<N;a++){let s=o.surfaceWeights[i*N+a]*p+o.surfaceWeights[c*N+a]*u+o.surfaceWeights[l*N+a]*d;s>t?([n,r]=[e,t],[e,t]=[a,s]):s>r&&([n,r]=[a,s])}let s=ee[e],f=r>.4?ee[n]:s;g=o.boneIndices[i*4];let v=h[i*3+1]*p+h[c*3+1]*u+h[l*3+1]*d;_=v>.62?1.1:v<-.3?.84:1;let y=h[i*3+2]*p+h[c*3+2]*u+h[l*3+2]*d,b=v*Math.cos(a.pitch)-y*Math.sin(a.pitch),x=b<-.12?`under`:`top`;if(m=sE(s[x],f[x]),s.pattern&&(b>-.3||s.under===s.top)){let e=e=>o.positions[i*3+e]*p+o.positions[c*3+e]*u+o.positions[l*3+e]*d;rv(s.pattern.kind,e(0),e(1),e(2))>.5&&(m=s.pattern.color)}}else{let e=(i-f)*3;m=[0,1,2].map(t=>cE(s.colors[e+t]));let t=Math.max(...m,1);s.gloss[e/3]<0&&(m=m.map(e=>e*Math.max(1,Math.round(t/TT))*TT/t)),g=s.bones[i-f]}j[g]&&(_*=wT),M[n*4]=m[0]*_,M[n*4+1]=m[1]*_,M[n*4+2]=m[2]*_,M[n*4+3]=255}return{width:S,height:C,pixels:M,front:g,top:v}}function aE(e,t,n,r,i,a){let o=e[i*t+r];for(let s=-a;s<=a;s+=a)for(let c=-a;c<=a;c+=a){let a=r+c,l=i+s;if(!(a<0||l<0||a>=t||l>=n)&&e[l*t+a]-o>ET)return!0}return!1}var oE=e=>[e>>16&255,e>>8&255,e&255],sE=(e,t)=>e===t?e:e.map((e,n)=>(e+t[n])/2);function cE(e){return 255*(e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)}function lE({skeleton:e,mesh:t,details:n,tissue:r},i,a,o){let s=_T(e,i),c=new Float32Array(o*3),l=new Float32Array(o*3),u=t.positions.length/3,d=(e,t)=>[e[t*3],e[t*3+1],e[t*3+2]];for(let e=0;e<u;e++){let n=xT(r,e,d(t.positions,e),d(t.normals,e),a.data,(n,r)=>s.blend(t,e,n,r));c.set(n.position,e*3),l.set(n.normal,e*3)}for(let e=0;e<n.bones.length;e++){let t=s.blend(n,e,ST(n,e,d(n.positions,e),a.data),1);for(let r=0;r<2;r++)for(let i=0;i<3;i++)t[i]+=a.data[(bC+r)*4+i]*n.sway[e*2+r];c.set(t,(u+e)*3),l.set(s.blend(n,e,d(n.normals,e),0),(u+e)*3)}return{positions:c,normals:l}}var uE=13e5;function dE(e,{front:t,top:n,width:r,height:i},a,o,s,c){let[u,d]=[r/a/2,i/a/2],f=.46*Math.min(s/u,c/d),p=e.distance*Math.max(1,o/f),m=Math.min(o,f),h=(e,t,n,r)=>{let i=Math.max(0,.47*r/m-n);return Math.min(t+i,Math.max(t-i,e))},g=e.target.clone();return g.z=h(g.z,t-u,u,s),g.y=h(g.y,n-d,d,c),l(l({},e),{},{distance:p,target:g})}var fE=class{constructor(e){this.canvas=e,this.picture=null}draw(e,t,n,{width:r,height:i,inset:a},{ground:o,time:s},c){let l=this.canvas.getContext(`2d`);if(!l)return;let u=new f9(t),d={terrain:u.terrain,travel:o,motion:c},f=rE(e.skeleton,d,n),p=Math.abs(f.target.y-n.target.y)<.9,m=i-a,h=e=>m/(2*Math.tan(35*Math.PI/360)*e),g=Math.min(2,window.devicePixelRatio||1);this.canvas.width=Math.round(r*g),this.canvas.height=Math.round(i*g),l.setTransform(g,0,0,g,0,0);let _=Math.min(h(f.distance)*g*2,Math.sqrt(uE/(5.4*3.5))),{profile:v,layer:y}=this.render(e,_,d);(e=>tE[e]!==void 0)(c)&&(f=dE(f,v,_,h(f.distance),r,m));let b=h(f.distance),{shapes:x,swims:S}=e.skeleton,C=l5(x,S),w={width:r,free:m,height:i,metre:b,distance:f.distance,center:[f.target.z,f.target.y],travel:o,time:s,level:C,hull:u5(x,C),wet:p};u.drawBehind(l,w),l.imageSmoothingQuality=`high`,l.drawImage(y,r/2+(f.target.z-v.front)*b,m/2+(f.target.y-v.top)*b,v.width*b/_,v.height*b/_),u.drawBefore(l,w)}release(){this.picture=null,this.canvas.width=this.canvas.height=0}render(e,t,n){let r=this.picture;if((r==null?void 0:r.data)===e&&r.scale===t&&r.at.terrain===n.terrain&&r.at.travel===n.travel&&r.at.motion===n.motion)return r;let i=iE(e,t,n),a=document.createElement(`canvas`);return a.width=i.width,a.height=i.height,a.getContext(`2d`).putImageData(new ImageData(i.pixels,i.width,i.height),0,0),this.picture={data:e,scale:t,at:n,profile:i,layer:a}}},pE={kind:`whole`,origin:[0,0,0],scale:1,side:1,length:1,width:1},mE=new WeakMap;function hE(e){let{shaping:t}=e;if(!t.pose&&!t.weights)return e;let n=mE.get(e);if((n==null?void 0:n.shaping)===t)return n.result;let r=new gT(e,void 0,CS(e));r.heft.calm=!0,r.update(s0(`stand`));let i=new V,a=(t,[n,a,o])=>{let{rest:s}=e.bones[t];return i.set(n-s[0],a-s[1],o-s[2]).applyQuaternion(r.worldRotation[t]).add(r.worldPosition[t]),[i.x,i.y,i.z]},o=e.shapes.map(e=>e.kind===`capsule`?l(l({},e),{},{from:a(e.bone,e.from),to:a(e.bone,e.to)}):l(l({},e),{},{center:a(e.bone,e.center)})),s=e.details.flatMap(t=>{let{detail:n,slot:r}=t,i=n.kind===`tube`||n.kind===`limb`?n.points:n.kind===`sheet`?n.rows.flat():[],o=e.bones.findIndex(e=>e.name===E8(r,n.bone));return i.length===0||o<0?[]:[{slot:r,frame:pE,turn:null,detail:l(l({},n),{},{kind:`tube`,points:i.map(e=>a(o,tx(t,e)))})}]}),c=Object.fromEntries(Object.entries(e.frames).map(([e,t])=>[e,l(l({},t),{},{spread:void 0})])),u=l(l({},e),{},{shapes:o,details:s,frames:c});return mE.set(e,{shaping:t,result:u}),u}var gE=e=>e.toFixed(6),_E=`
  attribute vec4 fold;
  attribute vec4 muscles;
  attribute vec3 muscleSlopeA;
  attribute vec2 sway;
  #ifdef FINE_TISSUE
    attribute vec3 foldSlope;
    attribute vec3 muscleSlopeB;
  #else
    attribute vec4 hair;
    attribute vec3 hairGuard;
  #endif
  vec4 animalData(int i) {
    int size = textureSize(boneTexture, 0).x;
    return texelFetch(boneTexture, ivec2(i % size, i / size), 0);
  }
  float muscleTension(float index) {
    int i = int(index + 0.5);
    float value = animalData(16 + i / 4)[i % 4];
    return value > 0.0 ? value : value * ${gE(vT)};
  }`,vE=`
  int jointIndex = int(floor(fold.x));
  float jointShare = fract(fold.x);
  vec4 jointPivot = jointShare > 0.0 ? animalData(jointIndex * 2) : vec4(0.0);
  float squeezeGain = (inversesqrt(clamp(1.0 - jointPivot.w * fold.z, ${gE(yT)}, 1.6)) - 1.0) * jointShare;
  float tensionA = muscles.y > 0.0 ? muscleTension(muscles.x) : 0.0;
  float tensionB = 0.0;
  #ifdef FINE_TISSUE
    if (muscles.w > 0.0) tensionB = muscleTension(muscles.z);
  #endif`,yE=`
  objectNormal -= tensionA * muscleSlopeA;
  #ifdef FINE_TISSUE
    objectNormal -= tensionB * muscleSlopeB + squeezeGain * foldSlope;
  #endif`,bE=`
  #ifndef FINE_TISSUE
  if (hair.x > 0.0) {
    vec4 drift = animalData(${SC});
    vec3 pull = animalData(${xC} + int(hair.y + 0.5)).xyz;
    pull += drift.y * vec3(sin(drift.x + hair.z), 0.6 * sin(drift.x * 0.83 + hair.z * 1.7), cos(drift.x * 0.71 + hair.z));
    pull *= hair.x;
    // Locks slide along the skin instead of into it.
    transformed += pull - hairGuard * min(0.0, dot(pull, hairGuard) + hair.w);
  }
  #endif
  transformed += normal * (tensionA * muscles.y + tensionB * muscles.w);
  vec4 skinVertex = bindMatrix * vec4(transformed, 1.0);
  vec4 skinned = boneMatX * skinVertex * skinWeight.x + boneMatY * skinVertex * skinWeight.y
    + boneMatZ * skinVertex * skinWeight.z + boneMatW * skinVertex * skinWeight.w;
  if (jointShare > 0.0) {
    vec3 hinge = animalData(jointIndex * 2 + 1).xyz;
    vec3 fromPivot = skinned.xyz - jointPivot.xyz;
    vec3 sideways = hinge * dot(fromPivot, hinge);
    float cut = sqrt(1.0 - 2.0 * fold.y * (1.0 - fold.y) * (1.0 - cos(jointPivot.w)));
    float radial = (1.0 - jointShare + jointShare / cut) * (1.0 + squeezeGain * fold.w);
    float lateral = 1.0 + squeezeGain * ${gE(bT)} * max(0.0, fold.w);
    skinned.xyz = jointPivot.xyz + (fromPivot - sideways) * radial + sideways * lateral;
  }
  if (sway.x > 0.0) skinned.xyz += animalData(${bC}).xyz * sway.x;
  if (sway.y > 0.0) skinned.xyz += animalData(${bC+1}).xyz * sway.y;
  transformed = (bindMatrixInverse * skinned).xyz;
  #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    // Little light reaches the flanks of a tense muscle and the bottom of a fold.
    float flank = min(1.0, length(muscleSlopeA) * abs(tensionA));
    float crease = fold.z > 0.0 ? clamp(squeezeGain * (1.0 - fold.w), 0.0, 1.0) : 0.0;
    vColor.rgb *= (1.0 - ${gE(.75)} * flank) * (1.0 - ${gE(.7)} * crease) * (1.0 + 2.2 * tensionA * muscles.y);
  #endif`;function xE(e,t){e.vertexShader=(t?`#define FINE_TISSUE
`:``)+e.vertexShader.replace(`#include <skinning_pars_vertex>`,`#include <skinning_pars_vertex>
${_E}`).replace(`#include <skinbase_vertex>`,`#include <skinbase_vertex>
${vE}`).replace(`#include <skinnormal_vertex>`,`${yE}
#include <skinnormal_vertex>`).replace(`#include <skinning_vertex>`,bE)}var SE=class extends Cc{constructor(e,t,n){super([...Array.from({length:CC},()=>new yc),...e]),this.soft=t,this.root=n}update(){var e;super.update();let t=this.boneMatrices;if(!t)return;t.set(this.soft.data);let n=(e=this.root.parent)==null?void 0:e.matrixWorld.elements;if(n)for(let e=0;e<8;e++)for(let r=0;r<3;r++)t[e*8+r]+=n[12+r]}},CE={skin:[1,0,0,0,0,0],soft:[0,0,0,0,0,0],folds:[1,0,1,0,0,0],fur:[0,1,0,0,0,0],wet:[0,0,0,1,0,0],smooth:[0,0,0,1,0,0],scales:[0,0,0,0,1,0],feathers:[0,0,0,0,0,1]},wE=class{constructor(e,t){this.data=e,this.body=new is;let{mesh:n,paint:r,details:i,skeleton:a}=e,{colors:o}=r,s=i.bones.length,{boneIndices:c,boneWeights:l}=i;if(this.triangles=(n.indices.length+i.indices.length)/3,t){tD(this.body,n.positions,n.normals,o,n.boneIndices,n.boneWeights,n.indices),TE(this.body,e.tissue,0,!0);let[t,u]=function(e,t){let n=t.map(e=>CE[tv(e).kind]),r=e.length/n.length,i=new Float32Array(r*4),a=new Float32Array(r*2);for(let t=0;t<r;t++)n.forEach((r,o)=>{let s=e[t*n.length+o];if(s!==0){for(let e=0;e<4;e++)i[t*4+e]+=r[e]*s;for(let e=0;e<2;e++)a[t*2+e]+=r[4+e]*s}});return[i,a]}(n.surfaceWeights,a.surfaces);this.body.setAttribute(`surfaceMix`,new mo(t,4)),this.body.setAttribute(`surfaceMore`,new mo(u,2)),EE(this.body,r,0),this.details=new is,tD(this.details,i.positions,i.normals,i.colors,c,l,i.indices),this.details.setAttribute(`gloss`,new mo(i.gloss,1)),this.details.setAttribute(`sway`,new mo(i.sway,2)),this.details.setAttribute(`hair`,new mo(i.hair,4)),this.details.setAttribute(`hairGuard`,new mo(i.guard,3));for(let[e,t]of[[`fold`,4],[`muscles`,4],[`muscleSlopeA`,3]])this.details.setAttribute(e,new mo(new Uint8Array(s*t),t));return}this.details=null;let u=n.positions.length/3;tD(this.body,eD(n.positions,i.positions),eD(n.normals,i.normals),eD(o,i.colors),Uint8Array.from([...n.boneIndices,...c]),eD(n.boneWeights,l),Uint32Array.from([...n.indices,...i.indices.map(e=>e+u)])),TE(this.body,e.tissue,s,!1),this.body.setAttribute(`sway`,new mo(eD(e.tissue.sway,i.sway),2)),this.body.setAttribute(`hair`,new mo(eD(new Float32Array(u*4),i.hair),4)),this.body.setAttribute(`hairGuard`,new mo(eD(new Float32Array(u*3),i.guard),3)),EE(this.body,r,s)}dispose(){var e;this.body.dispose(),(e=this.details)==null||e.dispose()}};function TE(e,t,n,r){let i=(r,i)=>{let a=n>0?eD(t[r],new Float32Array(n*i)):t[r];e.setAttribute(r,new mo(a,i))};i(`fold`,4),i(`muscles`,4),i(`muscleSlopeA`,3),i(`sway`,2),r&&(i(`foldSlope`,3),i(`muscleSlopeB`,3))}function EE(e,{patternColor:t,patternMix:n},r){e.setAttribute(`patternColor`,new mo(eD(t,new Float32Array(r*3)),3)),e.setAttribute(`patternMix`,new mo(eD(n,new Float32Array(r*4)),4))}function eD(e,t){let n=new Float32Array(e.length+t.length);return n.set(e),n.set(t,e.length),n}function tD(e,t,n,r,i,a,o){e.setAttribute(`position`,new mo(t,3)),e.setAttribute(`normal`,new mo(n,3)),e.setAttribute(`color`,new mo(r,3)),e.setAttribute(`skinIndex`,new mo(i.map(e=>e+CC),4)),e.setAttribute(`skinWeight`,new mo(a,4)),e.setIndex(new mo(o,1))}var nD=class{constructor(e,t,n,r){this.group=new wi;let{bones:i}=e.data.skeleton;this.bones=i.map(({name:e,parent:t,rest:n})=>{let r=new yc;r.name=e;let a=t<0?[0,0,0]:i[t].rest;return r.position.set(n[0]-a[0],n[1]-a[1],n[2]-a[2]),r}),this.earTips=[`earLeft.tip`,`earRight.tip`].map(e=>this.bones.find(t=>t.name===e)),this.heights=this.bones.map(e=>e.position.y),this.depths=this.bones.map(e=>e.position.z),i.forEach(({parent:e},t)=>{e>=0&&this.bones[e].add(this.bones[t])}),this.group.add(this.bones[0]),this.group.updateMatrixWorld(!0),this.boneSet=new SE(this.bones,n,this.bones[0]);for(let[n,i]of[[e.body,t.body],[e.details,t.details]]){if(!n)continue;let a=new vc(n,i);a.bind(this.boneSet,this.group.matrixWorld),a.frustumCulled=!1,a.castShadow=a.receiveShadow=r;let o=n===e.body?t.bodyDepth:t.detailsDepth;r&&o&&(a.customDepthMaterial=o),this.group.add(a)}}apply(e,t){for(let t=0;t<this.bones.length;t++)this.bones[t].quaternion.copy(e.local[t]),this.bones[t].position.y=this.heights[t]+e.slide[t],this.bones[t].position.z=this.depths[t]+e.push[t];this.bones[0].position.copy(e.worldPosition[0]),t&&this.earTips.forEach((e,n)=>e==null?void 0:e.rotateZ(n===0?t[n]:-t[n]))}dispose(){this.boneSet.dispose(),this.group.removeFromParent()}},rD=90,iD=24,aD=new V(0,1,0),oD=new U,sD=new er,cD=new V,lD=new V,uD=class{constructor(e){this.group=new wi,this.shown=NaN,this.plane=new sc(new _l(60,48),new au({color:0x9fb573})),this.plane.rotation.x=-Math.PI/2,this.plane.receiveShadow=e,this.tufts=new al(new yl(.05,.22,4),new au({color:8362581}),rD),this.tufts.frustumCulled=!1,this.spots=Array.from({length:rD},(e,t)=>({x:(t*.618034%1-.5)*16,z:t/rD*iD,size:.6+t*7%10/12,turn:t})),this.group.add(this.plane,this.tufts),this.update(0)}update(e){e!==this.shown&&(this.shown=e,this.spots.forEach(({x:t,z:n,size:r,turn:i},a)=>{let o=((n-e)%iD+iD)%iD;sD.setFromAxisAngle(aD,i),cD.set(t,.1*r,o-iD/2),this.tufts.setMatrixAt(a,oD.compose(cD,sD,lD.setScalar(r)))}),this.tufts.instanceMatrix.needsUpdate=!0)}dispose(){this.plane.geometry.dispose(),this.plane.material.dispose(),this.tufts.geometry.dispose(),this.tufts.material.dispose(),this.tufts.dispose()}};function dD(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec3 patternColor;
      attribute vec4 patternMix;
      varying vec3 vPatternColor;
      varying vec4 vPatternMix;
      varying vec3 vPatternPlace;
      void main() {
        vPatternColor = patternColor;
        vPatternMix = patternMix;
        vPatternPlace = position;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`varying vec3 vPatternColor;
      varying vec4 vPatternMix;
      varying vec3 vPatternPlace;
      float patternShare(vec3 p, vec4 kinds) {
        float wave = sin(p.y * 3.1 + p.z * 1.7) + sin(p.z * 2.9 - p.x * 2.3 + p.y * 1.3);
        float share = 0.0;
        if (kinds.x > 0.0) {
          float leg = 1.0 - smoothstep(0.95, 1.35, p.y);
          share += kinds.x * smoothstep(-0.1, 0.25, sin((p.z * (1.0 - leg) + p.y * leg) * 24.0 + 1.5 * wave));
        }
        if (kinds.y > 0.0) {
          share += kinds.y * smoothstep(0.3, 0.42, sin(p.x * 15.0 + wave) * sin(p.y * 15.0 - wave * 1.3) * sin(p.z * 15.0 + wave * 0.9) + 0.1 * wave);
        }
        if (kinds.z > 0.0) {
          float a = abs(sin(p.y * 7.5 + 1.1 * wave));
          float b = abs(sin(p.z * 7.0 - 0.9 * wave + p.y * 2.0));
          share += kinds.z * (1.0 - smoothstep(0.14, 0.26, min(a, b)));
        }
        if (kinds.w > 0.0) {
          share += kinds.w * smoothstep(0.05, 0.2, sin(p.z * 3.9 + 1.3) * sin(p.y * 4.6 + p.x * 2.1 + 0.4) + 0.32 * sin(p.x * 6.1 + p.z * 5.3));
        }
        return share;
      }
      void main() {`).replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = mix(diffuseColor.rgb, vPatternColor, patternShare(vPatternPlace, vPatternMix));`)}function fD(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function pD(e,t,n){let r=fD(n),i=Float32Array.from({length:e*t},r);return(n,r)=>{let a=(n%1+1)%1*e,o=(r%1+1)%1*t,[s,c]=[Math.floor(a)%e,Math.floor(o)%t],[l,u]=[(s+1)%e,(c+1)%t],d=a-Math.floor(a),f=o-Math.floor(o),p=d*d*(3-2*d),m=f*f*(3-2*f),h=i[c*e+s]*(1-p)+i[c*e+l]*p,g=i[u*e+s]*(1-p)+i[u*e+l]*p;return h*(1-m)+g*m}}function mD(e,t){let n=0,r=t*28;for(let t=Math.floor(r);t<=Math.floor(r)+1;t++){let i=e*20+(t%2+2)%2*.5,a=i-Math.floor(i)-.5,o=r-t,s=1-Math.hypot(a*1.9,o*.92);s>0&&(n=Math.max(n,.35+.65*o*Math.min(1,s*5)))}return Math.min(1,Math.max(0,n))}function hD(e=512){let t=function(e,t){let n=fD(t),r=Float32Array.from({length:968},n);return(t,n)=>{let i=t*e,a=n*e,o=9,s=9;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let c=Math.floor(i)+n,l=Math.floor(a)+t,u=((l%e+e)%e*e+(c%e+e)%e)*2,d=Math.hypot(c+r[u]-i,l+r[u+1]-a);d<o?[o,s]=[d,o]:d<s&&(s=d)}return s-o}}(22,1),n=pD(8,8,2),r=pD(128,8,3),i=pD(256,16,4),a=pD(6,6,5),o=new Uint8Array(e*e*4);for(let s=0;s<e;s++)for(let c=0;c<e;c++){let l=c/e,u=s/e,d=(n(l,u)-.5)*.05,f=Math.min(1,t((l+d+1)%1,(u-d+1)%1)*3.2),p=(a(l,u)-.5)*.06,m=.6*r(l+p,u)+.4*i(l+p,u),h=(s*e+c)*4;o[h]=255*(.8*Math.sqrt(f)+.2*n(l*4,u*4)),o[h+1]=255*m,o[h+2]=255*a(l,u),o[h+3]=255*mD(l,u)}return o}var gD,_D=([e,t,n])=>new W().setRGB(e,t,n),vD=class{constructor(e,t){if(this.group=new wi,this.uniforms={travel:{value:0},time:{value:0},period:{value:48},lift:{value:0},swell:{value:0},eye:{value:new B},drift:{value:0}},this.hull={value:new V(0,1,1)},this.wet={value:1},this.atmosphere=c7(e,t),this.landscape=t9(e.backdrop,t),this.atSea=e.backdrop===`water`,this.needsBlob=!t&&!this.landscape.mesh,this.uniforms.period.value=this.landscape.period,this.uniforms.swell.value=this.atSea?.07:0,this.shade=t||this.atSea?0:.78,this.spot={value:this.shade},this.sky=this.add(this.skyGeometry(e),this.skyMaterial(),0),this.landscape.mesh){let n=this.add(this.landGeometry(),this.landMaterial(e),0);n.receiveShadow=t}else if(t){let e=this.add(new bl(24,24).rotateX(-Math.PI/2),new xl({opacity:.32}),1);e.receiveShadow=!0}this.atSea&&this.add(this.seaGeometry(t),this.seaMaterial(),2);let n=i9(e);n&&this.add(this.particleGeometry(n,t),this.particleMaterial(n),3)}update({travel:e,time:t,eye:n,level:r,hull:i,height:a}){let{uniforms:o,landscape:s}=this;o.travel.value=e%s.period,o.time.value=t%3600,o.lift.value=this.atSea?r:-s.terrain.base(e),o.eye.value.set(n.x,n.z),o.drift.value=t*h7%(Math.PI*2),this.hull.value.set(i.z,i.halfWidth,i.halfLength),this.wet.value=Math.max(0,1-Math.abs(a)/.9),this.spot.value=this.shade*yD(a),this.sky.position.copy(n)}dispose(){this.group.removeFromParent();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}add(e,t,n){let r=new sc(e,t);return r.frustumCulled=!1,r.renderOrder=n,this.group.add(r),r}skyGeometry(e){let{position:t,color:n,drift:r}=y7(e,this.atmosphere);return bD({position:[t,3],color:[n,4],drift:[r,1]})}skyMaterial(){return new nu({uniforms:{turn:this.uniforms.drift},vertexColors:!0,transparent:!0,depthWrite:!1,side:2,vertexShader:`
        attribute float drift;
        uniform float turn;
        varying vec4 vShade;
        void main() {
          vShade = color;
          float c = cos(turn * drift);
          float s = sin(turn * drift);
          vec3 p = vec3(position.x * c + position.z * s, position.y, position.z * c - position.x * s);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        varying vec4 vShade;
        void main() {
          gl_FragColor = vShade;
          #include <colorspace_fragment>
        }`})}landGeometry(){let{position:e,normal:t,color:n,place:r,trait:i}=this.landscape.mesh;return bD({position:[e,3],normal:[t,3],color:[n,3],place:[r,4],trait:[i,3]})}landMaterial(e){let{tint:t,glow:n,snow:r}=this.atmosphere,i=new au({vertexColors:!0,color:_D(t)}),a={glow:{value:n},snow:{value:r},spot:this.spot,caustics:{value:e.backdrop===`underwater`?.2:0}};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${l9}
varying vec3 vPlace;
varying float vUp;
varying float vGlow;`).replace(`#include <begin_vertex>`,`vec3 transformed = passingBy(position);
vPlace = transformed;
vUp = normal.y;
vGlow = trait.y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec3 vPlace;
          varying float vUp;
          varying float vGlow;
          uniform float glow, snow, spot, caustics, time, travel;`).replace(`#include <color_fragment>`,`#include <color_fragment>
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuse, vec3(1.0), 0.3) * vec3(0.92, 0.95, 1.0), snow * smoothstep(0.35, 0.75, vUp));
          // Soft dark spot below the animal.
          float under = 1.0 - min(1.0, length((vPlace.xz - vec2(0.0, 0.2)) / vec2(1.5, 2.7)));
          diffuseColor.rgb *= 1.0 - spot * under * step(vPlace.y, 1.2);
          if (caustics > 0.0) {
            vec2 c = vPlace.xz + vec2(0.0, travel);
            float web = sin(c.x * 2.3 + 1.7 * sin(c.y * 1.570796 + time * 0.7)) * sin(c.y * 2.094395 + 1.9 * sin(c.x * 1.4 - time * 0.6));
            diffuseColor.rgb *= 1.0 + caustics * smoothstep(0.35, 0.0, abs(web)) * step(0.5, vUp);
          }`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.72, 0.36) * vGlow * glow;`)},i}seaGeometry(e){let t=e?48:28,n=[0,1.5,3,5,8,13,22,40,95],r=[],i=(e,n)=>[Math.sin(n/t*Math.PI*2)*e,0,Math.cos(n/t*Math.PI*2)*e];for(let e=1;e<n.length;e++)for(let a=0;a<t;a++){let[t,o,s,c]=[i(n[e-1],a),i(n[e],a),i(n[e],a+1),i(n[e-1],a+1)];r.push(...t,...o,...s),e>1&&r.push(...t,...s,...c)}return bD({position:[Float32Array.from(r),3]})}seaMaterial(){let{sky:e,below:t,fog:n}=this.atmosphere,r=_D(e[2]).lerp(_D(t),.45);return new nu({uniforms:{travel:this.uniforms.travel,time:this.uniforms.time,lift:this.uniforms.lift,hull:this.hull,wet:this.wet,deep:{value:_D(t)},light:{value:r},horizon:{value:_D(e[0])},foam:{value:_D(e[0]).lerp(new W(1,1,1),.45)},haze:{value:new _r(n[0],n[1],0,0)}},transparent:!0,vertexShader:`
        uniform float time, travel, lift;
        varying vec2 vAt;
        varying float vWave;
        varying float vFar;
        void main() {
          vAt = position.xz;
          float along = position.z + travel;
          vWave = sin(position.x * 0.9 + time * 1.1) * 0.5 + sin(along * 0.785398 - time * 1.4 + position.x * 0.3) * 0.5;
          vec4 p = viewMatrix * vec4(position.x, lift + 0.05 * vWave, position.z, 1.0);
          vFar = -p.z;
          gl_Position = projectionMatrix * p;
        }`,fragmentShader:`
        uniform vec3 deep, light, horizon, foam, hull;
        uniform vec4 haze;
        uniform float time, travel, wet;
        varying vec2 vAt;
        varying float vWave;
        varying float vFar;
        void main() {
          float along = vAt.y + travel;
          float far = smoothstep(4.0, 30.0, vFar);
          vec3 shade = mix(deep, light, 0.42 + 0.22 * vWave + 0.2 * far);
          // Short painted crests.
          float row = along * 0.75 + 0.13 * sin(vAt.x * 1.6 + time * 0.7);
          float own = mod(floor(row), 36.0) * 2.4;
          float strokes = smoothstep(0.07, 0.03, abs(fract(row) - 0.5)) * smoothstep(0.55, 0.8, sin(vAt.x * 0.9 + own + time * 0.25)) * (1.0 - far) * smoothstep(3.0, 8.0, vFar);
          // Ripples that leave the body.
          float around = length((vAt - vec2(0.0, hull.x)) / (hull.yz + 0.12));
          float away = (around - 1.0) * min(hull.y, hull.z);
          float rings = smoothstep(0.72, 0.9, sin(away * 9.0 - time * 2.2)) * smoothstep(1.3, 0.1, away) * step(0.0, away);
          float edge = smoothstep(0.14, 0.02, abs(away));
          float white = max(strokes * 0.75, wet * max(rings * 0.7, edge * 0.85));
          vec3 mixed = mix(mix(shade, foam, white), horizon, smoothstep(haze.x, haze.y, vFar));
          gl_FragColor = vec4(mixed, max(white, mix(0.74, 1.0, smoothstep(5.0, 20.0, vFar))));
          #include <colorspace_fragment>
        }`})}particleGeometry(e,t){let{seed:n,corner:r,shade:i}=function(e,t){let n=ux(31),[r,i,a]=[[],[],[]],o=Math.round(n9[e]*(t?1.8:1));for(let t=0;t<o;t++){let o=[n(),n(),n()],s=n(),c=ix(r9[e][t%r9[e].length]);for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r.push(...o),i.push(e,t,s),a.push(...c)}return{seed:Float32Array.from(r),corner:Float32Array.from(i),shade:Float32Array.from(a)}}(e,t);return bD({position:[n,3],corner:[r,3],shade:[i,3]})}particleMaterial(e){let{fill:t,glow:n}=this.atmosphere,r=_D(t.sky).lerp(new W(1,1,1),.5).multiplyScalar(1-.35*n);return new nu({uniforms:{travel:this.uniforms.travel,time:this.uniforms.time,period:this.uniforms.period,eye:this.uniforms.eye,bright:{value:r},speed:{value:{rain:-10,snow:-1.1,leaves:-1.2,bubbles:.9}[e]},style:{value:{rain:0,snow:1,leaves:2,bubbles:3}[e]},walls:{value:this.landscape.walls}},transparent:!0,depthWrite:!1,side:2,vertexShader:`
        attribute vec3 corner;
        attribute vec3 shade;
        uniform float travel, time, period, speed, style, walls;
        uniform vec2 eye;
        varying vec2 vCorner;
        varying vec3 vShade;
        varying float vFade;
        void main() {
          vCorner = corner.xy;
          vShade = shade;
          // Boxes that repeat; their length divides the period, so that nothing jumps.
          vec3 box = vec3(walls > 0.0 ? 40.0 : 20.0, 9.0, period / 2.0);
          float own = 0.75 + 0.5 * fract(corner.z * 7.31);
          vec3 center = vec3(walls > 0.0 ? 0.0 : eye.x * 0.4, 0.0, eye.y * 0.4);
          vec3 p = position * box;
          p.y += speed * own * time;
          p.z -= travel;
          if (style > 0.5) {
            p.x += 0.5 * sin(time * own + corner.z * 40.0);
            p.z += 0.4 * cos(time * 0.8 * own + corner.z * 25.0);
          }
          p.xz = mod(p.xz - center.xz + box.xz * 0.5, box.xz) - box.xz * 0.5 + center.xz;
          p.y = mod(p.y, box.y);
          vFade = 1.0;
          if (walls > 0.0) {
            // It only rains outside, and not between the camera and the open room.
            if (abs(p.x) < walls + 0.4 || p.x * eye.x > 0.0) vFade = 0.0;
          }
          // Nothing large right in front of the camera.
          vFade *= smoothstep(1.5, 4.5, distance(p, cameraPosition));
          vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec2 size = vec2(0.035 + 0.03 * fract(corner.z * 3.7));
          vec2 c = corner.xy;
          if (style < 0.5) {
            size = vec2(0.014, 0.26);
            up = vec3(0.0, 1.0, 0.0);
          } else if (style > 1.5 && style < 2.5) {
            size = vec2(0.13, 0.075) * (0.8 + 0.5 * fract(corner.z * 3.7));
            float turn = time * own * 1.6 + corner.z * 30.0;
            c.y *= 0.35 + 0.65 * abs(sin(turn * 1.3));
            c = vec2(c.x * size.x * cos(turn) - c.y * size.y * sin(turn), c.x * size.x * sin(turn) + c.y * size.y * cos(turn));
            size = vec2(1.0);
          }
          p += (right * c.x * size.x + up * c.y * size.y) * vFade;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform float style;
        uniform vec3 bright;
        varying vec2 vCorner;
        varying vec3 vShade;
        varying float vFade;
        void main() {
          float r = length(vCorner);
          float alpha = 0.75 * (1.0 - abs(vCorner.x));
          if (style > 0.5) alpha = smoothstep(1.0, 0.65, r);
          // Leaves are pointed at both ends.
          if (style > 1.5) alpha = step(abs(vCorner.y), 1.0 - vCorner.x * vCorner.x);
          if (style > 2.5) alpha = smoothstep(1.0, 0.85, r) * (0.18 + 0.8 * smoothstep(0.55, 0.9, r) + 0.7 * smoothstep(0.3, 0.1, distance(vCorner, vec2(-0.35, 0.35))));
          gl_FragColor = vec4(vShade * bright, alpha * vFade);
          #include <colorspace_fragment>
        }`})}},yD=e=>1/(1+.55*Math.max(0,e));function bD(e){let t=new is;for(let[n,[r,i]]of Object.entries(e))t.setAttribute(n,new mo(r,i));return t}var xD=0xcfe3ee,SD=.38,CD={z:0,halfWidth:1,halfLength:1},wD=class{constructor(e,t,n=Math.min(window.devicePixelRatio||1,t===`highQuality`?2:1)){this.mode=t,this.scene=new oa,this.camera=new md(35,1,.1,200),this.ground=null,this.surroundings=null,this.fill=new nd,this.geometry=null,this.animals=[],this.count=1,this.width=1,this.height=1,this.travel=0,this.level=0,this.hull=CD,this.follow=new V,this.followed=NaN,this.reach=0,this.showTongue=!1,this.idle=1,this.held=!1,this.aim=new V,this.spot=new V,this.shifted=c0();let r=t===`highQuality`;this.renderer=new n1({antialias:r,powerPreference:`high-performance`}),this.renderer.setPixelRatio(n),this.renderer.shadowMap.enabled=r,this.renderer.shadowMap.type=2,this.canvas=this.renderer.domElement,e==null||e.append(this.canvas),this.sun=new _d,this.sun.castShadow=r,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=5,this.sun.shadow.normalBias=.03,Object.assign(this.sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:25}),this.scene.add(this.fill,this.sun,this.sun.target),this.materials=function(e){var t;if(e===`performance`){let e=new au({vertexColors:!0});return e.onBeforeCompile=e=>{xE(e,!1),dD(e)},{body:e,details:e,bodyDepth:null,detailsDepth:null,dispose:()=>e.dispose()}}let n=new bc((t=gD)==null?gD=hD():t,512,512);n.wrapS=n.wrapT=b,n.magFilter=E,n.minFilter=O,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let r=function(e){let t=new iu({vertexColors:!0});return t.onBeforeCompile=t=>{t.uniforms.skinMap={value:e},xE(t,!0),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 surfaceMix;
        attribute vec2 surfaceMore;
        varying vec2 vSurfaceMore;
        varying vec4 vSurfaceMix;
        varying vec3 vRestPosition;
        varying vec3 vRestNormal;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vSurfaceMix = surfaceMix;
        vSurfaceMore = surfaceMore;
        vRestPosition = position;
        vRestNormal = normal;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform sampler2D skinMap;
        varying vec4 vSurfaceMix;
        varying vec2 vSurfaceMore;
        varying vec3 vRestPosition;
        varying vec3 vRestNormal;
        vec4 projected(float scale, vec3 axis) {
          vec3 p = vRestPosition * scale;
          return texture2D(skinMap, p.zy) * axis.x + texture2D(skinMap, p.xz) * axis.y + texture2D(skinMap, p.xy) * axis.z;
        }
        vec3 bumped(vec3 position, vec3 n, float height) {
          vec3 dx = dFdx(position);
          vec3 dy = dFdy(position);
          vec3 r1 = cross(dy, n);
          vec3 r2 = cross(n, dx);
          float det = dot(dx, r1);
          vec3 gradient = sign(det) * (dFdx(height) * r1 + dFdy(height) * r2);
          return normalize(abs(det) * n - gradient);
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 axis = pow(abs(normalize(vRestNormal)), vec3(4.0));
        axis /= axis.x + axis.y + axis.z;
        vec4 coarse = projected(1.1, axis);
        vec4 fine = projected(3.7, axis);
        float fold = sqrt(abs(sin(vRestPosition.y * 38.0 + coarse.b * 5.0)));
        float skinHeight = 0.009 * coarse.r + 0.0025 * fine.r;
        float furHeight = 0.006 * fine.g + 0.004 * coarse.g;
        vec4 plumage = projected(1.9, axis);
        float relief = vSurfaceMix.x * skinHeight + vSurfaceMix.y * furHeight + vSurfaceMix.z * 0.012 * fold
          + vSurfaceMore.x * 0.014 * coarse.a + vSurfaceMore.y * (0.02 * plumage.a + 0.004 * fine.g);
        float tone = vSurfaceMix.x * (0.62 + 0.3 * coarse.r + 0.16 * fine.r)
          + vSurfaceMix.y * (0.4 + 0.75 * fine.g + 0.45 * coarse.g)
          + vSurfaceMix.w
          + max(0.0, 1.0 - vSurfaceMix.x - vSurfaceMix.y - vSurfaceMix.w - vSurfaceMore.x - vSurfaceMore.y)
          + vSurfaceMore.x * (0.55 + 0.5 * coarse.a)
          + vSurfaceMore.y * (0.5 + 0.4 * plumage.a + 0.25 * fine.g);
        tone *= mix(1.0, 0.72 + 0.32 * fold, vSurfaceMix.z);
        diffuseColor.rgb *= tone * (0.88 + 0.24 * coarse.b);`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(0.88, 0.3, vSurfaceMix.w) - 0.3 * vSurfaceMore.x;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = bumped(-vViewPosition, normal, relief);`),dD(t)},t}(n),i=function(){let e=new iu({vertexColors:!0});return e.onBeforeCompile=e=>{xE(e,!1),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float gloss;
varying float vGloss;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGloss = gloss;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGloss;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        if (vGloss < -0.5) {
          // Single hairs as fine lines along the lock.
          float across = -vGloss - 1.0;
          float strands = 0.5 * sin(across * 47.0) + 0.3 * sin(across * 83.0 + 1.3) + 0.2 * sin(across * 21.0 + 4.0);
          diffuseColor.rgb *= 0.92 + 0.24 * strands;
        }`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = vGloss < -0.5 ? 0.62 : mix(0.9, 0.12, vGloss);`)},e}(),a=new ou;a.onBeforeCompile=e=>xE(e,!0);let o=new ou;return o.onBeforeCompile=e=>xE(e,!1),o.customProgramCacheKey=()=>`details`,{body:r,details:i,bodyDepth:a,detailsDepth:o,dispose(){o.dispose(),a.dispose(),r.dispose(),i.dispose(),n.dispose()}}}(t),this.blobTemplate=r?null:function(){let e=new _l(1,24),t=[],n=new W(1844754);for(let e=0;e<26;e++)t.push(n.r,n.g,n.b,e===0?.62:0);e.setAttribute(`color`,new _o(t,4));let r=new sc(e,new gs({vertexColors:!0,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.set(0,.01,.2),r.scale.set(1.5,2.7,1),r}(),this.setScenery(null)}setScenery(e){var t,n,r;let i=this.mode===`highQuality`;if((t=this.surroundings)==null||t.dispose(),(n=this.ground)==null||n.group.removeFromParent(),(r=this.ground)==null||r.dispose(),this.surroundings=this.ground=null,e){this.surroundings=new vD(e,i),this.scene.add(this.surroundings.group);let{sky:t,fog:n,fill:r,sun:a}=this.surroundings.atmosphere,o=new W().setRGB(...t[0]);this.scene.background=o,this.scene.fog=new aa(o,...n),this.fill.color.setRGB(...r.sky),this.fill.groundColor.setRGB(...r.ground),this.fill.intensity=r.intensity,this.sun.color.setRGB(...a.color),this.sun.intensity=a.intensity,this.sun.position.set(...a.from)}else this.ground=new uD(i),this.scene.add(this.ground.group),this.scene.background=new W(xD),this.scene.fog=new aa(xD,14,48),this.fill.color.set(0xe6f1ff),this.fill.groundColor.set(9144931),this.fill.intensity=i?1.5:1.7,this.sun.color.set(0xfff1da),this.sun.intensity=i?2.9:2.3,this.sun.position.set(5,9,6);for(let e of this.animals)e.poser.terrain=this.terrain,e.blob&&(e.blob.visible=this.showsBlob)}get terrain(){var e,t;return(e=(t=this.surroundings)==null?void 0:t.landscape.terrain)==null?fx:e}get showsBlob(){var e,t;return(e=(t=this.surroundings)==null?void 0:t.needsBlob)==null||e}floorAt(e,t){let{terrain:n}=this;return n.afloat?this.level:n.flat?0:n.height(e,t+this.travel)-n.base(this.travel)}detach(e){var t,n;return(t=(n=this.animals[0])==null?void 0:n.poser.detach(e))==null?e:t}get eye(){return this.camera.position}static gpuName(){var e;let t=document.createElement(`canvas`).getContext(`webgl2`);if(!t)return``;let n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER));return(e=t.getExtension(`WEBGL_lose_context`))==null||e.loseContext(),r}get animalTriangles(){var e,t;return(e=(t=this.geometry)==null?void 0:t.triangles)==null?0:e}get drawn(){let{calls:e,triangles:t}=this.renderer.info.render;return{calls:e,triangles:t}}get memory(){let{geometries:e,textures:t}=this.renderer.info.memory;return{geometries:e,textures:t}}get lost(){return this.renderer.getContext().isContextLost()}setAnimal(e){this.clear(),this.geometry=new wE(e,this.mode===`highQuality`),this.level=l5(e.skeleton.shapes,e.skeleton.swims),this.hull=u5(e.skeleton.shapes,this.level),this.reach=TD(hE(e.skeleton)),this.fillAnimals()}setPosture(e){if(this.geometry){this.geometry.data.skeleton.shaping=e;for(let{poser:t,soft:n}of this.animals)t.setPosture(e),n.setWeights(e.weights)}}settlePosture(){this.geometry&&(this.reach=TD(hE(this.geometry.data.skeleton)))}get stride(){var e,t;return(e=(t=this.animals[0])==null?void 0:t.poser.stride)==null?1:e}get tempo(){var e,t;return(e=(t=this.animals[0])==null?void 0:t.poser.heft.tempo)==null?1:e}get ease(){var e,t;return(e=(t=this.animals[0])==null?void 0:t.poser.ease)==null?1:e}clear(){var e;this.clearAnimals(),(e=this.geometry)==null||e.dispose(),this.geometry=null}setAnimalCount(e){if(e===this.count)return;this.count=e,this.clearAnimals(),this.fillAnimals();let t=5+3*(Math.sqrt(e)-1);Object.assign(this.sun.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),this.sun.shadow.camera.updateProjectionMatrix()}resize(e,t,n){(e!==this.width||t!==this.height)&&this.renderer.setSize(e,t,!1),this.width=e,this.height=t;let r=Math.max(1,t-n);this.camera.aspect=e/r,this.camera.setViewOffset(e,r,0,0,e,t)}render(e,t){var n,r,i,a;for(let{instance:e,poser:n,soft:r,timeShift:i}of this.animals){let a=i?Object.assign(this.shifted,t):t;i&&(a.time+=i,a.beat+=i,a.phase+=i),n.showTongue=this.showTongue,n.heft.calm=this.held,!this.held&&n.ease!==this.idle&&(n.ease=Math.abs(this.idle-n.ease)<.004?this.idle:n.ease+(this.idle-n.ease)*.12),n.update(a),r.update(n,a),e.apply(n,this.mode===`highQuality`?r.ears:null)}this.travel=t.ground,(n=this.ground)==null||n.update(t.ground);let o=this.count===1?(r=this.animals[0])==null?void 0:r.poser:void 0,s=this.aim.copy(e.target),{distance:c}=e;if(o){let{figure:e,carry:n}=o;o.settle(s),this.catchUp(n,t.time,SD+.9*e.spin),s.add(this.follow),c=Math.max(c*e.room,e.spin*this.reach)}if(this.camera.position.copy(_5(l(l({},e),{},{distance:c,target:s}))),this.follow.y!==0){let{position:e}=this.camera;e.y=Math.max(e.y,this.floorAt(e.x,e.z)+.25)}this.camera.lookAt(s);let u=(i=o==null?void 0:o.carry.y)==null?0:i;this.blobTemplate&&(this.blobTemplate.material.opacity=yD(u)),(a=this.surroundings)==null||a.update({travel:t.ground,time:t.time,eye:this.camera.position,level:this.level,hull:this.hull,height:u}),this.renderer.render(this.scene,this.camera)}catchUp(e,t,n){let r=t-this.followed;this.followed=t,r>=0&&r<.5?this.follow.lerp(e,1-Math.exp(-r/n)):this.follow.copy(e)}projectBone(e,t){var n;let r=(n=this.animals[0])==null?void 0:n.poser;if(!r)return null;let i=t.clone().applyQuaternion(r.worldRotation[e]).add(r.worldPosition[e]),a=i.distanceTo(this.camera.position),o=i.clone().project(this.camera);return o.z>1?null:{x:(o.x+1)/2*this.width,y:(1-o.y)/2*this.height,distance:a,point:i}}locate(e,[t,n,r],i){var a;let o=(a=this.animals[0])==null?void 0:a.poser;if(!o)return!1;let s=this.spot.set(t,n,r).applyQuaternion(o.worldRotation[e]).add(o.worldPosition[e]);return i.distance=s.distanceTo(this.camera.position),s.project(this.camera),i.x=(s.x+1)/2*this.width,i.y=(1-s.y)/2*this.height,s.z<=1}metreAt(e){return this.width/this.camera.aspect/(2*Math.tan(35*Math.PI/360)*e)}under(e,t,n,r,i){let{camera:a}=this;i.set(e/this.width*2-1,1-t/this.height*2,.5).unproject(a).sub(a.position).normalize();let o=r?this.spot.set(0,1,0):a.getWorldDirection(this.spot),s=o.dot(i),c=(o.dot(n)-o.dot(a.position))/s;return Math.abs(s)<.001||c<=0?null:i.multiplyScalar(c).add(a.position)}axes(e,t){e.setFromMatrixColumn(this.camera.matrixWorld,0),t.setFromMatrixColumn(this.camera.matrixWorld,1)}projectPoint(e){var t,n;let r=(t=(n=this.animals[0])==null?void 0:n.poser.attach(e.clone()))==null?e:t,i=r.distanceTo(this.camera.position),a=r.project(this.camera);if(a.z>1)return null;let o=this.width/this.camera.aspect/(2*Math.tan(35*Math.PI/360)*i);return{x:(a.x+1)/2*this.width,y:(1-a.y)/2*this.height,metre:o}}dispose(){var e,t,n,r;this.clear(),this.materials.dispose(),(e=this.ground)==null||e.dispose(),(t=this.surroundings)==null||t.dispose(),(n=this.blobTemplate)==null||n.geometry.dispose(),(r=this.blobTemplate)==null||r.material.dispose(),this.sun.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove()}fillAnimals(){let{geometry:e}=this;if(!e)return;let t=Math.ceil(Math.sqrt(this.count)),n=Math.ceil(this.count/t);for(let r=0;r<this.count;r++){let i=new lw(e.data.skeleton),a=new nD(e,this.materials,i,this.mode===`highQuality`),o=(r%t-(t-1)/2)*2.8,s=(Math.floor(r/t)-(n-1)/2)*5.8;a.group.position.set(o,0,s),this.scene.add(a.group);let c=null;this.blobTemplate&&(c=this.blobTemplate.clone(),c.position.x+=o,c.position.z+=s,c.visible=this.showsBlob,this.scene.add(c)),this.animals.push({instance:a,poser:new gT(e.data.skeleton,this.terrain),soft:i,blob:c,timeShift:r*.37})}}clearAnimals(){for(let{instance:e,blob:t}of this.animals)e.dispose(),t==null||t.removeFromParent();this.animals=[]}};function TD({shapes:e,bones:t}){let n=new V(...t[0].rest),r=new V,i=0;for(let t of e)for(let e of t.kind===`capsule`?[t.from,t.to]:[t.center])i=Math.max(i,r.set(...e).distanceTo(n)+Math.max(...t.radii));return i+.9}function ED(e,[t,n,r],i){let a=Math.hypot(...i),[o,s,c]=i.map(e=>e/a),l=0;for(let i=0;i<60;i++){let i=Math.min(...e.map(e=>s8(e,t+o*l,n+s*l,r+c*l)));if(i>-.001)break;l+=Math.max(-i*.7,.003)}return[t+o*l,n+s*l,r+c*l]}var eO={part:150,animal:240},tO={part:230,animal:340},nO=34,rO=class{constructor(e,t){this.random=e,this.calm=t,this.list=[],this.covering=!1,this.whole=!1,this.due=0,this.burst=!1}cover(e){this.covering=!0,this.whole=e,this.due=Math.max(this.due,26)}reveal(){this.covering&&(this.covering=!1,this.due=0,this.burst=!this.calm)}update(e,t){let n=this.whole?`animal`:`part`;this.covering&&(this.due+=tO[n]*e);let r=Math.floor(this.due);this.due-=r,this.burst&&(r+=nO);for(let e=0;e<r&&this.list.length<eO[n];e++){let e=t();e&&this.list.push(this.create(e,this.burst))}this.burst=!1;for(let t of this.list)t.age+=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=1-1.6*e,t.vy=t.vy*(1-1.6*e)+(t.kind===`spark`?26*e:0);for(let e=this.list.length-1;e>=0;e--)this.list[e].age>=this.list[e].life&&this.list.splice(e,1)}create({x:e,y:t,metre:n},r){let{random:i}=this,a=!this.calm&&(r||i()<.6),o=r?60+170*i():12+34*i(),s=i()*Math.PI*2;return{kind:a?`spark`:`glow`,x:e,y:t,vx:a?Math.cos(s)*o:0,vy:a?Math.sin(s)*o-24:0,size:a?9+21*i():Math.min(150,Math.max(26,n*(.3+.2*i()))),age:0,life:a?.5+.7*i():.45+.4*i(),hue:Math.floor(i()*3),spin:i()*Math.PI}}},iO=[`255, 206, 92`,`255, 250, 225`,`255, 176, 214`],aO=64,oO=class{constructor(e){this.canvas=e,this.glows=iO.map(e=>sO(t=>function(e,t){let n=aO/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(${t}, 0.95)`),r.addColorStop(.45,`rgba(${t}, 0.55)`),r.addColorStop(1,`rgba(${t}, 0)`),e.fillStyle=r,e.fillRect(0,0,aO,aO)}(t,e))),this.sparks=iO.map(e=>sO(t=>function(e,t){let n=aO/2;e.translate(n,n),e.fillStyle=`rgb(${t})`,e.strokeStyle=`rgba(176, 108, 20, 0.75)`,e.lineWidth=2.5,e.beginPath();for(let t=0;t<8;t++){let r=t%2?n*.3:n*.92,i=t*Math.PI/4;e.lineTo(Math.cos(i)*r,Math.sin(i)*r)}e.closePath(),e.stroke(),e.fill()}(t,e))),this.context=e.getContext(`2d`),this.dust=new rO(Math.random,window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)}get covering(){return this.dust.covering}get particles(){return this.dust.list.length}cover(e){this.dust.cover(e)}reveal(){this.dust.reveal()}clear(){this.dust.reveal(),this.dust.list.length=0,this.canvas.hidden=!0}frame(e,t,n,r){let{canvas:i,context:a,dust:o}=this;if(!a)return;o.update(e,r);let s=o.list.length===0;if(!(s&&i.hidden)){i.hidden=s,(i.width!==t||i.height!==n)&&(i.width=t,i.height=n),a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,t,n);for(let e of o.list){let t=e.age/e.life,n=Math.min(1,t*6)*(1-t*t);if(e.kind===`glow`)a.setTransform(1,0,0,1,e.x,e.y),a.globalAlpha=.5*n,a.drawImage(this.glows[e.hue],-e.size,-e.size,e.size*2,e.size*2);else{let t=.65+.35*Math.sin(e.age*22+e.spin*4),r=e.size*t,i=Math.cos(e.spin+e.age),o=Math.sin(e.spin+e.age);a.setTransform(i,o,-o,i,e.x,e.y),a.globalAlpha=n,a.drawImage(this.sparks[e.hue],-r,-r,r*2,r*2)}}}}};function sO(e){let t=document.createElement(`canvas`);t.width=t.height=aO;let n=t.getContext(`2d`);return n&&e(n),t}var cO={legFrontLeft:60,legFrontRight:-60,legHindLeft:110,legHindRight:-110,footFrontLeft:48,footFrontRight:-48,footHindLeft:62,footHindRight:-62,tail:145,nose:50,mouth:68,eyes:32,earLeft:65,earRight:-65,chest:42,belly:90,rump:135,head:48,horns:40,wings:60,hairHead:72,hairFace:55,hairBrows:38,hairArms:60,hairLegs:110,hairBelly:80,hairRump:140,hairTail:140,tongue:48};function lO(e,t,n){let r=new V(1/0,1/0,1/0),i=r.clone().negate();for(let t of e){let e=Math.max(...t.radii);for(let a of t.kind===`capsule`?[t.from,t.to]:[t.center]){let o=n[t.part]?C8(a,n[t.part]):a;r.min(new V(...o).subScalar(e)),i.max(new V(...o).addScalar(e))}}for(let e of t){let{detail:t}=e,n=t.kind===`tube`||t.kind===`limb`?t.points:t.kind===`sheet`?t.rows.flat():[];for(let t of n){let n=new V(...C8(tx(e,t),e.frame));r.min(n),i.max(n)}}return{center:r.clone().add(i).multiplyScalar(.5),radius:r.distanceTo(i)/2}}function uO(e,t,n={}){let r=e[Math.floor(t()*e.length)],i=function(e,t){let n=()=>(t()*2-1)*.8;if(e.kind===`capsule`){let r=t(),i=e.radii[0]+(e.radii[1]-e.radii[0])*r;return new V(...e.from).lerp(new V(...e.to),r).add(new V(n()*i,n()*i,n()*i))}return new V(n()*e.radii[0],n()*e.radii[1],n()*e.radii[2]).applyAxisAngle(new V(0,1,0),e.yaw).applyAxisAngle(new V(1,0,0),-e.pitch).add(new V(...e.center))}(r,t),a=n[r.part];return a!=null&&a.spread?i.set(...C8([i.x,i.y,i.z],a)):i}var dO=1.43;function fO(e,t){let{center:n,radius:r}=lO(e.shapes,e.details,e.frames);return{target:n,distance:v5(r*.9,t),azimuth:.85,polar:dO}}function pO(e,t){return l(l({},fO(e,t)),{},{azimuth:Math.PI/2,polar:Math.PI/2})}function mO(e,{frames:t,legs:n}){return e===`hairArms`?n.legFrontLeft?`legFrontLeft`:`legFrontRight`:e===`hairLegs`?n.legHindLeft?`legHindLeft`:`legHindRight`:e===`hairBrows`?t.eyes?`eyes`:`head`:e===`hairTail`?t.tail?`tail`:`rump`:x6(e)?S6[e]:e}var hO=24,gO=9,_O=700;function vO(e,t,n=36){for(let r=0;r<6;r++)e.forEach((r,i)=>{for(let a of[...t,...e.slice(0,i)]){let[e,t]=[r.x-a.x,r.y-a.y],i=Math.hypot(e,t);if(i>=n)continue;i<.001&&([e,t]=[0,1]);let o=n/(Math.hypot(e,t)||1);r.x=a.x+e*o,r.y=a.y+t*o}})}var yO=class{constructor(){this.pointers=new Map,this.start={x:0,y:0,time:0},this.moved=!1}get idle(){return this.pointers.size===0}down(e,t,n,r){this.pointers.size===0?(this.start={x:t,y:n,time:r},this.moved=!1):this.moved=!0,this.pointers.set(e,{x:t,y:n})}move(e,t,n){let r=this.pointers.get(e);if(!r)return null;if(this.pointers.size===2){let r=this.spread();this.pointers.set(e,{x:t,y:n});let i=this.spread();return r>0&&i>0?{kind:`pinch`,factor:r/i}:null}return!this.moved&&Math.hypot(t-this.start.x,n-this.start.y)<gO?null:(this.moved=!0,this.pointers.set(e,{x:t,y:n}),this.pointers.size===1?{kind:`drag`,dx:t-r.x,dy:n-r.y}:null)}up(e,t){return!this.pointers.delete(e)||this.moved||this.pointers.size>0||t-this.start.time>_O?null:{kind:`tap`,x:this.start.x,y:this.start.y}}cancel(e){this.pointers.delete(e),this.moved=!0}spread(){let[e,t]=[...this.pointers.values()];return Math.hypot(e.x-t.x,e.y-t.y)}};function bO({selection:e,shaping:t}){let{removed:n,sizes:r,stance:i,swapped:a}=t,[o,s]=[fb(t.pose),mb(t.weights)];return l(l(l(l({version:1,parts:l({},e),removed:[...n],sizes:l({},r)},i&&{stance:i}),a&&a.length>0&&{swapped:[...a]}),o&&{pose:o}),s&&{weights:s})}function xO(e){var t;if(!wO(e)||TO(e,1)||!wO(e.parts))return null;let{parts:n,removed:r,sizes:i,stance:a,swapped:o}=e,[s,c]=[function(e){if(wO(e))return fb(Object.fromEntries(Object.entries(e).flatMap(([e,t])=>Array.isArray(t)?[[e,[0,1,2].map(e=>ek(t[e]))]]:[])))}(e.pose),(t=e.weights,wO(t)?mb(Object.fromEntries(Object.entries(t).map(([e,t])=>[e,ek(t)]))):void 0)],u=l6.map(e=>n[e]).filter(EO);if(u.length===0)return null;let[d]=tk(u),f=e=>n[e]===void 0&&S6[e]?n[S6[e]]:n[e],p=Object.fromEntries(l6.map(e=>[e,EO(f(e))?f(e):d])),m=Array.isArray(o)?m6.filter(e=>o.includes(e)&&bb(p[e])):[];return{selection:p,shaping:l(l(l(l({removed:Array.isArray(r)?l6.filter(e=>!f6(e)&&r.includes(e)):[],sizes:wO(i)?Object.fromEntries(l6.flatMap(e=>wO(i[e])?[[e,function(e){let t=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(T6,Math.max(w6,e)):1;return{length:t(e.length),width:t(e.width)}}(i[e])]]:[])):{}},(a===2||a===4)&&{stance:a}),m.length>0&&{swapped:m}),s&&{pose:s}),c&&{weights:c}),replaced:l6.filter(e=>n[e]!==void 0&&!EO(n[e]))}}function SO({selection:e,shaping:t}){return tk(l6.filter(n=>!t.removed.includes(n)&&!Sb(n,e,t)).map(t=>e[t]))}function CO(e,t){let n=SO(e).slice(0,2).map(e=>_b[e].label).join(`-`),r=n;for(let e=2;t(r);e++)r=`${n} ${e}`;return r}var wO=e=>typeof e==`object`&&!!e&&!Array.isArray(e),TO=(e,t)=>typeof e.version==`number`&&e.version>t,EO=e=>u6.includes(e),ek=e=>typeof e==`number`&&Number.isFinite(e)?e:0;function tk(e){var t;let n=new Map;for(let r of e)n.set(r,((t=n.get(r))==null?0:t)+1);return[...n].sort((e,t)=>t[1]-e[1]).map(([e])=>e)}var nk=`zoo.animals`,rk=`zoo.animals.damaged`,ik=`zoo.current`,ak=`zoo.received`,ok=1,sk=e=>[...e.normalize(`NFC`).replace(/\s+/g,` `).trim()].slice(0,40).join(``).trim(),ck=(e,t)=>e.toLowerCase()===t.toLowerCase(),lk=class{constructor(e){this.storage=e}list(){let{entries:e,problem:t}=this.read();return{animals:e.map(e=>({name:e.name,savedAt:function(e){let t=typeof e==`string`?new Date(e):null;return t&&!Number.isNaN(t.getTime())?t:null}(e.savedAt),animal:xO(e.animal)})),problem:t}}save(e,t,n){return this.change(r=>{let i={name:e,savedAt:n.toISOString(),animal:bO(t)},a=fk(r,e);if(a<0)r.unshift(i);else return{ok:!0,undo:{entry:r.splice(a,1,i)[0],index:a}};return{ok:!0}})}rename(e,t){return this.change(n=>{let r=fk(n,e),i=fk(n,t);return r<0?{ok:!1,problem:`missing`}:i>=0&&i!==r?{ok:!1,problem:`taken`}:(n[r]=l(l({},n[r]),{},{name:t}),{ok:!0})})}remove(e){return this.change(t=>{let n=fk(t,e);return n<0?{ok:!1,problem:`missing`}:{ok:!0,undo:{entry:t.splice(n,1)[0],index:n}}})}restore({entry:e,index:t}){return this.change(n=>{let r=fk(n,e.name);return r>=0?n[r]=e:n.splice(t,0,e),{ok:!0}})}change(e){let{entries:t,problem:n,text:r}=this.read();if(n===`newer`||n===`blocked`)return{ok:!1,problem:n};let i=e(t);if(!i.ok)return i;n===`damaged`&&mk(this.storage,rk,r);let a=mk(this.storage,nk,JSON.stringify({version:ok,animals:t}));return a?{ok:!1,problem:a}:i}read(){let e;try{e=this.storage.getItem(nk)}catch(e){return{entries:[],problem:`blocked`,text:null}}if(e===null)return{entries:[],problem:null,text:e};let t=pk(e);if(wO(t)&&TO(t,ok))return{entries:[],problem:`newer`,text:e};if(!wO(t)||!Array.isArray(t.animals))return{entries:[],problem:`damaged`,text:e};let n=[];for(let e of t.animals.filter(wO)){let t=typeof e.name==`string`&&sk(e.name)||`Ohne Namen`,r=t;for(let e=2;fk(n,r)>=0;e++)r=`${t} ${e}`;n.push(l(l({},e),{},{name:r}))}return{entries:n,problem:n.length<t.animals.length?`damaged`:null,text:e}}},uk=(e,t)=>void mk(e,ik,JSON.stringify({name:t.name,animal:bO(t.animal)}));function dk(e){let t=wO(e)?xO(e.animal):null;if(!wO(e)||!t)return null;let{selection:n,shaping:r}=t;return{animal:{selection:n,shaping:r},name:typeof e.name==`string`&&sk(e.name)||null}}var fk=(e,t)=>e.findIndex(e=>ck(e.name,t));function pk(e){try{return JSON.parse(e)}catch(e){return null}}function mk(e,t,n){try{return e.setItem(t,n),null}catch(e){let t=e instanceof Error||wO(e)?String(e.name):``;return/quota/i.test(t)?`full`:`blocked`}}var hk=1,gk=/^#?tier(\d{1,4})-([a-z2-7]*)/i,_k=4096,vk={elephant:0,dog:1,cat:2,fox:3,lion:4,tiger:5,bear:6,panda:7,mouse:8,rabbit:9,horse:10,zebra:11,cow:12,pig:13,sheep:14,goat:15,deer:16,giraffe:17,camel:18,rhino:19,hippo:20,monkey:21,human:22,chicken:23,eagle:24,penguin:25,ostrich:26,crocodile:27,turtle:28,frog:29,goldfish:30,shark:31,dolphin:32,trex:33,triceratops:34,brachiosaurus:35,stegosaurus:36,dragon:37,unicorn:38,pegasus:39,griffin:40,mammoth:41},yk={legFrontLeft:0,legFrontRight:1,legHindLeft:2,legHindRight:3,tail:4,nose:5,mouth:6,eyes:7,earLeft:8,earRight:9,chest:10,belly:11,rump:12,head:13,horns:14,wings:15,footFrontLeft:16,footFrontRight:17,footHindLeft:18,footHindRight:19,hairHead:20,hairFace:21,hairBrows:22,hairArms:23,hairLegs:24,hairBelly:25,hairRump:26,hairTail:27,tongue:28},bk={body:0,torso:1,back:2,neck:3,nape:4,head:5,tail0:6,tail1:7,tail2:8,trunk0:9,trunk1:10,trunk2:11,earLeft:12,earRight:13,wingLeft:14,wingRight:15,wingTipLeft:16,wingTipRight:17,stepFrontLeft:18,stepFrontRight:19,stepHindLeft:20,stepHindRight:21,kneeFrontLeft:22,kneeFrontRight:23,kneeHindLeft:24,kneeHindRight:25,armLeft:26,armRight:27,elbowLeft:28,elbowRight:29,finFrontLeft:30,finFrontRight:31,finHindLeft:32,finHindRight:33},xk=Math.max(...Object.values(bk))+1,Sk=Math.max(...Object.values(yk))+1,Ck={parts:1,removed:2,sizes:3,stance:4,name:5,swapped:6,pose:7,weights:8};function wk(e,t=null){let{parts:n,removed:r,sizes:i,stance:a,swapped:o=[],pose:s={},weights:c={}}=bO(e),l=Array(Sk).fill(-1);for(let e of l6)l[yk[e]]=vk[n[e]];let d=function(e){let t=t=>e.filter(e=>e===t).length;return e.reduce((e,n)=>t(n)>t(e)?n:e)}(l.filter(e=>e>=0)),f=l.flatMap((e,t)=>e>=0&&e!==d?[t]:[]),p=l6.filter(e=>i[e]&&(aA(i[e].length)!==100||aA(i[e].width)!==100)).sort((e,t)=>yk[e]-yk[t]),m=[],h=(e,t)=>{t.length>0&&m.push(e,...oA(t.length),...Array.from(t))};h(Ck.parts,[Sk,d,...sA(f,Sk),...f.map(e=>l[e])]),r.length>0&&h(Ck.removed,sA(r.map(e=>yk[e]),Sk)),h(Ck.sizes,p.flatMap(e=>[yk[e],aA(i[e].length),aA(i[e].width)])),a&&h(Ck.stance,[a]),o.length>0&&h(Ck.swapped,sA(o.map(e=>yk[e]),Sk));let g=tb.filter(e=>s[e]).sort((e,t)=>bk[e]-bk[t]);if(g.length>0){let e=g.map(e=>s[e].map(t=>Math.round(t*ub(e)))),t=e.flatMap((e,t)=>e.flatMap((e,n)=>e===0?[]:[t*3+n]));h(Ck.pose,[xk,...sA(g.map(e=>bk[e]),xk),...sA(t,g.length*3),...e.flat().filter(e=>e!==0).map(e=>e&255)])}let _=pb.filter(e=>c[e]).sort((e,t)=>yk[e]-yk[t]);if(_.length>0){let e=_.map(e=>c[e]+4);h(Ck.weights,[Sk,...sA(_.map(e=>yk[e]),Sk),...e.flatMap((t,n)=>{var r;return n%2?[]:[t|((r=e[n+1])==null?0:r)<<4]})])}t&&h(Ck.name,new TextEncoder().encode(iA(t)));let v=lA(m);return`tier${hk}-${u(new Uint8Array([...m,v>>8,v&255]))}`}var Tk=(e,t)=>wk(e)===wk(t);function Ek(e){let t=new Map;for(let n=0;n<e.length;){let r=e[n++],i=0;for(let t=0;;t+=7){if(n>=e.length||t>14)throw Error(`Bad length`);let r=e[n++];if(i|=(r&127)<<t,r<128)break}if(n+i>e.length||t.has(r))throw Error(`Bad section`);t.set(r,e.subarray(n,n+i)),n+=i}return t}function eA(e){var t,n,r,i,a;let o={},[s=0,c=0,...l]=(t=e.get(Ck.parts))==null?[]:t,u=Math.ceil(s/8),d=cA(l.slice(0,u));if(s===0||l.length!==u+d.length||d.some(e=>e>=s))throw Error(`Bad parts`);for(let e of l6){var f;let t=yk[e];if(t>=s)continue;let n=d.includes(t)?l[u+d.indexOf(t)]:c;o[e]=(f=u6.find(e=>vk[e]===n))==null?`unknown ${n}`:f}let p=cA([...(n=e.get(Ck.removed))==null?[]:n]).map(nA);if(p.some(e=>d6.includes(e)))throw Error(`Bad removed part`);let m={},h=(r=e.get(Ck.sizes))==null?[]:r;if(h.length%3!=0)throw Error(`Bad sizes`);for(let e=0;e<h.length;e+=3){let t=nA(h[e]);t&&(m[t]={length:h[e+1]/100,width:h[e+2]/100})}let g=cA([...(i=e.get(Ck.swapped))==null?[]:i]).map(nA),_={},v=tA(e.get(Ck.pose),e=>Math.ceil(e*3/8));if(v){let e=cA([...v.rest.subarray(0,Math.ceil(v.codes.length*3/8))]),t=v.rest.subarray(Math.ceil(v.codes.length*3/8));if(t.length!==e.length||e.some(e=>e>=v.codes.length*3))throw Error(`Bad pose`);v.codes.forEach((n,r)=>{let i=tb.find(e=>bk[e]===n);i&&(_[i]=[0,1,2].map(n=>e.includes(r*3+n)?(t[e.indexOf(r*3+n)]<<24>>24)/ub(i):0))})}let y={},b=tA(e.get(Ck.weights),e=>Math.ceil(e/2));if(b){if(b.rest.length!==Math.ceil(b.codes.length/2))throw Error(`Bad weights`);b.codes.forEach((e,t)=>{let n=nA(e);n&&(y[n]=(b.rest[t>>1]>>(t%2?4:0)&15)-4)})}return{parts:o,removed:p,sizes:m,swapped:g,pose:_,weights:y,stance:(a=e.get(Ck.stance))==null?void 0:a[0]}}function tA(e,t){if(!e)return null;let n=Math.ceil(e[0]/8),r=cA([...e.subarray(1,1+n)]),i=e.subarray(1+n);if(e.length<1+n||r.some(t=>t>=e[0])||i.length<t(r.length))throw Error(`Bad list`);return{codes:r,rest:i}}var nA=e=>l6.find(t=>yk[t]===e);function rA(e){return e&&iA(new TextDecoder(`utf-8`,{fatal:!0}).decode(e))||null}var iA=e=>sk(e.replace(/[\u0000-\u001f\u007f-\u009f]/g,` `).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,``)),aA=e=>Math.min(255,Math.max(0,Math.round(e*100)));function oA(e){return e<128?[e]:[e&127|128,...oA(e>>7)]}function sA(e,t){let n=Array(Math.ceil(t/8)).fill(0);for(let t of e)n[t>>3]|=1<<(t&7);return n}var cA=e=>e.flatMap((e,t)=>[0,1,2,3,4,5,6,7].filter(t=>e&1<<t).map(e=>t*8+e));function lA(e){let t=65535;for(let n=0;n<e.length;n++){t^=e[n]<<8;for(let e=0;e<8;e++)t=t&32768?(t<<1^4129)&65535:t<<1}return t}var uA=`zoo.replaced`,dA=class{constructor(e){this.storage=e,this.memory=null}list(){return this.read().animals.flatMap(e=>{var t;return(t=dk(e))==null?[]:t})}get announced(){return!this.read().told&&this.list().length>0}dismiss(){this.write(l(l({},this.read()),{},{told:!0}))}keep(e,t=!1){let{announced:n}=this,r=this.without(e.animal),i=t&&n&&r.length>0?1:0;r.splice(i,0,fA(e)),this.write({animals:r.slice(0,8),told:t?!n:!1})}drop(e){let t=this.read(),n=this.without(e,t);n.length<t.animals.length&&this.write({animals:n,told:t.told||n[0]!==t.animals[0]})}without(e,{animals:t}=this.read()){return t.filter(t=>{let n=dk(t);return!n||!Tk(n.animal,e)})}read(){if(this.memory)return this.memory;try{var e;let t=JSON.parse((e=this.storage.getItem(uA))==null?`null`:e);return wO(t)?Array.isArray(t.animals)?{animals:t.animals,told:t.told===!0}:{animals:[t],told:!1}:{animals:[],told:!0}}catch(e){return{animals:[],told:!0}}}write(e){try{this.storage.setItem(uA,JSON.stringify(e)),this.memory=null}catch(t){this.memory=e}}},fA=({animal:e,name:t})=>({name:t,animal:bO(e)}),pA=class{constructor(e,t,n){this.worker=e,this.onError=n,this.lastId=0,this.busy=!1,this.waiting=null,e.onmessage=({data:e})=>{(e.id===this.lastId||`preview`in e&&e.preview)&&(`error`in e?n(e.error):t(e)),this.next()},e.onerror=e=>{this.onError(e.message),this.next()}}request(e){this.waiting=l(l({},e),{},{id:++this.lastId}),this.busy||this.next()}next(){let e=this.waiting;this.waiting=null,this.busy=e!==null,e&&this.worker.postMessage(e)}};function mA({userAgent:e,gpu:t}){return/Android|Silk/i.test(e)||/SwiftShader|llvmpipe|Software/i.test(t)?`performance`:/Apple|GeForce|RTX|Radeon (RX|Pro)/i.test(t)?`highQuality`:`performance`}var hA=`zoo.renderMode`;function gA(e,t){try{e.setItem(hA,t)}catch(e){}}function _A(e){let t=/Silk\/([\d.]+)/.exec(e);if(t)return`Silk ${t[1]}`;let n=/Firefox\/([\d.]+)/.exec(e);if(n)return`Firefox ${n[1]}`;let r=/Chrome\/([\d.]+)/.exec(e);if(r)return`Chrome ${r[1]}`;let i=/Version\/([\d.]+).*Safari/i.exec(e);return i?`Safari ${i[1]}`:e}var vA=`zoo.motion`,yA=`zoo.showMarkers`;async function bA(e){try{return await navigator.clipboard.writeText(e.value),!0}catch(t){return e.focus(),e.select(),document.execCommand(`copy`)}}var xA=`Dieser Browser kann Webseiten nicht im Vollbild zeigen. Lege Zoo stattdessen über „Teilen“ und „Zum Home-Bildschirm“ ab und starte es von dort.`,SA=1.5,CA=.9;function wA({mesh:e,details:t},n){let r=[e.positions,t.positions],i=new V(1/0,1/0,1/0),a=i.clone().negate(),o=new V;for(let e of r)for(let t=0;t<e.length;t+=3)o.fromArray(e,t),i.min(o),a.max(o);let s={target:i.clone().add(a).multiplyScalar(.5),distance:1,azimuth:Math.PI/2,polar:SA},c=_5(s).sub(s.target),l=new V(0,1,0).cross(c).normalize(),u=c.clone().cross(l),d=Math.tan(35*Math.PI/360)*CA;for(let e of r)for(let t=0;t<e.length;t+=3){o.fromArray(e,t).sub(s.target);let r=Math.max(Math.abs(o.dot(u))/d,Math.abs(o.dot(l))/(d*n));s.distance=Math.max(s.distance,r+o.dot(c))}return s}var TA=2,EA=class{constructor(e,t,n){this.createWorker=e,this.mode=t,this.level=n,this.worker=null,this.stage=null,this.cancel=null,this.disposed=!1}async render(e,t){let n=await this.build(e);if(await new Promise(e=>requestAnimationFrame(e)),this.disposed)throw Error(`Studio is closed`);if(!this.draw(n,t)&&(this.closeStage(),!this.draw(n,t)))throw this.closeStage(),Error(`WebGL context lost`)}dispose(){var e;this.disposed=!0,this.closeWorker(),this.closeStage(),(e=this.cancel)==null||e.call(this,Error(`Studio is closed`))}build(e){return new Promise((t,n)=>{var r;this.cancel=n;let i=(r=this.worker)==null?this.worker=this.createWorker():r;i.onmessage=({data:e})=>`error`in e?n(Error(e.error)):t(e),i.onerror=e=>{this.closeWorker(),n(Error(e.message))},i.postMessage({id:0,selection:vb(e),mode:this.mode,level:this.level})})}draw(e,t){var n;let r=(n=this.stage)==null?this.stage=new wD(null,this.mode,1):n;r.resize(t.width*TA,t.height*TA,0),r.setAnimal(e),r.render(wA(e,t.width/t.height),c0());let i=t.getContext(`2d`);if(!i)throw Error(`No 2D canvas`);i.drawImage(r.canvas,0,0,t.width,t.height);let a=!r.lost;return r.clear(),a}closeWorker(){var e;(e=this.worker)==null||e.terminate(),this.worker=null}closeStage(){var e;(e=this.stage)==null||e.dispose(),this.stage=null}},ej=class{constructor(){this.order=[],this.results=new Map,this.running=null,this.session=0}stateOf(e){var t;return(t=this.results.get(e))==null?e===this.running?`running`:`waiting`:t}count(e){return[...this.results.values()].filter(t=>t===e).length}async run(e,t){this.stop();let n=this.session;for(let e of this.order)this.results.get(e)===`failed`&&this.results.delete(e);for(;;){let r=this.order.find(e=>!this.results.has(e));if(r===void 0)return!0;this.running=r,t(r);let i=`done`;try{await e(r)}catch(e){n===this.session&&console.warn(`No picture of ${r}:`,e),i=`failed`}if(n!==this.session)return!1;this.running=null,this.results.set(r,i),t(r)}}stop(){this.session++,this.running=null}reset(){this.stop(),this.results.clear()}},tj={name:`Alphabetisch`,group:`Nach Gattung`,added:`Nach Erstellungsdatum`},nj=new Intl.Collator(`de`),rj=480,ij=360,aj=e=>document.getElementById(e),oj=class{constructor(e){this.host=e,this.cards={},this.queue=new ej,this.order=aj(`gallery-order`),this.studio=null,this.quality=``,this.opened=!1,this.frames=0,this.order.replaceChildren(...Object.entries(tj).map(([e,t])=>new Option(t,e))),this.order.addEventListener(`change`,()=>{this.arrange(),aj(`gallery`).scrollTop=0}),aj(`gallery-close`).addEventListener(`click`,()=>this.close())}get isOpen(){return this.opened}get debug(){return{open:this.opened,busy:this.studio!==null,frames:this.frames,done:this.queue.count(`done`),failed:this.queue.count(`failed`)}}open(){this.opened||this.show()}close(){this.opened&&this.hide()}show(){this.opened=!0,this.host.toggled(!0);let{mode:e,level:t}=this.host.quality();if(this.quality!==`${e} ${t}`){this.quality=`${e} ${t}`,this.queue.reset();for(let e of u6)this.cards[e]=this.createCard(e)}this.arrange(),aj(`gallery`).hidden=!1,aj(`gallery`).scrollTop=0,aj(`gallery-close`).focus(),this.render(e,t)}hide(){this.opened=!1,this.queue.stop(),this.release(),aj(`gallery`).hidden=!0,this.host.toggled(!1)}async render(e,t){if(this.queue.count(`done`)===u6.length)return;let n=this.studio=new EA(()=>this.host.createWorker(),e,t);await this.queue.run(async e=>{await n.render(e,this.cards[e].canvas),this.frames++},e=>this.sync(e))&&this.release()}release(){var e;(e=this.studio)==null||e.dispose(),this.studio=null}arrange(){let e=function(e){let t=[...u6].sort((e,t)=>nj.compare(_b[e].label,_b[t].label));if(e===`name`)return[{title:null,species:t}];let n=t=>_b[t][e],r=[...new Set(u6.map(n))];return e===`added`&&r.sort().reverse(),r.map(r=>({title:e===`added`?r.split(`-`).reverse().join(`.`):r,species:t.filter(e=>n(e)===r)}))}(this.order.value);this.queue.order=e.flatMap(({species:e})=>e),aj(`gallery-list`).replaceChildren(...e.flatMap(({title:e,species:t})=>[...e?[Object.assign(document.createElement(`h3`),{textContent:e})]:[],...t.map(e=>this.cards[e].button)]));for(let e of u6)this.sync(e)}createCard(e){let t=document.createElement(`button`),n=document.createElement(`canvas`),r=document.createElement(`strong`),i=document.createElement(`small`);return n.width=rj,n.height=ij,n.setAttribute(`aria-hidden`,`true`),r.textContent=_b[e].label,t.className=`model`,t.append(n,r,i),t.addEventListener(`click`,()=>{this.close(),this.host.choose(e)}),{button:t,canvas:n,note:i}}sync(e){let{button:t,note:n}=this.cards[e],r=this.queue.stateOf(e);t.dataset.state=r,n.textContent=r===`running`?`wird gerendert …`:r===`failed`?`nicht darstellbar`:``;let i=this.queue.count(`done`),a=this.queue.count(`failed`),o=u6.length;aj(`gallery-progress`).textContent=i+a<o?`${i+a} von ${o}`:a>0?`${i} Modelle, ${a} nicht darstellbar`:`${o} Modelle`}},sj={legFrontLeft:`Linkes Vorderbein`,legFrontRight:`Rechtes Vorderbein`,legHindLeft:`Linkes Hinterbein`,legHindRight:`Rechtes Hinterbein`,footFrontLeft:`Fuß/Hand vorn links`,footFrontRight:`Fuß/Hand vorn rechts`,footHindLeft:`Fuß/Hand hinten links`,footHindRight:`Fuß/Hand hinten rechts`,tail:`Schwanz`,nose:`Rüssel/Nase`,mouth:`Schnauze/Mund`,eyes:`Augen`,earLeft:`Linkes Ohr`,earRight:`Rechtes Ohr`,chest:`Brust`,belly:`Bauch`,rump:`Po`,head:`Kopf und Hals`,horns:`Hörner`,wings:`Flügel`,hairHead:`Kopfhaare`,hairFace:`Gesichtshaare`,hairBrows:`Augenbrauen`,hairArms:`Armhaare`,hairLegs:`Beinhaare`,hairBelly:`Bauchhaare`,hairRump:`Po-Haare`,hairTail:`Schwanzhaare`,tongue:`Zunge`},cj={legFrontLeft:[`lower`],legFrontRight:[`lower`],legHindLeft:[`lower`],legHindRight:[`lower`],tail:[`seg2`],nose:[`seg2`,`tip`],mouth:[`snout`,`jaw`],eyes:[`left`,`right`],earLeft:[`tip`],earRight:[`tip`],chest:[`chest`],belly:[`spine`],rump:[`pelvis`],head:[`nape`],horns:[`base`],wings:[`handL`,`handR`]},lj={head:[`hairHead`,`hairBrows`,`hairFace`],hairHead:[`head`,`hairBrows`,`hairFace`],hairBrows:[`head`,`hairHead`,`hairFace`],hairFace:[`head`,`mouth`,`tongue`],mouth:[`hairFace`,`tongue`],tongue:[`mouth`,`hairFace`],legFrontLeft:[`footFrontLeft`,`hairArms`],legFrontRight:[`footFrontRight`,`hairArms`],legHindLeft:[`footHindLeft`,`hairLegs`],legHindRight:[`footHindRight`,`hairLegs`],footFrontLeft:[`legFrontLeft`,`hairArms`],footFrontRight:[`legFrontRight`,`hairArms`],footHindLeft:[`legHindLeft`,`hairLegs`],footHindRight:[`legHindRight`,`hairLegs`],hairArms:[`legFrontLeft`,`legFrontRight`],hairLegs:[`legHindLeft`,`legHindRight`],belly:[`hairBelly`],hairBelly:[`belly`],rump:[`hairRump`],hairRump:[`rump`],tail:[`hairTail`],hairTail:[`tail`]},uj=e=>{var t;return(t=lj[e])==null?[]:t},dj=e=>e===`tongue`||e===`hairFace`?`ohne Maul`:`ohne Bein`,fj=class{constructor(e,t){this.on=t,this.hint=document.createElement(`p`),this.paused=!1,this.toggles=[e(`motions-toggle`),e(`skeleton-motion`)],this.pause=e(`motion-pause`),this.panel=e(`motions`);let n=document.createElement(`div`);n.className=`choices motions`;for(let[e,r]of v1){let i=document.createElement(`label`),a=Object.assign(document.createElement(`input`),{type:`radio`,name:`motion`,value:e}),o=document.createElement(`span`);o.textContent=r,a.addEventListener(`change`,()=>t.choose(e)),a.addEventListener(`click`,()=>this.paused&&t.choose(e)),i.append(a,o),n.append(i)}this.hint.id=`motions-hint`,this.panel.replaceChildren(n,this.hint);for(let e of this.toggles)e.addEventListener(`click`,()=>this.show(!this.open));this.pause.addEventListener(`click`,()=>t.pause(!this.paused))}get open(){return!this.panel.hidden}show(e){if(e!==this.open){this.panel.hidden=!e;for(let t of this.toggles)t.setAttribute(`aria-expanded`,String(e));this.on.toggled()}}sync(e,t,n){this.paused=t;for(let t of this.toggles)t.querySelector(`strong`).textContent=v1.find(([t])=>t===e)[1];this.pause.textContent=t?`Weiter`:`Pause`;for(let t of this.panel.querySelectorAll(`input`))t.checked=t.value===e;this.hint.textContent=e===`swim`&&n===`land`?`An Land schwimmt dein Tier durch die Luft. Wasser findest du unter „Umgebung“.`:e===`dive`&&n===`land`?`An Land taucht dein Tier durch die Luft. Wasser findest du unter „Umgebung“.`:``,this.hint.hidden=this.hint.textContent===``}},pj=new URL(`belly-CmOs3PC1.webp`,import.meta.url).href,mj=new URL(`chest-Dk9I1nvX.webp`,import.meta.url).href,hj=new URL(`ear-BG2e27OJ.webp`,import.meta.url).href,gj=new URL(`eyes-BsVe-ufj.webp`,import.meta.url).href,_j=new URL(`feet-BExybC8T.webp`,import.meta.url).href,vj=new URL(`hairArms-COdN5uv3.webp`,import.meta.url).href,yj=new URL(`hairBelly-DEV4M1fR.webp`,import.meta.url).href,bj=new URL(`hairBrows-D5KKKDlS.webp`,import.meta.url).href,xj=new URL(`hairFace-zNMCdGOd.webp`,import.meta.url).href,Sj=new URL(`hairHead-BIMP0tTC.webp`,import.meta.url).href,Cj=new URL(`hairLegs-DjAMlqNJ.webp`,import.meta.url).href,wj=new URL(`hairRump-C3NTRN3r.webp`,import.meta.url).href,Tj=new URL(`hairTail-Df4kKEAF.webp`,import.meta.url).href,Ej=new URL(`head-CE-5sCWl.webp`,import.meta.url).href,eM=new URL(`horns-BC3NLgXD.webp`,import.meta.url).href,tM=new URL(`legFront-BemSIzNL.webp`,import.meta.url).href,nM=new URL(`legHind-CoT7Blyg.webp`,import.meta.url).href,rM=new URL(`mouth-BNqYTLtX.webp`,import.meta.url).href,iM=new URL(`nose-hg_22W2V.webp`,import.meta.url).href,aM=new URL(`rump-CHQYZRb6.webp`,import.meta.url).href,oM=new URL(`symbols-DTMOuQBP.webp`,import.meta.url).href,sM=new URL(`tail-Bdp6I3Vl.webp`,import.meta.url).href,cM=new URL(`tongue-CC6SbeAZ.webp`,import.meta.url).href,lM=new URL(`wings-BIO-j1F6.webp`,import.meta.url).href,uM={legFrontLeft:`legFront`,legFrontRight:`legFront`,legHindLeft:`legHind`,legHindRight:`legHind`,footFrontLeft:`feet`,footFrontRight:`feet`,footHindLeft:`feet`,footHindRight:`feet`,earLeft:`ear`,earRight:`ear`},dM=e=>{var t;return(t=uM[e])==null?e:t},fM=e=>{var t;return(t={legFront:`legFrontLeft`,legHind:`legHindLeft`,feet:`footFrontLeft`,ear:`earLeft`}[e])==null?e:t};function pM(e,t,n=!1){return Cb(_b[t].parts[e])?null:h6(e)&&bb(t)&&e.startsWith(`footHind`)!==n?`${t}:hind`:t}var mM={},hM=Object.assign({"../pictures/sheets/belly.webp":pj,"../pictures/sheets/chest.webp":mj,"../pictures/sheets/ear.webp":hj,"../pictures/sheets/eyes.webp":gj,"../pictures/sheets/feet.webp":_j,"../pictures/sheets/hairArms.webp":vj,"../pictures/sheets/hairBelly.webp":yj,"../pictures/sheets/hairBrows.webp":bj,"../pictures/sheets/hairFace.webp":xj,"../pictures/sheets/hairHead.webp":Sj,"../pictures/sheets/hairLegs.webp":Cj,"../pictures/sheets/hairRump.webp":wj,"../pictures/sheets/hairTail.webp":Tj,"../pictures/sheets/head.webp":Ej,"../pictures/sheets/horns.webp":eM,"../pictures/sheets/legFront.webp":tM,"../pictures/sheets/legHind.webp":nM,"../pictures/sheets/mouth.webp":rM,"../pictures/sheets/nose.webp":iM,"../pictures/sheets/rump.webp":aM,"../pictures/sheets/symbols.webp":oM,"../pictures/sheets/tail.webp":sM,"../pictures/sheets/tongue.webp":cM,"../pictures/sheets/wings.webp":lM}),gM=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="7.5" /><path d="M6.8 17.2L17.2 6.8" /></svg>`,_M=class{constructor(e){this.list=e,this.loading=new Map,this.sheet=null}show(e){let t=dM(e);t===this.sheet&&this.list.style.getPropertyValue(`--parts`)||(this.sheet=t,this.list.style.removeProperty(`--parts`),this.load(`symbols`,`--symbols`),this.load(t,`--parts`))}async load(e,t){let n=this.loading.get(e);n||this.loading.set(e,n=function(e){let t=new URL(hM[`../pictures/sheets/${e}.webp`],document.baseURI).href;return new Promise((n,r)=>{let i=new Image;i.onload=()=>n(t),i.onerror=()=>r(Error(`No picture ${e}`)),i.src=t})}(e));try{let r=await n;(e===`symbols`||e===this.sheet)&&this.list.style.setProperty(t,`url("${r}")`)}catch(t){this.loading.delete(e)}}symbol(e){return vM(`symbol`,`symbols`,e)}picture(e,t,n){let r=pM(e,t,n),i=vM(`picture`,dM(e),r);return r===null&&(i.innerHTML=gM),e.endsWith(`Right`)&&i.classList.add(`mirrored`),i}};function vM(e,t,n){let r=document.createElement(`span`);r.className=e,r.setAttribute(`aria-hidden`,`true`);let i=n===null?null:function(e,t){var n;let r=(n=mM[e])==null?mM[e]=function(e){if(e===`symbols`)return[...u6];let t=fM(e),n=wb(t).filter(e=>!Cb(_b[e].parts[t]));return e===`feet`?n.flatMap(e=>bb(e)?[e,`${e}:hind`]:[e]):n}(e):n,i=r.indexOf(t);return i<0?null:{column:i%7,row:Math.floor(i/7),columns:7,rows:Math.ceil(r.length/7)}}(t,n);if(!i)return r.classList.add(`nothing`),r;let{column:a,row:o,columns:s,rows:c}=i;return r.style.backgroundSize=`${s*100}% ${c*100}%`,r.style.backgroundPosition=`${100*a/(s-1)}% ${c>1?100*o/(c-1):0}%`,r}var yM=(e,t=0)=>e.toFixed(t).replace(`.`,`,`);function bM(e){let t=(t,n)=>[t,...e.map(n)],n=p0[p0.length-1];return[t(`Mittlere Bildrate (FPS)`,e=>yM(e.single.averageFps,1)),t(`Bildzeit, 95 % (ms)`,e=>yM(e.single.p95,1)),t(`Dreiecke pro Tier`,e=>yM(e.triangles)),t(`Umbaudauer (ms)`,e=>yM(e.buildMs)),t(`Tiere mit mind. 30 FPS`,e=>e.maxAnimals===n?`${n} oder mehr`:String(e.maxAnimals))]}function xM(e,t){return[`Zoo Geschwindigkeitstest`,...bM(e).map(([e,t,n])=>`${e}: Performance ${t} | High Quality ${n}`),t].join(`
`)}var SM={full:`Der Speicher des Browsers ist voll. Lösche ein Tier und versuche es noch einmal.`,blocked:`Der Browser erlaubt kein Speichern, zum Beispiel in einem privaten Fenster.`,newer:`Diese Tiere stammen aus einer neueren Version. Bitte lade die Seite neu.`,taken:`Diesen Namen hat schon ein anderes Tier.`,missing:`Dieses Tier gibt es nicht mehr.`},CM={damaged:`Einige gespeicherte Tiere sind beschädigt und fehlen hier.`,newer:SM.newer,blocked:SM.blocked},wM={share:`M8.6 10.7l6.8-3.9M8.6 13.3l6.8 3.9M20.5 5.2a2.7 2.7 0 1 1-5.4 0a2.7 2.7 0 1 1 5.4 0M8.9 12a2.7 2.7 0 1 1-5.4 0a2.7 2.7 0 1 1 5.4 0M20.5 18.8a2.7 2.7 0 1 1-5.4 0a2.7 2.7 0 1 1 5.4 0`,rename:`M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19zM14 6.5l3.5 3.5`,remove:`M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7M10.5 10.5v5.5M13.5 10.5v5.5`},TM=e=>document.getElementById(e),EM=class{constructor(e,t){this.host=t,this.input=TM(`saved-name`),this.animals=[],this.renaming=null,this.undo=null,this.library=new lk(e),this.input.maxLength=40,this.input.addEventListener(`input`,()=>this.syncSaveButton()),TM(`saved-form`).addEventListener(`submit`,e=>{e.preventDefault(),this.save()}),TM(`saved-share`).addEventListener(`click`,()=>{let{animal:e,name:t}=this.host.current();this.host.share(e,t)}),TM(`saved-undo`).addEventListener(`click`,()=>{if(!this.undo)return;let{name:e}=this.undo.entry;this.report(this.library.restore(this.undo),`„${e}“ ist wieder da.`)})}open(){this.renaming=null;let e=this.refresh();this.say(e?CM[e]:``);let{animal:t,name:n}=this.host.current();this.input.value=n==null?CO(t,e=>this.isTaken(e)):n,this.syncSaveButton()}refreshKept(){let{animal:e}=this.host.current(),t=[e,...this.animals.flatMap(({animal:e})=>e==null?[]:e)],n=this.host.kept().filter(({animal:e})=>!t.some(t=>Tk(t,e)));TM(`kept`).hidden=n.length===0,TM(`kept-list`).replaceChildren(...n.map(e=>{var t;let n=document.createElement(`li`),r=eN((t=e.name)==null?CO(e.animal,()=>!1):t,tN(e.animal));return r.addEventListener(`click`,()=>{this.host.close(),this.host.fetch(e)}),n.append(r),n}))}holds(e){return this.library.list().animals.some(({animal:t})=>t&&Tk(t,e))}freeName(e,t){let{animals:n}=this.library.list(),r=e=>n.some(n=>ck(n.name,e)&&!(n.animal&&Tk(n.animal,t))),i=e;for(let t=2;r(i);t++)i=`${[...e].slice(0,39-String(t).length).join(``)} ${t}`;return i}isTaken(e){return this.animals.some(t=>ck(t.name,e))}save(){let{animal:e}=this.host.current(),t=sk(this.input.value)||CO(e,e=>this.isTaken(e)),n=this.library.save(t,e,new Date);n.ok&&(this.host.setName(t),this.input.value=t,this.input.blur()),this.report(n,n.ok&&n.undo?`„${t}“ ist überschrieben.`:`„${t}“ ist gespeichert.`)}load({name:e,animal:t}){t&&(this.host.show(t,e),this.input.value=e,this.refresh(),t.replaced.length>0?this.say(`Einige Teile dieses Tieres sind hier unbekannt und wurden ersetzt.`):this.host.close())}rename(e,t){let n=sk(t);if(!n){this.say(`Bitte gib einen Namen ein.`);return}let r=this.library.rename(e,n);if(r.ok){this.renaming=null;let t=this.host.current().name;t!==null&&ck(t,e)&&(this.host.setName(n),this.input.value=n)}this.report(r,`Der neue Name ist „${n}“.`),r.ok&&this.focusEntry(n)}remove(e){this.renaming=null,this.report(this.library.remove(e),`„${e}“ ist gelöscht.`),this.undo&&TM(`saved-undo`).focus()}report(e,t){if(e.ok){let n=e.undo&&dk(e.undo.entry);n&&!this.holds(n.animal)&&this.host.removed(n),this.refresh(),this.say(t,e.undo)}else this.say(SM[e.problem])}say(e,t=null){this.undo=t,TM(`saved-message`).hidden=e===``,TM(`saved-text`).textContent=e,TM(`saved-undo`).hidden=t===null,e&&(TM(`saved`).scrollTop=0)}syncSaveButton(){TM(`saved-save`).textContent=this.isTaken(sk(this.input.value))?`Überschreiben`:`Speichern`}refresh(){let{animals:e,problem:t}=this.library.list();this.animals=e;let{name:n}=this.host.current();return TM(`saved-empty`).hidden=e.length>0,TM(`saved-list`).replaceChildren(...e.map(e=>e.name===this.renaming?this.renameRow(e.name):this.row(e,n!==null&&ck(n,e.name)))),this.refreshKept(),this.syncSaveButton(),t}row(e,t){var n;let r=document.createElement(`li`);r.dataset.name=e.name;let i=(n=e.savedAt)==null?void 0:n.toLocaleDateString(`de`,{timeZone:`Europe/Berlin`,day:`numeric`,month:`numeric`,year:`numeric`}),a=eN(e.name,e.animal?`${tN(e.animal)}${i?` · ${i}`:``}`:`Nicht lesbar in dieser Version`);a.disabled=e.animal===null,t&&a.setAttribute(`aria-current`,`true`),a.addEventListener(`click`,()=>this.load(e));let o=nN(wM.share,`„${e.name}“ teilen`);o.disabled=e.animal===null,o.addEventListener(`click`,()=>e.animal&&this.host.share(e.animal,e.name));let s=nN(wM.rename,`„${e.name}“ umbenennen`);s.addEventListener(`click`,()=>{this.renaming=e.name,this.say(``),this.refresh();let t=TM(`saved-list`).querySelector(`input`);t.focus(),t.select()});let c=nN(wM.remove,`„${e.name}“ löschen`);return c.addEventListener(`click`,()=>this.remove(e.name)),r.append(a,o,s,c),r}renameRow(e){let t=document.createElement(`li`),n=document.createElement(`form`),r=document.createElement(`input`),i=document.createElement(`button`),a=document.createElement(`button`);r.value=e,r.maxLength=40,r.autocomplete=`off`,r.enterKeyHint=`done`,r.setAttribute(`aria-label`,`Neuer Name`),i.textContent=`OK`,i.className=`ok`,a.type=`button`,a.textContent=`Abbrechen`;let o=()=>{this.renaming=null,this.say(``),this.refresh(),this.focusEntry(e)};return a.addEventListener(`click`,o),n.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),o())}),n.addEventListener(`submit`,t=>{t.preventDefault(),this.rename(e,r.value),this.renaming!==null&&r.focus()}),n.append(r,i,a),t.append(n),t}focusEntry(e){var t;let n=[...TM(`saved-list`).children].find(t=>t.dataset.name===e);n==null||(t=n.querySelector(`button:enabled`))==null||t.focus()}};function eN(e,t){let n=document.createElement(`button`);return n.className=`load`,n.append(Object.assign(document.createElement(`strong`),{textContent:e}),Object.assign(document.createElement(`small`),{textContent:t})),n}function tN(e){let t=SO(e).map(e=>_b[e].label),n=t.length>3?` und ${t.length-3} mehr`:``;return`${t.slice(0,3).join(`, `)}${n}`}function nN(e,t){let n=document.createElement(`button`);return n.className=`icon`,n.setAttribute(`aria-label`,t),n.innerHTML=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e}" /></svg>`,n}var rN=[[`#8fc7d8`,`Hellblau`],[`#f4f1e8`,`Creme`],[`#f3c6cf`,`Rosa`],[`#b9d9a8`,`Hellgrün`],[`#f2c94c`,`Gelb`],[`#2f4858`,`Dunkelblau`],[`#1f2220`,`Schwarz`]],iN={meadow:0x9fbf6c,steppe:0xcdb471,desert:0xe8cd92,stones:0xa9aaa2,mountains:8359818,water:2981791,underwater:0xd9cc98,city:9409690,stable:9067835,apartment:0xc69a6b},aN=class{constructor(e,t,n){this.root=e,this.scenery=t,this.changed=n;let r=document.createElement(`div`);r.className=`paints`,r.id=`scenery-paints`;for(let[e,t]of rN){let n=document.createElement(`button`);n.setAttribute(`aria-label`,t),n.dataset.paint=e,n.style.background=e,n.addEventListener(`click`,()=>this.set({color:e})),r.append(n)}this.color=Object.assign(document.createElement(`input`),{type:`color`});let i=document.createElement(`label`);i.append(this.color,`Eigene Farbe`),this.color.addEventListener(`input`,()=>this.set({color:this.color.value})),r.append(i);let a=document.createElement(`p`);a.id=`scenery-hint`,e.replaceChildren(this.choice(`backdrop`,`Ort`,x5,`places`),r,this.choice(`time`,`Tageszeit`,S5,`pairs`),a,this.choice(`clouds`,`Wolken`,C5,`triples`),this.choice(`weather`,`Wetter`,w5,`pairs`),this.choice(`body`,`Am Himmel`,T5,`triples`)),this.sync()}set(e){this.scenery=l(l({},this.scenery),e),this.sync(),this.changed(this.scenery)}choice(e,t,n,r){let i=document.createElement(`fieldset`),a=document.createElement(`legend`);a.textContent=t;let o=document.createElement(`div`);o.className=`choices ${r}`;for(let[t,r]of n){let n=document.createElement(`label`),i=Object.assign(document.createElement(`input`),{type:`radio`,name:`scenery-${e}`,value:t});i.addEventListener(`change`,()=>this.set({[e]:t}));let a=document.createElement(`span`);e===`backdrop`&&a.append(Object.assign(document.createElement(`i`),{ariaHidden:`true`})),a.append(r),n.append(i,a),o.append(n)}return i.id=`scenery-${e}`,i.append(a,o),i}sync(){let{scenery:e,root:t}=this;for(let n of t.querySelectorAll(`input[type=radio]`)){n.checked=e[n.name.slice(8)]===n.value;let t=n.parentElement.querySelector(`i`);t&&(t.style.background=this.preview(n.value))}let n=e.backdrop===`plain`;t.querySelector(`#scenery-paints`).hidden=!n;for(let n of t.querySelectorAll(`[data-paint]`))n.setAttribute(`aria-pressed`,String(n.dataset.paint===e.color));this.color.value=e.color;let r=e7(e);for(let e of[`clouds`,`weather`,`body`])t.querySelector(`#scenery-${e}`).hidden=!r;let i=t.querySelector(`#scenery-hint`);i.textContent=n?`Vor der einfarbigen Wand ist kein Himmel zu sehen.`:t7(e)?`Himmel und Wetter siehst du hier durch die Fenster.`:`Unter Wasser ist kein Himmel zu sehen.`,i.hidden=r&&!t7(e)}preview(e){if(e===`plain`)return this.scenery.color;let{sky:t,tint:n}=c7(l(l({},this.scenery),{},{backdrop:e})),r=ix(iN[e]);return`linear-gradient(${lx(t[2])} 0 20%, ${lx(t[0])} 58%, ${lx([r[0]*n[0],r[1]*n[1],r[2]*n[2]])} 58%)`}},oN=e=>document.getElementById(e),sN=class{constructor(e){this.toggled=e,this.link=oN(`share-link`),this.title=``,this.modules=1,this.opener=null,this.link.addEventListener(`focus`,()=>this.link.select()),oN(`share-copy`).addEventListener(`click`,()=>void this.copy()),oN(`share-send`).addEventListener(`click`,()=>void this.send()),oN(`share-close`).addEventListener(`click`,()=>this.close()),window.addEventListener(`resize`,()=>this.fit())}get isOpen(){return!oN(`share`).hidden}open(e,t){let[n,r]=function(e,t,n){let r=new URL(e);r.hash=``,r.username=r.password=``;let[i,a]=wk(t,n).split(`-`);return[`${r.href.replace(/#$/,``)}#${i}-`,a]}(location.href,e,t);this.title=t==null?`Ein Tier aus dem Zoo`:t,this.opener=document.activeElement,oN(`share-title`).textContent=t?`„${t}“ teilen`:`Tier teilen`,this.link.value=n+r,oN(`share-send`).hidden=typeof navigator.share!=`function`;let a=!0;try{let e=f(r,n);this.modules=e.size,i(oN(`share-qr`),e,`QR-Code mit dem Link zu diesem Tier`)}catch(e){a=!1}oN(`share-qr`).hidden=!a,this.say(a?(e=>/^(localhost|.*\.localhost|127\.[\d.]+|\[::1\]|)$/i.test(e))(location.hostname)?`Achtung: Diese Adresse funktioniert nur auf diesem Gerät.`:`Mit der Handykamera scannen oder den Link weitergeben.`:`Diese Adresse ist zu lang für einen QR-Code. Gib stattdessen den Link weiter.`),oN(`share`).hidden=!1,this.fit(),this.toggled(!0),oN(`share-close`).focus()}close(){this.isOpen&&(oN(`share`).hidden=!0,this.toggled(!1),this.opener instanceof HTMLElement&&this.opener.focus())}fit(){let e=oN(`share-qr`).querySelector(`svg`);if(!e||!this.isOpen)return;let t=Math.floor(oN(`share-qr`).clientWidth*window.devicePixelRatio/this.modules);e.style.width=t>0?`${t*this.modules/window.devicePixelRatio}px`:``}async copy(){this.say(await bA(this.link)?`Der Link ist kopiert.`:`Kopieren geht hier nicht von selbst. Der Link ist markiert, kopiere ihn von Hand.`)}async send(){try{await navigator.share({title:this.title,url:this.link.value})}catch(e){(e==null?void 0:e.name)!==`AbortError`&&this.say(`Das Teilen hat nicht geklappt. Kopiere stattdessen den Link.`)}}say(e){oN(`share-text`).textContent=e}},cN=3,lN=.0022,uN=22,dN=.0015,fN=class{constructor(e,t){this.weights=t,this.at=new V,this.moved=new V,this.start=new V,this.handle=null,this.pose={},this.from={},this.position=new V,this.approaching=!1,this.last=new V,this.poser=new gT(e,void 0,null),this.poser.heft.calm=!0,this.check=new xS(e,t)}grab(e,t,n,r,i){return this.poser.terrain=r,this.poser.ease=i,this.handle=e,this.from=this.pose=t,this.place(t,n,this.start),this.position.copy(this.start),this.start}pull(e,t,n,r){let{handle:i}=this;if(!i)return this.pose;let a=i.foot?this.step(e):this.solve(i.freedoms,e,t,n,r),o=this.pose;this.pose=this.check.between(o,this.relaxed(a));let s=this.last.copy(this.position);return this.place(this.pose,r,this.position),this.approaching=s.distanceTo(this.position)>.002,this.pose}relaxed(e){let{handle:t,from:n}=this,r=l({},e);for(let e of[`trunk1`,`trunk2`,`tail0`])t.freedoms.some(t=>t.joint===e)||(n[e]?r[e]=n[e]:delete r[e]);return r}step(e){var t;let n=this.handle.foot,r=rC(n),i=this.poser.rig.metres(n),a=(t=this.from[r])==null?[0,0,0]:t,o=this.moved.copy(e).sub(this.start).divideScalar(i),s=[a[0]+o.x,a[1]+o.y,a[2]+o.z].map((e,t)=>db(r,t,e));return s[1]<8&&(s[1]=0),l(l({},this.pose),{},{[r]:s})}solve(e,t,n,r,i){let{at:a,moved:o}=this,s={};for(let e of tb)this.pose[e]&&(s[e]=[...this.pose[e]]);for(let{joint:t}of e)s[t]!=null||(s[t]=[0,0,0]);let c=e.map(()=>[0,0]);for(let l=0;l<cN;l++){this.place(s,i,a);let l=o.copy(t).sub(a).dot(n),u=o.dot(r);if(Math.hypot(l,u)<dN)break;let[d,f,p]=[lN*lN,0,lN*lN],[m,h,g]=[a.x,a.y,a.z];e.forEach(({joint:e,axis:t,share:a},_)=>{let v=s[e],y=v[t],b=db(e,t,y+1)===y+1?1:-1;v[t]=y+b,this.place(s,i,o),v[t]=y,o.x-=m,o.y-=h,o.z-=g;let x=c[_];x[0]=o.dot(n)/b,x[1]=o.dot(r)/b;let S=x[0]*l+x[1]*u;db(e,t,y+Math.sign(S)*.01)===y&&(x[0]=x[1]=0);let C=a*a;d+=C*x[0]*x[0],f+=C*x[0]*x[1],p+=C*x[1]*x[1]});let _=d*p-f*f,[v,y]=[(p*l-f*u)/_,(d*u-f*l)/_];e.forEach(({joint:e,axis:t,share:n},r)=>{let i=n*n*(c[r][0]*v+c[r][1]*y),a=lb(e)?uN/2:uN;s[e][t]=db(e,t,s[e][t]+Math.min(a,Math.max(-a,i)))})}return s}place(e,t,n){let{poser:r,weights:i}=this,{bone:a,offset:o}=this.handle;r.setPosture({pose:e,weights:i},!1),r.update(t),n.set(...o).applyQuaternion(r.worldRotation[a]).add(r.worldPosition[a])}},pN=(e,t=1)=>[0,1,2].map(n=>({joint:e,axis:n,share:t})),mN=(e,t=1)=>pN(e,t).map(e=>e.axis===0?e:l(l({},e),{},{share:t*.55})),hN=(e,t,n=1)=>({joint:e,axis:t,share:n}),gN={legFrontLeft:`vorn links`,legFrontRight:`vorn rechts`,legHindLeft:`hinten links`,legHindRight:`hinten rechts`},_N=({bones:e},t)=>e.flatMap((e,n)=>e.name.startsWith(t)?[n]:[]),vN=44,yN=50,bN=60,xN=30,SN=14,CN=[`federleicht`,`sehr leicht`,`leicht`,`etwas leichter`,`normal`,`etwas schwerer`,`schwer`,`sehr schwer`,`bleischwer`],wN=e=>CN[e+4],TN=`Ziehe an einem Punkt. Tippe ihn an, um sein Gewicht zu ändern.`,EN=class{constructor(e,t){this.find=e,this.host=t,this.isOpen=!1,this.isTrying=!1,this.pose={},this.weights={},this.history=[],this.points=[],this.order=new Uint8Array,this.lines=[],this.chosen=null,this.solver=null,this.drag=null,this.weighing=null,this.right=new V,this.up=new V,this.wanted=new V,this.pending=!1,this.context=this.canvas.getContext(`2d`),e(`skeleton-ok`).addEventListener(`click`,()=>this.close()),e(`skeleton-undo`).addEventListener(`click`,()=>this.undo()),e(`skeleton-reset`).addEventListener(`click`,()=>this.resetPoint()),e(`skeleton-clear`).addEventListener(`click`,()=>this.change({},{})),e(`skeleton-try`).addEventListener(`click`,()=>this.try(!this.isTrying));let n=this.slider;n.addEventListener(`input`,()=>this.weigh(Number(n.value),!1)),n.addEventListener(`change`,()=>this.weigh(Number(n.value),!0))}get canvas(){return this.find(`bones`)}get slider(){return this.find(`skeleton-weight`).querySelector(`input`)}get dragging(){return this.drag!==null}get debug(){return{open:this.isOpen,chosen:this.chosen,trying:this.isTrying,steps:this.history.length,points:this.points.filter(e=>e.shown).map(({handle:e,x:t,y:n})=>({id:e.id,label:e.label,x:t,y:n}))}}open(){let e=this.host.skeleton();e&&!this.isOpen&&(this.isOpen=!0,this.isTrying=!1,this.history=[],this.chosen=null,this.adopt(e),this.find(`skeleton`).hidden=!1,this.canvas.hidden=this.find(`handles`).hidden=!1,this.sync())}adopt(e){if(!this.isOpen)return;this.release();let t=CS(e);this.pose=l(l({},e.shaping.pose),t.pose),this.weights=l({},e.shaping.weights),this.solver=null,this.lines=function(e){let{bones:t,legs:n}=e,r=[],i=e=>t.findIndex(t=>t.name===e),a=e=>Math.abs(t[e].rest[0])<.05?0:Math.sign(t[e].rest[0]),o=(e,t=[0,0,0])=>({bone:e,offset:t}),s=(e,t,n)=>r.push({from:e,to:t,width:n,side:a(t.bone)||a(e.bone)}),c=[`pelvis`,`spine`,`chest`,`neck`,`nape`,`head`].map(i);for(let e=1;e<c.length;e++)s(o(c[e-1]),o(c[e]),1.25);let l=n=>o(n,pS(e,n).map((e,r)=>e-t[n].rest[r]));s(o(i(`head`)),l(i(`head`)),1.25);let u=(e,t,n)=>{if(t.length!==0){e>=0&&s(o(e),o(t[0]),n*.7);for(let e=1;e<t.length;e++)s(o(t[e-1]),o(t[e]),n);s(o(t[t.length-1]),l(t[t.length-1]),n*.85)}};u(i(`pelvis`),_N(e,`tail.seg`),.8),u(i(`head`),_N(e,`nose.seg`),.8);for(let t of[`Left`,`Right`])u(-1,_N(e,`ear${t}.`),.6);for(let e of[`L`,`R`])u(i(`chest`),t.flatMap((t,n)=>t.name.startsWith(`wings.`)&&t.name.endsWith(e)?[n]:[]),.8);for(let t of p6){let r=i(t.startsWith(`legFront`)?`chest`:`pelvis`);if(n[t]){let{upper:i,lower:a,foot:c}=n[t];s(o(r),o(i),.8),s(o(i),o(a),1.1),s(o(a),o(c),1),s(o(c),o(c,nx(e,_6(t))),.8)}else u(r,_N(e,`${t}.`),.8)}return r}(e).map(e=>({line:e,a:{x:0,y:0,distance:0},b:{x:0,y:0,distance:0}})),this.points=function(e){let{bones:t,legs:n,legSlots:r,swims:i,stance:a}=e,o=e=>t.findIndex(t=>t.name===e),s=[],c=(e,t,n,r,i,a,o={})=>{var c,l,u,d;if(r<0)return;let f=(c=o.joints)==null?[...new Set(a.filter(({share:e})=>e>=.5).map(({joint:e})=>e))]:c;s.push({id:e,label:t,slot:n,bone:r,rank:i,freedoms:a,joints:f,offset:(l=o.offset)==null?[0,0,0]:l,side:(u=o.side)==null?0:u,foot:(d=o.foot)==null?null:d})},l=n=>pS(e,n).map((e,r)=>e-t[n].rest[r]),u=new Set(r.map(e=>e.startsWith(`legFront`))).size,d=!i&&(a===2?r.length>0:u===2);d&&c(`body`,`Körper`,`belly`,o(`spine`),4,pN(`body`)),c(`chest`,`Brust`,`chest`,o(`chest`),6,[...pN(`back`),hN(`torso`,0,.4),hN(`torso`,1,.4),...d?[hN(`body`,1,.3),hN(`body`,0,.3),hN(`body`,2,.3)]:[]]),c(`rump`,`Becken`,`rump`,o(`pelvis`),7,[hN(`torso`,0),hN(`torso`,1),...d?[hN(`torso`,2,.6),hN(`body`,1,.45),hN(`body`,0,.3),hN(`body`,2,.3)]:[]]),c(`neck`,`Hals`,`head`,o(`nape`),9,mN(`neck`)),c(`head`,`Kopf`,`head`,o(`head`),1,[...mN(`neck`),...mN(`nape`)],{joints:[`neck`,`nape`,`head`]}),c(`snout`,`Schnauze`,`nose`,o(`head`),8,[...mN(`head`),...mN(`nape`,.35)],{offset:l(o(`head`)),joints:[`head`]});let f=(t,n,r,i,a)=>{let o=_N(e,t);if(o.length===0)return;let s=o[Math.ceil(o.length/2)];o.length>1&&c(`${r}Middle`,a[0],i,s,13,[...mN(n[0]),...mN(n[1],.6)],{joints:n.slice(0,2)});let u=o[o.length-1];c(`${r}Tip`,a[1],i,u,2,[...mN(n[0],.7),...mN(n[1],.9),...mN(n[2])],{offset:l(u),joints:[...n]})};f(`tail.seg`,[`tail0`,`tail1`,`tail2`],`tail`,`tail`,[`Schwanzmitte`,`Schwanzspitze`]),f(`nose.seg`,[`trunk0`,`trunk1`,`trunk2`],`trunk`,`nose`,[`Rüsselmitte`,`Rüsselspitze`]);for(let[n,r,i]of[[`Left`,`L`,`Link`],[`Right`,`R`,`Recht`]]){let a=n===`Left`?1:-1,s=o(`ear${n}.tip`),[u,d]=s>=0?[t[t[s].parent].rest,pS(e,s)]:[[0,0,0],[0,0,0]];Math.hypot(...d.map((e,t)=>e-u[t]))>.14&&c(`ear${n}`,`${i}es Ohr`,`ear${n}`,s,11,pN(`ear${n}`),{offset:l(s),side:a});let[f,p]=[o(`wings.hand${r}`),o(`wings.tip${r}`)];c(`wing${n}`,`${i}er Flügel`,`wings`,f,12,pN(`wing${n}`),{side:a}),p>=0&&c(`wingTip${n}`,`${i}e Flügelspitze`,`wings`,p,3,[...pN(`wingTip${n}`),...pN(`wing${n}`,.6)],{offset:l(p),side:a})}for(let t of p6){let r=cC(e,t),i=t.endsWith(`Left`)?1:-1,a=gN[t];if(r===`fin`){let e=o(`${t}.upper`);c(`fin${nC(t)}`,`Flosse ${a}`,t,e,5,pN(aC(t)),{offset:l(e),side:i});continue}if(r===null)continue;let{lower:s,foot:u}=n[t],f=nx(e,_6(t));r===`arm`?(c(`elbow${nC(t)}`,`Ellenbogen ${i>0?`links`:`rechts`}`,t,s,10,pN(oC(t)),{side:i}),c(`hand${nC(t)}`,`Hand ${i>0?`links`:`rechts`}`,_6(t),u,0,[...pN(oC(t),.7),hN(sC(t),0)],{offset:f,side:i})):(c(`knee${nC(t)}`,`Knie ${a}`,t,s,10,[hN(iC(t),0),hN(rC(t),0,.4),hN(rC(t),2,.4),...d?[hN(`body`,1,.4),hN(`body`,2,.2)]:[]],{side:i,joints:[iC(t)]}),c(`foot${nC(t)}`,`Fuß ${a}`,_6(t),u,0,pN(rC(t)),{offset:f,side:i,foot:t}))}return s}(e).map(e=>({handle:e,button:this.createButton(e),x:0,y:0,distance:0,rank:e.rank,shown:!1})),this.order=Uint8Array.from(this.points,(e,t)=>t),this.find(`handles`).replaceChildren(...this.points.map(({button:e})=>e)),this.points.some(({handle:e})=>e.id===this.chosen)||(this.chosen=null)}close(){this.isOpen&&(this.release(),this.isOpen=this.isTrying=!1,this.solver=null,this.find(`skeleton`).hidden=this.canvas.hidden=this.find(`handles`).hidden=!0,this.find(`handles`).replaceChildren(),this.points=[],this.lines=[],this.canvas.width=this.canvas.height=0,this.host.closed())}grab(e,t){if(!this.isOpen||this.isTrying||this.drag)return!1;let n=null,r=26;for(let i of this.points){let a=Math.hypot(i.x-e,i.y-t);i.shown&&a<=r&&([n,r]=[i,a])}return n?(this.take(n,e,t),!0):!1}take(e,t,n){let r=this.host.stage(),i=this.host.skeleton();this.chosen=e.handle.id,this.solver!=null||(this.solver=new fN(i,this.weights)),r.held=!0;let a=this.solver.grab(e.handle,this.pose,this.host.motion(),r.terrain,r.ease).clone();this.drag={handle:e.handle,before:this.posture,x:t,y:n,dx:e.x-t,dy:e.y-n,moved:!1,start:a},this.sync()}moveTo(e,t){this.drag&&(!this.drag.moved&&Math.hypot(e-this.drag.x,t-this.drag.y)<4||(Object.assign(this.drag,{x:e,y:t,moved:!0}),this.pending=!0))}release(){let{drag:e}=this;if(e){for(let e=0;e<8&&this.pending;e++)this.follow();this.pending=!1,this.drag=null,this.host.stage().held=!1,e.moved&&this.keep(e.before),this.sync()}}follow(){let{drag:e,solver:t,right:n,up:r,wanted:i}=this;if(this.pending=!1,!e||!t)return;let a=this.host.stage();a.axes(n,r);let o=e.handle.foot!==null&&r.y<.55;a.under(e.x+e.dx,e.y+e.dy,e.handle.foot?e.start:t.position,o,i)&&(o&&(n.set(1,0,0),r.set(0,0,1)),this.pose=t.pull(i,n,r,this.host.motion()),this.pending=t.approaching,this.host.show(this.posture,!1))}nudge(e,t){let n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[t];return!n||this.drag||this.isTrying?!1:(this.take(e,e.x,e.y),this.moveTo(e.x+n[0]*SN,e.y+n[1]*SN),this.release(),!0)}get posture(){return{pose:this.pose,weights:this.weights}}keep(e){let t=({pose:e,weights:t})=>{var n,r;return JSON.stringify([(n=fb(e))==null?0:n,(r=mb(t))==null?0:r])};t(e)!==t(this.posture)&&(this.history.push(e),this.history.length>bN&&this.history.shift()),this.host.show(this.posture,!0)}change(e,t){let n=this.posture;this.pose=e,this.setWeights(t),this.keep(n),this.sync()}setWeights(e){this.weights=e,this.solver=null}undo(){var e,t;let n=this.history.pop();n&&(this.pose=(e=n.pose)==null?{}:e,this.setWeights((t=n.weights)==null?{}:t),this.host.show(this.posture,!0),this.sync())}resetPoint(){let e=this.current;if(!e)return;let t=l({},this.pose);for(let n of e.joints)delete t[n];let n=this.weights,r=e.slot,{[r]:i}=n,a=av(n,[r].map(o));this.change(t,a)}weigh(e,t){let n=this.current;n&&(this.weighing!=null||(this.weighing=this.posture),this.setWeights(l(l({},this.weights),{},{[n.slot]:e})),t?(this.keep(this.weighing),this.weighing=null):this.host.show(this.posture,!1),this.sync())}try(e){this.release(),this.isTrying=e,this.canvas.hidden=this.find(`handles`).hidden=e,this.host.trying(e),this.sync()}get current(){var e,t;return(e=(t=this.points.find(({handle:e})=>e.id===this.chosen))==null?void 0:t.handle)==null?null:e}createButton(e){let t=document.createElement(`button`);return t.className=`handle`,t.setAttribute(`aria-label`,e.label),t.addEventListener(`click`,()=>{this.chosen=e.id,this.sync()}),t.addEventListener(`keydown`,t=>{let n=this.points.find(t=>t.handle===e);n&&this.nudge(n,t.key)&&t.preventDefault()}),t}sync(){var e,t;let n=this.current,r=n?(e=this.weights[n.slot])==null?0:e:0;this.find(`skeleton-name`).textContent=this.isTrying?`Ausprobieren`:(t=n==null?void 0:n.label)==null?`Skelett bearbeiten`:t,this.find(`skeleton-hint`).textContent=TN,this.find(`skeleton-hint`).hidden=n!==null||this.isTrying,this.find(`skeleton-motion`).hidden=!this.isTrying,this.find(`skeleton-weight`).hidden=!n||this.isTrying,this.find(`skeleton-weight`).querySelector(`output`).textContent=wN(r),this.slider.value=String(r),this.slider.setAttribute(`aria-valuetext`,wN(r));let i=e=>this.find(e),[a,o]=[fb(this.pose),mb(this.weights)];for(let e of[`skeleton-undo`,`skeleton-clear`,`skeleton-reset`])i(e).hidden=this.isTrying;i(`skeleton-undo`).disabled=this.history.length===0,i(`skeleton-clear`).disabled=!a&&!o,i(`skeleton-reset`).disabled=!n||!(n.joints.some(e=>a==null?void 0:a[e])||o!=null&&o[n.slot]),i(`skeleton-try`).setAttribute(`aria-pressed`,String(this.isTrying)),i(`skeleton-try`).textContent=this.isTrying?`Weiter bear­beiten`:`Auspro­bieren`;for(let{handle:e,button:t}of this.points){var s;t.setAttribute(`aria-pressed`,String(e.id===this.chosen));let n=(s=this.weights[e.slot])==null?0:s;t.dataset.weight=n>0?`heavy`:n<0?`light`:``,t.style.setProperty(`--size`,`${24+2.5*n}px`)}}update(){this.isOpen&&this.pending&&this.follow()}draw(){if(!this.isOpen||this.isTrying)return;let e=this.host.stage(),{points:t,chosen:n,drag:r}=this,i=Math.sign(e.eye.x)||1,a=this.host.free();for(let r of t){let{handle:t}=r,o=e.locate(t.bone,t.offset,r)&&r.x>0&&r.x<window.innerWidth&&r.y>0&&r.y<a,s=t.id===n;r.rank=o?s?-1:t.rank+(t.side===-i?xN:0):1/0}r||function(e,t){for(let n=1;n<t.length;n++){let r=t[n],i=n-1;for(;i>=0&&e[t[i]].rank>e[r].rank;i--)t[i+1]=t[i];t[i+1]=r}for(let n=0;n<t.length;n++){let r=e[t[n]];if(r.rank===1/0){r.shown=!1;continue}let i=r.shown?vN:yN,a=!0;for(let o=0;o<n&&a;o++){let n=e[t[o]];n.shown&&Math.hypot(n.x-r.x,n.y-r.y)<i&&(a=!1)}r.shown=a}}(t,this.order);for(let{button:e,x:n,y:r,shown:a,handle:o}of t)e.hidden===a&&(e.hidden=!a),a&&(e.style.transform=`translate(${n.toFixed(1)}px, ${r.toFixed(1)}px)`,e.classList.toggle(`far`,o.side===-i));this.drawBones(e,i)}drawBones(e,t){let{canvas:n,context:r,lines:i}=this;if(!r)return;let a=Math.min(1.5,window.devicePixelRatio||1),[o,s]=[Math.round(window.innerWidth*a),Math.round(window.innerHeight*a)];n.width!==o||n.height!==s?Object.assign(n,{width:o,height:s}):r.clearRect(0,0,o,s),r.setTransform(a,0,0,a,0,0),r.lineCap=`round`;for(let t of i)e.locate(t.line.from.bone,t.line.from.offset,t.a),e.locate(t.line.to.bone,t.line.to.offset,t.b);for(let n=0;n<3;n++){let a=n===0?-t:n===1?0:t;r.globalAlpha=n===0?.42:1;for(let{line:t,a:n,b:o}of i){if(t.side!==a)continue;let i=Math.max(3,Math.min(16,e.metreAt((n.distance+o.distance)/2)*.075))*t.width;eP(r,n.x,n.y,o.x,o.y,i)}}r.globalAlpha=1}};function eP(e,t,n,r,i,a){for(let o=0;o<2;o++){let s=o===0?2.6:0;e.strokeStyle=e.fillStyle=o===0?`#3b4a50`:`#fffaf0`,e.lineWidth=a*.62+s,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke(),e.beginPath(),e.arc(t,n,a*.55+s/2,0,Math.PI*2),e.moveTo(r+a*.55+s/2,i),e.arc(r,i,a*.55+s/2,0,Math.PI*2),e.fill()}}var tP=`#modelle`,nP=1e3,rP=class{constructor(e,t,n=()=>Date.now()){this.host=e,this.win=t,this.now=n,this.depth=0,this.leaving=null,this.planned=!1;let r=iP(t.history.state);this.depth=r==null?0:r,r===null&&this.replace(t.location.hash),t.addEventListener(`popstate`,()=>this.follow()),t.addEventListener(`hashchange`,()=>iP(t.history.state)===null&&this.follow())}begin(){this.win.location.hash===`#modelle`&&this.host.showGallery(!0),this.settle()}changed(){this.planned||(this.planned=!0,queueMicrotask(()=>{this.planned=!1,this.settle()}))}follow(){let{host:e,win:t}=this,n=iP(t.history.state),r=this.leaving!==null&&n!==null;if(this.leaving=null,this.depth=n==null?this.depth+1:n,n===null&&this.replace(t.location.hash),e.readAddress(),!r){let n=t.location.hash===tP;if(n!==e.galleryOpen()&&e.showGallery(n),!n)for(let t=e.count();t>this.depth&&(e.closeTop(),!(e.count()>=t));t=e.count());}this.settle()}settle(){let{host:e,win:t}=this;if(this.leaving!==null&&this.now()-this.leaving<nP)return;this.leaving=null;let n=e.galleryOpen(),r=t.location.hash===tP;if(n&&r)return;let i=e.count();if(i<this.depth&&!n)this.leaving=this.now(),t.history.go(i-this.depth);else if(i<=this.depth)n!==r&&this.replace(n?tP:``);else for(r&&this.replace(``);this.depth<i;)t.history.pushState({depth:++this.depth},``,this.address(n&&this.depth===i?tP:``))}replace(e){this.win.history.replaceState({depth:this.depth},``,this.address(e))}address(e){return this.win.location.pathname+this.win.location.search+e}},iP=e=>{let t=e==null?void 0:e.depth;return typeof t==`number`?t:null},aP=[`settings`,`parts`,`animals`,`saved`,`scenery`],$=e=>document.getElementById(e),oP=new V(0,.24,0),sP=`Pause
keine 3D-Bilder`,cP=200,lP=1.32,uP=.7,dP=e=>h6(e)||x6(e),fP=.12,pP={damaged:`Dieser Link ist unvollständig oder beschädigt. Lass ihn dir noch einmal schicken.`,newer:`Dieses Tier stammt aus einer neueren Version. Lade die Seite neu und öffne den Link noch einmal.`},mP=class{constructor(e){var t,n;this.selection=vb(`elephant`),this.shaping=E6,this.savedName=null,this.remembered=``,this.restored=!1,this.linked=!1,this.stash=new dA(gP()),this.fetched=null,this.note=null,this.received=function(e){try{return e.getItem(ak)}catch(e){return null}}(gP()),this.reframe=!1,this.level=3,this.scenery=function(e){try{var t;return r7(JSON.parse((t=e.getItem(i7))==null?`null`:t))}catch(e){return E5}}(gP()),this.motionChoice=function(e){try{let t=e.getItem(vA);return b1(t)?t:`stand`}catch(e){return`stand`}}(gP()),this.trial=null,this.pictures=new _M($(`part-options`)),this.options=null,this.motion=c0(),this.pausedFrom=null,this.redraw=0,this.resting=!1,this.looping=!1,this.frames=0,this.flat=new fE($(`flat`)),this.active=null,this.rig=null,this.build=null,this.buildWaiter=null,this.gestures=new yO,this.spots=[],this.lastFrame=0,this.frameWaiters=[],this.benchmarkView=null,this.benchmark=null,this.showMarkers=function(e){try{return e.getItem(yA)!==`no`}catch(e){return!0}}(gP()),this.dust=new oO($(`dust`)),this.changing=null,this.bottomInset=0,this.framed=1,this.wholeDistance=1/0,this.occluded=new Set,this.occlusionCheck=0,this.clearance=()=>1/0,this.statsFrames=0,this.statsSince=0,this.gpu=wD.gpuName(),this.mode=(t=function(e){try{let t=e.getItem(hA);return t===`performance`||t===`highQuality`?t:null}catch(e){return null}}(gP()))==null?mA({userAgent:navigator.userAgent,gpu:this.gpu}):t,this.stage=new wD($(`stage`),this.mode),this.stage.setScenery(this.scenery),this.builder=new pA(e(),e=>this.showBuild(e),e=>this.failBuild(e)),this.trail=new rP({count:()=>this.openThings,closeTop:()=>this.closeTop(),galleryOpen:()=>this.gallery.isOpen,showGallery:e=>e?this.gallery.open():this.gallery.close(),readAddress:()=>this.openLink()},window),this.markers=l6.map(e=>this.createMarker(e)),this.bindControls(),this.bindShapeControls(),this.bindGestures($(`stage`)),this.createPartList(),this.createAnimalList(),this.saved=new EM(gP(),{current:()=>({animal:{selection:this.selection,shaping:this.shaping},name:this.savedName}),show:(e,t)=>{this.keepOwn(e),this.showAnimal(e,t)},kept:()=>this.stash.list(),fetch:e=>this.fetchBack(e),removed:e=>hP(e.animal)||this.stash.keep(e,!0),setName:e=>{this.savedName=e,this.remember()},share:(e,t)=>this.share.open(e,t),close:()=>this.togglePanel(null)}),this.share=new sN(e=>this.blockBackground(e)),this.motions=new fj($,{choose:e=>this.chooseMotion(e),pause:e=>e?this.pause():this.resume(),toggled:()=>{this.motions.open&&this.togglePanel(null,!0),this.trail.changed(),this.layout(),this.resting&&this.drawFlat()}}),this.editor=new EN($,{stage:()=>this.stage,skeleton:()=>{var e,t;return(e=(t=this.build)==null?void 0:t.data.skeleton)==null?null:e},motion:()=>this.motion,show:(e,t)=>this.showPosture(e,t),closed:()=>this.leaveSkeleton(),trying:e=>{this.stage.idle=e?1:fP,this.trial=e&&this.motionChoice===`stand`?`walk`:null,this.motions.show(!1),this.syncMotion(),this.layout()},free:()=>window.innerHeight-this.bottomInset}),$(`skeleton-toggle`).addEventListener(`click`,()=>this.enterSkeleton());let r=window.matchMedia(`(prefers-reduced-motion: reduce)`);this.motion.calm=r.matches,(n=r.addEventListener)==null||n.call(r,`change`,()=>this.motion.calm=r.matches),new aN($(`scenery`),this.scenery,e=>this.setScenery(e)),this.gallery=new oj({createWorker:e,quality:()=>({mode:this.mode,level:this.level}),toggled:e=>this.coverByGallery(e),choose:e=>this.showSpecies(e)}),this.restoreAnimal(),$(`build`).textContent=`Build 34 (ce76846), 26.12.2026, 04:20 Uhr`,function(e,t){let n=document,r=document.documentElement;if(window.matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches){e.hidden=!0;return}let i=()=>{var e;return!!((e=n.fullscreenElement)==null?n.webkitFullscreenElement:e)},a=()=>{e.setAttribute(`aria-pressed`,String(i())),e.setAttribute(`aria-label`,i()?`Vollbild beenden`:`Vollbild`)},o=0,s=()=>{t.textContent=xA,t.hidden=!t.hidden,clearTimeout(o),o=window.setTimeout(()=>t.hidden=!0,9e3)};e.addEventListener(`click`,async()=>{try{var e;i()?await(n.exitFullscreen?n.exitFullscreen():(e=n.webkitExitFullscreen)==null?void 0:e.call(n)):r.requestFullscreen?await r.requestFullscreen({navigationUI:`hide`}):r.webkitRequestFullscreen?r.webkitRequestFullscreen():s()}catch(e){s()}}),t.addEventListener(`click`,()=>t.hidden=!0),document.addEventListener(`fullscreenchange`,a),document.addEventListener(`webkitfullscreenchange`,a)}($(`fullscreen`),$(`hint`)),$(`flat`).addEventListener(`click`,()=>this.togglePanel(null)),window.addEventListener(`resize`,()=>{this.layout(),this.resting&&(clearTimeout(this.redraw),this.redraw=window.setTimeout(()=>this.resting&&this.drawFlat(),150))}),document.addEventListener(`visibilitychange`,()=>{var e;document.hidden&&((e=this.benchmark)==null||e.abort())}),this.openLink()||(this.syncControls(),this.requestBuild()),this.startLoop(),this.trail.begin()}get debug(){var e,t,n;return{mode:this.stage.mode,ready:this.build!==null&&$(`busy`).hidden,triangles:this.stage.animalTriangles,memory:this.stage.memory,drawn:this.stage.drawn,selection:(e=this.build)==null?void 0:e.data.skeleton.selection,shaping:(t=this.build)==null?void 0:t.data.skeleton.shaping,active:this.active,motion:this.motionChoice,resting:this.resting,frames:this.frames,level:this.level,scenery:this.scenery,view:(n=this.rig)==null?void 0:n.view,spots:this.spots,dust:this.dust.particles,gallery:this.gallery.debug,skeleton:this.editor.debug}}requestBuild(e=null,t=!0){this.changing=this.dust.covering&&this.changing!==e?null:e,$(`busy`).hidden=!1,$(`busy`).classList.toggle(`spoken`,this.build!==null&&!this.resting),t&&this.build&&!this.benchmark&&!this.resting&&this.dust.cover(this.changing===null),this.builder.request({selection:this.selection,shaping:this.shaping,mode:this.mode,level:this.level})}requestPreview(){this.builder.request({selection:this.selection,shaping:this.shaping,mode:`performance`,level:1,preview:!0})}showBuild(e){var t;this.build={data:e},e.preview||($(`busy`).hidden=!0,this.fetched=null,this.remember()),this.dust.reveal();let{pose:n,weights:r}=this.shaping;e.preview||(e.skeleton.shaping=hb(e.skeleton.shaping,{pose:n,weights:r})),this.stage.setAnimal(e),this.editor.adopt(e.skeleton);let i=function(e){let{bones:t,shapes:n,legs:r,frames:i,jaw:a}=e,o={},s=e=>t.findIndex(t=>t.name===e),c=(e,n,r)=>{let{rest:i}=t[n];o[e]={bone:n,offset:[r[0]-i[0],r[1]-i[1],r[2]-i[2]]}};for(let t of m6)i[t]&&(o[t]={bone:r[v6(t)].foot,offset:nx(e,t)});let l=n.filter(e=>e.part===`head`&&e.bone===s(`head`)&&e.kind!==`capsule`),[u]=l;u&&u.kind!==`capsule`&&c(`hairHead`,s(`head`),ED(l,u.center,[.15,.85,-.5]));let d=s(`eyes.left`);d>=0?c(`hairBrows`,d,[t[d].rest[0]+.03,t[d].rest[1]+.2,t[d].rest[2]]):u&&u.kind!==`capsule`&&c(`hairBrows`,s(`head`),ED(l,u.center,[.35,.35,.85]));let f=n.find(e=>e.bone===(a==null?void 0:a.bone));if(a&&(f==null?void 0:f.kind)===`capsule`){let[t,n]=[yC([0,-1,0],e),yC([0,0,1],e)],[r,{to:i}]=[f.radii[1],f];c(`hairFace`,a.bone,[i[0],i[1]+t[1]*(r+.1),i[2]+t[2]*(r+.1)]),c(`tongue`,a.bone,[i[0],i[1]+n[1]*(r+.08)-t[1]*r*.4,i[2]+n[2]*(r+.08)-t[2]*r*.4])}let p=(e,[n,i])=>{var a;let o=(a=r[n])==null?r[i]:a;if(!o)return;let[s,l]=[t[o.upper].rest,t[o.lower].rest];c(e,o.upper,[s[0]*.45+l[0]*.55,s[1]*.45+l[1]*.55,s[2]*.45+l[2]*.55])};p(`hairArms`,[`legFrontLeft`,`legFrontRight`]),p(`hairLegs`,[`legHindLeft`,`legHindRight`]);let m=n.filter(e=>e.part===`belly`||e.part===`rump`),[h,g]=[s(`spine`),s(`pelvis`)];c(`hairBelly`,h,ED(m,t[h].rest,[.6,-Math.cos(e.pitch),Math.sin(e.pitch)])),c(`hairRump`,g,ED(m,t[g].rest,[.55,.25,-.8]));let _=n.filter(e=>e.part===`tail`),v=_[_.length-1];return(v==null?void 0:v.kind)===`capsule`?c(`hairTail`,v.bone,v.to):c(`hairTail`,g,ED(m,t[g].rest,[0,.45,-.9])),o}(e.skeleton);for(let t of this.markers){let{slot:n}=t,r=i[n];if(r&&t.offset.set(...r.offset),r||!cj[n]){t.bones=r?[r.bone]:[];continue}let a=cj[n].map(t=>e.skeleton.bones.findIndex(e=>e.name===`${n}.${t}`||f6(n)&&e.name===t)).filter(e=>e>=0);t.bones=n===`eyes`?a:a.slice(0,1)}this.measureBody();let{clearance:a}=this,o=hE(e.skeleton);this.rig?(this.rig.setClearance(a),this.active&&!e.preview&&this.rig.glideTo(l(l({},this.viewOf(o,this.active)),{},{azimuth:this.rig.view.azimuth,polar:this.rig.view.polar}))):(this.layout(),this.rig=new b5(fO(o,this.aspect())),this.rig.setClearance(a),this.rig.setFloor((e,t)=>this.stage.floorAt(e,t))),this.reframe&&!e.preview&&(this.reframe=!1,!this.active&&!this.pausedFrom&&this.rig.glideTo(l(l({},fO(o,this.aspect())),{},{azimuth:this.rig.goal.azimuth,polar:this.rig.goal.polar}))),this.wholeDistance=fO(o,this.aspect()).distance,this.resting&&this.drawFlat(),(t=this.buildWaiter)==null||t.resolve(),this.buildWaiter=null}measureBody(){var e;let t=new _8(hE(this.build.data.skeleton),0);this.clearance=(e,n,r)=>t.distance(e,n,r),(e=this.rig)==null||e.setClearance(this.clearance)}enterSkeleton(){if(!this.build||!this.rig||this.editor.isOpen)return;this.select(null),this.resume(),this.togglePanel(null),this.editor.open(),this.stage.idle=fP,this.syncControls(),this.layout();let e=fO(hE(this.build.data.skeleton),this.aspect()),t=this.build.data.skeleton.stance===2?1.06:this.aspect()<1?1:.86;this.rig.glideTo(l(l({},e),{},{distance:e.distance*t,azimuth:1.12,polar:1.36}))}leaveSkeleton(){this.stage.idle=1,this.stage.held=!1,this.trial=null,this.motions.show(!1),this.trail.changed(),this.syncControls(),this.layout(),this.rig&&this.build&&this.rig.glideTo(l(l({},fO(hE(this.build.data.skeleton),this.aspect())),{},{azimuth:this.rig.goal.azimuth,polar:this.rig.goal.polar}))}showPosture({pose:e,weights:t},n){this.build&&(this.shaping=n?hb(this.shaping,{pose:e,weights:t}):l(l({},this.shaping),{},{pose:e,weights:t}),this.stage.setPosture(this.shaping),n&&(this.stage.settlePosture(),this.measureBody(),this.wholeDistance=fO(hE(this.build.data.skeleton),this.aspect()).distance,this.remember()))}failBuild(e){if(!this.build&&this.restored){var t,n;let e=this.linked?this.stash.list()[0]:void 0,{linked:r}=this;e&&this.stash.drop(e.animal),this.linked||this.keepOwn({selection:vb(`elephant`),shaping:E6}),this.linked=!1,this.restored=e!==void 0,this.showAnimal((t=e==null?void 0:e.animal)==null?{selection:vb(`elephant`),shaping:E6}:t,(n=e==null?void 0:e.name)==null?null:n),r&&(this.note={kind:`problem`,text:`Das geteilte Tier lässt sich hier nicht darstellen.`}),this.syncNotice()}else $(`busy`).hidden=!0,this.dust.reveal(),this.buildWaiter?this.buildWaiter.reject(Error(e)):this.build||_P(`Beim Berechnen des Tieres ist ein Fehler aufgetreten: ${e}`),this.buildWaiter=null,this.build&&(this.selection=this.build.data.skeleton.selection,this.shaping=this.build.data.skeleton.shaping,this.savedName=null,this.remember(),this.stash.drop({selection:this.selection,shaping:this.shaping}),this.fetched&&this.stash.keep(this.fetched),this.fetched=null,this.syncNotice()),this.syncControls()}restoreAnimal(){let e=function(e){try{var t;return dk(pk((t=e.getItem(ik))==null?``:t))}catch(e){return null}}(gP());e&&({selection:this.selection,shaping:this.shaping}=e.animal,this.savedName=e.name,this.restored=!0,this.stash.drop(e.animal)),this.remembered=this.fingerprint({selection:this.selection,shaping:this.shaping}),this.syncNotice()}openLink(){var e;let t=function(e){if(!/^#?tier/i.test(e))return null;let t={ok:!1,problem:`damaged`};if(e.length>_k)return t;let n=gk.exec(e.replace(/%2D/gi,`-`));if(!n)return t;if(Number(n[1])>hk)return{ok:!1,problem:`newer`};let r=d(n[2].toUpperCase()),i=r.subarray(0,-2);if(r.length<3||lA(i)!==(r[r.length-2]<<8|r[r.length-1]))return t;try{let e=Ek(i),t=xO(eA(e));return t?{ok:!0,animal:t,name:rA(e.get(Ck.name))}:{ok:!1,problem:`newer`}}catch(e){return t}}(location.hash);if(!t)return!1;if(history.replaceState(history.state,``,location.pathname+location.search),(e=this.benchmark)==null||e.abort(),this.share.close(),this.togglePanel(null),!t.ok)return this.note={kind:`problem`,text:pP[t.problem]},this.syncNotice(),!1;let{selection:n,shaping:r,replaced:i}=t.animal,a={selection:n,shaping:r},o=t.name&&this.saved.freeName(t.name,a);return this.keepOwn(a),this.received=wk(a),((e,t)=>void mk(e,ak,t))(gP(),this.received),uk(gP(),{animal:a,name:o}),this.build||(this.restored=this.linked=!0),this.showAnimal(a,o),this.remembered=this.fingerprint(a),this.note={kind:`received`,text:`${o?`„${o}“`:`Das geteilte Tier`} ist da.${i.length>0?` Einige Teile sind hier unbekannt und wurden ersetzt.`:``}`},this.syncNotice(),!0}remember(){if(!this.build)return;let{selection:e,shaping:t}=this.build.data.skeleton,n=this.fingerprint({selection:e,shaping:t});n!==this.remembered&&(this.remembered=n,uk(gP(),{animal:{selection:e,shaping:t},name:this.savedName}))}fingerprint(e){return JSON.stringify([e,this.savedName])}setMode(e){e!==this.stage.mode&&(this.mode=e,this.stage.dispose(),this.stage=new wD($(`stage`),e),this.stage.showTongue=this.active===`tongue`,this.stage.idle=this.editor.isOpen&&!this.editor.isTrying?fP:1,this.benchmark||this.stage.setScenery(this.scenery),this.build&&this.stage.setAnimal(this.build.data),this.layout(),this.statsSince=0)}setScenery(e){this.scenery=e,function(e,t){try{e.setItem(i7,JSON.stringify(t))}catch(e){}}(gP(),e),this.stage.setScenery(e),this.syncMotion(),this.layout(),this.resting&&(clearTimeout(this.redraw),this.redraw=window.setTimeout(()=>this.resting&&this.drawFlat(),60))}chooseMotion(e){this.motionChoice=e,this.trial=null,function(e,t){try{e.setItem(vA,t)}catch(e){}}(gP(),e),this.resume(),this.syncMotion()}get currentMotion(){var e;return this.benchmark?`walk`:this.editor.isOpen?this.editor.isTrying?(e=this.trial)==null?this.motionChoice:e:`stand`:this.active?`stand`:this.motionChoice}select(e){this.editor.close(),e!==this.active&&(this.resume(),this.active=e,this.stage.showTongue=e===`tongue`,this.togglePanel(null),this.syncControls(),this.layout(),this.rig&&this.build&&this.rig.glideTo(this.viewOf(hE(this.build.data.skeleton),e)))}viewOf(e,t){return t&&(e.frames[t]||x6(t)&&Tb(t,e.selection,e.shaping))?function(e,t,n){let r=mO(t,e),i=e.shapes.filter(e=>e.part===r);i.length===0&&h6(t)&&(i=e.shapes.filter(n=>n.bone===e.legs[v6(t)].foot)),i.length===0&&(i=e.shapes.filter(e=>e.part===(t===`hairTail`?`rump`:`head`)));let{center:a,radius:o}=lO(i,e.details.filter(e=>e.slot===r),e.frames);return{target:a,distance:v5(Math.max(o,h6(t)?.28:.35)*(t===`mouth`||t===`tongue`?.92:1.15),n),azimuth:cO[t]*Math.PI/180,polar:t===`tongue`?1.22:t===`mouth`||t===`hairFace`||t===`hairBelly`?1.6:h6(t)?1.12:1.38}}(e,t,this.aspect()):fO(e,this.aspect())}createMarker(e){let t=document.createElement(`button`);return t.className=`marker`,t.setAttribute(`aria-label`,sj[e]),t.addEventListener(`click`,()=>this.select(e)),$(`markers`).append(t),{slot:e,button:t,bones:[],offset:e===`eyes`?oP:new V}}bindControls(){for(let e of document.querySelectorAll(`input[name=mode]`))e.addEventListener(`change`,()=>{this.setMode(e.value),gA(gP(),this.mode),this.requestBuild()});let e=$(`level`);e.addEventListener(`input`,()=>$(`level-value`).textContent=`${e.value} von 5`),e.addEventListener(`change`,()=>{this.level=Number(e.value),this.requestBuild()});for(let e of aP)$(`${e}-toggle`).addEventListener(`click`,()=>this.togglePanel(e));let t=$(`markers-toggle`);t.checked=this.showMarkers,t.addEventListener(`change`,()=>{this.showMarkers=t.checked,function(e,t){try{e.setItem(yA,t?`yes`:`no`)}catch(e){}}(gP(),this.showMarkers)}),$(`stats-toggle`).addEventListener(`change`,e=>{$(`stats`).hidden=!e.target.checked,this.resting&&($(`stats`).textContent=sP),this.statsSince=0}),$(`notice-save`).addEventListener(`click`,()=>{this.note=null,this.syncNotice(),this.togglePanel(null),this.togglePanel(`saved`)}),$(`notice-undo`).addEventListener(`click`,()=>{let[e]=this.stash.list();e&&this.fetchBack(e)}),$(`notice-close`).addEventListener(`click`,()=>{var e;((e=this.note)==null?void 0:e.kind)!==`problem`&&this.stash.dismiss(),this.note=null,this.syncNotice()}),$(`part-ok`).addEventListener(`click`,()=>this.select(null)),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&this.closeTop()}),$(`benchmark-start`).addEventListener(`click`,()=>void this.startBenchmark()),$(`benchmark-close`).addEventListener(`click`,()=>this.closeBenchmark()),$(`benchmark-copy`).addEventListener(`click`,()=>void this.copyReport())}get panelOpen(){return this.motions.open||aP.some(e=>!$(e).hidden)}get openThings(){let{active:e,editor:t,gallery:n,share:r,panelOpen:i}=this;return[e!==null||t.isOpen,n.isOpen,i,r.isOpen,!$(`benchmark`).hidden].filter(Boolean).length}closeTop(){this.share.isOpen?this.share.close():$(`benchmark`).hidden?this.gallery.isOpen?this.gallery.close():this.panelOpen?this.togglePanel(null):this.editor.isOpen?this.editor.close():this.select(null):this.closeBenchmark()}togglePanel(e,t=!1){t||this.motions.show(!1);let n=!$(`scenery`).hidden;for(let t of aP){let n=t===e&&$(t).hidden===!0;$(t).hidden=!n,$(`${t}-toggle`).setAttribute(`aria-expanded`,String(n)),n&&t===`saved`&&this.saved.open()}n===$(`scenery`).hidden&&(this.layout(),this.resting&&this.drawFlat()),this.trail.changed()}createPartList(){$(`parts`).replaceChildren(...l6.flatMap(e=>{let t=document.createElement(`button`);return t.dataset.slot=e,t.append(sj[e],document.createElement(`small`)),t.addEventListener(`click`,()=>{e===this.active?this.togglePanel(null):this.select(e)}),e===`hairHead`?[Object.assign(document.createElement(`h3`),{textContent:`Haare und Zunge`}),t]:[t]}))}createAnimalList(){let e=new Map;for(let n of u6){var t;let{group:r}=_b[n];e.set(r,[...(t=e.get(r))==null?[]:t,n])}let n=document.createElement(`button`);n.className=`all`,n.textContent=`Alle Modelle ansehen`,n.addEventListener(`click`,()=>this.gallery.open()),$(`animals`).replaceChildren(n,...[...e].flatMap(([e,t])=>{let n=document.createElement(`h3`);return n.textContent=e,[n,...t.map(e=>{let t=document.createElement(`button`);return t.textContent=_b[e].label,t.addEventListener(`click`,()=>{this.showSpecies(e),this.togglePanel(null)}),t})]}))}showSpecies(e){let t={selection:vb(e),shaping:E6};this.keepOwn(t),this.showAnimal(t,null)}keepOwn(e){let t={selection:this.selection,shaping:this.shaping},n=wk(t);hP(t)||n===wk(e)||this.saved.holds(t)||(this.stash.keep({animal:t,name:this.savedName},n===this.received&&this.stash.announced),this.syncNotice())}fetchBack(e){uk(gP(),e),this.stash.dismiss(),this.stash.drop(e.animal),this.keepOwn(e.animal);let t=this.stash.announced;this.showAnimal(e.animal,e.name),this.remembered=this.fingerprint(e.animal),this.fetched=e,t&&(this.note={kind:`swapped`,text:`Getauscht. Das andere Tier ist noch da.`}),this.syncNotice()}syncNotice(){var e,t;let{note:n}=this,{announced:r}=this.stash;$(`notice`).hidden=!n&&!r,$(`notice`).dataset.kind=(e=n==null?void 0:n.kind)==null?`replaced`:e,$(`notice-text`).textContent=(t=n==null?void 0:n.text)==null?`Dein Tier wurde ersetzt.`:t,$(`notice-save`).hidden=(n==null?void 0:n.kind)!==`received`,$(`notice-undo`).hidden=!r||(n==null?void 0:n.kind)===`problem`}coverByGallery(e){if(e&&this.editor.close(),this.blockBackground(e),e){var t;(t=this.benchmark)==null||t.abort(),this.togglePanel(null)}else this.resting||this.startLoop(),$(`animals-toggle`).focus()}showAnimal({selection:e,shaping:t},n){this.selection=e,this.shaping=t,this.savedName=n,this.note=null,this.syncNotice(),this.select(null),this.resume(),this.syncControls(),this.reframe=!0,this.requestBuild()}syncPartList(){for(let e of $(`parts`).querySelectorAll(`button[data-slot]`)){let t=e.dataset.slot,n=!Tb(t,this.selection,this.shaping);e.disabled=n,e.querySelector(`small`).textContent=n?dj(t):this.isBare(t)?`keine`:this.shaping.removed.includes(t)?`entfernt`:_b[this.selection[t]].label}}isBare(e){return x6(e)&&Cb(xb(e,this.selection,this.shaping))}syncRelated(e){$(`part-related`).replaceChildren(...uj(e).filter(e=>Tb(e,this.selection,this.shaping)).map(t=>{let n=document.createElement(`button`),r=this.isBare(t)||this.shaping.removed.includes(t)?`+ `:``;return n.textContent=r+function(e,t){return h6(e)?`Fuß/Hand`:g6(e)?h6(t)?`Bein`:e.endsWith(`Left`)?`Bein links`:`Bein rechts`:e===`head`?`Kopf`:e===`mouth`?`Maul`:sj[e].replace(/(haare|brauen)$/,`­$1`)}(t,e),n.setAttribute(`aria-label`,r+sj[t]),n.addEventListener(`click`,()=>this.select(t)),n}))}sizeOf(e){var t;return(t=this.shaping.sizes[e])==null?{length:1,width:1}:t}bindShapeControls(){for(let e of[`length`,`width`]){let t=$(`size-${e}`).querySelector(`input`),n=()=>{if(!this.active)return;let n=l(l({},this.sizeOf(this.active)),{},{[e]:Number(t.value)/100});this.shaping=l(l({},this.shaping),{},{sizes:l(l({},this.shaping.sizes),{},{[this.active]:n})}),this.syncShape(this.active)};t.addEventListener(`input`,()=>{n(),this.requestPreview()}),t.addEventListener(`change`,()=>{n(),this.requestBuild(this.active,!1)})}$(`part-reset`).addEventListener(`click`,()=>{if(!this.active)return;let e=this.shaping.sizes,t=this.active,{[t]:n}=e,r=av(e,[t].map(o));this.shaping=l(l({},this.shaping),{},{sizes:r}),this.syncShape(this.active),this.requestBuild(this.active)}),$(`part-stance`).addEventListener(`click`,()=>{this.shaping=l(l({},this.shaping),{},{stance:this.stance()===2?4:2}),this.active&&this.syncShape(this.active),this.requestBuild()}),$(`part-remove`).addEventListener(`click`,()=>{this.active&&this.setRemoved(this.active,!this.shaping.removed.includes(this.active))})}stance(){var e;return(e=this.shaping.stance)==null?_b[this.selection.rump].stance:e}setRemoved(e,t){let n=this.shaping.removed.filter(t=>t!==e);this.shaping=l(l({},this.shaping),{},{removed:t?[...n,e]:n}),this.syncControls(),this.requestBuild(e)}syncShape(e){let t=e===`eyes`?{length:null,width:`Größe`}:e===`head`?{length:`Hals`,width:`Kopfgröße`}:b6(e)?{length:`Länge`,width:`Fülle`}:{length:`Länge`,width:`Breite`},n=this.sizeOf(e),r=this.isBare(e),i=this.shaping.removed.includes(e)||r;for(let e of[`length`,`width`]){let r=$(`size-${e}`);r.hidden=t[e]===null||i,r.querySelector(`span`).textContent=t[e],r.querySelector(`output`).textContent=`${Math.round(n[e]*100)} %`,r.querySelector(`input`).value=String(Math.round(n[e]*100))}$(`part-reset`).hidden=i||n.length===1&&n.width===1,$(`part-stance`).hidden=!(g6(e)||h6(e))||i,$(`part-stance`).textContent=this.stance()===2?`Auf 4 Beine stellen`:`Auf 2 Beine stellen`,$(`part-remove`).hidden=f6(e)||r,$(`part-remove`).textContent=i?`Einsetzen`:`Entfernen`}syncMotion(){var e;this.motions.sync((e=this.trial)==null?this.motionChoice:e,this.pausedFrom!==null,this.stage.terrain.medium)}syncControls(){this.syncMotion();for(let e of document.querySelectorAll(`input[name=mode]`))e.checked=e.value===this.mode;$(`level`).value=String(this.level),$(`level-value`).textContent=`${this.level} von 5`;for(let{slot:e,button:t}of this.markers)t.setAttribute(`aria-pressed`,String(e===this.active));this.syncPartList();let e=this.active;$(`part`).hidden=!e,$(`motion`).hidden=e!==null||this.editor.isOpen,document.body.classList.toggle(`editing`,this.editor.isOpen),document.body.classList.toggle(`choosing`,e!==null),e&&($(`part-name`).textContent=sj[e],this.syncShape(e),this.syncRelated(e),this.syncOptions(e))}syncOptions(e){var t;let n=$(`part-options`);this.pictures.show(e);let r=((t=this.options)==null?void 0:t.slot)===e;r||(this.options={slot:e,choices:this.createChoices(e)},n.replaceChildren(...this.options.choices.map(({button:e})=>e)));let i=this.shaping.removed.includes(e),a=null;for(let{button:e,isChosen:t}of this.options.choices){let n=t()&&!i;n&&(a=e),e.setAttribute(`aria-pressed`,String(n))}a==null||a.scrollIntoView({block:`nearest`,inline:r?`nearest`:`center`})}createChoices(e){return wb(e).flatMap(t=>(h6(e)&&bb(t)?[!1,!0]:[!1]).map(n=>{let r=document.createElement(`button`),[i,a]=[document.createElement(`span`),document.createElement(`span`)],o=document.createElement(`strong`),s=document.createElement(`small`);o.textContent=_b[t].label,s.textContent=xb(e,vb(t),l(l({},E6),{},{swapped:h6(e)&&n?[e]:[]})).traits.form,i.className=`animal`,a.className=`box`,i.append(this.pictures.symbol(t),o),a.append(this.pictures.picture(e,t,n),s),r.append(i,a);let c=()=>{var r;return this.selection[e]===t&&(h6(e)&&((r=this.shaping.swapped)==null?[]:r).includes(e))===n};return r.addEventListener(`click`,()=>{(!c()||this.shaping.removed.includes(e))&&({selection:this.selection,shaping:this.shaping}=Eb({selection:this.selection,shaping:this.shaping},e,t,n),this.setRemoved(e,!1))}),{button:r,isChosen:c}}))}bindGestures(e){let t=e=>{if(!(!e||this.benchmark||this.pausedFrom)){if(e.kind===`tap`){let t=function(e,t,n){let r=null,i=26;for(let a of e){let e=Math.hypot(a.x-t,a.y-n);e<=i&&(r=a.id,i=e)}return r}(this.spots,e.x,e.y);t?this.select(t):this.togglePanel(null)}else if(e.kind===`drag`){var t;(t=this.rig)==null||t.orbit(-e.dx*.008,-e.dy*.006)}else{var n;(n=this.rig)==null||n.zoom(e.factor)}}},n=null;e.addEventListener(`pointerdown`,t=>{if(t.button===0){if(e.setPointerCapture(t.pointerId),n)this.editor.release(),this.gestures.down(n.id,n.x,n.y,t.timeStamp),n=null;else if(this.gestures.idle&&this.editor.grab(t.clientX,t.clientY)){n={id:t.pointerId,x:t.clientX,y:t.clientY};return}this.gestures.down(t.pointerId,t.clientX,t.clientY,t.timeStamp)}}),e.addEventListener(`pointermove`,e=>{if((n==null?void 0:n.id)!==e.pointerId)return t(this.gestures.move(e.pointerId,e.clientX,e.clientY));Object.assign(n,{x:e.clientX,y:e.clientY}),this.editor.moveTo(e.clientX,e.clientY)});let r=e=>(n==null?void 0:n.id)===e&&(n=null,this.editor.release(),!0);e.addEventListener(`pointerup`,e=>r(e.pointerId)||t(this.gestures.up(e.pointerId,e.timeStamp))),e.addEventListener(`pointercancel`,e=>r(e.pointerId)||this.gestures.cancel(e.pointerId)),e.addEventListener(`wheel`,e=>{var t;e.preventDefault(),this.benchmark||this.pausedFrom||(t=this.rig)==null||t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.002))},{passive:!1})}inset(){if(this.benchmark)return 0;let e=e=>window.innerHeight-$(e).getBoundingClientRect().top;this.editor.isOpen&&document.body.style.setProperty(`--bar`,`${e(`skeleton`)}px`);let t=e(this.motions.open?`motions`:this.editor.isOpen?`skeleton`:this.active?`part`:`motion`),n=$(`scenery`).hidden?0:e(`scenery`);return n<window.innerHeight*.7?Math.max(t,n):t}aspect(){return window.innerWidth/Math.max(1,window.innerHeight-this.bottomInset)}layout(){var e;this.bottomInset=this.inset();let t=this.aspect();(e=this.rig)==null||e.refit(this.framed,t),this.framed=t,this.stage.resize(window.innerWidth,window.innerHeight,this.bottomInset),this.build&&(this.wholeDistance=fO(hE(this.build.data.skeleton),this.aspect()).distance)}pause(){if(this.pausedFrom||!this.rig||!this.build){this.syncControls();return}let{goal:e}=this.rig;this.pausedFrom=l(l({},e),{},{distance:e.distance/fO(hE(this.build.data.skeleton),this.aspect()).distance}),this.togglePanel(null),this.syncControls(),this.rig.glideTo(pO(hE(this.build.data.skeleton),this.aspect()))}resume(){if(!this.pausedFrom||!this.rig||!this.build)return;let e=hE(this.build.data.skeleton);this.resting&&this.rig.jumpTo(pO(e,this.aspect())),this.rig.glideTo(l(l({},this.pausedFrom),{},{distance:this.pausedFrom.distance*fO(e,this.aspect()).distance})),this.pausedFrom=null,$(`flat`).hidden=!0,$(`stage`).hidden=!1,this.syncControls(),this.resting&&(this.resting=!1,clearTimeout(this.redraw),this.flat.release(),this.startLoop())}startLoop(){this.lastFrame=performance.now(),this.statsSince=0,this.looping||(this.looping=!0,requestAnimationFrame(e=>this.frame(e)))}rest(){this.resting=!0,this.drawFlat(),$(`flat`).hidden=!1,$(`markers`).hidden=!0,this.spots=[],this.dust.clear(),$(`stats`).textContent=sP,setTimeout(()=>$(`stage`).hidden=this.resting,500)}drawFlat(){if(!this.build)return;let{data:e}=this.build,t={width:window.innerWidth,height:window.innerHeight,inset:this.bottomInset};this.flat.draw(e,this.scenery,pO(hE(e.skeleton),this.aspect()),t,this.motion,this.motionChoice)}frame(e){if(this.gallery.isOpen){this.looping=!1;return}if(this.pausedFrom&&this.rig&&!this.rig.gliding&&$(`busy`).hidden){this.looping=!1,this.rest();return}this.frames++,requestAnimationFrame(e=>this.frame(e));let t=Math.min(.1,Math.max(0,(e-this.lastFrame)/1e3));if(this.lastFrame=e,this.rig){var n;this.rig.update(t),this.editor.update();let r=this.editor.dragging&&this.motion.progress>=1;this.motion=f0(this.motion,r?0:t,this.currentMotion,this.stage.stride,this.stage.tempo),this.stage.render((n=this.benchmarkView)==null?this.rig.view:n,this.motion),this.placeMarkers(e),this.editor.draw(),this.dust.frame(t,window.innerWidth,window.innerHeight,()=>this.dustPoint()),this.updateStats(e)}let r=this.frameWaiters;this.frameWaiters=[];for(let t of r)t(e)}placeMarkers(e){if(this.benchmark||this.pausedFrom||this.editor.isOpen||!this.showMarkers){$(`markers`).hidden=!0,this.spots=[];return}$(`markers`).hidden=!1;let t=this.active!==null||this.rig!==null&&this.rig.view.distance<uP*this.wholeDistance,n=this.markers.map(({slot:e,button:n,bones:r,offset:i})=>{let a=null;for(let n of t||!x6(e)?r:[]){let e=this.stage.projectBone(n,i);e&&(!a||e.distance<a.distance)&&(a=e)}return{slot:e,button:n,spot:a}});if(e-this.occlusionCheck>cP){this.occlusionCheck=e;let t=this.stage.detach(this.stage.eye.clone());this.occluded=new Set(n.filter(({slot:e,spot:n})=>n&&e!==this.active&&function(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=Math.hypot(r,i,a),s=t=>n(e.x+r*t/o,e.y+i*t/o,e.z+a*t/o),c=0,l=0,u=!1;for(let e=0;e<hO&&l<Math.min(o,5.5);e++){let e=s(l),t=Math.max(Math.abs(e),.06);if(e<0){if(u||(c+=t)>.6)return!0}else c>0&&e>.05&&(u=!0);l+=t}return!1}(this.stage.detach(n.point.clone()),t,this.clearance)).map(({slot:e})=>e))}this.spots=[];let r=[];for(let e of n){let{slot:t,button:i,spot:a}=e,o=this.occluded.has(t)&&n.some(e=>e.slot!==t&&(dP(t)||!dP(e.slot))&&e.spot&&a&&!this.occluded.has(e.slot)&&Math.hypot(e.spot.x-a.x,e.spot.y-a.y)<52);i.hidden=!a||o,a&&!o&&r.push(e)}let i=e=>r.flatMap(({slot:t,spot:n})=>n&&(dP(t)&&t!==this.active)===e?[{id:t,x:n.x,y:n.y}]:[]),[a,o]=[i(!0),i(!1)];vO(a,o),this.spots=[...o,...a];for(let{slot:e,button:t}of r){let n=this.spots.find(({id:t})=>t===e);t.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px)`,t.classList.toggle(`far`,this.occluded.has(e))}}dustPoint(){let{shapes:e,frames:t}=hE(this.build.data.skeleton),n=this.changing?e.filter(e=>e.part===(x6(this.changing)?S6[this.changing]:this.changing)):e;return this.stage.projectPoint(uO(n.length>0?n:e,Math.random,t))}updateStats(e){if($(`stats`).hidden)return;if(this.statsSince===0){this.statsSince=e,this.statsFrames=0;return}this.statsFrames++;let t=e-this.statsSince;if(t<500)return;let n=Math.round(this.statsFrames*1e3/t),r=this.stage.animalTriangles.toLocaleString(`de`);$(`stats`).textContent=`${n} FPS
${r} Dreiecke
Umbau ${Math.round(this.build.data.duration)} ms`,this.statsSince=e,this.statsFrames=0}async startBenchmark(){if(this.benchmark||!this.build)return;this.editor.close(),this.resume(),this.syncControls();let e=this.benchmark=new AbortController,t={mode:this.mode,level:this.level};this.togglePanel(null),this.layout(),this.showBenchmark(`Test startet …`,!1),this.stage.setScenery(null),$(`benchmark-close`).focus();let n=1,r={prepare:async e=>{this.setMode(e),this.level=3;let t=new Promise((e,t)=>this.buildWaiter={resolve:e,reject:t});return this.requestBuild(),await t,{triangles:this.stage.animalTriangles,buildMs:this.build.data.duration}},setAnimalCount:e=>{this.stage.setAnimalCount(e),n=1+.55*(Math.sqrt(e)-1)},setCameraPath:e=>{let t=fO(this.build.data.skeleton,window.innerWidth/window.innerHeight);this.benchmarkView=l(l({},t),{},{distance:t.distance*n,azimuth:e*Math.PI*2,polar:lP})},nextFrame:()=>new Promise(e=>this.frameWaiters.push(e)),restore:()=>{this.benchmarkView=null,this.benchmark=null,this.stage.setAnimalCount(1);let e=this.mode!==t.mode||this.level!==t.level;this.setMode(t.mode),this.stage.setScenery(this.scenery),this.level=t.level,this.syncControls(),this.layout(),e&&this.requestBuild()}};try{let t=await v0(r,e.signal,(e,t)=>{let n=e===`performance`?`Performance`:`High Quality`;$(`benchmark-status`).textContent=`${n}: ${t===1?`1 Tier`:`${t} Tiere`} …`});this.showBenchmark(`Fertig.`,!0),$(`benchmark-result`).querySelector(`tbody`).replaceChildren(...bM(t).map(([e,...t])=>{let n=document.createElement(`tr`),r=document.createElement(`th`);return r.textContent=e,n.append(r,...t.map(e=>Object.assign(document.createElement(`td`),{textContent:e}))),n}));let n=xM(t,`Build 34 (ce76846), 26.12.2026, 04:20 Uhr
${_A(navigator.userAgent)}, ${this.gpu}, ${window.innerWidth} x ${window.innerHeight}, Faktor ${window.devicePixelRatio}`);$(`benchmark-text`).value=n,await p($(`benchmark-qr`),n).catch(console.warn)}catch(e){this.showBenchmarkMessage(e instanceof h0?`Der Test wurde unterbrochen und nicht gewertet.`:`Der Test ist fehlgeschlagen: ${e instanceof Error?e.message:e}`)}}showBenchmark(e,t){$(`benchmark`).hidden=!1,this.blockBackground(!0),$(`benchmark-result`).hidden=$(`benchmark-copy`).hidden=!t,this.showBenchmarkMessage(e),$(`benchmark-close`).textContent=t?`Schließen`:`Abbrechen`}blockBackground(e){this.trail.changed();for(let t of[`stage`,`markers`,`motion`,`motions`,`part`,`skeleton`,`handles`,`parts-toggle`,`animals-toggle`,`saved-toggle`,`scenery-toggle`,`settings-toggle`,`fullscreen`,`saved`,`notice`])$(t).inert=e}closeBenchmark(){this.benchmark?this.benchmark.abort():($(`benchmark`).hidden=!0,this.blockBackground(!1),$(`settings-toggle`).focus())}showBenchmarkMessage(e){$(`benchmark-status`).textContent=e,this.benchmark||($(`benchmark-close`).textContent=`Schließen`)}async copyReport(){let e=$(`benchmark-text`);$(`benchmark-copy`).textContent=await bA(e)?`Kopiert`:`Text ist markiert`,setTimeout(()=>$(`benchmark-copy`).textContent=`Kopieren`,1500)}};function hP({selection:e,shaping:t}){return new Set(Object.values(e)).size===1&&t.removed.length===0&&Object.keys(t.sizes).length===0&&t.stance===void 0&&!t.swapped&&!t.pose&&!t.weights}function gP(){try{return window.localStorage}catch(e){let t=()=>{throw Error(`Storage is blocked`)};return{getItem:t,setItem:t}}}function _P(e){$(`failure`).hidden=!1,$(`failure-text`).textContent=`${e} Erkannter Browser: ${_A(navigator.userAgent)}.`}function vP(e){return new Worker(new URL(`mesh.worker-zhBTy_ho.js`,import.meta.url).href,{name:e==null?void 0:e.name})}try{window.zoo=new mP(()=>new vP)}catch(e){_P(document.createElement(`canvas`).getContext(`webgl2`)?`Beim Start ist ein Fehler aufgetreten: ${e instanceof Error?e.message:e}`:`Dieser Browser oder das Gerät unterstützt kein WebGL 2, das für die 3D-Darstellung nötig ist.`)}