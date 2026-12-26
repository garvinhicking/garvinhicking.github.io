import{t as o}from"./qr-CdoErG3k.js";function s(e){"@babel/helpers - typeof";return s=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},s(e)}function c(e){var t=function(e,t){if(s(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t);if(s(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return s(t)==`symbol`?t:t+``}function l(e,t,n){return(t=c(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function i(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function a(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?i(Object(n),!0).forEach(function(t){l(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}var e,t,n,r,u,d,f,p,m,h=`attached`,g=1e3,_=1001,v=1002,y=1003,b=1004,x=1005,S=1006,C=1007,w=1008,T=1009,E=1010,D=1011,O=1012,k=1013,A=1014,j=1015,M=1016,N=1017,ee=1018,te=1020,ne=35902,P=35899,re=1021,ie=1022,ae=1023,oe=1026,se=1027,ce=1028,le=1029,ue=1030,de=1031,fe=1033,pe=33776,me=33777,he=33778,ge=33779,_e=35840,ve=35841,ye=35842,be=35843,xe=36196,Se=37492,Ce=37496,we=37488,Te=37489,Ee=37490,et=37491,tt=37808,nt=37809,rt=37810,it=37811,at=37812,ot=37813,st=37814,ct=37815,lt=37816,ut=37817,F=37818,dt=37819,ft=37820,pt=37821,I=36492,mt=36494,L=36495,R=36283,ht=36284,gt=36285,_t=36286,vt=2300,yt=2301,bt=2302,xt=2303,St=2400,Ct=2401,wt=2402,Tt=3200,Et=`srgb`,en=`srgb-linear`,tn=`linear`,nn=`srgb`,rn=7680,an=35044,on=2e3;function sn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var cn={};function ln(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function un(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=un(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function dn(...e){let t=e.join(` `);t in cn||(cn[t]=!0,z(...e))}var fn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},mn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),hn=Math.PI/180,gn=180/Math.PI;function _n(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+`-`+mn[t&255]+mn[t>>8&255]+`-`+mn[t>>16&15|64]+mn[t>>24&255]+`-`+mn[n&63|128]+mn[n>>8&255]+`-`+mn[n>>16&255]+mn[n>>24&255]+mn[r&255]+mn[r>>8&255]+mn[r>>16&255]+mn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function vn(e,t,n){return(1-n)*e+n*t}function yn(e){return 2**Math.floor(Math.log2(e))}function bn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}f=Symbol.iterator;var H=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[f](){yield this.x,yield this.y}};e=H,e.prototype.isVector2=!0;var xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};p=Symbol.iterator;var U=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[p](){yield this.x,yield this.y,yield this.z}};t=U,t.prototype.isVector3=!0;var Sn=new U,Cn=new xn,W=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return dn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return dn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return dn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=W,n.prototype.isMatrix3=!0;var wn=new W,Tn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),er=function(){let e={enabled:!0,workingColorSpace:en,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=nr(e.r),e.g=nr(e.g),e.b=nr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?tn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[en]:{primaries:t,whitePoint:r,transfer:tn,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),e}();function tr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function nr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var rr,ir=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=sn(`canvas`)),rr.width=e.width,rr.height=e.height;let t=rr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=sn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=tr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(tr(t[e]/255)*255):t[e]=tr(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ar=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=_n(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sr(r[t].image)):e.push(sr(r[t]))}else e=sr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ir.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var cr=0,lr=new U,ur=class e extends pn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=_,i=_,a=S,o=w,s=ae,c=T,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=_n(),this.name=``,this.source=new or(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lr).x}get height(){return this.source.getSize(lr).y}get depth(){return this.source.getSize(lr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case g:e.x-=Math.floor(e.x);break;case _:e.x=e.x<0?0:1;break;case v:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case g:e.y-=Math.floor(e.y);break;case _:e.y=e.y<0?0:1;break;case v:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ur.DEFAULT_IMAGE=null,ur.DEFAULT_MAPPING=300,ur.DEFAULT_ANISOTROPY=1,m=Symbol.iterator;var dr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[m](){yield this.x,yield this.y,yield this.z,yield this.w}};r=dr,r.prototype.isVector4=!0;var fr=class extends pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:S,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dr(0,0,e,t),this.scissorTest=!1,this.viewport=new dr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ur({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:S,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new or(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=y,this.minFilter=y,this.wrapR=_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hr=class extends ur{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=y,this.minFilter=y,this.wrapR=_,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),i=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vr,e,yr)}lookAt(e,t,n){let r=this.elements;return Sr.subVectors(e,t),Sr.lengthSq()===0&&(Sr.z=1),Sr.normalize(),br.crossVectors(n,Sr),br.lengthSq()===0&&(Math.abs(n.z)===1?Sr.x+=1e-4:Sr.z+=1e-4,Sr.normalize(),br.crossVectors(n,Sr)),br.normalize(),xr.crossVectors(Sr,br),r[0]=br.x,r[4]=xr.x,r[8]=Sr.x,r[1]=br.y,r[5]=xr.y,r[9]=Sr.y,r[2]=br.z,r[6]=xr.z,r[10]=Sr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(r[0],r[1],r[2]).length(),o=gr.set(r[4],r[5],r[6]).length(),s=gr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),_r.copy(this);let c=1/a,l=1/o,u=1/s;return _r.elements[0]*=c,_r.elements[1]*=c,_r.elements[2]*=c,_r.elements[4]*=l,_r.elements[5]*=l,_r.elements[6]*=l,_r.elements[8]*=u,_r.elements[9]*=u,_r.elements[10]*=u,t.setFromRotationMatrix(_r),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=on,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};u=G,u.prototype.isMatrix4=!0;var gr=new U,_r=new G,vr=new U(0,0,0),yr=new U(1,1,1),br=new U,xr=new U,Sr=new U,Cr=new G,wr=new xn,Tr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wr.setFromEuler(this),this.setFromQuaternion(wr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER=`XYZ`;var Er=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ei=0,ti=new U,ni=new xn,ri=new G,ii=new U,ai=new U,oi=new U,si=new xn,ci=new U(1,0,0),li=new U(0,1,0),ui=new U(0,0,1),di={type:`added`},fi={type:`removed`},pi={type:`childadded`,child:null},mi={type:`childremoved`,child:null},hi=!0,gi=!0,_i=class e extends pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=_n(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Tr,r=new xn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new W}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=hi,this.matrixWorldAutoUpdate=gi,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.multiply(ni),this}rotateOnWorldAxis(e,t){return ni.setFromAxisAngle(e,t),this.quaternion.premultiply(ni),this}rotateX(e){return this.rotateOnAxis(ci,e)}rotateY(e){return this.rotateOnAxis(li,e)}rotateZ(e){return this.rotateOnAxis(ui,e)}translateOnAxis(e,t){return ti.copy(e).applyQuaternion(this.quaternion),this.position.add(ti.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ci,e)}translateY(e){return this.translateOnAxis(li,e)}translateZ(e){return this.translateOnAxis(ui,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ii.copy(e):ii.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ai.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ai,ii,this.up):ri.lookAt(ii,ai,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),ni.setFromRotationMatrix(ri),this.quaternion.premultiply(ni.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fi),mi.child=e,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,e,oi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ai,si,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>a(a({},e),{},{boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>a({},e)),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=o(e.geometries),r=o(e.materials),i=o(e.textures),a=o(e.images),s=o(e.shapes),c=o(e.skeletons),l=o(e.animations),u=o(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),a.length>0&&(n.images=a),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function o(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),hi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){dn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),gi=e}};_i.DEFAULT_UP=new U(0,1,0);var vi=class extends _i{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yi={type:`move`},bi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Si={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function wi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,er.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=er.workingColorSpace){return this.r=e,this.g=t,this.b=n,er.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=er.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wi(i,r,e+1/3),this.g=wi(i,r,e),this.b=wi(i,r,e-1/3)}return er.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=xi[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return er.workingToColorSpace(Ti.copy(this),e),Math.round(V(Ti.r*255,0,255))*65536+Math.round(V(Ti.g*255,0,255))*256+Math.round(V(Ti.b*255,0,255))}getHexString(e=Et){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=er.workingColorSpace){er.workingToColorSpace(Ti.copy(this),t);let n=Ti.r,r=Ti.g,i=Ti.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=er.workingColorSpace){return er.workingToColorSpace(Ti.copy(this),t),e.r=Ti.r,e.g=Ti.g,e.b=Ti.b,e}getStyle(e=Et){er.workingToColorSpace(Ti.copy(this),e);let t=Ti.r,n=Ti.g,r=Ti.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Ci),Si.s===0&&(Si.h=Ci.h),Ci.s===0&&(Ci.h=Si.h);let n=vn(Si.h,Ci.h,t),r=vn(Si.s,Ci.s,t),i=vn(Si.l,Ci.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ti=new K;K.NAMES=xi;var Ei=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new K(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ea=class extends _i{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ta=new U,na=new U,ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new U,ua=new U,da=new dr,fa=new dr,pa=new dr,ma=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ta.subVectors(e,t),r.cross(ta);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ta.subVectors(r,t),na.subVectors(n,t),ra.subVectors(e,t);let a=ta.dot(ta),o=ta.dot(na),s=ta.dot(ra),c=na.dot(na),l=na.dot(ra),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ia)!==null&&ia.x>=0&&ia.y>=0&&ia.x+ia.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ia)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ia.x),s.addScaledVector(a,ia.y),s.addScaledVector(o,ia.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return da.setScalar(0),fa.setScalar(0),pa.setScalar(0),da.fromBufferAttribute(e,t),fa.fromBufferAttribute(e,n),pa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(da,i.x),a.addScaledVector(fa,i.y),a.addScaledVector(pa,i.z),a}static isFrontFacing(e,t,n,r){return ta.subVectors(n,t),na.subVectors(e,t),ta.cross(na).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ta.subVectors(this.c,this.b),na.subVectors(this.a,this.b),ta.cross(na).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;aa.subVectors(r,n),oa.subVectors(i,n),ca.subVectors(e,n);let s=aa.dot(ca),c=oa.dot(ca);if(s<=0&&c<=0)return t.copy(n);la.subVectors(e,r);let l=aa.dot(la),u=oa.dot(la);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(aa,a);ua.subVectors(e,i);let f=aa.dot(ua),p=oa.dot(ua);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return sa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(sa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(aa,a).addScaledVector(oa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ha=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_a.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_a.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_a.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,_a):_a.fromBufferAttribute(r,t),_a.applyMatrix4(e.matrixWorld),this.expandByPoint(_a);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,_a),_a.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),Ea.subVectors(this.max,Ta),ya.subVectors(e.a,Ta),ba.subVectors(e.b,Ta),xa.subVectors(e.c,Ta),!ro(no,ya,ba,xa,Ea)))return!1;Sa.subVectors(ba,ya),Ca.subVectors(xa,ba),wa.subVectors(ya,xa);let t=[0,-Sa.z,Sa.y,0,-Ca.z,Ca.y,0,-wa.z,wa.y,Sa.z,0,-Sa.x,Ca.z,0,-Ca.x,wa.z,0,-wa.x,-Sa.y,Sa.x,0,-Ca.y,Ca.x,0,-wa.y,wa.x,0];return ro(t,ya,ba,xa,Ea)?(eo.crossVectors(Sa,Ca),t=[eo.x,eo.y,eo.z],ro(t,ya,ba,xa,Ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_a).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_a).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ga[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ga[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ga[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ga[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ga[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ga[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ga[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ga[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ga)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ga=[new U,new U,new U,new U,new U,new U,new U,new U],_a=new U,va=new ha,ya=new U,ba=new U,xa=new U,Sa=new U,Ca=new U,wa=new U,Ta=new U,Ea=new U,eo=new U,to=new U,no=[1,0,0,0,1,0,0,0,1];function ro(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){to.fromArray(e,a);let o=i.x*Math.abs(to.x)+i.y*Math.abs(to.y)+i.z*Math.abs(to.z),s=t.dot(to),c=n.dot(to),l=r.dot(to);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var io=new U,ao=new H,oo=0,so=class extends pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=an,this.updateRanges=[],this.gpuType=j,this.version=0,this._normalizationScale=e===void 0?void 0:bn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix4(e),this.setXYZ(t,io.x,io.y,io.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyNormalMatrix(e),this.setXYZ(t,io.x,io.y,io.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.transformDirection(e),this.setXYZ(t,io.x,io.y,io.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=bn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},co=class extends so{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lo=class extends so{constructor(e,t,n){super(new Uint32Array(e),t,n)}},uo=class extends so{constructor(e,t,n){super(new Float32Array(e),t,n)}},fo=new ha,po=new U,mo=new U,ho=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(po,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(mo)),this.expandByPoint(po.copy(e.center).sub(mo)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},go=0,_o=new G,vo=new _i,yo=new U,bo=new ha,xo=new ha,So=new U,Co=new U,wo=new U,To=class e extends pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=_n(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?lo:co)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _o.makeRotationFromQuaternion(e),this.applyMatrix4(_o),this}rotateX(e){return _o.makeRotationX(e),this.applyMatrix4(_o),this}rotateY(e){return _o.makeRotationY(e),this.applyMatrix4(_o),this}rotateZ(e){return _o.makeRotationZ(e),this.applyMatrix4(_o),this}translate(e,t,n){return _o.makeTranslation(e,t,n),this.applyMatrix4(_o),this}scale(e,t,n){return _o.makeScale(e,t,n),this.applyMatrix4(_o),this}lookAt(e){return vo.lookAt(e),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yo).negate(),this.translate(yo.x,yo.y,yo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new uo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];bo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(this.boundingBox.min,bo.min),wo.addVectors(this.boundingBox.max,bo.max),this.boundingBox.expandByPoint(Co),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(bo.min),this.boundingBox.expandByPoint(bo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(bo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xo.setFromBufferAttribute(n),this.morphTargetsRelative?(Co.addVectors(bo.min,xo.min),wo.addVectors(bo.max,xo.max),bo.expandByPoint(Co),bo.expandByPoint(wo)):(bo.expandByPoint(xo.min),bo.expandByPoint(xo.max))}bo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)So.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(So));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)So.fromBufferAttribute(a,t),o&&(yo.fromBufferAttribute(e,t),So.add(yo)),r=Math.max(r,n.distanceToSquared(So))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new so(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new so(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)So.fromBufferAttribute(e,t),So.normalize(),e.setXYZ(t,So.x,So.y,So.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new so(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Eo=new U,es=new U,ts=new W,ns=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Eo.subVectors(n,t).cross(es.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Eo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ts.getNormalMatrix(e),r=this.coplanarPoint(Eo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rs=0,is=class extends pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rs++}),this.uuid=_n(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rn,this.stencilZFail=rn,this.stencilZPass=rn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ns().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},as=new U,os=new U,ss=new U,cs=new U,ls=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){os.copy(e).add(t).multiplyScalar(.5),ss.copy(t).sub(e).normalize(),cs.copy(this.origin).sub(os);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ss),o=cs.dot(this.direction),s=-cs.dot(ss),c=cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(os).addScaledVector(ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),r=as.dot(as)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,P=T-ee*D,re=E-te*D,ie=O-ee*A,ae=k-te*A,oe=j-ee*N,se=M-te*N,ce=oe*ae-se*ie,le=P*se-re*oe,ue=ie*re-ae*P;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=ne*(ce*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ds=new G,fs=new ls,ps=new ho,ms=new U,hs=new U,gs=new U,_s=new U,vs=new U,ys=new U,bs=new U,xs=new H,Ss=new H,Cs=new H,ws=new dr,Ts=new dr,Es=new U,ec=new U,tc=class extends _i{constructor(e=new To,t=new us){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ts.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(ws.fromBufferAttribute(a[e],t),o?Ts.addScaledVector(ws,r):Ts.addScaledVector(ws.sub(n),r))}n.add(Ts)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ps.copy(n.boundingSphere),ps.applyMatrix4(i),fs.copy(e.ray).recast(e.near),ps.containsPoint(fs.origin)===!1&&(fs.intersectSphere(ps,ms)===null||fs.origin.distanceToSquared(ms)>(e.far-e.near)**2)||(ds.copy(i).invert(),fs.copy(e.ray).applyMatrix4(ds),(n.boundingBox===null||fs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,hs),e.getVertexAttribute(`position`,c,gs),e.getVertexAttribute(`position`,l,_s);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ec.copy(s),ec.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ec);return c<n.near||c>n.far?null:{distance:c,point:ec.clone(),object:e}}(e,t,n,r,hs,gs,_s,Es);if(u){let t=new U;ma.getBarycoord(Es,hs,gs,_s,t),i&&(e.getVertexAttribute(`uv`,s,xs),e.getVertexAttribute(`uv`,c,Ss),e.getVertexAttribute(`uv`,l,Cs),u.uv=new H().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,xs),e.getVertexAttribute(`uv1`,c,Ss),e.getVertexAttribute(`uv1`,l,Cs),u.uv1=new H().addScaledVector(xs,t.x).addScaledVector(Ss,t.y).addScaledVector(Cs,t.z)),o&&(e.getVertexAttribute(`normal`,s,vs),e.getVertexAttribute(`normal`,c,ys),e.getVertexAttribute(`normal`,l,bs),u.normal=new U().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};ma.getNormal(hs,gs,_s,n.normal),u.face=n,u.barycoord=t}return u}var rc=new dr,ic=new dr,ac=new dr,oc=new dr,sc=new dr,cc=new U,lc=new ho,uc=new G,dc=new ls,fc=class extends tc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=h,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ha),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cc),this.boundingBox.expandByPoint(cc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ho),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cc),this.boundingSphere.expandByPoint(cc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lc.copy(this.boundingSphere),lc.applyMatrix4(r),e.ray.intersectsSphere(lc)!==!1&&(uc.copy(r).invert(),dc.copy(e.ray).applyMatrix4(uc),this.boundingBox===null||dc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,dc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(sc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,sc),n.x=sc.x,n.y=sc.y,n.z=sc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;ic.fromBufferAttribute(r.attributes.skinIndex,e),ac.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(rc.copy(t),t.set(0,0,0,0)):(rc.set(t.x,t.y,t.z,1),t.set(0,0,0)),rc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ac.getComponent(e);if(r!==0){let i=ic.getComponent(e);oc.copy(rc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(oc,r)}}return t.isVector4&&(t.w=rc.w),t.applyMatrix4(this.bindMatrixInverse)}},pc=class extends _i{constructor(){super(),this.isBone=!0,this.type=`Bone`}},mc=class extends ur{constructor(e=null,t=1,n=1,r,i,a,o,s,c=y,l=y,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hc=new G,gc=new G,_c=class e{constructor(e=[],t=[]){this.uuid=_n(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:gc;hc.multiplyMatrices(i,t[r]),hc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mc(t,e,e,ae,j);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new pc),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},vc=class extends so{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yc=new G,bc=new G,xc=[],Sc=new ha,Cc=new G,wc=new tc,Tc=new ho,Ec=class extends tc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ha),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Sc.copy(e.boundingBox).applyMatrix4(yc),this.boundingBox.union(Sc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yc),Tc.copy(e.boundingSphere).applyMatrix4(yc),this.boundingSphere.union(Tc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wc.geometry=this.geometry,wc.material=this.material,wc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tc.copy(this.boundingSphere),Tc.applyMatrix4(n),e.ray.intersectsSphere(Tc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,yc),bc.multiplyMatrices(n,yc),wc.matrixWorld=bc,wc.raycast(e,xc);for(let e=0,n=xc.length;e<n;e++){let n=xc[e];n.instanceId=i,n.object=this,t.push(n)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mc(new Float32Array(r*this.count),r,this.count,ce,j));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},el=new ho,tl=new H(.5,.5),nl=new U,rl=class{constructor(e=new ns,t=new ns,n=new ns,r=new ns,i=new ns,a=new ns){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=on,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),el.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),el.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(el)}intersectsSprite(e){return el.center.set(0,0,0),el.radius=.7071067811865476+tl.distanceTo(e.center),el.applyMatrix4(e.matrixWorld),this.intersectsSphere(el)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nl.x=r.normal.x>0?e.max.x:e.min.x,nl.y=r.normal.y>0?e.max.y:e.min.y,nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},il=new G,al=class e{constructor(){this.coordinateSystem=on,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];il.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rl),n[e].setFromProjectionMatrix(il,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ol=class extends ur{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends ur{constructor(e,t,n=A,r,i,a,o=y,s=y,c,l=oe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cl=class extends sl{constructor(e,t=A,n=301,r,i,a=y,o=y,s,c=oe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ll=class extends ur{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ul=class e extends To{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new uo(c,3)),this.setAttribute(`normal`,new uo(l,3)),this.setAttribute(`uv`,new uo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dl=class e extends To{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new H;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new uo(a,3)),this.setAttribute(`normal`,new uo(o,3)),this.setAttribute(`uv`,new uo(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fl=class e extends To{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new uo(u,3)),this.setAttribute(`normal`,new uo(d,3)),this.setAttribute(`uv`,new uo(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class e extends fl{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ml=class e extends To{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new uo(p,3)),this.setAttribute(`normal`,new uo(m,3)),this.setAttribute(`uv`,new uo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},hl=class extends is{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new K(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function gl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vl(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _l(e){let t={};for(let n=0;n<e.length;n++){let r=gl(e[n]);for(let e in r)t[e]=r[e]}return t}function vl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yl(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:er.workingColorSpace}var bl={clone:gl,merge:_l},xl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cl=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xl,this.fragmentShader=Sl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gl(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wl=class extends Cl{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tl=class extends is{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends is{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eu=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Tt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tu=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ru(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var iu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},au=class extends iu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:St,endingEnd:St}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ct:i=e,o=2*t-n;break;case wt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ct:a=e,s=2*n-t;break;case wt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ou=class extends iu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},su=class extends iu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cu=class extends iu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=du(n,t,g,y,r);i[p]=lu(x,o,_,b,m)}return i}};function lu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function uu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function du(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=lu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=uu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var fu=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nu(t,this.TimeBufferType),this.values=nu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nu(e.times,Array),values:nu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ru(e.settings)&&(n.settings={inTangents:nu(e.settings.inTangents,Array),outTangents:nu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vt:t=this.InterpolantFactoryMethodDiscrete;break;case yt:t=this.InterpolantFactoryMethodLinear;break;case bt:t=this.InterpolantFactoryMethodSmooth;break;case xt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vt;case this.InterpolantFactoryMethodLinear:return yt;case this.InterpolantFactoryMethodSmooth:return bt;case this.InterpolantFactoryMethodBezier:return xt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ru(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ru(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ru(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function mu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}fu.prototype.ValueTypeName=``,fu.prototype.TimeBufferType=Float32Array,fu.prototype.ValueBufferType=Float32Array,fu.prototype.DefaultInterpolation=yt;var hu=class extends fu{constructor(e,t,n){super(e,t,n)}};hu.prototype.ValueTypeName=`bool`,hu.prototype.ValueBufferType=Array,hu.prototype.DefaultInterpolation=vt,hu.prototype.InterpolantFactoryMethodLinear=void 0,hu.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}};gu.prototype.ValueTypeName=`color`;var _u=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}};_u.prototype.ValueTypeName=`number`;var vu=class extends iu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},yu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vu(this.times,this.values,this.getValueSize(),e)}};yu.prototype.ValueTypeName=`quaternion`,yu.prototype.InterpolantFactoryMethodSmooth=void 0;var bu=class extends fu{constructor(e,t,n){super(e,t,n)}};bu.prototype.ValueTypeName=`string`,bu.prototype.ValueBufferType=Array,bu.prototype.DefaultInterpolation=vt,bu.prototype.InterpolantFactoryMethodLinear=void 0,bu.prototype.InterpolantFactoryMethodSmooth=void 0;var xu=class extends fu{constructor(e,t,n,r){super(e,t,n,r)}};xu.prototype.ValueTypeName=`vector`;var Su=class extends _i{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cu=class extends Su{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},wu=new G,Tu=new U,Eu=new U,ed=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=T,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rl,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new dr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Tu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tu),Eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(wu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},td=new U,nd=new xn,rd=new U,id=class extends _i{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(td,nd,rd),rd.x===1&&rd.y===1&&rd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(td,nd,rd.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(td,nd,rd),rd.x===1&&rd.y===1&&rd.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(td,nd,rd.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ad=new U,od=new H,sd=new H,cd=class extends id{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gn*2*Math.atan(Math.tan(hn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ad.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ad.x,ad.y).multiplyScalar(-e/ad.z),ad.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ad.x,ad.y).multiplyScalar(-e/ad.z)}getViewSize(e,t){return this.getViewBounds(e,od,sd),t.subVectors(sd,od)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ld=class extends id{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ud=class extends ed{constructor(){super(new ld(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dd=class extends Su{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new ud}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},fd=-90,pd=1,md=class extends _i{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cd(fd,pd,e,t);r.layers=this.layers,this.add(r);let i=new cd(fd,pd,e,t);i.layers=this.layers,this.add(i);let a=new cd(fd,pd,e,t);a.layers=this.layers,this.add(a);let o=new cd(fd,pd,e,t);o.layers=this.layers,this.add(o);let s=new cd(fd,pd,e,t);s.layers=this.layers,this.add(s);let c=new cd(fd,pd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},hd=class extends cd{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gd=RegExp(`[\\[\\]\\.:\\/]`,`g`),_d=`[^\\[\\]\\.:\\/]`,vd=`((?:WC+[\\/:])*)`.replace(`WC`,_d),yd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,_d),bd=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,_d),xd=RegExp(`^`+vd+`([^\\[\\]:\\/]+)?`+yd+bd+`$`),Sd=[`material`,`materials`,`bones`,`map`],Cd=[`__proto__`,`constructor`,`prototype`],wd=class{constructor(e,t,n){let r=n||Td.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Td=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(gd,``)}static parseTrackName(e){let t=xd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Sd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Cd.includes(r)||Cd.includes(n.objectIndex)||Cd.includes(i)||Cd.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function Ed(e,t,n,r){let i=function(e){switch(e){case T:case E:return{byteLength:1,components:1};case O:case D:case M:return{byteLength:2,components:1};case N:case ee:return{byteLength:2,components:4};case A:case k:case j:return{byteLength:4,components:1};case ne:case P:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case re:return e*t;case ce:case le:return e*t/i.components*i.byteLength;case ue:case de:return e*t*2/i.components*i.byteLength;case ie:return e*t*3/i.components*i.byteLength;case ae:case fe:return e*t*4/i.components*i.byteLength;case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ve:case be:return Math.max(e,16)*Math.max(t,8)/4;case _e:case ye:return Math.max(e,8)*Math.max(t,8)/2;case xe:case Se:case we:case Te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ce:case Ee:case et:case tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case rt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case it:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ot:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case st:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ct:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case F:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ft:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case I:case mt:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16;case R:case ht:return Math.ceil(e/4)*Math.ceil(t/4)*8;case gt:case _t:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}Td.Composite=wd,Td.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Td.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Td.prototype.GetterByBindingType=[Td.prototype._getValue_direct,Td.prototype._getValue_array,Td.prototype._getValue_arrayElement,Td.prototype._getValue_toArray],Td.prototype.SetterByBindingTypeAndVersioning=[[Td.prototype._setValue_direct,Td.prototype._setValue_direct_setNeedsUpdate,Td.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Td.prototype._setValue_array,Td.prototype._setValue_array_setNeedsUpdate,Td.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Td.prototype._setValue_arrayElement,Td.prototype._setValue_arrayElement_setNeedsUpdate,Td.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Td.prototype._setValue_fromArray,Td.prototype._setValue_fromArray_setNeedsUpdate,Td.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],d=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},d.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ef(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function tf(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},nf=class extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ol(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ul(5,5,5),i=new Cl({name:`CubemapFromEquirect`,uniforms:gl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=S),new md(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},rf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new md(1,10,null),this._boxMesh=new tc(new ul(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function af(e,t,n){return new nf(e,{minFilter:w,generateMipmaps:t,type:M,colorSpace:en,depthBuffer:n})}function of(e,t,n){return new Cl({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sf(e){return of(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function cf(e){return of(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lf=256,uf=256,df=512,ff=class{constructor(e){this._cubeMapGenerator=new rf(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(yn(6/i),16),lf),o=Math.min(2*a,uf),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=af(a,!1,!1),n.texture.minFilter=S);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=of(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yn(n),uf),df);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=af(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},pf={basic:{uniforms:_l([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:_l([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:_l([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:_l([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:_l([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:_l([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:_l([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:_l([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:_l([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:_l([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:_l([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:_l([J.common,J.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:_l([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};pf.physical={uniforms:_l([pf.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var mf={r:0,b:0,g:0},hf=new G,gf=new W;gf.set(-1,0,0,0,1,0,0,0,1);function _f(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ff(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(mf,yl(e)),n.buffers.color.setClear(mf.r,mf.g,mf.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new tc(new ul(1,1,1),new Cl({name:`BackgroundCubeMaterial`,uniforms:gl(pf.backgroundCube.uniforms),vertexShader:pf.backgroundCube.vertexShader,fragmentShader:pf.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hf.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gf),l.material.toneMapped=er.getTransfer(i.colorSpace)!==nn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tc(new ml(2,2),new Cl({name:`BackgroundMaterial`,uniforms:gl(pf.background.uniforms),vertexShader:pf.background.vertexShader,fragmentShader:pf.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=er.getTransfer(i.colorSpace)!==nn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function vf(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function yf(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bf(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xf(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ns,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sf=256,Cf=3,wf=20,Tf=256,Ef=16,ep=3,tp=new U,np=new K,rp=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rf(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=tp}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(np));let h=new md(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sf,yn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=af(e,!1,!1),n=Math.log2(e)-Cf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=af(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=of(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Tf}u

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
	`),this._integrationMaterial=of(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ef}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ef);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ep)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Tf*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=of(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wf}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ip(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new rp(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new rp(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new nf(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function ap(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&dn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function op(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?lo:co)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function sp(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function cp(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function lp(e,t,n){let r=new WeakMap,i=new dr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mr(h,p,m,u);g.type=j,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function up(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var dp={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fp(e,t,n,r,i,a){let o=new pr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new To;u.setAttribute(`position`,new uo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new uo([0,2,0,0,2,0],2));let d=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new tc(u,d),p=new ld(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pr(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}),c=new pr(t,n,{type:M,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sl(t,n),a===!0&&(l.format=se,l.type=te)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},er.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=dp[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var pp=new ur,mp=new sl(1,1),hp=new cl(1),gp=new mr,_p=new hr,vp=new ol,yp=[],bp=[],xp=new Float32Array(16),Sp=new Float32Array(9),Cp=new Float32Array(4);function wp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yp[i];if(a===void 0&&(a=new Float32Array(i),yp[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Tp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ep(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function em(e,t){let n=bp[t];n===void 0&&(n=new Int32Array(t),bp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function tm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function nm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tp(n,t))return;e.uniform2fv(this.addr,t),Ep(n,t)}}function rm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Tp(n,t))return;e.uniform3fv(this.addr,t),Ep(n,t)}}function im(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tp(n,t))return;e.uniform4fv(this.addr,t),Ep(n,t)}}function am(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ep(n,t)}else{if(Tp(n,r))return;Cp.set(r),e.uniformMatrix2fv(this.addr,!1,Cp),Ep(n,r)}}function om(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ep(n,t)}else{if(Tp(n,r))return;Sp.set(r),e.uniformMatrix3fv(this.addr,!1,Sp),Ep(n,r)}}function sm(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ep(n,t)}else{if(Tp(n,r))return;xp.set(r),e.uniformMatrix4fv(this.addr,!1,xp),Ep(n,r)}}function cm(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function lm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tp(n,t))return;e.uniform2iv(this.addr,t),Ep(n,t)}}function um(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tp(n,t))return;e.uniform3iv(this.addr,t),Ep(n,t)}}function dm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tp(n,t))return;e.uniform4iv(this.addr,t),Ep(n,t)}}function fm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tp(n,t))return;e.uniform2uiv(this.addr,t),Ep(n,t)}}function mm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tp(n,t))return;e.uniform3uiv(this.addr,t),Ep(n,t)}}function hm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tp(n,t))return;e.uniform4uiv(this.addr,t),Ep(n,t)}}function gm(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function _m(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?gm(mp):pp,n.setTexture2D(t||a,i)}function vm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_p,i)}function ym(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?gm(hp):vp,n.setTextureCube(t||a,i)}function bm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gp,i)}function xm(e,t){e.uniform1fv(this.addr,t)}function Sm(e,t){let n=wp(t,this.size,2);e.uniform2fv(this.addr,n)}function Cm(e,t){let n=wp(t,this.size,3);e.uniform3fv(this.addr,n)}function wm(e,t){let n=wp(t,this.size,4);e.uniform4fv(this.addr,n)}function Tm(e,t){let n=wp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Em(e,t){let n=wp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function eh(e,t){let n=wp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function th(e,t){e.uniform1iv(this.addr,t)}function nh(e,t){e.uniform2iv(this.addr,t)}function rh(e,t){e.uniform3iv(this.addr,t)}function ih(e,t){e.uniform4iv(this.addr,t)}function ah(e,t){e.uniform1uiv(this.addr,t)}function oh(e,t){e.uniform2uiv(this.addr,t)}function sh(e,t){e.uniform3uiv(this.addr,t)}function ch(e,t){e.uniform4uiv(this.addr,t)}function lh(e,t,n){let r=this.cache,i=t.length,a=em(n,i),o;Tp(r,a)||(e.uniform1iv(this.addr,a),Ep(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?gm(mp):pp;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function uh(e,t,n){let r=this.cache,i=t.length,a=em(n,i);Tp(r,a)||(e.uniform1iv(this.addr,a),Ep(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_p,a[e])}function dh(e,t,n){let r=this.cache,i=t.length,a=em(n,i),o;Tp(r,a)||(e.uniform1iv(this.addr,a),Ep(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?gm(hp):vp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function fh(e,t,n){let r=this.cache,i=t.length,a=em(n,i);Tp(r,a)||(e.uniform1iv(this.addr,a),Ep(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gp,a[e])}var ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return tm;case 35664:return nm;case 35665:return rm;case 35666:return im;case 35674:return am;case 35675:return om;case 35676:return sm;case 5124:case 35670:return cm;case 35667:case 35671:return lm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return bm}}(t.type)}},mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return xm;case 35664:return Sm;case 35665:return Cm;case 35666:return wm;case 35674:return Tm;case 35675:return Em;case 35676:return eh;case 5124:case 35670:return th;case 35667:case 35671:return nh;case 35668:case 35672:return rh;case 35669:case 35673:return ih;case 5125:return ah;case 36294:return oh;case 36295:return sh;case 36296:return ch;case 35678:case 36198:case 36298:case 36306:case 35682:return lh;case 35679:case 36299:case 36307:return uh;case 35680:case 36300:case 36308:case 36293:return dh;case 36289:case 36303:case 36311:case 36292:return fh}}(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function _h(e,t){e.seq.push(t),e.map[t.id]=t}function vh(e,t,n){let r=e.name,i=r.length;for(gh.lastIndex=0;;){let a=gh.exec(r),o=gh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_h(n,l===void 0?new ph(s,e,t):new mh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new hh(s),_h(n,e)),n=e}}}var yh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);vh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function bh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var xh=37297,Sh=0,Ch=new W;function wh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var Th={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Eh=new U;function eg(e){return e!==``}function tg(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ng(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ig(e){return e.replace(rg,ag)}function ag(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ig(n)}var og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sg(e){return e.replace(og,cg)}function cg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function lg(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ug={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},dg={302:`ENVMAP_MODE_REFRACTION`},fg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function pg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return ug[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:dg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:fg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(eg).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eg).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(eg).join(`
`)).length>0&&(g+=`
`)):(h=[lg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(eg).join(`
`),g=[lg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=Th[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,function(e,t){let n=function(e){er._getMatrix(Ch,er.workingColorSpace,e);let t=`mat3( ${Ch.elements.map(e=>e.toFixed(4))} )`;switch(er.getTransfer(e)){case tn:return[t,`LinearTransferOETF`];case nn:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(er.getLuminanceCoefficients(Eh),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Eh.x.toFixed(4)}, ${Eh.y.toFixed(4)}, ${Eh.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(eg).join(`
`)),o=ig(o),o=tg(o,n),o=ng(o,n),s=ig(s),s=tg(s,n),s=ng(s,n),o=sg(o),s=sg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=bh(i,i.VERTEX_SHADER,v),x=bh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=wh(i,b,`vertex`),n=wh(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new yh(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,xh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Sh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var mg=0,hg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gg(e),t.set(e,n)),n}},gg=class{constructor(e){this.id=mg++,this.code=e,this.usedTimes=0}};function _g(e,t,n,r,i,a){let o=new Er,s=new hg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=pf[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,re=P&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:er.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:re,envMapMaxLod:re?ft.length-1:null,envMapSize:re?ft[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&er.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&er.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=pf[t];n=bl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new pg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function vg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function yg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xg(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||yg),r.length>1&&r.sort(t||bg),i.length>1&&i.sort(t||bg)}}}function Sg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new xg,e.set(t,[i])):n>=r.length?(i=new xg,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function Cg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var wg=0;function Tg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Eg(e){let t=new Cg,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(Tg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=wg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function e_(e){let t=new Eg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function t_(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new e_(e),t.set(n,[a])):r>=i.length?(a=new e_(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`,i_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],a_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],o_=new G,s_=new U,c_=new U;function l_(e,t,n){let r=new rl,i=new H,a=new H,o=new dr,s=new eu,c=new tu,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Cl({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:n_,fragmentShader:r_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new To;m.setAttribute(`position`,new so(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new tc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pr(i.x,i.y,{format:ue,type:M,minFilter:S,magFilter:S,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sl(i.x,i.y,j),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=oe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y}else l.isPointLight?(d.map=new nf(i.x),d.map.depthTexture=new cl(i.x,A)):(d.map=new pr(i.x,i.y),d.map.depthTexture=new sl(i.x,i.y,A)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=oe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=S,d.map.depthTexture.magFilter=S):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=y,d.map.depthTexture.magFilter=y);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),s_.setFromMatrixPosition(l.matrixWorld),e.position.copy(s_),c_.copy(e.position),c_.add(i_[t]),e.up.copy(a_[t]),e.lookAt(c_),e.updateMatrixWorld(),n.makeTranslation(-s_.x,-s_.y,-s_.z),o_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(o_,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),x(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pr(i.x,i.y,{format:ue,type:M}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=b(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)x(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function u_(e,t){let n=new function(){let t=!1,n=new dr,r=null,i=new dr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=fn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new dr().fromArray(te),re=new dr().fromArray(ne);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function d_(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch(e){}function E(e,t){return T?new OffscreenCanvas(e,t):sn(`canvas`)}function D(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=E(n,a));let o=t?E(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?tn:er.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){re(e.target)}function P(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ie(t){t.removeEventListener(`dispose`,P),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let oe=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function le(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=N(o,h),C;if(pe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=M(o.format===se,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ue={[g]:e.REPEAT,[_]:e.CLAMP_TO_EDGE,[v]:e.MIRRORED_REPEAT},de={[y]:e.NEAREST,[b]:e.NEAREST_MIPMAP_NEAREST,[x]:e.NEAREST_MIPMAP_LINEAR,[S]:e.LINEAR,[C]:e.LINEAR_MIPMAP_NEAREST,[w]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&dn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=y,s=s!==1003&&s!==1006&&a.mipmaps.length>0?b:y),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=er.getPrimaries(er.workingColorSpace),r=o.colorSpace===``?null:er.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=D(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,x=N(o,r);if(o.isDepthTexture)h=M(o.format===se,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=Ed(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=Ed(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,x,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(er.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=oe;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),oe+=1,e},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(e){oe=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=le,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,P),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}m.clear(),d.clear()}}function f_(e,t){return{convert:function(n,r=``){let i,a=er.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,h_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ll(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cl({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tc(new ml(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g_=class extends pn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new h_,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,E=new cd;E.viewport=new dr;let D=new cd;D.viewport=new dr;let O=[E,D],k=new hd,j=null,M=null;function N(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,N),r.removeEventListener(`selectstart`,N),r.removeEventListener(`selectend`,N),r.removeEventListener(`squeeze`,N),r.removeEventListener(`squeezestart`,N),r.removeEventListener(`squeezeend`,N),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}j=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new bi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new bi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new bi,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,N),r.addEventListener(`selectstart`,N),r.addEventListener(`selectend`,N),r.addEventListener(`squeeze`,N),r.addEventListener(`squeezestart`,N),r.addEventListener(`squeezeend`,N),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?se:oe,a=_.stencil?te:A);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pr(d.textureWidth,d.textureHeight,{format:ae,type:T,depthTexture:new sl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pr(f.framebufferWidth,f.framebufferHeight,{format:ae,type:T,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=D.near=E.near=t,k.far=D.far=E.far=n,(j!==k.near||M!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),j=k.near,M=k.far),k.layers.mask=e.layers.mask|6,E.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;P(k,i);for(let e=0;e<a.length;e++)P(a[e],i);k.projectionMatrix.copy(E.projectionMatrix),k.projectionMatrixInverse.copy(E.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=gn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,k,i)},this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new ef;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=O[n];o===void 0&&(o=new cd,o.layers.enable(n),o.viewport=new dr,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ll,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},__=new G,v_=new W;v_.set(-1,0,0,0,1,0,0,0,1);function y_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(v_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yl(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function b_(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var x_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),S_=null,C_=class{constructor(e={}){let{canvas:t=function(){let e=sn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=T}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([fe,de,le]),g=new Set([T,A,O,te,N,ee]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,C=null,E=[],D=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ne=!1,P=null,re=null,ie=null,ae=null;this._outputColorSpace=Et;let oe=0,se=0,ce=null,pe=-1,me=null,he=new dr,ge=new dr,_e=null,ve=new K(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new dr(0,0,be,xe),Ee=new dr(0,0,be,xe),et=!1,tt=new rl,nt=new al,rt=!1,it=!1,at=new G,ot=new U,st=new dr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return ce===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,R,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,en,tn,nn,rn,an,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),B(`WebGLRenderer: `+e.message),e}function un(){ft=new ap(F),ft.init(),rn=new f_(F,ft),pt=new bf(F,ft,e,rn),I=new u_(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),re=F.createFramebuffer(),ie=F.createFramebuffer(),ae=F.createFramebuffer(),mt=new cp(F),L=new vg,R=new d_(F,ft,I,L,pt,rn,mt),ht=new ip(j),gt=new tf(F),an=new vf(F,gt),_t=new op(F,gt,mt,an),vt=new up(F,_t,gt,an,mt),en=new lp(F,pt,R),Ct=new xf(L),yt=new _g(j,ht,ft,pt,an,Ct),bt=new y_(j,L),xt=new Sg,St=new t_(ft),Tt=new _f(j,ht,I,vt,p,s),wt=new l_(j,vt,pt),cn=new b_(F,mt,pt,I),tn=new yf(F,ft,mt),nn=new sp(F,ft,mt),mt.programs=yt.programs,j.capabilities=pt,j.extensions=ft,j.properties=L,j.renderLists=xt,j.shadowMap=wt,j.state=I,j.info=mt}m!==1009&&(k=new fp(m,t.width,t.height,o,r,i));let dn=new g_(j,F);function fn(e){e.preventDefault(),ln(`WebGLRenderer: Context Lost.`),ne=!0}function pn(){ln(`WebGLRenderer: Context Restored.`),ne=!1;let e=mt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;un(),mt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function mn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function gn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),rt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=dn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=h.has(t)}if(e){let e=ce.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferuiv(F.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,F.clearBufferiv(F.COLOR,0,y))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),k!==null&&k.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),R.dispose(),L.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),an.dispose(),cn.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,V),dn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ce===null?j.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:er.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=g===void 0?0:g.length,y=L.get(r),x=C.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;Ct.setState(r,e,t)}let w=!1,T=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==x.state.version||i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isBatchedMesh&&y.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&y.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&y.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&y.instancingMorph===!1&&i.morphTexture!==null?w=!0:y.envMap===l?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Ct.numPlanes||y.numIntersection!==Ct.numIntersection)?w=!0:y.vertexAlphas===u&&y.vertexTangents===d&&y.morphTargets===f&&y.morphNormals===p&&y.morphColors===m&&y.morphTargetsCount===v&&y.numLightProbeGrids===W(C.state.lightProbeGridArray)?(y.outputColorSpace!==s||y.toneMapping!==h)&&(T=!0):w=!0:w=!0:(w=!0,y.__version=r.version);let E=y.currentProgram;(w===!0||T===!0)&&(E=T===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,E,y));let D=!1,O=!1,k=!1,A=E.getUniforms(),N=y.uniforms;if(I.useProgram(E.program)&&(k=O=D=!0),r.id!==pe&&(pe=r.id,O=!0),D||me!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,k=O=!0)}if(y.needsLights&&(x.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,x.state.sunShadowMap,R),x.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,R),x.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,x.state.spotShadowMap,R),x.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,x.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,E),(O||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(S_===null&&(S_=new mc(x_,16,16,ue,M),S_.name=`DFG_LUT`,S_.minFilter=S,S_.magFilter=S,S_.wrapS=_,S_.wrapT=_,S_.generateMipmaps=!1,S_.needsUpdate=!0),S_)),O){if(A.setValue(F,`toneMappingExposure`,j.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,k),a&&r.fog===!0&&bt.refreshFogUniforms(N,a),bt.refreshMaterialUniforms(N,r,Se,xe,C.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=b,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}yh.upload(F,Tn(y),N,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(yh.upload(F,Tn(y),N,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,E),cn.bind(n,E)}}return E}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;an.setup(i,r,s,n,c);let h,g=tn;if(c!==null&&(h=gt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),C=St.get(n),C.init(t),D.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),P!==null&&P.updateLights(C.state.lightsArray),it=this.localClippingEnabled,(rt=Ct.init(this.clippingPlanes,it))===!0&&Ct.setGlobalState(this.clippingPlanes,t),P!==null&&wt.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),C=D.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function V(){yn.stop()}function vn(){yn.start()}let yn=new ef;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=vt.update(e),a=e.material;a.visible&&x.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&x.push(e,i,c,n,st.z,s,t)}}else a.visible&&x.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function H(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),rt===!0&&Ct.setGlobalState(j.clippingPlanes,n),r&&I.viewport(he.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new pr(1,1,{generateMipmaps:!0,type:e?M:T,minFilter:w,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:er.workingColorSpace})}let a=C.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),l=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ve),(ye=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),lt&&Tt.render(n);let u=j.toneMapping;j.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),rt===!0&&Ct.setGlobalState(j.clippingPlanes,r),Sn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,l),j.setClearColor(ve,ye),d!==void 0&&(r.viewport=d),j.toneMapping=u}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function W(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=ct);let r=L.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return En(e,s),d}else s.uniforms=yt.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,j),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),En(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=W(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=yh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function En(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,V),dn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;P!==null&&P.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=k!==null&&(ce===null||n)&&k.begin(j,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,ce),C=St.get(e,D.length),C.init(t),C.state.textureUnits=R.getTextureUnits(),D.push(C),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,on,t.reversedDepth),it=this.localClippingEnabled,rt=Ct.init(this.clippingPlanes,it),x=xt.get(e,E.length),x.init(),E.push(x),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,j.sortObjects)}bn(e,t,0,j.sortObjects),x.finish(),P!==null&&P.updateLights(C.state.lightsArray),j.sortObjects===!0&&x.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&Tt.addToRenderList(x,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Ct.beginShadows();let i=C.state.shadowsArray;if(wt.render(i,e,t),rt===!0&&Ct.endShadows(),(r&&k.hasRenderPass())===!1){let n=x.opaque,r=x.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);lt&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];H(x,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),lt&&Tt.render(e),H(x,e,t)}ce!==null&&se===0&&(R.updateMultisampleRenderTarget(ce),R.updateRenderTargetMipmap(ce)),r&&k.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),an.resetDefaultState(),pe=-1,me=null,D.pop(),D.length>0?(C=D[D.length-1],R.setTextureUnits(C.state.textureUnits),rt===!0&&Ct.setGlobalState(j.clippingPlanes,C.state.camera)):C=null,E.pop(),x=E.length>0?E[E.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,I.viewport(he),I.scissor(ge),I.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=re),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(he),I.scissor(ge),I.setScissorTest(_e),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,rn.convert(u),rn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,ie),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,I.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=er._getDrawingBufferColorSpace(e),t.unpackColorSpace=er._getUnpackColorSpace()}},w_={legFrontLeft:0,legFrontRight:1,legHindLeft:2,legHindRight:3},T_=e=>w_[e],E_=[0,.5],e1={cadence:.55,duty:.68,stride:.8,reach:0,rise:0,lands:[.25,.75,0,.5],upright:E_},t1={cadence:.32,duty:.76,stride:.6,reach:0,rise:0,lands:[.25,.75,0,.5],upright:E_},n1={cadence:1.05,duty:.42,stride:.86,reach:.12,rise:.05,lands:[.5,1,0,.5],upright:E_},r1={cadence:1.1,duty:.3,stride:.96,reach:.2,rise:.12,lands:[.42,.56,0,.14],upright:E_},i1={cadence:1.55,duty:.2,stride:1,reach:.22,rise:.16,lands:[.5,.6,0,.1],upright:E_},a1={cadence:.78,duty:.44,stride:.62,reach:.1,rise:.62,lands:[0,.02,.05,.07],upright:[0,.03]},o1={cadence:.68,duty:.62,stride:.72,reach:.05,rise:.05,lands:[.25,.75,0,.5],upright:E_},s1=[.5,.56,0,.02];function c1(e,t,n){return t===`upright`?n<2?0:e.upright[n-2]:t===`hops`&&e!==a1&&e.duty<.5?s1[n]:e.lands[n]}(({stride:e,cadence:t,duty:n})=>e*t/n)(e1);var l1=e=>e-Math.floor(e);function u1(e,{duty:t,stride:n,reach:r},i={z:0,lift:0}){if(e<t)return i.z=n*(.5-e/t),i.lift=0,i;let a=(e-t)/(1-t),o=a*a*(3-2*a),s=n*(1-t)/t*r*a*(1-a)*(1-2*a);return i.z=n*(o-.5)-s,i.lift=Math.sin(Math.PI*a)**2,i}function d1(e,{duty:t,stride:n},r){if(e<t)return r.share=-1,r;let i=n/t;return r.from=-n/2-(e-t)*i,r.to=n/2+(1-e)*i,r.share=(e-t)/(1-t),r}var f1=[[`stand`,`Stehend`],[`slow`,`Langsam`],[`walk`,`Normal`],[`trot`,`Trabend`],[`gallop`,`Galoppierend`],[`race`,`Rasend schnell`],[`jump`,`Springend`],[`stumble`,`Stolpernd`],[`roll`,`Rollend`],[`fall`,`Fallend`],[`fly`,`Fliegend`],[`hover`,`Schwebend`],[`swim`,`Schwimmend`],[`dive`,`Tauchend`]],p1=f1.map(([e])=>e),m1=e=>p1.includes(e),h1=Object.fromEntries(p1.map((e,t)=>[e,t])),g1=e=>h1[e],_1=p1.map(e=>{var t;return(t={slow:t1,walk:e1,trot:n1,gallop:r1,race:i1,jump:a1,stumble:o1}[e])==null?null:t}),v1=p1.map((e,t)=>{var n,r,i;return(n=(r=(i=_1[t])==null?void 0:i.cadence)==null?{fall:.56,fly:.9,swim:.75,dive:.27}[e]:r)==null?0:n}),y1=p1.map(e=>{var t;return(t={fly:3.4,swim:1.1,dive:1.7}[e])==null?0:t}),b1=p1.map(e=>{var t;return(t={walk:1.6,trot:2,gallop:2.4,race:2.8,jump:2.2,stumble:2.2,roll:1.4,fall:3.2,fly:2.4,hover:1.3,swim:1.8,dive:1.5}[e])==null?1:t}),x1=h1.stand,S1=h1.roll,C1=3.7,w1=.95,T1=1.3,E1=.8,e0=e=>e*e*(3-2*e);function t0(e=`stand`,t={}){var n;let r=h1[e],i=new Float32Array(p1.length);return i[r]=1,a({time:0,phase:0,beat:(n=t.time)==null?0:n,ground:0,turn:0,mix:i,from:i.slice(),target:r,progress:1,calm:!1},t)}var n0=()=>t0();function r0(e,t){t.share=t.cadence=t.duty=t.stride=t.reach=t.rise=0;for(let n=0;n<e.length;n++){let r=_1[n],i=e[n];r&&i!==0&&(t.share+=i,t.cadence+=i*r.cadence,t.duty+=i*r.duty,t.stride+=i*r.stride,t.reach+=i*r.reach,t.rise+=i*r.rise)}return t.share>0?(t.cadence/=t.share,t.duty/=t.share,t.reach/=t.share,t.rise/=t.share):t.duty=e1.duty,t}var i0={share:0,cadence:0,duty:0,stride:0,reach:0,rise:0};function a0(e,t,n,r=1){let{mix:i,from:a,calm:o}=e,s=h1[n],c=1;if(e.target!==s&&(e.target===S1&&e.turn>1&&Math.PI*2-e.turn>T1?c=1.6:(a.set(i),e.target=s,e.progress=0)),e.progress<1){e.progress=Math.min(1,e.progress+t/E1);let n=e0(e.progress);for(let t=0;t<i.length;t++)i[t]=a[t]+(+(t===e.target)-a[t])*n}let l=1-i[x1]-i[h1.slow]-i[h1.walk]-i[h1.hover],u=o?1+-.44999999999999996*l:1;r0(i,i0);let[d,f,p,m]=[0,0,0,0];for(let e=0;e<i.length;e++)v1[e]>0&&(d+=i[e]*v1[e],f+=i[e]),p+=i[e]*y1[e],m+=i[e]*b1[e];d=f>0?d/f*u:0,p=p*u+(i0.share>0?i0.stride*d*r/i0.duty:0);let h=e.turn;if(o)e.turn=0;else if(e.target===S1)e.turn=(h+t*C1*c*i[S1])%(Math.PI*2),p+=C1*c*i[S1]*w1;else if(h>0){let n=Math.PI*2-h;e.turn=h<=1?Math.max(0,h-t*C1*Math.max(.35,h)):n<=t*C1*Math.max(.35,n/T1)?0:h+t*C1*Math.max(.35,n/T1)}return e.time+=t,e.beat+=t*m,e.phase=f>0?e.phase+t*d:0,e.ground+=t*p,e}var o0=[1,2,4,8,16],s0=e=>e.averageFps>=29.5,c0=class extends Error{},l0=700,u0=3e3;async function d0(e,t,n=()=>{}){let r=()=>{if(t.aborted)throw new c0},i=async()=>{let t=await e.nextFrame();return r(),t},a=async()=>{e.setCameraPath(0);let t=await i();for(;await i()-t<l0;);let n=await i(),r=n,a=[];for(;r-n<u0;){e.setCameraPath((r-n)/u0);let t=await i();a.push(t-r),r=t}return function(e){if(e.length===0)return{averageFps:0,p95:0};let t=e.reduce((e,t)=>e+t,0),n=[...e].sort((e,t)=>e-t);return{averageFps:e.length*1e3/t,p95:n[Math.ceil(n.length*.95)-1]}}(a)};try{r();let t=[];for(let i of[`performance`,`highQuality`]){e.setAnimalCount(1),n(i,1);let{triangles:o,buildMs:s}=await e.prepare(i);r();let c=await a(),l=+!!s0(c);for(let t of o0.slice(1)){if(l===0||(e.setAnimalCount(t),n(i,t),!s0(await a())))break;l=t}t.push({mode:i,single:c,triangles:o,buildMs:s,maxAnimals:l})}return t}finally{e.restore()}}function f0(e,t){let n=[],r=[];for(let i=0;i<e.length-1;i++){let a=`seg${i}`;n.push({name:a,parent:i>0?`seg${i-1}`:void 0,at:e[i]}),r.push({kind:`capsule`,bone:a,from:e[i],to:e[i+1],radii:[t[i],t[i+1]]})}return{bones:n,shapes:r}}var p0={frequency:.3,amplitude:1};function Y(e){var t,n,r,i,o;let[s,c]=e.chest,[l,u]=e.belly,[d,f]=e.rump,p=(t=e.tuck)==null?0:t,m={surface:e.surface,motion:p0,bones:[]};return{chest:a(a({},m),{},{traits:{form:e.forms[0],surface:e.coat,motion:`Hebt und senkt sich ruhig`},shapes:[{kind:`ellipsoid`,bone:`chest`,center:[0,c*-.02,0],radii:[s,c,.68]}],chest:{legX:s*.64,neck:[0,c*.3,.3]}}),belly:a(a({},m),{},{traits:{form:e.forms[1],surface:e.coat,motion:u>.7?`Schwingt weit nach`:`Schwingt kaum nach`},shapes:[{kind:`ellipsoid`,bone:`spine`,center:[0,p,0],radii:[l,u,.95*((n=e.span)==null?1:n)]},...(r=(i=e.back)==null?void 0:i.shapes)==null?[]:r],details:(o=e.back)==null?void 0:o.details,span:e.span}),rump:a(a({},m),{},{traits:{form:e.forms[2],surface:e.coat,motion:`Wiegt sich beim Gehen`},shapes:[{kind:`ellipsoid`,bone:`pelvis`,center:[0,.02,.08],radii:[d,f,.6]}],rump:{legX:d*.62,tail:[0,f*.4,-.42]}})}}var m0={whip:{points:[[0,0,.05],[0,-.08,-.35],[0,-.3,-.7],[0,-.42,-1.1],[0,-.3,-1.45]],radii:[.12,.08,.065,.055,.04],frequency:.5,amplitude:22},tuft:{points:[[0,0,.05],[0,-.2,-.17],[0,-.55,-.24],[0,-.88,-.25],[0,-1.12,-.24]],radii:[.1,.06,.045,.04,.035],frequency:.45,amplitude:16},stub:{points:[[0,0,.05],[0,.03,-.08],[0,.07,-.16],[0,.1,-.22]],radii:[.12,.15,.15,.1],frequency:1.6,amplitude:8},bushy:{points:[[0,0,.05],[0,-.06,-.3],[0,-.16,-.65],[0,-.16,-1.02],[0,-.05,-1.35]],radii:[.11,.13,.2,.2,.05],frequency:.6,amplitude:18},hair:{points:[[0,0,.08],[0,0,-.16],[0,-.16,-.3]],radii:[.1,.09,.06],frequency:.5,amplitude:14},reptile:{points:[[0,-.08,.2],[0,-.16,-.4],[0,-.26,-.95],[0,-.3,-1.5],[0,-.26,-2.1]],radii:[.36,.28,.19,.11,.03],frequency:.35,amplitude:16},curl:{points:[[0,0,.05],[0,.1,-.12],[.1,.2,-.16],[.04,.27,-.1],[-.06,.2,-.14]],radii:[.07,.05,.045,.04,.03],frequency:1.4,amplitude:10},fan:{points:[[0,0,.1],[0,.03,-.12],[0,.05,-.25]],radii:[.17,.12,.07],frequency:.5,amplitude:8},fluke:{points:[[0,-.02,.25],[0,-.08,-.35],[0,-.08,-.9],[0,-.02,-1.3]],radii:[.36,.27,.15,.08],frequency:.5,amplitude:14},fish:{points:[[0,0,.25],[0,0,-.25],[0,0,-.6],[0,0,-.8]],radii:[.36,.23,.11,.07],frequency:.7,amplitude:20}};function X(e,t){var n,r,i,o,s,c;let l={form:t.form,surface:t.coat,motion:(n=t.motion)==null?`Pendelt`:n};if(e===`none`)return{traits:a(a({},l),{},{motion:`–`}),surface:t.surface,motion:{frequency:.5,amplitude:0},bones:[],shapes:[]};let{points:u,radii:d,frequency:f,amplitude:p}=m0[e],m=(r=t.size)==null?1:r,h=u.map(([e,t,n])=>[e*m,t*m,n*m]),g=h[h.length-1],_=`seg${h.length-2}`,v=(i=t.accent)==null?2762019:i,y=[...(o=t.details)==null?[]:o],b=(e,t,n,r,i)=>{for(let a=0;a<e;a++){let o=a/e*Math.PI*2,[s,c]=[Math.cos(o)*n,Math.sin(o)*n];y.push({kind:`tube`,bone:_,color:v,points:[[g[0],g[1]+.06*m,g[2]+.02],[g[0]+s*.7,g[1]-t*.3,g[2]-i*.4+c*.7],[g[0]+s,g[1]-t*.7,g[2]-i*.8+c],[g[0]+s*.7,g[1]-t,g[2]-i+c*.7]],radii:[r,r*1.2,r*.9,r*.1]})}},x=(e,t)=>y.push({kind:`sheet`,bone:_,color:v,tipColor:t,rows:e});if(e===`tuft`&&b(6,.34*m,.05*m,.032*m,0),e===`hair`&&b(9,1.15*m,.075*m,.05*m,.12),e===`fan`&&x([0,.5,1].map(e=>[-1,-.6,-.2,.2,.6,1].map(t=>[t*(.07+.3*e)*m,g[1]+(.02+.14*e)*m,g[2]-.62*e*(1-.18*t*t)*m+.04])),t.accentTip),e===`fluke`)for(let e of[1,-1])x([0,.5,1].map(t=>[.5,0,-.5].map(n=>[e*(.02+.52*t)*m,g[1],g[2]+(n*.36*(1-.8*t)-.3*t+.02)*m])),t.accentTip);if(e===`fish`)for(let e of[1,-1])x([0,.5,1].map(t=>[.5,0,-.5].map(n=>[0,g[1]+e*(.01+.5*t)*m,g[2]+(n*.34*(1-.7*t)-.38*t+.03)*m])),t.accentTip);return{traits:l,surface:t.surface,motion:{frequency:(s=t.frequency)==null?f:s,amplitude:(c=t.amplitude)==null?p:c},bones:h.slice(0,-1).map((e,t)=>({name:`seg${t}`,parent:t>0?`seg${t-1}`:void 0,at:e})),shapes:h.slice(0,-1).map((e,t)=>({kind:`capsule`,bone:`seg${t}`,from:e,to:h[t+1],radii:[d[t]*m,d[t+1]*m]})),details:y}}function h0(e,t,n,r=`Hartes Horn`){let i=t.flatMap(({points:e,radii:t,color:n,both:r=!0})=>(r?[1,-1]:[1]).map(r=>({kind:`tube`,bone:`base`,color:n,radii:t,points:e.map(([e,t,n])=>[e*r,t,n])})));return{traits:{form:n,surface:r,motion:`Unbewegt`},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[{name:`base`,at:[0,0,0]}],shapes:[],details:i,hornPlace:e}}var g0=(e=`Keine`)=>({traits:{form:e,surface:`–`,motion:`–`},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[],shapes:[]});function _0(e,t,n,r,i,a){let o=r,s=e===`leather`,c=e===`flipper`?.2:e===`short`?.62:1,l=[[0,0,0],[.3,.26,.05],[.62,.5,.1],[1,.62,-.04],[1.4,.68,-.26],[1.75,.62,-.55]],u=s?[.55,.75,.82,.8,.55,.05]:[.5,.72,.85,.92,.85,.42],d=l.map(([t,n,r],i)=>[0,.33,.66,1].map(a=>{let l=s&&a===1&&i%2==1?.75:1;return[t*c*o,(n*(e===`flipper`?-1.5:1)-.1*a)*o,(r-u[i]*a*l*(e===`flipper`?.45:1))*o]})),f=[{kind:`sheet`,bone:`arm`,bones:d.map((e,t)=>t<2?`arm`:t<4?`hand`:`tip`),color:t,tipColor:n,rows:d}];return f.push({kind:`tube`,bone:`arm`,color:s?t:n,points:d.slice(0,3).map(e=>e[0]),radii:[.06*o,.05*o,.045*o]}),f.push({kind:`tube`,bone:`hand`,color:s?t:n,points:d.slice(2,5).map(e=>e[0]),radii:[.045*o,.035*o,.02*o]}),{traits:{form:i,surface:a,motion:`Flattern leicht`},surface:`mouthInside`,motion:{frequency:e===`short`?1.1:.55,amplitude:e===`flipper`?10:14},bones:[{name:`arm`,at:[0,0,0]},{name:`hand`,parent:`arm`,at:d[2][0]},{name:`tip`,parent:`hand`,at:d[4][0]}],shapes:[],details:f}}var v0=new Map;function y0(e,t){return v0.set(e,a({fade:t.kind===`wet`||t.kind===`smooth`?.05:.35},t)),e}function b0(e){let t=v0.get(e);if(!t)throw Error(`Unknown surface: ${e}`);return t}var x0=y0(`mouthInside`,{kind:`wet`,color:6169385});function S0(e,t,n,r){let i=Math.sin(n*3.1+r*1.7)+Math.sin(r*2.9-t*2.3+n*1.3);switch(e){case`stripes`:{let e=C0(1.35,.95,n);return C0(-.1,.25,Math.sin((r*(1-e)+n*e)*24+1.5*i))}case`spots`:return C0(.3,.42,Math.sin(t*15+i)*Math.sin(n*15-i*1.3)*Math.sin(r*15+i*.9)+.1*i);case`net`:{let e=Math.abs(Math.sin(n*7.5+1.1*i)),t=Math.abs(Math.sin(r*7-.9*i+n*2));return C0(.26,.14,Math.min(e,t))}case`patches`:return C0(.05,.2,Math.sin(r*3.9+1.3)*Math.sin(n*4.6+t*2.1+.4)+.32*Math.sin(t*6.1+r*5.3))}}function C0(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}var w0=0xefe6d0,T0=0xc0666c,E0=([e,t,n])=>[-e,t,n];function ev({bone:e,y:t,up:n,back:r,corner:i,front:o,length:s,notches:c,canine:l}){let u=t-n*.012,d=[[r[0],u,r[1]],[i[0],u,i[1]]],f=[];if(o)for(let e=0;e<=6;e++){let t=(1-e/3)*.95;f.push([Math.sin(t)*o.radius,u,o.z+Math.cos(t)*o.radius])}let p=o?[[...d,...f,...d.map(E0).reverse()]]:[d,d.map(E0)],m={kind:`teeth`,bone:e,color:w0},h=p.flatMap(r=>[a(a({},m),{},{shape:`row`,points:r,notches:c,length:n*(s+.012),width:.012}),{kind:`tube`,bone:e,color:T0,points:r.map(([e,,n])=>[e,t,n]),radii:r.map(()=>.015),gum:!0}]);if(l)for(let e of[l.x,-l.x])h.push(a(a({},m),{},{shape:`canine`,points:[[e,u,l.z]],notches:0,length:n*(l.length+.012),width:l.width}));return h}y0(`dogFur`,{kind:`fur`,color:0xa56a38}),y0(`dogLip`,{kind:`wet`,color:4008482,fade:.1}),y0(`dogNose`,{kind:`wet`,color:1775899});var tv=`Braunes Kurzfell`,nv=e=>[-.054,-.019,.019,.054].map(t=>({kind:`capsule`,bone:`foot`,from:[t*.8,-.96,e],to:[t,-.968,e+(Math.abs(t)<.03?.08:.06)],radii:[.034,.032]})),rv=e=>nv(e).map(({to:e})=>({kind:`stud`,bone:`foot`,color:2827297,from:[e[0],-.978,e[2]],yaw:0,radii:[.009,.011,.024]})),iv=e=>({kind:`stud`,bone:`tip`,color:328965,from:[.05*e,.01,.05],yaw:22*e,radii:[.026,.02,.012]}),av={traits:{form:`Schlank, Pfote mit vier Zehen`,surface:tv,motion:`Federnd, deutliche Beugung`},surface:`dogFur`,motion:{frequency:.5,amplitude:38},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.42,-.06]},{name:`foot`,parent:`lower`,at:[0,-.86,0]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,.02],to:[0,-.42,-.06],radii:[.16,.08]},{kind:`capsule`,bone:`lower`,from:[0,-.42,-.06],to:[0,-.86,0],radii:[.075,.052]},{kind:`capsule`,bone:`foot`,from:[0,-.86,0],to:[0,-.95,.05],radii:[.054,.06]},...nv(.07)],details:rv(.07),softness:.5,tone:.4,muscles:[{role:`flexor`,from:[0,.06,.13],to:[0,-.42,0],height:.036,reach:.088},{role:`extensor`,from:[0,.08,-.1],to:[0,-.42,-.1],height:.045,reach:.1},{role:`carrier`,from:[0,-.42,-.05],to:[0,-.8,0],height:.022,reach:.075}]},ov={traits:{form:`Gewinkelt mit Sprunggelenk, Pfote`,surface:tv,motion:`Federnd, starke Beugung`},surface:`dogFur`,motion:{frequency:.5,amplitude:46},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.36,.1]},{name:`foot`,parent:`lower`,at:[0,-.7,-.13]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,-.36,.1],radii:[.2,.1]},{kind:`capsule`,bone:`lower`,from:[0,-.36,.1],to:[0,-.7,-.13],radii:[.09,.05]},{kind:`capsule`,bone:`foot`,from:[0,-.7,-.13],to:[0,-.95,-.03],radii:[.048,.055]},...nv(-.01)],details:rv(-.01),softness:.5,tone:.4,muscles:[{role:`flexor`,from:[0,.08,-.17],to:[0,-.42,.02],height:.042,reach:.105},{role:`extensor`,from:[0,.1,.12],to:[0,-.38,.13],height:.048,reach:.105},{role:`carrier`,from:[0,-.36,.06],to:[0,-.66,-.12],height:.027,reach:.08}]},sv={traits:{form:`Dreieckig, hängend`,surface:tv,motion:`Zucken, schwingen nach`},surface:`dogFur`,motion:{frequency:.8,amplitude:10,ears:`twitch`},bones:[{name:`base`,at:[0,0,0]},{name:`tip`,parent:`base`,at:[.22,-.12,.03]}],shapes:[{kind:`ellipsoid`,bone:`base`,center:[.11,0,.02],radii:[.16,.2,.24]},{kind:`capsule`,bone:`tip`,from:[.22,-.08,.03],to:[.27,-.55,.08],radii:[.15,.06]}]},cv=f0([[0,0,.05],[0,.05,-.3],[0,.2,-.6],[0,.42,-.82],[0,.62,-.92]],[.13,.1,.09,.07,.04]),lv={label:`Hund`,group:`Säugetiere`,added:`2026-12-25`,stance:4,upright:72,parts:{legFrontLeft:av,legFrontRight:av,legHindLeft:ov,legHindRight:ov,earLeft:sv,earRight:sv,tail:a({traits:{form:`Mittellang, leicht gebogen`,surface:tv,motion:`Wedelt schnell`},surface:`dogFur`,motion:{frequency:2.2,amplitude:24}},cv),nose:{traits:{form:`Kurzer Nasenspiegel`,surface:`Schwarz, feucht glänzend`,motion:`Schnuppert leicht`},surface:`dogNose`,motion:{frequency:1.5,amplitude:4},bones:[{name:`tip`,at:[0,0,0]}],shapes:[{kind:`ellipsoid`,bone:`tip`,center:[0,0,.02],radii:[.14,.11,.13]}],details:[iv(1),iv(-1)]},mouth:{traits:{form:`Längliche Schnauze mit Lefzen`,surface:`Braunes Kurzfell, dunkle Lefzen`,motion:`Hechelt leicht`},surface:`dogFur`,motion:{frequency:1.8,amplitude:4,open:19},jaw:{bone:`jaw`,hinge:[0,-.06,.04],restAngle:34,fine:!0},bones:[{name:`snout`,at:[0,.1,0]},{name:`jaw`,at:[0,-.06,.04]},{name:`tongue0`,parent:`jaw`,at:[0,-.06,.12]},{name:`tongue1`,parent:`tongue0`,at:[0,-.055,.3]},{name:`tongue2`,parent:`tongue1`,at:[0,-.05,.45]}],shapes:[{kind:`capsule`,bone:`snout`,from:[0,.1,0],to:[0,.06,.6],radii:[.27,.17]},{kind:`capsule`,bone:`snout`,from:[.14,-.03,.12],to:[.09,-.03,.57],radii:[.1,.075],surface:`dogLip`},{kind:`capsule`,bone:`snout`,from:[-.14,-.03,.12],to:[-.09,-.03,.57],radii:[.1,.075],surface:`dogLip`},{kind:`capsule`,bone:`jaw`,from:[0,-.13,.02],to:[0,-.12,.55],radii:[.21,.14]}],details:[...ev({bone:`snout`,y:-.06,up:-1,length:.032,notches:15,back:[.125,.15],corner:[.078,.5],front:{radius:.062,z:.55},canine:{x:.064,z:.54,length:.078,width:.021}}),...ev({bone:`jaw`,y:-.06,up:1,length:.027,notches:15,back:[.1,.14],corner:[.058,.49],front:{radius:.044,z:.54},canine:{x:.048,z:.55,length:.074,width:.018}}),{kind:`tongue`,bone:`tongue0`,bones:[`tongue0`,`tongue1`,`tongue2`],color:0xd8525f,thickness:.032,points:[[0,-.07,.1],[0,-.05,.2],[0,-.042,.3],[0,-.038,.38],[0,-.036,.46],[0,-.038,.52],[0,-.044,.56]],widths:[.05,.06,.055,.048,.044,.038,.012]}],noseAnchor:{bone:`snout`,at:[0,.16,.74]}},eyes:{traits:{form:`Mittelgroß, nach vorn gerichtet`,surface:`Dunkelbraun, runde Pupille`,motion:`Blinzeln häufiger`},surface:`dogFur`,motion:{frequency:.3,amplitude:90},bones:[],shapes:[],eye:{placement:`front`,yaw:28,radius:.08,color:3874574,lidColor:7226662,bulge:[.1,.1,.09]}},chest:{traits:{form:`Schmal und tief`,surface:tv,motion:`Hebt und senkt sich ruhig`},surface:`dogFur`,motion:{frequency:.4,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`chest`,center:[0,-.04,-.02],radii:[.42,.62,.68]},{kind:`ellipsoid`,bone:`chest`,center:[0,-.02,.34],radii:[.3,.42,.34]}],chest:{legX:.28,neck:[0,.22,.26]}},belly:{traits:{form:`Schlank, nach hinten hochgezogen`,surface:tv,motion:`Schwingt kaum nach`},surface:`dogFur`,motion:{frequency:.4,amplitude:1},bones:[],shapes:[{kind:`capsule`,bone:`spine`,from:[0,.1,.6],to:[0,.22,-.65],radii:[.44,.35]}]},rump:{traits:{form:`Schmal und fest`,surface:tv,motion:`Wiegt sich beim Gehen`},surface:`dogFur`,motion:{frequency:.4,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`pelvis`,center:[0,.04,.08],radii:[.39,.46,.56]}],rump:{legX:.25,tail:[0,.22,-.4]}},head:{traits:{form:`Rund mit flacher Stirn, aufrechter Hals`,surface:tv,motion:`Nickt ruhig`},surface:`dogFur`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`head`,center:[0,.1,.1],radii:[.34,.33,.4]},{kind:`ellipsoid`,bone:`head`,center:[0,-.06,.2],radii:[.29,.26,.32]}],head:{at:[0,.6,.6],neckRadii:[.38,.32,.27],eyesSide:[.15,.1,.2],eyesFront:[.14,.13,.3],ear:[.15,.2,.02],mouth:[0,-.08,.34],nose:[0,.05,.42],brow:[0,.25,.2]}},horns:g0(),wings:g0()}};y0(`elephantSkin`,{kind:`skin`,color:9538179}),y0(`elephantTrunk`,{kind:`folds`,color:9275008});var uv=0xc9bda6,dv=0xe9dfc4,fv=(e,t)=>e.map(e=>({kind:`stud`,bone:`foot`,color:uv,from:[0,-.955,t],yaw:e,radii:[.034,.03,.012]})),pv=e=>({kind:`tube`,bone:`skull`,color:dv,points:[[.2,.1,0],[.25,-.1,.28],[.27,-.2,.55],[.26,-.18,.8],[.24,-.08,.98]].map(([t,n,r])=>[t*e,n,r]),radii:[.07,.066,.055,.038,.012]}),mv=[[0,0],[.05,.02],[-.05,.02],[.03,-.05],[-.03,-.05],[0,.06]].map(([e,t])=>({kind:`tube`,bone:`seg3`,color:2762019,points:[[0,-1.18,-.18],[e*.8,-1.32,-.18+t*.8],[e*1.3,-1.48,-.18+t*1.3],[e,-1.62,-.18+t]],radii:[.03,.035,.026,.004]})),hv=`Graue, faltige Haut`,gv={traits:{form:`Säulenförmig, runder Fuß mit Nägeln`,surface:hv,motion:`Steif, geringe Beugung`},surface:`elephantSkin`,motion:{frequency:.5,amplitude:14},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.5,.03]},{name:`foot`,parent:`lower`,at:[0,-.88,0]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,-.5,.03],radii:[.2,.145]},{kind:`capsule`,bone:`lower`,from:[0,-.5,.03],to:[0,-.88,0],radii:[.14,.12]},{kind:`capsule`,bone:`foot`,from:[0,-.88,0],to:[0,-.94,.03],radii:[.13,.145]}],details:fv([-64,-32,0,32,64],.03),softness:.9,tone:.1,muscles:[{role:`flexor`,from:[0,.05,-.14],to:[0,-.5,-.09],height:.018,reach:.13},{role:`extensor`,from:[0,.05,.13],to:[0,-.5,.12],height:.018,reach:.13},{role:`carrier`,from:[0,-.45,.02],to:[0,-.86,.01],height:.011,reach:.12}]},_v={traits:{form:`Säulenförmig, ovaler Fuß mit Nägeln`,surface:hv,motion:`Steif, leichte Kniebeugung`},surface:`elephantSkin`,motion:{frequency:.5,amplitude:20},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,-.48,.07]},{name:`foot`,parent:`lower`,at:[0,-.88,-.03]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,-.48,.07],radii:[.23,.145]},{kind:`capsule`,bone:`lower`,from:[0,-.48,.07],to:[0,-.88,-.03],radii:[.135,.11]},{kind:`capsule`,bone:`foot`,from:[0,-.88,-.03],to:[0,-.94,.04],radii:[.12,.125]}],details:fv([-48,-16,16,48],.04),softness:.95,tone:.1,muscles:[{role:`flexor`,from:[0,.08,-.16],to:[0,-.5,-.03],height:.019,reach:.14},{role:`extensor`,from:[0,.08,.15],to:[0,-.46,.15],height:.02,reach:.14},{role:`carrier`,from:[0,-.44,.05],to:[0,-.84,-.01],height:.012,reach:.12}]},vv={traits:{form:`Groß, flach, fächerförmig`,surface:`Dünne graue Haut`,motion:`Fächern langsam`},surface:`elephantSkin`,motion:{frequency:.3,amplitude:18,ears:`fan`},bones:[{name:`base`,at:[0,0,0]},{name:`tip`,parent:`base`,at:[.33,-.4,-.26]}],shapes:[{kind:`capsule`,bone:`base`,from:[-.06,0,.02],to:[.24,-.1,-.17],radii:[.08,.05]},{kind:`disc`,bone:`base`,center:[.355,-.18,-.277],radii:[.045,.58,.5],yaw:-52},{kind:`disc`,bone:`tip`,center:[.284,-.55,-.222],radii:[.04,.4,.33],yaw:-52}]},yv=f0([[0,0,0],[0,-.25,-.14],[0,-.65,-.2],[0,-1,-.2],[0,-1.3,-.18]],[.1,.06,.045,.04,.035]),bv=f0([[0,0,0],[0,-.35,.3],[0,-.8,.45],[0,-1.25,.5],[0,-1.7,.51],[0,-2.1,.6],[0,-2.25,.8]],[.27,.22,.18,.15,.125,.105,.09]),xv={label:`Elefant`,group:`Säugetiere`,added:`2026-12-25`,stance:4,upright:72,parts:{legFrontLeft:gv,legFrontRight:gv,legHindLeft:_v,legHindRight:_v,earLeft:vv,earRight:vv,tail:a(a({traits:{form:`Lang, dünn, mit Quaste`,surface:`Graue Haut, dunkle Quaste`,motion:`Pendelt langsam`},surface:`elephantSkin`,motion:{frequency:.35,amplitude:14}},yv),{},{details:mv}),nose:a({traits:{form:`Langer, sich verjüngender Rüssel`,surface:`Haut mit Querfalten`,motion:`Schlackert, mehrgliedrig`},surface:`elephantTrunk`,motion:{frequency:.4,amplitude:12}},bv),mouth:{traits:{form:`Kurzer Unterkiefer, zwei Stoßzähne`,surface:`Haut, Elfenbein`,motion:`Kaum bewegt`},surface:`elephantSkin`,motion:{frequency:.2,amplitude:2.5,open:7},jaw:{bone:`jaw`,hinge:[0,-.06,-.12],restAngle:34},bones:[{name:`jaw`,at:[0,-.06,-.12]},{name:`skull`,at:[0,.1,0]},{name:`tongue0`,parent:`jaw`,at:[0,-.07,-.05]},{name:`tongue1`,parent:`tongue0`,at:[0,-.06,.02]},{name:`tongue2`,parent:`tongue1`,at:[0,-.06,.07]}],details:[pv(1),pv(-1),...ev({bone:`skull`,y:-.06,up:-1,length:.02,notches:3,back:[.09,0],corner:[.075,.08]}),...ev({bone:`jaw`,y:-.06,up:1,length:.018,notches:3,back:[.09,0],corner:[.075,.08]}),{kind:`tongue`,bone:`tongue0`,bones:[`tongue0`,`tongue1`,`tongue2`],color:0xc9606a,thickness:.026,points:[[0,-.075,-.06],[0,-.06,0],[0,-.056,.05],[0,-.056,.1],[0,-.062,.14]],widths:[.045,.055,.05,.036,.01]}],shapes:[{kind:`capsule`,bone:`jaw`,from:[0,-.13,-.05],to:[0,-.13,.1],radii:[.19,.1]}],noseAnchor:{at:[0,.25,.1]}},eyes:{traits:{form:`Klein, seitlich`,surface:`Braun, runde Pupille`,motion:`Blinzeln selten`},surface:`elephantSkin`,motion:{frequency:.12,amplitude:90},bones:[],shapes:[],eye:{placement:`side`,yaw:72,radius:.07,color:5911831,lidColor:7827819,bulge:[.08,.08,.1]}},chest:{traits:{form:`Breit und tief`,surface:hv,motion:`Hebt und senkt sich ruhig`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`chest`,center:[0,0,-.05],radii:[.68,.82,.75]}],chest:{legX:.42,neck:[0,.25,.3]}},belly:{traits:{form:`Rund und schwer`,surface:hv,motion:`Schwingt weit nach`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`spine`,center:[0,0,0],radii:[.78,.86,1.1]}]},rump:{traits:{form:`Breit und rund`,surface:hv,motion:`Wiegt sich beim Gehen`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`pelvis`,center:[0,0,.1],radii:[.68,.78,.8]}],rump:{legX:.4,tail:[0,.3,-.6]}},head:{traits:{form:`Hoch, zwei Stirnbeulen, kurzer Hals`,surface:hv,motion:`Nickt ruhig`},surface:`elephantSkin`,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`head`,center:[0,.15,.2],radii:[.42,.5,.48]},{kind:`ellipsoid`,bone:`head`,center:[0,-.15,.3],radii:[.34,.38,.38]},{kind:`ellipsoid`,bone:`head`,center:[.15,.45,.18],radii:[.22,.22,.26]},{kind:`ellipsoid`,bone:`head`,center:[-.15,.45,.18],radii:[.22,.22,.26]}],head:{at:[0,.3,.6],neckRadii:[.52,.47,.42],eyesSide:[.2,.08,.4],eyesFront:[.24,.2,.42],ear:[.2,.25,.02],mouth:[0,-.3,.45],nose:[0,-.05,.55],brow:[0,.35,.2]}},horns:g0(),wings:g0()}};function Sv({surface:e,size:[t,n,r],at:i,neck:o,extra:s=[],details:c,anchors:l,form:u,coat:d,motion:f=`Nickt ruhig`}){return{traits:{form:u,surface:d,motion:f},surface:e,motion:{frequency:.24,amplitude:1},bones:[],shapes:[{kind:`ellipsoid`,bone:`head`,center:[0,n*.3,r*.25],radii:[t,n,r]},{kind:`ellipsoid`,bone:`head`,center:[0,-n*.2,r*.5],radii:[t*.84,n*.78,r*.8]},...s],details:c,head:a({at:i,neckRadii:o,eyesSide:[t*.42,n*.35,r*.55],eyesFront:[t*.4,n*.42,r*.75],ear:[t*.4,n*.75,r*.05],mouth:[0,-n*.24,r*.85],nose:[0,n*.05,r*1.1],brow:[0,n*.6,r*.5]},l)}}function Cv(e,t,n,r,i,a={}){let{yaw:o=e===`front`?26:74,frequency:s=.25,look:c=`Runde Pupille`}=a;return{traits:{form:i,surface:c,motion:s>.2?`Blinzeln häufiger`:`Blinzeln selten`},surface:`mouthInside`,motion:{frequency:s,amplitude:90},bones:[],shapes:[],eye:{placement:e,yaw:o,radius:t,color:n,lidColor:r,bulge:[t*1.15,t*1.15,t*1.15]}}}function wv(e){var t,n,r;let{width:i,length:a,surface:o,lips:s=o,canine:c=0}=e,l=(e,t,n)=>[e*i,t*i,n*a],u=.55*a,d=a>=.6;return{traits:{form:e.form,surface:e.coat,motion:e.motion},surface:o,motion:{frequency:(t=e.frequency)==null?.3:t,amplitude:(n=e.amplitude)==null?2:n,open:e.open},jaw:{bone:`jaw`,hinge:l(0,-.06,.04),restAngle:34,fine:d},bones:[{name:`snout`,at:l(0,.1,0)},{name:`jaw`,at:l(0,-.06,.04)},{name:`tongue0`,parent:`jaw`,at:l(0,-.06,.12)},{name:`tongue1`,parent:`tongue0`,at:l(0,-.055,.3)},{name:`tongue2`,parent:`tongue1`,at:l(0,-.05,.45)}],shapes:[{kind:`capsule`,bone:`snout`,from:l(0,.1,0),to:l(0,.06,.6),radii:[.27*i,.17*i]},{kind:`capsule`,bone:`snout`,from:l(.13,-.03,.12),to:l(.085,-.03,.57),radii:[.1*i,.078*i],surface:s},{kind:`capsule`,bone:`snout`,from:l(-.13,-.03,.12),to:l(-.085,-.03,.57),radii:[.1*i,.078*i],surface:s},{kind:`capsule`,bone:`jaw`,from:l(0,-.13,.02),to:l(0,-.12,.55),radii:[.21*i,.14*i]}],details:[...ev({bone:`snout`,y:-.06*i,up:-1,length:.03,notches:13,back:[.115*i,.17*a],corner:[.072*i,u*.9],front:{radius:.055*i,z:u*.97},canine:c>0?{x:.06*i,z:u*.96,length:c,width:c*.27}:void 0}),...ev({bone:`jaw`,y:-.06*i,up:1,length:.025,notches:13,back:[.09*i,.16*a],corner:[.054*i,u*.88],front:{radius:.04*i,z:u*.95},canine:c>0?{x:.045*i,z:u*.98,length:c*.92,width:c*.24}:void 0}),{kind:`tongue`,bone:`tongue0`,bones:[`tongue0`,`tongue1`,`tongue2`],color:0xd8525f,thickness:.03*i,points:[l(0,-.07,.1),l(0,-.05,.2),l(0,-.042,.3),l(0,-.038,.38),l(0,-.036,.46),l(0,-.038,.52),l(0,-.044,.55)],widths:[.05,.058,.053,.046,.042,.036,.012].map(e=>e*i)},...(r=e.details)==null?[]:r],noseAnchor:{bone:`snout`,at:l(0,.13,.72)}}}function Tv({surface:e,length:t,width:n,hook:r,form:i,coat:a=`Glattes Horn`,open:o=5}){let[s,c]=[t*1.3+.06,n*1.1];return{traits:{form:i,surface:a,motion:`Klappert gelegentlich`},blend:.05,surface:e,motion:{frequency:.5,amplitude:o*.8,open:o},jaw:{bone:`jaw`,hinge:[0,-.02,0],restAngle:34},bones:[{name:`snout`,at:[0,.04,0]},{name:`jaw`,at:[0,-.02,0]}],shapes:[{kind:`capsule`,bone:`snout`,from:[0,.03,-.06],to:[0,.03-r*.3,s*.7],radii:[c,c*.55]},{kind:`capsule`,bone:`snout`,from:[0,.03-r*.3,s*.7],to:[0,-r,s],radii:[c*.55,c*.16]},{kind:`capsule`,bone:`jaw`,from:[0,-.06,-.05],to:[0,-.05,s*.72],radii:[c*.8,c*.28]}],noseAnchor:{bone:`snout`,at:[0,.03+c*.7,s*.25]}}}function Ev(e,t,n,r,i){let o=(e,t,r,i=.022)=>[1,-1].map(a=>({kind:`stud`,bone:`tip`,color:788488,from:[e*a*n,t*n,r*n],yaw:24*a,radii:[i*n,i*.85*n,.012]})),s={leather:{shapes:[{kind:`ellipsoid`,bone:`tip`,center:[0,.02,.02],radii:[.13*n,.1*n,.12*n]}],details:o(.05,.02,.05)},disc:{shapes:[{kind:`capsule`,bone:`tip`,from:[0,-.07,-.12],to:[0,-.07,0],radii:[.17*n,.2*n]}],details:o(.075,-.06,.1,.04)},nostrils:{shapes:[{kind:`ellipsoid`,bone:`tip`,center:[0,-.07,0],radii:[.14*n,.1*n,.1*n]}],details:o(.075,-.05,.02,.03)},human:{shapes:[{kind:`capsule`,bone:`tip`,from:[0,.14*n,-.08],to:[0,0,.05*n],radii:[.035*n,.055*n]},{kind:`ellipsoid`,bone:`tip`,center:[.045*n,-.01,.01],radii:[.035*n,.035*n,.045*n]},{kind:`ellipsoid`,bone:`tip`,center:[-.045*n,-.01,.01],radii:[.035*n,.035*n,.045*n]}],details:[]}};return a({traits:{form:r,surface:i,motion:`Schnuppert leicht`},surface:t,motion:{frequency:1.5,amplitude:4},bones:[{name:`tip`,at:[0,0,0]}],blend:e===`human`||e===`disc`?.05:void 0},s[e])}var ey={paw:{front:{knee:[-.42,-.06],ankle:[-.86,0],radii:[.16,.08,.075,.052],amplitude:38},hind:{knee:[-.36,.1],ankle:[-.7,-.13],radii:[.2,.1,.09,.05],amplitude:46}},hoof:{front:{knee:[-.32,-.06],ankle:[-.6,0],radii:[.17,.09,.075,.05],amplitude:40,stretchAbove:-.88},hind:{knee:[-.3,.1],ankle:[-.58,-.13],radii:[.21,.11,.085,.05],amplitude:40,stretchAbove:-.88}},sole:{front:{knee:[-.43,-.04],ankle:[-.87,0],radii:[.15,.1,.095,.07],amplitude:24},hind:{knee:[-.45,.05],ankle:[-.88,-.02],radii:[.18,.115,.105,.07],amplitude:26}},column:{front:{knee:[-.5,.03],ankle:[-.88,0],radii:[.2,.145,.14,.12],amplitude:14},hind:{knee:[-.48,.07],ankle:[-.88,-.03],radii:[.23,.145,.135,.11],amplitude:20}},bird:{front:{knee:[-.3,.1],ankle:[-.62,-.12],radii:[.15,.08,.045,.034],amplitude:40},hind:{knee:[-.3,.1],ankle:[-.62,-.12],radii:[.17,.09,.045,.034],amplitude:40}}},ty=(e,t,n,r)=>({kind:`stud`,bone:`foot`,from:e,yaw:t,radii:n,color:r});function ny(e,[t,n],r,i,a){let o=(e,t,n,r=n)=>({kind:`capsule`,from:e,to:t,radii:[n,r]});switch(e){case`paw`:{let e=n>-.1?.05:-.03,s=[-.054,-.019,.019,.054].map(t=>{let n=e+.02+(Math.abs(t)<.03?.08:.06);return{x:t*i,z:n}});return{shapes:[o([0,t,n],[0,-.95,e],r,.058*i),...s.map(t=>o([t.x*.8,-.96,e+.02],[t.x,-.968,t.z],.034*i,.032*i))],details:s.map(e=>ty([e.x,-.978,e.z],0,[.009,.011,.024],a))}}case`hoof`:return{shapes:[o([0,t,n],[0,-.88,n*.25],r,.042*i),o([0,-.88,n*.25],[0,-.95,n*.25+.03],.05*i,.068*i)],details:[{kind:`ball`,bone:`foot`,color:a,center:[0,-.955,n*.25+.035],radii:[.078*i,.05,.085*i]}]};case`sole`:return{shapes:[o([0,t,n],[0,-.94,n+.02],r,.06*i),o([0,-.95,n-.03],[0,-.955,n+.17],.055*i,.06*i)],details:[-.05,-.025,0,.025,.05].map(e=>ty([e*i,-.965,n+.17],e*260,[.012,.012,.016],a))};case`column`:return{shapes:[o([0,t,n],[0,-.94,n+.03],r,.14*i)],details:[-56,-28,0,28,56].map(e=>ty([0,-.955,n+.03],e,[.032,.03,.012],a))};case`bird`:{let e=[[0,-.978,.2],[.1,-.978,.15],[-.1,-.978,.15],[0,-.978,-.13]];return{shapes:[o([0,t,n],[0,-.965,0],r,.036*i),...e.map(e=>o([0,-.97,0],e,.032*i,.022*i))],details:e.map(e=>ty(e,e[2]<0?180:Math.atan2(e[0],e[2])*180/Math.PI,[.012,.014,.035],a))}}}}function ry(e,t,n,r,i){let a=r*(e===`front`?.5:.28);return{traits:{form:i,surface:`Dünne Flossenhaut`,motion:`Rudert sanft`},surface:`mouthInside`,motion:{frequency:.7,amplitude:22},bones:[{name:`upper`,at:[0,0,0]}],shapes:[],details:[{kind:`sheet`,bone:`upper`,color:t,tipColor:n,rows:[0,.35,.7,1].map(e=>{let t=.32*Math.sin(Math.PI*(.25+.72*e))+.02;return[.5,.17,-.17,-.5].map(n=>[(-.05+e)*a,-.35*e*a,(n*t*1.7-.35*e)*a])})}],standing:!1}}var iy=(e=`Keine`)=>({traits:{form:e,surface:`–`,motion:`–`},surface:`mouthInside`,motion:{frequency:.5,amplitude:0},bones:[],shapes:[],standing:!1}),ay=`2026-12-26`;function oy(e){var t,n,r,i;let o=t=>{var n,r;let i=(n=e.legs)==null?void 0:n[t];return i?`traits`in i?i:function(e,t){let{style:n,surface:r,footSurface:i=r,thick:o=1,reach:s,nail:c=2827297,softness:l=.5,tone:u=.4}=t,d=ey[n][e],[f,p,m,h]=d.radii.map(e=>e*o),g=ny(n,d.ankle,h,o,c);return{traits:{form:t.form,surface:t.coat,motion:t.motion},surface:r,motion:{frequency:.5,amplitude:d.amplitude},bones:[{name:`upper`,at:[0,0,0]},{name:`lower`,parent:`upper`,at:[0,...d.knee]},{name:`foot`,parent:`lower`,at:[0,...d.ankle]}],shapes:[{kind:`capsule`,bone:`upper`,from:[0,0,0],to:[0,...d.knee],radii:[f,p]},{kind:`capsule`,bone:`lower`,from:[0,...d.knee],to:[0,...d.ankle],radii:[m,h],surface:n===`bird`?i:r},...g.shapes.map(e=>a(a({},e),{},{bone:`foot`,surface:i}))],details:g.details,muscles:n===`bird`?[]:function(e,t,n){let r=.4+n,[i,a]=t.knee;return e?[{role:`flexor`,from:[0,.06,.13],to:[0,i,a+.06],height:.036*r,reach:.088},{role:`extensor`,from:[0,.08,-.1],to:[0,i,a-.05],height:.045*r,reach:.1},{role:`carrier`,from:[0,i,a],to:[0,i+(t.ankle[0]-i)*.85,t.ankle[1]],height:.022*r,reach:.075}]:[{role:`flexor`,from:[0,.08,-.17],to:[0,i-.05,a-.08],height:.042*r,reach:.105},{role:`extensor`,from:[0,.1,.12],to:[0,i,a+.03],height:.048*r,reach:.105},{role:`carrier`,from:[0,i,a-.03],to:[0,i+(t.ankle[0]-i)*.85,t.ankle[1]],height:.027*r,reach:.08}]}(e===`front`,d,u),softness:l,tone:u,reach:s,stretchAbove:d.stretchAbove,armLength:t.armLength}}(t,a(a({motion:`Federnd`},i),{},{surface:(r=i.surface)==null?e.body:r,coat:e.coat})):iy()},[s,c]=[o(`front`),o(`hind`)],[l,u,d,f=e.body]=e.ears,p=function(e,t,n,r,i){let a=(e,t,r)=>[e*n,t*n,r*n],o={kind:`capsule`,bone:`base`,from:[-.05,0,0],to:a(.06,.04,0),radii:[.07*n,.06*n]},s={round:{tip:a(.08,.16,0),shapes:[o,{kind:`ellipsoid`,bone:`tip`,center:a(.08,.17,0),radii:a(.17,.19,.06)}]},pointed:{tip:a(.05,.16,0),shapes:[o,{kind:`capsule`,bone:`base`,from:a(.02,.02,0),to:a(.05,.18,0),radii:[.13*n,.1*n]},{kind:`capsule`,bone:`tip`,from:a(.05,.18,0),to:a(.09,.4,.02),radii:[.1*n,.02*n]}]},long:{tip:a(.03,.4,-.05),shapes:[o,{kind:`capsule`,bone:`base`,from:a(.01,0,0),to:a(.04,.42,-.06),radii:[.07*n,.1*n]},{kind:`capsule`,bone:`tip`,from:a(.04,.42,-.06),to:a(.07,.86,-.14),radii:[.1*n,.045*n]}]},hanging:{tip:a(.22,-.12,.03),shapes:[{kind:`ellipsoid`,bone:`base`,center:a(.11,0,.02),radii:a(.16,.2,.24)},{kind:`capsule`,bone:`tip`,from:a(.22,-.08,.03),to:a(.27,-.55,.08),radii:[.15*n,.06*n]}]},sideways:{tip:a(.2,.03,-.03),shapes:[o,{kind:`capsule`,bone:`base`,from:a(0,0,0),to:a(.2,.04,-.03),radii:[.06*n,.1*n]},{kind:`capsule`,bone:`tip`,from:a(.2,.04,-.03),to:a(.42,.03,-.06),radii:[.1*n,.03*n]}]},human:{tip:a(.04,.02,-.02),shapes:[{kind:`ellipsoid`,bone:`base`,center:a(.03,0,-.02),radii:a(.045,.12,.075)}]},none:{tip:a(0,.02,0),shapes:[]}}[e];return{traits:{form:r,surface:i,motion:e===`none`||e===`human`?`Unbewegt`:`Zucken, schwingen nach`},surface:t,motion:{frequency:.8,amplitude:e===`long`?14:10,ears:e===`none`||e===`human`?`still`:`twitch`},bones:[{name:`base`,at:[0,0,0]},{name:`tip`,parent:`base`,at:s.tip}],shapes:s.shapes,details:e===`none`?[{kind:`ball`,bone:`base`,color:1709330,center:[.035,0,0],radii:[.012,.03,.03]}]:[]}}(l,f,u,d,e.coat);return{label:e.label,group:e.group,added:e.added,stance:(t=e.stance)==null?4:t,upright:(n=e.upright)==null?72:n,parts:a(a({legFrontLeft:s,legFrontRight:s,legHindLeft:c,legHindRight:c,tail:e.tail,nose:e.nose,mouth:e.mouth,eyes:e.eyes,earLeft:p,earRight:p},e.torso),{},{head:e.head,horns:(r=e.horns)==null?g0():r,wings:(i=e.wings)==null?g0():i})}}var Z=(e,t,n,r,i)=>y0(e,{kind:t,color:n,under:r,pattern:i&&{kind:i[0],color:i[1]}}),sy=y0(`blackNose`,{kind:`wet`,color:1775899}),cy=y0(`pinkNose`,{kind:`wet`,color:0xc47f7c}),ly=(e,t,n,r)=>({kind:`ellipsoid`,bone:e,center:t,radii:n,surface:r}),uy=(e,t,n,r,i,a=i,o=-.1)=>({kind:`sheet`,bone:e,color:i,tipColor:a,rows:[0,.5,1].map(e=>Array.from({length:6},(i,a)=>{let s=a/5,c=e*r*(.55+.45*Math.sin(Math.PI*(.1+.8*s)))-.06;return[.04*e*(a%2?1:-1),t[1]+(n[1]-t[1])*s+c,t[2]+(n[2]-t[2])*s+o*e]}))}),dy=Z(`cat`,`fur`,0xd08a45,0xefd9bd,[`stripes`,0x9c5a24]),fy=Z(`fox`,`fur`,0xc65f22,0xf0e4d6),py=Z(`foxDark`,`fur`,3351325),my=Z(`lion`,`fur`,0xc99a55,0xe6cfa3),hy=y0(`mane`,{kind:`fur`,color:6961688,fade:.09}),gy=Z(`tiger`,`fur`,0xd97a25,0xf4ead9,[`stripes`,1905680]),_y=Z(`bear`,`fur`,5978658),vy=Z(`pandaWhite`,`fur`,0xeeece6),yy=Z(`pandaBlack`,`fur`,2302243),by=Z(`mouse`,`fur`,9406336,0xcfc6bd),xy=Z(`mouseSkin`,`soft`,0xd49a90),Sy=Z(`rabbit`,`fur`,0xa58a6c,0xe9dfd0),Cy=(e,t,n,r={})=>a({style:`paw`,form:e,thick:t,reach:n},r),wy={cat:oy({label:`Katze`,group:`Säugetiere`,added:ay,coat:`Getigertes Fell`,body:dy,torso:Y({surface:dy,coat:`Getigertes Fell`,chest:[.36,.48],belly:[.36,.42],rump:[.37,.45],tuck:.06,span:1.05,forms:[`Schmal und geschmeidig`,`Schlank`,`Rund und beweglich`]}),head:Sv({surface:dy,size:[.36,.34,.33],at:[0,.38,.62],neck:[.32,.27,.25],form:`Rund und klein`,coat:`Getigertes Fell`}),legs:{front:Cy(`Schlank, weiche Pfote`,.82,.82),hind:Cy(`Sprungstark, weiche Pfote`,.86,.84)},tail:X(`whip`,{surface:dy,form:`Lang und biegsam`,coat:`Getigertes Fell`,motion:`Schlängelt langsam`}),ears:[`pointed`,.9,`Spitz und aufrecht`],nose:Ev(`leather`,cy,.45,`Kleine Stupsnase`,`Rosa, feucht`),mouth:wv({surface:dy,width:.78,length:.42,canine:.045,open:2,form:`Kurze Schnauze, spitze Eckzähne`,coat:`Helles Fell`,motion:`Maunzt selten`,details:Ty(.78,.42)}),eyes:Cv(`front`,.095,8367676,0xb8763a,`Groß, grün`,{look:`Leuchtend, große Pupille`})}),fox:oy({label:`Fuchs`,group:`Säugetiere`,added:ay,coat:`Rotes Fell`,body:fy,torso:Y({surface:fy,coat:`Rotes Fell, heller Bauch`,chest:[.36,.5],belly:[.34,.42],rump:[.35,.44],tuck:.08,forms:[`Schmal`,`Schlank`,`Schmal`]}),head:Sv({surface:fy,size:[.33,.3,.34],at:[0,.42,.62],neck:[.34,.29,.25],form:`Keilförmig`,coat:`Rotes Fell`}),legs:{front:Cy(`Zierlich, dunkle Pfote`,.8,.88,{footSurface:py}),hind:Cy(`Zierlich, dunkle Pfote`,.82,.9,{footSurface:py})},tail:X(`bushy`,{surface:fy,size:1.15,form:`Buschig, weiße Spitze`,coat:`Dichtes Fell`}),ears:[`pointed`,1.15,`Groß und spitz`,fy],nose:Ev(`leather`,sy,.6,`Schmaler Nasenspiegel`,`Schwarz, feucht`),mouth:wv({surface:fy,width:.68,length:.8,canine:.05,open:3,form:`Spitz zulaufend`,coat:`Helles Fell`,motion:`Hechelt selten`}),eyes:Cv(`front`,.07,0xb5761c,9061142,`Schräg, bernsteinfarben`)}),lion:oy({label:`Löwe`,group:`Säugetiere`,added:ay,coat:`Sandfarbenes Fell`,body:my,torso:Y({surface:my,coat:`Sandfarbenes Fell`,chest:[.5,.64],belly:[.44,.5],rump:[.44,.52],tuck:.1,span:1.1,forms:[`Mächtig`,`Straff`,`Muskulös`]}),head:Sv({surface:my,size:[.42,.4,.42],at:[0,.38,.62],neck:[.5,.46,.4],form:`Breit, mit Mähne`,coat:`Dunkle Mähne`,extra:[ly(`head`,[0,.02,-.18],[.68,.72,.3],hy),ly(`nape`,[0,-.12,-.32],[.6,.66,.4],hy),ly(`neck`,[0,-.5,-.06],[.44,.44,.34],hy)],anchors:{ear:[.24,.34,.12]}}),legs:{front:Cy(`Stark, große Pranke`,1.25,.88,{tone:.6}),hind:Cy(`Stark, große Pranke`,1.15,.88,{tone:.6})},tail:X(`tuft`,{surface:my,size:1.05,accent:5517338,form:`Lang, dunkle Quaste`,coat:`Kurzes Fell`}),ears:[`round`,.85,`Rund und klein`],nose:Ev(`leather`,cy,.85,`Breiter Nasenspiegel`,`Rosabraun, feucht`),mouth:wv({surface:my,width:1.05,length:.68,canine:.11,open:8,amplitude:5,form:`Breites Maul, lange Reißzähne`,coat:`Helles Fell`,motion:`Gähnt gelegentlich`}),eyes:Cv(`front`,.075,0xc98f2b,0xa87c43,`Goldgelb, ruhig`)}),tiger:oy({label:`Tiger`,group:`Säugetiere`,added:ay,coat:`Gestreiftes Fell`,body:gy,torso:Y({surface:gy,coat:`Schwarze Streifen auf Orange`,chest:[.46,.6],belly:[.43,.5],rump:[.43,.52],tuck:.08,span:1.15,forms:[`Kräftig`,`Lang gestreckt`,`Muskulös`]}),head:Sv({surface:gy,size:[.42,.39,.4],at:[0,.34,.66],neck:[.44,.39,.34],form:`Breit, Backenbart`,coat:`Gestreiftes Fell`}),legs:{front:Cy(`Stark, große Pranke`,1.2,.86,{tone:.6}),hind:Cy(`Stark, große Pranke`,1.12,.86,{tone:.6})},tail:X(`whip`,{surface:gy,size:1.1,form:`Lang, geringelt`,coat:`Gestreiftes Fell`}),ears:[`round`,.85,`Rund, dunkel gerandet`],nose:Ev(`leather`,cy,.8,`Breiter Nasenspiegel`,`Rosa, feucht`),mouth:wv({surface:gy,width:1,length:.66,canine:.115,open:6,amplitude:4,form:`Breites Maul, lange Reißzähne`,coat:`Helles Fell`,motion:`Brummt gelegentlich`,details:Ty(1,.66)}),eyes:Cv(`front`,.075,0xd6a32c,0xb2631f,`Gelb, durchdringend`)}),bear:oy({label:`Bär`,group:`Säugetiere`,added:ay,coat:`Dichtes braunes Fell`,body:_y,upright:68,torso:Y({surface:_y,coat:`Dichtes braunes Fell`,chest:[.6,.68],belly:[.64,.68],rump:[.6,.64],forms:[`Breit, mit Buckel`,`Rund`,`Rund und massig`],back:{shapes:[ly(`spine`,[0,.45,.55],[.4,.32,.45])]}}),head:Sv({surface:_y,size:[.44,.4,.42],at:[0,.22,.64],neck:[.5,.45,.4],form:`Massig, breite Stirn`,coat:`Dichtes braunes Fell`}),legs:{front:{style:`sole`,form:`Dick, lange Krallen`,thick:1.45,reach:.78,softness:.8,nail:1840916},hind:{style:`sole`,form:`Dick, Sohlengänger`,thick:1.35,reach:.78,softness:.8,nail:1840916}},tail:X(`stub`,{surface:_y,size:.7,form:`Stummel`,coat:`Dichtes Fell`}),ears:[`round`,.8,`Klein und rund`],nose:Ev(`leather`,sy,.85,`Großer Nasenspiegel`,`Schwarz, feucht`),mouth:wv({surface:_y,width:.92,length:.72,canine:.08,open:4,form:`Lange, breite Schnauze`,coat:`Helleres Fell`,motion:`Brummt selten`}),eyes:Cv(`front`,.055,3810322,4861724,`Klein, dunkel`)}),panda:oy({label:`Panda`,group:`Säugetiere`,added:ay,coat:`Schwarz-weißes Fell`,body:vy,upright:68,torso:(()=>{let e=Y({surface:vy,coat:`Weißes Fell`,chest:[.58,.64],belly:[.66,.68],rump:[.6,.62],forms:[`Breit, schwarzer Schulterstreif`,`Kugelrund`,`Rund`]});return a(a({},e),{},{chest:a(a({},e.chest),{},{surface:yy})})})(),head:Sv({surface:vy,size:[.46,.42,.4],at:[0,.26,.6],neck:[.46,.42,.38],form:`Groß und rund`,coat:`Weißes Fell`,extra:[ly(`head`,[.19,.12,.33],[.11,.12,.09],yy),ly(`head`,[-.19,.12,.33],[.11,.12,.09],yy)]}),legs:{front:{style:`sole`,surface:yy,form:`Dick und schwarz`,thick:1.4,reach:.7,softness:.85},hind:{style:`sole`,surface:yy,form:`Dick und schwarz`,thick:1.35,reach:.7,softness:.85}},tail:X(`stub`,{surface:vy,size:.7,form:`Stummel`,coat:`Weißes Fell`}),ears:[`round`,.9,`Rund und schwarz`,yy],nose:Ev(`leather`,sy,.65,`Kleiner Nasenspiegel`,`Schwarz, feucht`),mouth:wv({surface:vy,width:.82,length:.48,canine:.04,open:4,amplitude:4,frequency:1.1,form:`Kurz und rund`,coat:`Weißes Fell`,motion:`Kaut gemütlich`}),eyes:Cv(`front`,.06,2759184,2302243,`Dunkel, in schwarzen Flecken`)}),mouse:oy({label:`Maus`,group:`Säugetiere`,added:ay,coat:`Graues Fell`,body:by,torso:Y({surface:by,coat:`Graues Fell`,chest:[.4,.44],belly:[.5,.52],rump:[.5,.54],span:.9,forms:[`Zart`,`Rund`,`Rund und breit`]}),head:Sv({surface:by,size:[.36,.33,.38],at:[0,.14,.58],neck:[.38,.34,.3],form:`Spitz, große Ohren`,coat:`Graues Fell`}),legs:{front:{style:`sole`,surface:by,footSurface:xy,form:`Winzig, rosa Füßchen`,thick:.7,reach:.42},hind:{style:`sole`,surface:by,footSurface:xy,form:`Kurz, lange Füßchen`,thick:.8,reach:.44}},tail:X(`whip`,{surface:xy,size:1.2,form:`Lang und nackt`,coat:`Rosa Haut`}),ears:[`round`,1.5,`Sehr groß und rund`,xy],nose:Ev(`leather`,cy,.45,`Spitzes Näschen`,`Rosa`),mouth:wv({surface:by,width:.66,length:.55,open:2,amplitude:2,frequency:2.4,form:`Spitz, Nagezähne`,coat:`Graues Fell`,motion:`Knabbert schnell`,details:Ty(.66,.55)}),eyes:Cv(`side`,.075,985866,8024684,`Schwarze Knopfaugen`)}),rabbit:oy({label:`Hase`,group:`Säugetiere`,added:ay,coat:`Graubraunes Fell`,body:Sy,torso:Y({surface:Sy,coat:`Graubraunes Fell`,chest:[.38,.46],belly:[.45,.5],rump:[.52,.6],span:.85,forms:[`Schmal`,`Weich`,`Rund, sprungkräftig`]}),head:Sv({surface:Sy,size:[.33,.34,.38],at:[0,.34,.54],neck:[.34,.3,.26],form:`Oval`,coat:`Graubraunes Fell`}),legs:{front:Cy(`Kurz und zart`,.75,.6),hind:Cy(`Lange Sprungbeine`,1.15,.66)},tail:X(`stub`,{surface:Z(`rabbitTail`,`fur`,0xf2ede4),form:`Weiße Blume`,coat:`Flauschig`}),ears:[`long`,1.05,`Sehr lang, aufrecht`],nose:Ev(`leather`,cy,.42,`Schnuppernase`,`Rosa`),mouth:wv({surface:Sy,width:.74,length:.4,open:2,amplitude:2,frequency:2.6,form:`Kurz, Hasenscharte`,coat:`Helles Fell`,motion:`Mümmelt schnell`,details:Ty(.74,.4)}),eyes:Cv(`side`,.09,3809811,9204824,`Groß, seitlich`)})};function Ty(e,t){return[1,-1].flatMap(n=>[-.02,.01,.04].map((r,i)=>({kind:`tube`,bone:`snout`,color:0xf3efe6,points:[[.1*e*n,r*e,.5*t],[.3*e*n,(r*1.8+.02)*e,.5*t+.02],[.52*e*n,(r*2.6-.01)*e,.46*t-i*.02]],radii:[.007,.006,.002]})))}var Ey=Z(`horse`,`fur`,8013090),e2=Z(`zebra`,`fur`,0xf1ede4,void 0,[`stripes`,1644053]),t2=Z(`cow`,`fur`,0xf0ebe2,void 0,[`patches`,2760732]),n2=Z(`pig`,`soft`,0xe3a79b,0xedbdb0),r2=Z(`sheepWool`,`fur`,0xeae3d3),i2=Z(`sheepFace`,`fur`,3879469),a2=Z(`goat`,`fur`,0xcbb494,0xe8dcc8),o2=Z(`deer`,`fur`,0xa5673a,0xe8d6bd),s2=Z(`giraffe`,`fur`,0xb8702c,void 0,[`net`,0xf0ddb0]),c2=Z(`camel`,`fur`,0xc59c64),l2=Z(`rhino`,`folds`,8749179),u2=Z(`hippo`,`soft`,8219244,0xb98d86),d2=(e,t,n,r={})=>a({style:`hoof`,form:e,thick:t,reach:n,nail:3813418},r),f2=(e,t)=>Ev(`nostrils`,e,t,`Weiche Nüstern`,`Samtig`),p2=(e,t,n,r,i,o={})=>oy(a({label:t,group:n,added:ay,coat:i,body:e,torso:Y({surface:e,coat:i,chest:[.46,.62],belly:[.48,.55],rump:[.5,.6],tuck:.04,forms:[`Tief und breit`,`Straff`,`Kräftige Kruppe`]}),head:Sv({surface:e,size:[.27,.32,.4],at:[0,.92,.66],neck:[.42,.32,.25],form:`Länglich, hoher Hals, Mähne`,coat:i,details:function(e){let t=(e,t,n,r=0)=>[n,.2-1.02*e+.58*t-r,.06-.72*e-.81*t],n=Array.from({length:9},(n,r)=>{let i=r/8,a=.26+.16*i;return{kind:`tube`,bone:r<3?`head`:`nape`,color:e,points:[t(i,a*.8,0),t(i,a*1.12,.1),t(i,a*.82,a*.86,.04),t(i,a*.2,a*1.12,.12),t(i,-a*.1,a*1.08,.24)],radii:[.05,.075,.075,.06,.012]}});return n.push({kind:`tube`,bone:`head`,color:e,points:[[0,.36,.02],[.02,.45,.14],[.03,.36,.32],[.02,.2,.42]],radii:[.05,.065,.05,.01]}),n}(r)}),legs:{front:d2(`Lang und sehnig, Huf`,1,1.02),hind:d2(`Lang und sehnig, Huf`,1,1.02)},tail:X(`hair`,{surface:e,accent:r,form:`Langer Schweif`,coat:`Langes Haar`,motion:`Schlägt nach Fliegen`}),ears:[`pointed`,.8,`Spitz, beweglich`],nose:f2(e,.95),mouth:wv({surface:e,width:.72,length:.98,open:1.5,amplitude:1.5,form:`Langes Maul, breite Zähne`,coat:i,motion:`Schnaubt selten`}),eyes:Cv(`side`,.075,2824461,5911064,`Groß, seitlich`,{look:`Dunkel, sanft`})},o)),m2={horse:p2(Ey,`Pferd`,`Huftiere`,2037009,`Glänzendes braunes Fell`),zebra:p2(e2,`Zebra`,`Huftiere`,1644053,`Schwarz-weiße Streifen`),cow:oy({label:`Kuh`,group:`Huftiere`,added:ay,coat:`Geflecktes Fell`,body:t2,torso:Y({surface:t2,coat:`Schwarz-weiß gefleckt`,chest:[.52,.66],belly:[.62,.68],rump:[.55,.6],tuck:-.02,forms:[`Tief`,`Breit und schwer`,`Kantig`],back:{shapes:[ly(`spine`,[0,-.6,-.55],[.24,.2,.26],cy)]}}),head:Sv({surface:t2,size:[.33,.36,.42],at:[0,.34,.74],neck:[.44,.38,.31],form:`Lang und breit`,coat:`Geflecktes Fell`}),legs:{front:d2(`Stämmig, gespaltener Huf`,1.15,.86),hind:d2(`Stämmig, gespaltener Huf`,1.15,.86)},tail:X(`tuft`,{surface:t2,size:1.05,form:`Dünn, mit Quaste`,coat:`Kurzes Fell`}),ears:[`sideways`,1,`Seitlich abstehend`],nose:Ev(`nostrils`,cy,1.05,`Breites Flotzmaul`,`Rosa, feucht`),mouth:wv({surface:t2,width:.92,length:.82,open:4,amplitude:4,frequency:.9,form:`Breites Maul`,coat:`Geflecktes Fell`,motion:`Kaut wieder`}),eyes:Cv(`side`,.08,2299148,4864560,`Groß und sanft`),horns:h0(`brow`,[{color:0xd9ccb0,points:[[.16,-.1,-.12],[.36,.04,-.12],[.48,.2,-.06],[.46,.36,0]],radii:[.07,.06,.04,.008]}],`Kurze, geschwungene Hörner`)}),pig:oy({label:`Schwein`,group:`Huftiere`,added:ay,coat:`Rosa Haut`,body:n2,torso:Y({surface:n2,coat:`Rosa Haut, Borsten`,chest:[.54,.58],belly:[.62,.64],rump:[.58,.6],forms:[`Rund`,`Rund und schwer`,`Praller Schinken`]}),head:Sv({surface:n2,size:[.4,.38,.4],at:[0,.02,.66],neck:[.52,.48,.42],form:`Dick, kaum Hals`,coat:`Rosa Haut`}),legs:{front:d2(`Kurz, Klauen`,1.05,.55,{softness:.8}),hind:d2(`Kurz, Klauen`,1.1,.55,{softness:.8})},tail:X(`curl`,{surface:n2,form:`Ringelschwanz`,coat:`Rosa Haut`,motion:`Wackelt`}),ears:[`hanging`,.62,`Schlappohren`],nose:Ev(`disc`,n2,.95,`Rüsselscheibe`,`Rosa, feucht`),mouth:wv({surface:n2,width:.9,length:.62,canine:.05,open:3,amplitude:3,frequency:1.2,form:`Kurz unter der Rüsselscheibe`,coat:`Rosa Haut`,motion:`Schmatzt`}),eyes:Cv(`side`,.05,3810325,0xd49a8e,`Klein`)}),sheep:oy({label:`Schaf`,group:`Huftiere`,added:ay,coat:`Dichte Wolle`,body:r2,torso:Y({surface:r2,coat:`Dichte Wolle`,chest:[.6,.62],belly:[.68,.66],rump:[.62,.62],span:.85,forms:[`Wollig`,`Rund und wollig`,`Wollig`],back:{shapes:[[.42,.34,.5],[-.42,.34,.5],[.46,.3,-.1],[-.46,.3,-.1],[.4,.34,-.6],[-.4,.34,-.6],[0,.52,.3],[0,.54,-.35]].map(([e,t,n])=>ly(`spine`,[e,t,n],[.24,.2,.26],r2))}}),head:Sv({surface:i2,size:[.26,.29,.36],at:[0,.42,.62],neck:[.46,.4,.3],form:`Schmal, Wollschopf`,coat:`Dunkles Gesicht`,extra:[ly(`head`,[0,.3,.02],[.26,.2,.26],r2),ly(`nape`,[0,0,0],[.4,.42,.4],r2)]}),legs:{front:d2(`Dünn und dunkel`,.85,.68,{surface:i2}),hind:d2(`Dünn und dunkel`,.85,.68,{surface:i2})},tail:X(`stub`,{surface:r2,form:`Kurz und wollig`,coat:`Dichte Wolle`}),ears:[`sideways`,.85,`Seitlich, hängend`,i2],nose:f2(i2,.7),mouth:wv({surface:i2,width:.68,length:.66,open:4,amplitude:4,frequency:1.3,form:`Schmales Maul`,coat:`Dunkles Gesicht`,motion:`Kaut seitlich`}),eyes:Cv(`side`,.065,0xb88b32,2892832,`Gelb`,{look:`Querliegende Pupille`}),horns:h0(`brow`,[{color:9402972,points:[[.12,-.12,0],[.3,.02,-.14],[.46,-.16,-.24],[.46,-.4,-.1],[.4,-.42,.12],[.46,-.28,.2]],radii:[.09,.1,.09,.07,.045,.01]}],`Eingerollte Widderhörner`)}),goat:oy({label:`Ziege`,group:`Huftiere`,added:ay,coat:`Raues Fell`,body:a2,torso:Y({surface:a2,coat:`Raues helles Fell`,chest:[.4,.54],belly:[.5,.54],rump:[.42,.5],span:.9,forms:[`Schmal`,`Gewölbt`,`Eckig`]}),head:Sv({surface:a2,size:[.25,.29,.35],at:[0,.6,.56],neck:[.34,.28,.23],form:`Schmal, mit Bart`,coat:`Raues Fell`}),legs:{front:d2(`Trittsicher`,.82,.82),hind:d2(`Trittsicher`,.82,.82)},tail:X(`stub`,{surface:a2,size:.8,form:`Kurz, aufgestellt`,coat:`Raues Fell`}),ears:[`sideways`,.95,`Länglich, seitlich`],nose:f2(a2,.66),mouth:wv({surface:a2,width:.64,length:.7,open:5,amplitude:4,frequency:1.2,form:`Schmal, Ziegenbart`,coat:`Raues Fell`,motion:`Meckert und kaut`,details:function(e){return[-.03,0,.03].map(t=>({kind:`tube`,bone:`jaw`,color:e,points:[[t,-.14,.3],[t*1.6,-.3,.3],[t*.8,-.48,.26]],radii:[.045,.04,.004]}))}(0xd9ccb4)}),eyes:Cv(`side`,.068,0xc99a35,0xa9946f,`Gelb`,{look:`Querliegende Pupille`}),horns:h0(`brow`,[{color:9402972,points:[[.09,-.12,0],[.12,.16,-.08],[.18,.4,-.3],[.26,.48,-.58]],radii:[.06,.055,.04,.008]}],`Nach hinten gebogen`)}),deer:oy({label:`Hirsch`,group:`Huftiere`,added:ay,coat:`Rotbraunes Fell`,body:o2,torso:Y({surface:o2,coat:`Rotbraunes Fell`,chest:[.38,.54],belly:[.38,.46],rump:[.4,.5],tuck:.08,forms:[`Schlank`,`Hochgezogen`,`Heller Spiegel`]}),head:Sv({surface:o2,size:[.25,.29,.36],at:[0,.84,.6],neck:[.34,.27,.22],form:`Schmal und edel`,coat:`Rotbraunes Fell`}),legs:{front:d2(`Sehr schlank`,.78,1.04),hind:d2(`Sehr schlank`,.82,1.04)},tail:X(`stub`,{surface:o2,size:.8,form:`Kurzer Wedel`,coat:`Rotbraunes Fell`}),ears:[`sideways`,1.05,`Groß, seitlich`],nose:Ev(`leather`,sy,.6,`Nasenspiegel`,`Schwarz, feucht`),mouth:wv({surface:o2,width:.62,length:.76,open:2,form:`Schmales Maul`,coat:`Helles Fell`,motion:`Kaum bewegt`}),eyes:Cv(`side`,.08,2364683,8145448,`Groß und dunkel`),horns:h0(`brow`,function(e){return[{color:e,points:[[.08,-.12,-.05],[.18,.2,-.12],[.4,.5,-.18],[.5,.86,-.06],[.42,1.1,.08]],radii:[.05,.045,.04,.03,.006]},{color:e,points:[[.16,.14,-.1],[.2,.24,.1],[.22,.42,.22]],radii:[.035,.028,.005]},{color:e,points:[[.36,.45,-.17],[.5,.56,-.02],[.56,.76,.06]],radii:[.032,.026,.005]},{color:e,points:[[.48,.78,-.08],[.62,.92,-.12],[.68,1.08,-.12]],radii:[.028,.022,.005]}]}(0x9c7f58),`Verzweigtes Geweih`,`Raues Geweih`)}),giraffe:oy({label:`Giraffe`,group:`Huftiere`,added:ay,coat:`Netzmuster`,body:s2,torso:Y({surface:s2,coat:`Braune Flecken mit hellem Netz`,chest:[.42,.62],belly:[.42,.5],rump:[.4,.5],tuck:.05,span:.8,forms:[`Hoch und schmal`,`Kurz`,`Abfallend`]}),head:Sv({surface:s2,size:[.24,.27,.36],at:[0,2.3,.95],neck:[.4,.27,.21],form:`Klein auf sehr langem Hals`,coat:`Netzmuster`}),legs:{front:d2(`Sehr lang`,.92,1.42),hind:d2(`Sehr lang`,.92,1.26)},tail:X(`tuft`,{surface:s2,size:1.1,form:`Dünn, lange Quaste`,coat:`Kurzes Fell`}),ears:[`sideways`,.85,`Schmal, seitlich`],nose:f2(s2,.66),mouth:wv({surface:s2,width:.6,length:.8,open:4,amplitude:3,frequency:.8,form:`Lang, bewegliche Lippen`,coat:`Helles Fell`,motion:`Kaut langsam`}),eyes:Cv(`side`,.08,2102027,9394726,`Groß, lange Wimpern`),horns:h0(`brow`,[{color:5978652,points:[[.09,-.1,-.08],[.1,.12,-.1],[.11,.26,-.11],[.11,.3,-.11]],radii:[.045,.04,.055,.03]}],`Zwei Knochenzapfen`,`Mit Fell überzogen`)}),camel:oy({label:`Kamel`,group:`Huftiere`,added:ay,coat:`Sandfarbene Wolle`,body:c2,torso:Y({surface:c2,coat:`Sandfarbene Wolle`,chest:[.46,.62],belly:[.48,.54],rump:[.42,.52],tuck:.06,forms:[`Tief`,`Mit zwei Höckern`,`Schmal`],back:{shapes:[ly(`spine`,[0,.62,.42],[.26,.42,.3]),ly(`spine`,[0,.62,-.42],[.26,.42,.3])]}}),head:Sv({surface:c2,size:[.25,.28,.38],at:[0,.82,1],neck:[.36,.27,.24],form:`Flach, gebogener Hals`,coat:`Sandfarbene Wolle`}),legs:{front:{style:`sole`,form:`Lang, breite Schwielensohle`,thick:.95,reach:1.1},hind:{style:`sole`,form:`Lang, breite Schwielensohle`,thick:.92,reach:1.1}},tail:X(`tuft`,{surface:c2,size:.85,accent:7163692,form:`Dünn, kleine Quaste`,coat:`Kurzes Haar`}),ears:[`round`,.6,`Klein und rund`],nose:f2(c2,.74),mouth:wv({surface:c2,width:.72,length:.76,open:6,amplitude:5,frequency:.8,form:`Hängende, gespaltene Lippe`,coat:`Helle Wolle`,motion:`Mahlt seitlich`}),eyes:Cv(`side`,.07,2824717,0xa07c4c,`Halb geschlossen, lange Wimpern`,{frequency:.12})}),rhino:oy({label:`Nashorn`,group:`Huftiere`,added:ay,coat:`Panzerartige Haut`,body:l2,torso:Y({surface:l2,coat:`Dicke graue Haut`,chest:[.66,.74],belly:[.72,.74],rump:[.66,.7],forms:[`Gewaltig, mit Nackenbuckel`,`Tonnenförmig`,`Breit`],back:{shapes:[ly(`spine`,[0,.55,.6],[.42,.3,.42])]}}),head:Sv({surface:l2,size:[.36,.36,.5],at:[0,-.05,.86],neck:[.52,.46,.38],form:`Lang, tief getragen`,coat:`Dicke graue Haut`}),legs:{front:{style:`column`,form:`Säulenförmig, drei Zehen`,thick:.95,reach:.74,nail:0xb8ab95,softness:.95,tone:.1},hind:{style:`column`,form:`Säulenförmig, drei Zehen`,thick:.92,reach:.74,nail:0xb8ab95,softness:.95,tone:.1}},tail:X(`tuft`,{surface:l2,size:.75,form:`Kurz, kleine Quaste`,coat:`Dicke Haut`}),ears:[`pointed`,.72,`Tütenförmig`],nose:Ev(`nostrils`,l2,1.15,`Breite Nüstern`,`Dicke graue Haut`),mouth:wv({surface:l2,width:.95,length:.74,open:3,amplitude:2,form:`Breites Maul`,coat:`Dicke graue Haut`,motion:`Kaum bewegt`}),eyes:Cv(`side`,.05,2824978,7235940,`Klein, seitlich`,{frequency:.12}),horns:h0(`nose`,[{both:!1,color:4866618,points:[[0,-.12,.04],[0,.18,.08],[0,.44,.02],[0,.68,-.14]],radii:[.15,.12,.07,.01]},{both:!1,color:4866618,points:[[0,-.1,-.3],[0,.12,-.32],[0,.3,-.4]],radii:[.11,.08,.01]}],`Zwei Nasenhörner`)}),hippo:oy({label:`Nilpferd`,group:`Huftiere`,added:ay,coat:`Glatte dicke Haut`,body:u2,torso:Y({surface:u2,coat:`Glatte dicke Haut`,chest:[.7,.72],belly:[.82,.8],rump:[.72,.72],forms:[`Tonnenförmig`,`Riesig und rund`,`Rund`]}),head:Sv({surface:u2,size:[.42,.38,.46],at:[0,0,.78],neck:[.62,.56,.48],form:`Riesig, Augen oben`,coat:`Glatte dicke Haut`,anchors:{eyesSide:[.2,.3,.2]}}),legs:{front:{style:`column`,form:`Kurz und dick`,thick:.95,reach:.5,softness:1,tone:.1},hind:{style:`column`,form:`Kurz und dick`,thick:.92,reach:.5,softness:1,tone:.1}},tail:X(`stub`,{surface:u2,size:.8,form:`Kurzer Stummel`,coat:`Glatte Haut`}),ears:[`round`,.5,`Winzig, wackeln`],nose:Ev(`nostrils`,u2,1.7,`Verschließbare Nüstern`,`Glatte Haut`),mouth:wv({surface:u2,width:1.35,length:.95,canine:.17,open:14,amplitude:10,frequency:.12,form:`Riesiges Maul, Hauer`,coat:`Glatte Haut`,motion:`Reißt es weit auf`}),eyes:Cv(`side`,.06,3810325,7101020,`Klein, hoch sitzend`)})},h2=Z(`monkey`,`fur`,6111536),g2=Z(`monkeySkin`,`soft`,0xc79a7a),_2=Z(`human`,`soft`,0xd9a47f),v2=Z(`shirt`,`smooth`,4161446),y2=Z(`trousers`,`smooth`,3883602),b2={monkey:oy({label:`Affe`,group:`Menschen und Affen`,added:ay,stance:2,upright:58,coat:`Dunkelbraunes Fell`,body:h2,torso:Y({surface:h2,coat:`Dunkelbraunes Fell`,chest:[.44,.38],belly:[.4,.36],rump:[.38,.36],span:.62,forms:[`Breite Schultern`,`Rundlich`,`Schmal`]}),head:Sv({surface:h2,size:[.36,.38,.36],at:[0,.4,.34],neck:[.26,.22,.22],form:`Rund, nacktes Gesicht`,coat:`Fell und helle Haut`,extra:[ly(`head`,[0,.02,.26],[.27,.28,.18],g2)]}),legs:{front:{style:`sole`,footSurface:g2,form:`Lange Greifarme`,thick:.75,reach:.95,armLength:.95},hind:{style:`sole`,footSurface:g2,form:`Kurz, Greiffuß`,thick:.85,reach:.72}},tail:X(`whip`,{surface:h2,size:1.2,form:`Langer Greifschwanz`,coat:`Dunkelbraunes Fell`,motion:`Ringelt sich`}),ears:[`human`,1.4,`Rund, abstehend`,g2],nose:Ev(`human`,g2,.6,`Flach, breite Löcher`,`Helle Haut`),mouth:wv({surface:g2,width:.72,length:.36,canine:.05,open:4,amplitude:4,frequency:.7,form:`Vorgewölbt`,coat:`Helle Haut`,motion:`Schnattert`}),eyes:Cv(`front`,.07,4860436,0xa87c60,`Groß, nach vorn`,{yaw:12})}),human:oy({label:`Mensch`,group:`Menschen und Affen`,added:ay,stance:2,upright:86,coat:`Haut`,body:_2,torso:(()=>{let e=Y({surface:v2,coat:`Blaues Hemd`,chest:[.44,.3],belly:[.36,.27],rump:[.38,.3],span:.62,forms:[`Aufrecht, breite Schultern`,`Flach`,`Schmal`]});return a(a({},e),{},{rump:a(a({},e.rump),{},{surface:y2,traits:a(a({},e.rump.traits),{},{surface:`Dunkle Hose`})})})})(),head:Sv({surface:_2,size:[.28,.37,.32],at:[0,.78,.2],neck:[.17,.14,.14],form:`Oval, kurzes Haar`,coat:`Haut`,extra:[ly(`head`,[0,.27,-.03],[.32,.27,.33],y0(`humanHair`,{kind:`fur`,color:4007704,fade:.05})),ly(`head`,[0,.05,-.12],[.29,.33,.22],`humanHair`)],anchors:{eyesFront:[.115,.1,.2],mouth:[0,-.17,.2],nose:[0,0,.2],ear:[.14,.03,.06]}}),legs:{front:{style:`sole`,surface:_2,form:`Arm`,thick:.68,reach:.95,armLength:.82,nail:0xe9c4ac},hind:{style:`sole`,surface:y2,footSurface:y0(`shoe`,{kind:`smooth`,color:2760989}),form:`Langes Standbein, Schuh`,thick:.92,reach:1.1,nail:2760989}},tail:X(`none`,{surface:_2,form:`Keiner`,coat:`–`}),ears:[`human`,.95,`Muschelförmig`],nose:Ev(`human`,_2,.8,`Gerade Nase`,`Haut`),mouth:wv({surface:_2,lips:y0(`lips`,{kind:`soft`,color:0xb9605a,fade:.05}),width:.5,length:.24,open:2,amplitude:2,form:`Kleiner Mund, Lippen`,coat:`Haut`,motion:`Lächelt und spricht`}),eyes:Cv(`front`,.052,4157327,0xcf9a76,`Mandelförmig, blau`,{yaw:6})})},x2=Z(`hen`,`feathers`,0xb86a34,0xd9a066),S2=Z(`eagle`,`feathers`,4862498),C2=Z(`eagleHead`,`feathers`,0xf1ede4),w2=Z(`penguin`,`feathers`,2303533,0xf1efe9),T2=Z(`ostrich`,`feathers`,2762276),E2=Z(`ostrichSkin`,`soft`,0xcba99a),e4=y0(`birdLeg`,{kind:`scales`,color:0xe0a02c}),t4=y0(`beakYellow`,{kind:`smooth`,color:0xe8b13a}),n4=y0(`beakDark`,{kind:`smooth`,color:3814706}),r4=e=>a({},Ev(`nostrils`,e,.4,`Zwei Nasenlöcher im Schnabel`,`Glattes Horn`)),i4=(e,t,n,r,i=e4)=>({front:iy(`Keine, dafür Flügel`),hind:{style:`bird`,form:e,thick:t,reach:n,surface:r,footSurface:i,nail:2827297}}),a4={chicken:oy({label:`Huhn`,group:`Vögel`,added:ay,stance:2,upright:26,coat:`Braune Federn`,body:x2,torso:Y({surface:x2,coat:`Braune Federn`,chest:[.48,.52],belly:[.52,.54],rump:[.42,.44],span:.5,forms:[`Gewölbt`,`Rund`,`Aufgestellt`]}),head:Sv({surface:x2,size:[.24,.26,.25],at:[0,.68,.3],neck:[.34,.24,.2],form:`Klein, roter Kamm`,coat:`Federn`,motion:`Ruckt beim Gehen`,details:[uy(`head`,[0,.27,.3],[0,.3,-.16],.26,0xc9302c,0xe0483f,-.03),...[1,-1].map(e=>({kind:`ball`,bone:`head`,color:0xc9302c,center:[.06*e,-.2,.3],radii:[.045,.1,.05]}))]}),legs:i4(`Dünn, vier Zehen`,1,.62,x2),tail:X(`fan`,{surface:x2,size:1.1,accent:5910296,accentTip:1907234,form:`Aufgestellte Federn`,coat:`Lange Federn`}),ears:[`none`,1,`Kleine Ohrscheiben`],nose:r4(t4),mouth:Tv({surface:t4,length:.3,width:.1,hook:.05,form:`Kurzer Schnabel, Kehllappen`}),eyes:Cv(`side`,.05,0xd9742a,0xb86a34,`Klein, orange`),wings:_0(`short`,0xa9602f,3810328,.8,`Kurze Flügel`,`Braune Federn`)}),eagle:oy({label:`Adler`,group:`Vögel`,added:ay,stance:2,upright:48,coat:`Dunkle Federn`,body:S2,torso:Y({surface:S2,coat:`Dunkle Federn`,chest:[.44,.46],belly:[.4,.42],rump:[.34,.36],span:.55,forms:[`Breit`,`Kompakt`,`Schmal`]}),head:Sv({surface:C2,size:[.27,.27,.3],at:[0,.44,.36],neck:[.32,.27,.24],form:`Weiß, flache Stirn`,coat:`Weiße Federn`}),legs:i4(`Befiedert, scharfe Fänge`,1.35,.58,S2),tail:X(`fan`,{surface:S2,size:1.15,accent:0xe9e4d8,accentTip:0xffffff,form:`Breiter weißer Fächer`,coat:`Lange Federn`}),ears:[`none`,1,`Unter Federn verborgen`],nose:r4(t4),mouth:Tv({surface:t4,length:.36,width:.13,hook:.17,form:`Kräftiger Hakenschnabel`}),eyes:Cv(`front`,.06,0xe8b52a,0xcfc8b8,`Gelb, scharf`,{yaw:48}),wings:_0(`feathers`,4862498,2037265,1.25,`Riesige Schwingen`,`Dunkle Schwungfedern`)}),penguin:oy({label:`Pinguin`,group:`Vögel`,added:ay,stance:2,upright:84,coat:`Dichte kurze Federn`,body:w2,torso:Y({surface:w2,coat:`Schwarz, weißer Bauch`,chest:[.44,.42],belly:[.5,.48],rump:[.42,.4],span:.5,forms:[`Stromlinienförmig`,`Rund und weiß`,`Breit`]}),head:Sv({surface:w2,size:[.27,.28,.3],at:[0,.46,.24],neck:[.34,.28,.25],form:`Rund, gelber Fleck`,coat:`Schwarze Federn`}),legs:i4(`Sehr kurz, Schwimmhäute`,1.5,.3,w2),tail:X(`stub`,{surface:w2,size:.8,form:`Kurzer Stützschwanz`,coat:`Steife Federn`}),ears:[`none`,1,`Unter Federn verborgen`],nose:r4(n4),mouth:Tv({surface:n4,length:.36,width:.085,hook:.05,form:`Schlanker Schnabel`}),eyes:Cv(`side`,.05,5910296,2303533,`Dunkel`),wings:_0(`flipper`,2303533,3817290,1.05,`Steife Flossenflügel`,`Dichte kurze Federn`)}),ostrich:oy({label:`Strauß`,group:`Vögel`,added:ay,stance:2,upright:14,coat:`Lockere Federn`,body:T2,torso:Y({surface:T2,coat:`Schwarze lockere Federn`,chest:[.5,.52],belly:[.56,.56],rump:[.5,.5],span:.5,forms:[`Rund`,`Rund und flauschig`,`Buschig`]}),head:Sv({surface:E2,size:[.2,.19,.25],at:[0,1.85,.5],neck:[.22,.13,.12],form:`Winzig auf langem Hals`,coat:`Fast nackte Haut`}),legs:i4(`Sehr lang und stark, zwei Zehen`,1.35,1.12,E2,y0(`ostrichLeg`,{kind:`scales`,color:0xc9a08e})),tail:X(`fan`,{surface:T2,size:1,accent:0xf1ece0,form:`Weiße Schmuckfedern`,coat:`Lockere Federn`}),ears:[`none`,1,`Kleine Öffnungen`],nose:r4(n4),mouth:Tv({surface:y0(`beakPink`,{kind:`smooth`,color:0xc78d78}),length:.27,width:.1,hook:.02,form:`Flacher, breiter Schnabel`}),eyes:Cv(`side`,.075,3809811,0xb8917f,`Riesig, lange Wimpern`),wings:_0(`short`,2762276,0xf1ece0,.95,`Kurz, zum Balancieren`,`Schwarz-weiße Federn`)})},o4=Z(`croc`,`scales`,6253372,0xc9c48f),s4=Z(`turtle`,`scales`,8161868),c4=Z(`shell`,`scales`,7033648,void 0,[`net`,4140827]),l4=y0(`frog`,{kind:`wet`,color:6268986,under:0xe4e6a8,pattern:{kind:`patches`,color:3633183},fade:.3}),u4=Z(`goldfish`,`scales`,0xe8741f,0xf4c26b),d4=Z(`shark`,`soft`,7175306,0xe9ecec),f4=Z(`dolphin`,`soft`,6255752,0xdfe5e8),p4=(e,t,n)=>({style:`sole`,form:e,thick:t,reach:n,softness:.6,nail:2763296}),m4=(e,t,n,r=.4)=>[{kind:`sheet`,bone:`spine`,color:e,rows:[0,.4,.75,1].map(e=>[.5,.15,-.2,-.5].map(i=>[0,r-.06+t*e,n+i*.62*(1-.86*e)-.34*e*e]))}],h4={crocodile:oy({label:`Krokodil`,group:`Reptilien und Frösche`,added:ay,coat:`Gepanzerte Schuppen`,body:o4,torso:Y({surface:o4,coat:`Gepanzerte Schuppen`,chest:[.5,.38],belly:[.56,.4],rump:[.46,.36],span:1.25,forms:[`Flach`,`Flach und breit`,`Flach`],back:{details:[uy(`spine`,[.16,.32,1],[.16,.32,-1.1],.16,4871472),uy(`spine`,[-.16,.32,1],[-.16,.32,-1.1],.16,4871472)]}}),head:Sv({surface:o4,size:[.34,.24,.4],at:[0,.02,.66],neck:[.38,.35,.32],form:`Flach, Augenhöcker`,coat:`Gepanzerte Schuppen`,anchors:{eyesSide:[.14,.17,.05]}}),legs:{front:p4(`Kurz, Krallen`,.95,.32),hind:p4(`Kurz, Schwimmhäute`,1,.34)},tail:X(`reptile`,{surface:o4,size:1.05,form:`Mächtiger Ruderschwanz`,coat:`Gepanzerte Schuppen`,details:[]}),ears:[`none`,1,`Schlitze hinter den Augen`],nose:Ev(`nostrils`,o4,.7,`Nüstern auf der Schnauzenspitze`,`Schuppen`),mouth:wv({surface:o4,width:.82,length:1.75,canine:.09,open:9,amplitude:7,frequency:.15,form:`Sehr lang, viele Zähne`,coat:`Gepanzerte Schuppen`,motion:`Klappt langsam auf`}),eyes:Cv(`side`,.07,0xc7a52a,5595183,`Gelb, hoch sitzend`,{look:`Senkrechte Pupille`,frequency:.1})}),turtle:oy({label:`Schildkröte`,group:`Reptilien und Frösche`,added:ay,coat:`Schuppige Haut`,body:s4,torso:Y({surface:s4,coat:`Schuppige Haut`,chest:[.5,.34],belly:[.6,.36],rump:[.5,.34],span:.75,forms:[`Im Panzer verborgen`,`Unter gewölbtem Panzer`,`Im Panzer verborgen`],back:{shapes:[ly(`spine`,[0,.16,0],[.92,.66,1.12],c4),ly(`spine`,[0,-.08,0],[1,.2,1.2],c4)]}}),head:Sv({surface:s4,size:[.26,.24,.3],at:[0,.28,.9],neck:[.24,.2,.19],form:`Klein, faltiger Hals`,coat:`Schuppige Haut`}),legs:{front:p4(`Stämmig, Krallen`,1.15,.36),hind:p4(`Stämmig, Krallen`,1.15,.36)},tail:X(`stub`,{surface:s4,size:.8,form:`Kurz und spitz`,coat:`Schuppige Haut`}),ears:[`none`,1,`Nicht sichtbar`],nose:r4(s4),mouth:Tv({surface:y0(`turtleBeak`,{kind:`smooth`,color:9275992}),length:.2,width:.15,hook:.06,form:`Zahnloser Hornschnabel`,open:4}),eyes:Cv(`side`,.055,2759952,7240258,`Klein, dunkel`,{frequency:.12})}),frog:oy({label:`Frosch`,group:`Reptilien und Frösche`,added:ay,coat:`Feuchte Haut`,body:l4,torso:Y({surface:l4,coat:`Feuchte grüne Haut`,chest:[.52,.42],belly:[.58,.46],rump:[.44,.38],span:.45,forms:[`Breit`,`Weich und rund`,`Schmal`]}),head:Sv({surface:l4,size:[.5,.3,.42],at:[0,.12,.44],neck:[.48,.46,.44],form:`Breit und flach`,coat:`Feuchte grüne Haut`,anchors:{eyesSide:[.26,.26,.12],eyesFront:[.24,.26,.2]}}),legs:{front:{style:`sole`,form:`Kurz, Finger ohne Krallen`,thick:.68,reach:.42,nail:6268986},hind:{style:`paw`,form:`Lange Sprungbeine`,thick:1.05,reach:.5,nail:6268986}},tail:X(`none`,{surface:l4,form:`Keiner`,coat:`–`}),ears:[`none`,1.4,`Trommelfell`],nose:Ev(`nostrils`,l4,.45,`Zwei Löcher`,`Feuchte Haut`),mouth:wv({surface:l4,width:1.35,length:.36,open:3,amplitude:3,frequency:.5,form:`Sehr breit, zahnlos`,coat:`Feuchte Haut`,motion:`Quakt`}),eyes:Cv(`side`,.13,0xd9a92a,5213999,`Kugelig, oben`,{yaw:52,look:`Waagerechte Pupille`})})},g4={goldfish:oy({label:`Goldfisch`,group:`Wassertiere`,added:ay,coat:`Goldene Schuppen`,body:u4,torso:Y({surface:u4,coat:`Goldene Schuppen`,chest:[.4,.58],belly:[.42,.62],rump:[.32,.46],span:.6,forms:[`Seitlich abgeflacht`,`Rund`,`Schmal`],back:{details:m4(0xf08a2c,.55,0)}}),head:Sv({surface:u4,size:[.32,.38,.36],at:[0,-.06,.4],neck:[.4,.4,.36],form:`Stumpf`,coat:`Goldene Schuppen`}),legs:{front:ry(`front`,0xf08a2c,0xffd08a,1,`Brustflosse`),hind:ry(`hind`,0xf08a2c,0xffd08a,1.1,`Bauchflosse`)},tail:X(`fish`,{surface:u4,size:1.15,accent:0xf08a2c,accentTip:0xffd9a0,form:`Schleierflosse`,coat:`Dünne Flossenhaut`,motion:`Schlägt hin und her`}),ears:[`none`,.6,`Kiemendeckel`],nose:Ev(`nostrils`,u4,.35,`Kleine Gruben`,`Schuppen`),mouth:wv({surface:u4,width:.52,length:.34,open:9,amplitude:8,frequency:.9,form:`Klein und rund`,coat:`Schuppen`,motion:`Schnappt nach Luft`}),eyes:Cv(`side`,.1,1708556,0xd06a1c,`Groß, lidlos`,{frequency:.05})}),shark:oy({label:`Hai`,group:`Wassertiere`,added:ay,coat:`Raue graue Haut`,body:d4,torso:Y({surface:d4,coat:`Raue graue Haut, weißer Bauch`,chest:[.48,.5],belly:[.48,.5],rump:[.38,.4],span:1.1,forms:[`Stromlinienförmig`,`Lang gestreckt`,`Schmal`],back:{details:m4(6122360,.62,.1)}}),head:Sv({surface:d4,size:[.38,.32,.56],at:[0,-.02,.62],neck:[.48,.46,.4],form:`Spitz zulaufend`,coat:`Raue graue Haut`,anchors:{mouth:[0,-.18,.2]}}),legs:{front:ry(`front`,6122360,4674140,1.7,`Lange Brustflosse`),hind:ry(`hind`,6122360,4674140,1.2,`Bauchflosse`)},tail:X(`fish`,{surface:d4,size:1.35,accent:6122360,accentTip:4674140,form:`Sichelförmige Flosse`,coat:`Raue Haut`,motion:`Schlägt kraftvoll`}),ears:[`none`,.5,`Kiemenspalten`],nose:Ev(`nostrils`,d4,.5,`Empfindliche Schnauzenspitze`,`Raue Haut`),mouth:wv({surface:d4,width:1,length:.62,canine:.075,open:12,amplitude:5,frequency:.3,form:`Unterständig, Zahnreihen`,coat:`Raue Haut`,motion:`Leicht geöffnet`}),eyes:Cv(`side`,.055,723724,6122360,`Schwarz und starr`,{frequency:.05})}),dolphin:oy({label:`Delfin`,group:`Wassertiere`,added:ay,coat:`Glatte Haut`,body:f4,torso:Y({surface:f4,coat:`Glatte blaugraue Haut`,chest:[.44,.46],belly:[.43,.45],rump:[.34,.36],span:.95,forms:[`Stromlinienförmig`,`Glatt und hell`,`Schmal`],back:{details:m4(5268599,.46,-.05)}}),head:Sv({surface:f4,size:[.36,.36,.42],at:[0,.02,.56],neck:[.44,.42,.38],form:`Gewölbte Melone`,coat:`Glatte Haut`}),legs:{front:ry(`front`,5268599,4149601,1.25,`Brustflosse`),hind:iy(`Keine`)},tail:X(`fluke`,{surface:f4,size:1.1,accent:5268599,accentTip:4149601,form:`Waagerechte Fluke`,coat:`Glatte Haut`,motion:`Schlägt auf und ab`}),ears:[`none`,.4,`Kaum sichtbar`],nose:Ev(`nostrils`,f4,.4,`Blasloch auf dem Kopf`,`Glatte Haut`),mouth:wv({surface:f4,width:.58,length:.85,open:5,amplitude:4,frequency:.6,form:`Schmaler Schnabel, Dauerlächeln`,coat:`Glatte Haut`,motion:`Schnattert`}),eyes:Cv(`side`,.055,1839888,5268599,`Freundlich, seitlich`)})},_4=Z(`trex`,`scales`,7297594,0xb9a27a,[`stripes`,4601632]),v4=Z(`tricera`,`scales`,8220494,0xb7a988),y4=Z(`brachio`,`folds`,7306602,0xa9b39a),b4=Z(`stego`,`scales`,7174719,0xb7b17c),x4={trex:oy({label:`Tyrannosaurus Rex`,group:`Dinosaurier`,added:ay,stance:2,upright:12,coat:`Schuppige Haut`,body:_4,torso:Y({surface:_4,coat:`Schuppige Haut, dunkle Streifen`,chest:[.5,.58],belly:[.48,.56],rump:[.46,.56],span:.62,forms:[`Tief`,`Gewölbt`,`Kräftige Hüfte`]}),head:Sv({surface:_4,size:[.4,.42,.52],at:[0,.6,.66],neck:[.44,.38,.34],form:`Riesig, S-förmiger Hals`,coat:`Schuppige Haut`}),legs:{front:{style:`sole`,form:`Winzige Ärmchen, zwei Krallen`,thick:.75,reach:1,armLength:.32,nail:1972756},hind:{style:`bird`,form:`Gewaltige Laufbeine, drei Krallen`,thick:2.1,reach:1.08,footSurface:_4,nail:1972756,softness:.6}},tail:X(`reptile`,{surface:_4,size:1.2,form:`Langer Balanceschwanz`,coat:`Schuppige Haut`,motion:`Schwingt zum Ausgleich`}),ears:[`none`,1,`Kleine Öffnungen`],nose:Ev(`nostrils`,_4,.95,`Große Nüstern`,`Schuppige Haut`),mouth:wv({surface:_4,width:1.2,length:1.15,canine:.15,open:14,amplitude:9,frequency:.25,form:`Gewaltiges Maul, Dolchzähne`,coat:`Schuppige Haut`,motion:`Brüllt gelegentlich`}),eyes:Cv(`front`,.065,0xd98f1e,5982768,`Klein, bernsteinfarben`,{yaw:44,look:`Senkrechte Pupille`})}),triceratops:oy({label:`Triceratops`,group:`Dinosaurier`,added:ay,coat:`Dicke Schuppenhaut`,body:v4,torso:Y({surface:v4,coat:`Dicke Schuppenhaut`,chest:[.62,.68],belly:[.7,.72],rump:[.62,.66],forms:[`Mächtig`,`Tonnenförmig`,`Hoch gewölbt`]}),head:Sv({surface:v4,size:[.4,.38,.5],at:[0,.02,.86],neck:[.5,.45,.38],form:`Großer Nackenschild`,coat:`Dicke Schuppenhaut`,extra:[{kind:`ellipsoid`,bone:`head`,center:[0,.38,-.2],radii:[.76,.66,.13],surface:y0(`frill`,{kind:`scales`,color:0x9a7a4a,fade:.2})}],anchors:{ear:[.2,.05,.1]}}),legs:{front:{style:`column`,form:`Stämmig, stumpfe Nägel`,thick:.98,reach:.68,softness:.8,tone:.2},hind:{style:`column`,form:`Stämmig, stumpfe Nägel`,thick:1,reach:.78,softness:.8,tone:.2}},tail:X(`reptile`,{surface:v4,size:.75,form:`Kurz und dick`,coat:`Dicke Schuppenhaut`}),ears:[`none`,1,`Kleine Öffnungen`],nose:Ev(`nostrils`,v4,.9,`Große Nasenhöhlen`,`Schuppenhaut`),mouth:Tv({surface:y0(`triBeak`,{kind:`smooth`,color:5917752}),length:.42,width:.23,hook:.16,form:`Papageienschnabel`,open:4}),eyes:Cv(`side`,.06,9067036,6905153,`Klein, geschützt`),horns:h0(`brow`,[{color:0xd8c9a6,points:[[.18,-.12,.06],[.24,.16,.24],[.28,.36,.52],[.27,.42,.86]],radii:[.1,.085,.055,.008]},{both:!1,color:0xd8c9a6,points:[[0,-.3,.42],[0,-.02,.5],[0,.14,.62]],radii:[.08,.055,.008]}],`Drei Hörner`)}),brachiosaurus:oy({label:`Brachiosaurus`,group:`Dinosaurier`,added:ay,coat:`Faltige Haut`,body:y4,torso:Y({surface:y4,coat:`Faltige graugrüne Haut`,chest:[.62,.72],belly:[.68,.72],rump:[.56,.62],forms:[`Riesig und hoch`,`Tonnenförmig`,`Abfallend`]}),head:Sv({surface:y4,size:[.25,.26,.32],at:[0,2.7,1.5],neck:[.52,.34,.22],form:`Winzig auf riesigem Hals`,coat:`Faltige Haut`}),legs:{front:{style:`column`,form:`Lange Säulen`,thick:.98,reach:1.12,softness:.95,tone:.1},hind:{style:`column`,form:`Säulen, kürzer als vorn`,thick:.96,reach:.95,softness:.95,tone:.1}},tail:X(`reptile`,{surface:y4,size:1.45,form:`Sehr lang, peitschenförmig`,coat:`Faltige Haut`}),ears:[`none`,.7,`Kleine Öffnungen`],nose:Ev(`nostrils`,y4,.6,`Hoch auf der Stirn`,`Faltige Haut`),mouth:wv({surface:y4,width:.68,length:.55,open:4,amplitude:4,frequency:.6,form:`Breit, Löffelzähne`,coat:`Faltige Haut`,motion:`Kaut Blätter`}),eyes:Cv(`side`,.055,3811862,6253659,`Klein und friedlich`)}),stegosaurus:oy({label:`Stegosaurus`,group:`Dinosaurier`,added:ay,coat:`Grüne Schuppen`,body:b4,torso:Y({surface:b4,coat:`Grüne Schuppen`,chest:[.46,.5],belly:[.58,.64],rump:[.54,.6],tuck:.12,forms:[`Niedrig`,`Hochgewölbt, Rückenplatten`,`Hoch`],back:{details:function(e,t){return Array.from({length:9},(n,r)=>{let i=r/8,a=1.15-2.3*i,o=.2+.34*Math.sin(Math.PI*(.12+.8*i)),s=(r%2?1:-1)*.11,c=.42+.2*Math.sin(Math.PI*i);return{kind:`sheet`,bone:`spine`,color:e,tipColor:t,rows:[[0,.42],[.45,.6],[.85,.3],[1.1,.02]].map(([e,t])=>[-1,0,1].map(n=>[s*(1+e*.6),c+e*o*1.15,a+n*t*o]))}})}(9067052,0xd98a3a)}}),head:Sv({surface:b4,size:[.23,.22,.32],at:[0,-.02,.86],neck:[.36,.28,.23],form:`Winzig, tief getragen`,coat:`Grüne Schuppen`}),legs:{front:{style:`column`,form:`Kurz und stämmig`,thick:.85,reach:.58,softness:.8,tone:.2},hind:{style:`column`,form:`Lang und stämmig`,thick:.92,reach:.86,softness:.8,tone:.2}},tail:X(`reptile`,{surface:b4,size:1,form:`Mit vier Stacheln`,coat:`Grüne Schuppen`,details:[0,1].flatMap(e=>[1,-1].map(t=>({kind:`tube`,bone:`seg3`,color:0xe3d6b4,points:[[0,-.28,-1.65-e*.22],[.2*t,-.14,-1.75-e*.22],[.46*t,.06,-1.9-e*.22]],radii:[.06,.05,.006]})))}),ears:[`none`,.7,`Kleine Öffnungen`],nose:Ev(`nostrils`,b4,.5,`Schmale Nüstern`,`Schuppen`),mouth:Tv({surface:y0(`stegoBeak`,{kind:`smooth`,color:5001776}),length:.3,width:.12,hook:.05,form:`Schmaler Hornschnabel`,open:3}),eyes:Cv(`side`,.05,6965786,6055733,`Klein`)})},S4=Z(`dragon`,`scales`,9380640,0xd9a24a),C4=Z(`unicorn`,`fur`,0xf4f0f3),w4=Z(`pegasus`,`fur`,0xe9edf2),T4=Z(`griffinBody`,`fur`,0xb98a4a,0xd8b886),E4=Z(`griffinHead`,`feathers`,7031340),e3={dragon:oy({label:`Drache`,group:`Fabelwesen`,added:ay,coat:`Rote Schuppen`,body:S4,torso:Y({surface:S4,coat:`Rote Schuppen, goldener Bauch`,chest:[.52,.6],belly:[.48,.54],rump:[.46,.54],span:1.05,tuck:.04,forms:[`Mächtig`,`Goldene Bauchplatten`,`Kräftig`],back:{details:[uy(`spine`,[0,.5,.9],[0,.48,-.9],.34,0xd9a24a,5903892,-.16)]}}),head:Sv({surface:S4,size:[.35,.33,.45],at:[0,1,.82],neck:[.42,.33,.28],form:`Gehörnt, langer Hals`,coat:`Rote Schuppen`,anchors:{brow:[0,.18,.05]}}),legs:{front:Cy(`Stark, gebogene Krallen`,1.3,.86,{nail:0xe8dcc0,tone:.6}),hind:Cy(`Stark, gebogene Krallen`,1.35,.88,{nail:0xe8dcc0,tone:.6})},tail:X(`reptile`,{surface:S4,size:1.25,form:`Lang, mit Pfeilspitze`,coat:`Rote Schuppen`,motion:`Peitscht langsam`,details:[{kind:`sheet`,bone:`seg3`,color:0xd9a24a,tipColor:5903892,rows:[[-.05,.05],[-.28,.28],[0,0]].map(([e,t],n)=>[e,0,t].map(e=>[e,-.32,-2.55-n*.22]))}]}),ears:[`pointed`,.8,`Spitze Schuppenohren`],nose:Ev(`nostrils`,S4,.85,`Rauchende Nüstern`,`Rote Schuppen`),mouth:wv({surface:S4,width:.95,length:1.05,canine:.12,open:10,amplitude:7,frequency:.3,form:`Lang, Reißzähne`,coat:`Rote Schuppen`,motion:`Faucht gelegentlich`}),eyes:Cv(`front`,.075,0xf2c12e,7215640,`Glühend gelb`,{yaw:42,look:`Senkrechte Pupille`}),horns:h0(`brow`,[{color:0xe0d0ac,points:[[.14,-.1,-.05],[.22,.16,-.24],[.3,.28,-.56],[.34,.46,-.84]],radii:[.085,.07,.045,.008]}],`Lang, nach hinten geschwungen`),wings:_0(`leather`,8002843,0xc97a35,1.45,`Gewaltige Lederschwingen`,`Dünne Flughaut`)}),unicorn:p2(C4,`Einhorn`,`Fabelwesen`,0xd98ac4,`Schimmernd weißes Fell`,{horns:h0(`brow`,[{both:!1,color:0xf0d890,points:[[0,-.12,.02],[0,.18,.14],[0,.5,.27],[0,.86,.42]],radii:[.075,.06,.04,.006]}],`Ein langes Horn`,`Goldglänzend`)}),pegasus:p2(w4,`Pegasus`,`Fabelwesen`,0xc9d3de,`Silberweißes Fell`,{wings:_0(`feathers`,0xf4f6f8,0xc3cfdb,1.4,`Große weiße Schwingen`,`Weiße Federn`)}),griffin:oy({label:`Greif`,group:`Fabelwesen`,added:ay,coat:`Löwenfell und Federn`,body:T4,torso:(()=>{let e=Y({surface:T4,coat:`Goldenes Löwenfell`,chest:[.5,.62],belly:[.44,.5],rump:[.44,.52],tuck:.08,forms:[`Breit, gefiedert`,`Straff`,`Muskulös`]});return a(a({},e),{},{chest:a(a({},e.chest),{},{surface:E4,traits:a(a({},e.chest.traits),{},{surface:`Braune Federn`})})})})(),head:Sv({surface:E4,size:[.33,.33,.37],at:[0,.6,.58],neck:[.44,.37,.31],form:`Adlerkopf`,coat:`Braune Federn`}),legs:{front:{style:`bird`,surface:E4,footSurface:e4,form:`Adlerfänge`,thick:1.8,reach:.92,nail:2827297},hind:Cy(`Löwenpranken`,1.15,.9,{tone:.6})},tail:X(`tuft`,{surface:T4,size:1.1,accent:5517338,form:`Löwenschwanz mit Quaste`,coat:`Kurzes Fell`}),ears:[`pointed`,.7,`Spitze Federohren`,E4],nose:r4(t4),mouth:Tv({surface:t4,length:.44,width:.17,hook:.2,form:`Großer Hakenschnabel`,open:7}),eyes:Cv(`front`,.07,0xe8a52a,5914148,`Goldgelb, scharf`,{yaw:44}),wings:_0(`feathers`,7031340,0xd8b886,1.4,`Große Adlerschwingen`,`Braune Schwungfedern`)})},t3=a(a(a(a(a(a(a(a({},wy),m2),b2),a4),h4),g4),x4),e3),n3=[`legFrontLeft`,`legFrontRight`,`legHindLeft`,`legHindRight`,`tail`,`nose`,`mouth`,`eyes`,`earLeft`,`earRight`,`chest`,`belly`,`rump`,`head`,`horns`,`wings`],r3=`elephant.dog.cat.fox.lion.tiger.bear.panda.mouse.rabbit.horse.zebra.cow.pig.sheep.goat.deer.giraffe.camel.rhino.hippo.monkey.human.chicken.eagle.penguin.ostrich.crocodile.turtle.frog.goldfish.shark.dolphin.trex.triceratops.brachiosaurus.stegosaurus.dragon.unicorn.pegasus.griffin`.split(`.`),i3=[`chest`,`belly`,`rump`,`head`],a3=e=>i3.includes(e),o3=.5,s3=1.7,c3={removed:[],sizes:{}},l3=a({elephant:xv,dog:lv},t3);function u3(e){return Object.fromEntries(n3.map(t=>[t,e]))}var d3=1.75,f3={fuseWith:[`chest`,`spine`],blend:.35},p3={fuseWith:[`pelvis`,`spine`],blend:.35},m3=[`head`],h3={fuseWith:[],blend:.3},g3={legFrontLeft:f3,legFrontRight:a(a({},f3),{},{mirror:!0}),legHindLeft:p3,legHindRight:a(a({},p3),{},{mirror:!0}),tail:{fuseWith:[`pelvis`],blend:.15},nose:{fuseWith:m3,blend:.18},mouth:{fuseWith:m3,blend:.2},eyes:{fuseWith:m3,blend:.08},earLeft:{fuseWith:m3,blend:.12},earRight:{fuseWith:m3,blend:.12,mirror:!0},chest:h3,belly:h3,rump:h3,head:h3,horns:{fuseWith:m3,blend:.1},wings:{fuseWith:[`chest`],blend:.1}};function _3(e,t,n,r,i=0){if(e.kind===`capsule`){let a=e.to[0]-e.from[0],o=e.to[1]-e.from[1],s=e.to[2]-e.from[2],c=t-e.from[0],l=n-e.from[1],u=r-e.from[2],d=a*a+o*o+s*s,f=d>0?Math.min(1,Math.max(0,(c*a+l*o+u*s)/d)):0,p=c-a*f,m=l-o*f,h=u-s*f,g=e.radii[0]+(e.radii[1]-e.radii[0])*f;return Math.sqrt(p*p+m*m+h*h)-Math.max(g,i)}let a=t-e.center[0],o=n-e.center[1],s=r-e.center[2];if(e.pitch!==0){let t=Math.cos(e.pitch),n=Math.sin(e.pitch),r=o*t-s*n;s=o*n+s*t,o=r}if(e.yaw!==0){let t=Math.cos(e.yaw),n=Math.sin(e.yaw),r=a*t-s*n;s=a*n+s*t,a=r}if(e.kind===`disc`){let t=Math.max(e.radii[0],i),n=function(e,t,n,r){let i=Math.hypot(e/n,t/r);return i<1e-6?-Math.min(n,r):Math.max(i*(i-1)/Math.hypot(e/(n*n),t/(r*r)),Math.abs(e)-n,Math.abs(t)-r)}(o,s,Math.max(e.radii[1]-t,.01),Math.max(e.radii[2]-t,.01));return Math.hypot(a,Math.max(n,0))-t}let c=Math.max(e.radii[0],i),l=Math.max(e.radii[1],i),u=Math.max(e.radii[2],i),d=a/c,f=o/l,p=s/u,m=Math.sqrt(d*d+f*f+p*p);if(m<1e-6)return-Math.min(c,l,u);let h=d/c,g=f/l,_=p/u;return m*(m-1)/Math.sqrt(h*h+g*g+_*_)}var v3=.25,y3=.035,b3=.1,x3=.35,S3=.08,C3=.4;function w3(e,t,n){if(e===1/0)return t;if(t===1/0)return e;let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25}function T3(e,{min:t,max:n}){return e.slot!==`mouth`&&e.slot!==`nose`&&e.slot!==`eyes`?!1:(e.kind===`capsule`?[e.from,e.to]:[e.center]).every(e=>e.every((e,r)=>e>=t[r]-.25&&e<=n[r]+.25))}function E3(e,t){return t>y3-e?e:-w3(-e,t,y3)}var e6=class{constructor(e,t,n=t){this.body=[],this.mouth=n3.indexOf(`mouth`),this.radii=Float32Array.from(e.shapes,r=>T3(r,e.face)?n:t),this.rim=.006+.1*n,this.shapes=e.shapes;let r=this.jaw=e.jaw;this.fixed=Uint8Array.from(this.shapes,e=>r&&e.bone===r.bone?0:1),this.surface=Int32Array.from(this.shapes,t=>e.surfaces.indexOf(t.surface)),this.fades=Float32Array.from(this.shapes,e=>b0(e.surface).fade),this.boneScore=new Float32Array(e.bones.length),this.bodyBlend=e.bodyBlend,this.surfaceCount=e.surfaces.length,this.inside=e.surfaces.indexOf(x0),this.d=new Float64Array(this.shapes.length),this.owner=new Int32Array(this.shapes.length),this.parts=n3.map(t=>{var n,r;return{slot:t,shapes:[],body:[],carrier:t===`nose`?n3.indexOf(`mouth`):-1,blend:(n=(r=e.frames[t])==null?void 0:r.blend)==null?g3[t].blend:n}}),this.partDistance=new Float64Array(this.parts.length),this.shapes.forEach((t,n)=>{let r=t.slot?n3.indexOf(t.slot):-1;if(this.owner[n]=r,r>=0){this.parts[r].shapes.push(n);return}this.body.push(n);let i=e.bones[t.bone].name;for(let e of this.parts)g3[e.slot].fuseWith.includes(i)&&e.body.push(n)}),this.all=this.group(this.shapes.map((e,t)=>t))}distance(e,t,n,r=this.all){let{d:i,partDistance:a}=this,{all:o,parts:s}=r;for(let r=0;r<o.length;r++)i[o[r]]=_3(this.shapes[o[r]],e,t,n,this.radii[o[r]]);let c=this.jawGap(t,n),l=E3(this.fuse(r.body,this.bodyBlend),c);for(let e=0;e<s.length;e++)a[s[e].index]=this.fuse(s[e].shapes,S3);for(let e=0;e<s.length;e++){let t=s[e],n=a[t.index],r=this.fuse(t.body,this.bodyBlend);t.carrier>=0&&(r=w3(r,this.fuse(t.carrierShapes,S3),this.parts[t.carrier].blend));let i=w3(E3(r,c),n,t.blend);l=Math.min(l,t.index===this.mouth?E3(i,c):i)}return Math.max(l,-t)}activeShapes(e,t,n,r){this.distance(e,t,n);let i=1/0;for(let e of this.all.all)i=Math.min(i,this.d[e]);let a=i+2.6*r+C3;return this.group(this.all.all.filter(e=>this.d[e]<=a))}weights(e,t,n,r,i,a,o,s){this.distance(e,t,n,r);let{d:c,owner:l,boneScore:u}=this,{all:d}=r,f=d[0],p=-1;for(let e=0;e<d.length;e++){let t=d[e];c[t]<c[f]&&(f=t),l[t]<0&&(p<0||c[t]<c[p])&&(p=t)}let m=l[f],h=1,g=1;if(this.jaw&&(m<0||m===this.mouth)){let{angle:e}=this.jaw,r=t-this.jaw.y,i=n-this.jaw.z,a=Math.min(1,Math.max(0,i/b3)),o=0;for(let e of d)this.fixed[e]||(o=Math.max(o,1-(c[e]-c[f])/v3));let s=1/0;for(let e of d)l[e]<0&&!this.parts[this.mouth].body.includes(e)&&(s=Math.min(s,c[e]));let u=Math.min(1,Math.max(0,(s-c[f])/.07)),p=Math.min(1,Math.max(0,.5-(r*Math.cos(e/2)+i*Math.sin(e/2))/.03));h=u*(1-a*(1-p)),g=1-u*a*p*Math.min(1,o*3)}else this.jaw&&(h=0);let _=i*this.surfaceCount,v=0;u.fill(0);for(let e=0;e<d.length;e++){let t=d[e],n=c[t]-c[f];if(n>=x3||!this.connected(m,l[t],t,p))continue;if(n<v3){let e=this.shapes[t].bone;u[e]=Math.max(u[e],(1-n/v3)**2*(this.fixed[t]?g:h))}let r=Math.min(this.fades[t],this.fades[f]);if(n<r){let e=(1-n/r)**2;s[_+this.surface[t]]+=e,v+=e}}for(let e=0;e<this.surfaceCount;e++)s[_+e]/=v;if(m<0||m===this.mouth){let e=(this.jaw?Math.min(1,Math.max(0,(n-this.jaw.z)/.06)):0)*(1-Math.min(1,Math.max(0,(this.jawGap(t,n)-this.rim)/.02)));for(let t=0;t<this.surfaceCount;t++)s[_+t]*=1-e;s[_+this.inside]+=e}let y=0,b=i*4;for(let e=0;e<4;e++){let t=0;for(let e=1;e<u.length;e++)u[e]>u[t]&&(t=e);if(u[t]===0)break;a[b+e]=t,o[b+e]=u[t],y+=u[t],u[t]=0}for(let e=0;e<4;e++)o[b+e]/=y}jawGap(e,t){if(!this.jaw)return 1/0;let n=e-this.jaw.y,r=t-this.jaw.z;return Math.max(n,-(n*Math.cos(this.jaw.angle)+r*Math.sin(this.jaw.angle)))}group(e){let t=new Set(e),n=e=>e.filter(e=>t.has(e)),r=this.parts.map((e,t)=>({index:t,shapes:n(e.shapes),body:n(e.body),carrier:e.carrier,carrierShapes:e.carrier>=0?n(this.parts[e.carrier].shapes).filter(e=>this.fixed[e]):[],blend:e.blend})).filter(e=>e.shapes.length>0);for(let e of r)r.some(t=>t.index===e.carrier)||(e.carrier=-1);return{all:e,body:n(this.body),parts:r}}connected(e,t,n,r){return e===t?!0:e<0?this.parts[t].body.includes(r):t<0?this.parts[e].body.includes(n):this.parts[e].carrier===t||this.parts[t].carrier===e}fuse(e,t){let n=1/0;for(let r=0;r<e.length;r++)n=w3(n,this.d[e[r]],t);return n}},t6=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,n6=e=>[t6((e>>16)/255),t6((e>>8&255)/255),t6((e&255)/255)],r6=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],i6=(e,t)=>[e[0]*t[0],e[1]*t[1],e[2]*t[2]],a6=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],o6=([e,t,n])=>.2126*e+.7152*t+.0722*n,s6=(e,t=1)=>{let[n,r,i]=e.map(e=>Math.round(255*(e=>e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)(Math.min(1,Math.max(0,e)))));return t<1?`rgba(${n},${r},${i},${t})`:`rgb(${n},${r},${i})`};function c6(e){let t=e;return()=>(t=t*48271%0x7fffffff)/0x7fffffff}var l6={period:48,flat:!0,height:()=>0,base:()=>0,afloat:!1,swell:0,medium:`land`,ridge:0},u6=l6,d6=a(a({},l6),{},{swell:.035}),f6=a(a({},l6),{},{swell:.12,medium:`under`}),p6=a(a({},l6),{},{afloat:!0,swell:.05,medium:`surface`}),m6=(e,t)=>((e+t/2)%t+t)%t-t/2,h6=.16,g6=36,_6=(()=>{let e=c6(4711),t=[],n=(n,r,i,a)=>{let o=e()*Math.PI,s=Array.from({length:7},(t,n)=>{let r=o+(n+.3*e())/7*Math.PI*2;return{nx:Math.cos(r),nz:Math.sin(r),distance:i*(.86+.22*e())}});t.push({x:n,z:r,height:a,edges:s,shade:e()})};for(let t=0;t<29;t++){for(let r=0;r<3;r++)n((r-1)*1.24+(t%2?.3:-.3)+.16*(e()-.5),(t+.2*(e()-.5))/29*g6,.6+.08*e(),.1+.15*e());t%2&&n((t%4==1?1:-1)*(3.1+3.4*e()),t/29*g6,.6+.5*e(),.15+.3*e())}return t})();function v6({x:e,z:t,height:n,edges:r},i,a){let o=i-e,s=m6(a-t,g6);if(o*o+s*s>2.6)return 0;let c=1/0;for(let{nx:e,nz:t,distance:n}of r)c=Math.min(c,n-e*o-t*s);return c<=0?0:n*Math.min(1,c/h6)}var y6=Array.from({length:g6},(e,t)=>_6.filter(({z:e})=>Math.abs(m6(e-t-.5,g6))<1.9)),b6=a(a({},d6),{},{period:g6,flat:!1,height(e,t){let n=0,r=Math.floor((t%g6+g6)%g6);for(let i of y6[Math.min(r,35)])n=Math.max(n,v6(i,e,t));return n},base:()=>.09,ridge:.16}),x6=[-17,-13,-9.5,-7,-5,-3.4,-2.2,-1.1,0,1.1,2.2,3.4,5,7,10,14,17],S6=48,C6=1.15,w6=-3.2,T6=e=>C6*Math.sin(e/S6*Math.PI*2),E6=(()=>{let e=c6(99),t=new Float32Array(x6.length*32);for(let n=0;n<32;n++)x6.forEach((r,i)=>{let a=Math.max(0,Math.abs(r)-2.2),o=Math.abs(r)>=17,s=r<0?.24*a**1.15:-.2*a**1.1;t[n*x6.length+i]=o?w6:T6(n/32*S6)+s+(e()-.5)*(.09+.24*Math.min(4,a))});return t})(),eb=(e,t)=>E6[(t%32+32)%32*x6.length+e],tb=a(a({},d6),{},{period:S6,flat:!1,height(e,t){let n=x6.length-2,r=0;for(;r<n&&e>x6[r+1];)r++;let i=Math.min(1,Math.max(0,(e-x6[r])/(x6[r+1]-x6[r]))),a=t/S6*32,o=Math.floor(a),s=a-o,[c,l,u,d]=[eb(r,o),eb(r+1,o),eb(r,o+1),eb(r+1,o+1)];return i+s<=1?c+(l-c)*i+(u-c)*s:d+(u-d)*(1-i)+(l-d)*(1-s)},base:T6,ridge:.05}),nb=Math.tan(20*Math.PI/180),rb=e=>Math.min(nb,Math.max(-nb,e));function ib(e,t,n,{front:r,back:i,side:a,give:o},s){if(s.y=s.across=s.along=0,e.flat)return s;let[c,l,u,d]=[0,0,0,0];for(let o=0;o<9;o++){let s=(Math.floor(o/3)-1)*a,f=[-i,0,r][o%3],p=ab[o]=e.height(t+s,n+f);f>0&&(c+=p/3),f<0&&(l+=p/3),s>0&&(u+=p/3),s<0&&(d+=p/3)}s.along=o*rb((c-l)/(r+i)),s.across=o*rb((u-d)/(2*a)),s.y=-1/0;for(let e=0;e<9;e++){let t=(Math.floor(e/3)-1)*a,n=[-i,0,r][e%3];s.y=Math.max(s.y,ab[e]-s.across*t-s.along*n)}return s}var ab=new Float64Array(9);function ob(e,t,[n,,r],i){let[a,o,s]=[.08,.08,.06];for(let i of e)i.bone===t&&(i.kind===`capsule`?[i.from,i.to]:[i.center]).forEach((e,t)=>{let[c,l]=i.kind===`capsule`?[i.radii[t],i.radii[t]]:[i.radii[0],i.radii[2]];a=Math.max(a,e[2]+l-r),o=Math.max(o,r-e[2]+l),s=Math.max(s,Math.abs(e[0]-n)+c)});return{front:Math.min(.5,a*.8),back:Math.min(.4,o*.8),side:Math.min(.32,s*.75),give:Math.min(1,.2/Math.max(.01,i))}}function sb(e,t){let n=t=>{let[n,r]=[1/0,-1/0];for(let i of e){if(!t.includes(i.part))continue;let e=i.kind===`capsule`?Math.max(...i.radii):i.radii[1];for(let t of i.kind===`capsule`?[i.from,i.to]:[i.center])n=Math.min(n,t[1]-e),r=Math.max(r,t[1]+e)}return[n,r]},[r,i]=n([`chest`,`belly`,`rump`]);if(t)return r+.68*(i-r);let[a]=n([`mouth`,`eyes`]);return Math.max(r+.15*(i-r),Math.min(r+.5*(i-r),Number.isFinite(a)?Math.max(a,r+.3*(i-r)):1/0))}function cb(e,t){let[n,r,i]=[-1/0,1/0,.2];for(let a of e){if(![`chest`,`belly`,`rump`].includes(a.part))continue;let[e,o]=a.kind===`capsule`?[Math.max(...a.radii),Math.max(...a.radii)]:[a.radii[1],a.radii[2]];for(let s of a.kind===`capsule`?[a.from,a.to]:[a.center]){let c=1-((s[1]-t)/e)**2;c<=0||(n=Math.max(n,s[2]+o*Math.sqrt(c)),r=Math.min(r,s[2]-o*Math.sqrt(c)),i=Math.max(i,Math.abs(s[0])+(a.kind===`capsule`?e:a.radii[0])*Math.sqrt(c)))}}return n<=r?{z:0,halfWidth:i,halfLength:.5}:{z:(n+r)/2,halfWidth:i,halfLength:(n-r)/2}}var lb=.8,ub=.25,db=.45,fb=.8,pb=22,mb=.25;function hb({target:e,distance:t,azimuth:n,polar:r}){return new U(Math.sin(r)*Math.sin(n),Math.cos(r),Math.sin(r)*Math.cos(n)).multiplyScalar(t).add(e)}function gb(e,t){let n=35*Math.PI/360,r=Math.min(n,Math.atan(Math.tan(n)*t));return e/Math.sin(r)}function _b(e){return a(a({},e),{},{distance:Math.min(pb,Math.max(fb,e.distance))})}var vb=class{constructor(e){this.progress=1,this.clearance=()=>1/0,this.floor=()=>0,this.from=this.to=_b(e)}get view(){if(this.progress>=1)return this.constrain(this.to);let e=e0(this.progress),t=(t,n)=>t+(n-t)*e;return this.constrain({target:this.from.target.clone().lerp(this.to.target,e),distance:t(this.from.distance,this.to.distance),azimuth:t(this.from.azimuth,this.to.azimuth),polar:t(this.from.polar,this.to.polar)})}setClearance(e){this.clearance=e}setFloor(e){this.floor=e}glideTo(e){let t=this.view,n=_b(e),r=Math.PI*2,i=t.azimuth-Math.round((t.azimuth-n.azimuth)/r)*r;this.from=a(a({},t),{},{azimuth:i}),this.to=n,this.progress=0}jumpTo(e){this.from=this.to=_b(e),this.progress=1}get goal(){return this.to}get gliding(){return this.progress<1}update(e){this.progress=Math.min(1,this.progress+e/lb)}orbit(e,t){let{distance:n}=this.progress>=1?this.to:this.view,r=this.view;this.jumpTo(a(a({},r),{},{distance:n,azimuth:r.azimuth+e,polar:r.polar+t}))}zoom(e){let t=this.view;this.jumpTo(a(a({},t),{},{distance:t.distance*e}))}constrain(e){let{distance:t}=e,n=t=>{let n=e.polar;for(let r=0;r<4;r++){let r=hb(a(a({},e),{},{distance:t,polar:n})),i=this.floor(r.x,r.z)+ub;if(r.y>=i)break;n=Math.min(n,Math.acos(Math.max(-1,Math.min(1,(i-e.target.y)/t))))}return Math.max(mb,n)},r=n(t);for(let i=0;i<120&&t<pb;i++){let i=hb(a(a({},e),{},{distance:t,polar:r}));if(this.clearance(i.x,i.y,i.z)>=db)break;t+=.1,r=n(t)}return{target:e.target,azimuth:e.azimuth,distance:t,polar:r}}},yb=[[`meadow`,`Wiese`],[`steppe`,`Steppe`],[`desert`,`Wüste`],[`stones`,`Auf Steinen`],[`mountains`,`Auf den Bergen`],[`water`,`Auf dem Wasser`],[`underwater`,`Unter Wasser`],[`city`,`Stadt`],[`stable`,`Stall`],[`apartment`,`Wohnung`],[`plain`,`Einfarbig`]],bb=[[`dawn`,`Morgendämmerung`],[`day`,`Tag`],[`dusk`,`Abenddämmerung`],[`night`,`Nacht`]],xb=[[`none`,`Keine`],[`few`,`Wenige`],[`many`,`Viele`]],Sb=[[`none`,`Trocken`],[`leaves`,`Blätter`],[`rain`,`Regen`],[`snow`,`Schnee`]],Cb=[[`auto`,`Je nach Zeit`],[`sun`,`Sonne`],[`moon`,`Mond`],[`mars`,`Mars`],[`mushroom`,`Atompilz`],[`none`,`Nichts`]],wb={backdrop:`meadow`,color:`#8fc7d8`,time:`day`,clouds:`few`,weather:`none`,body:`auto`},Tb=({backdrop:e})=>e!==`plain`&&e!==`underwater`,Eb=({backdrop:e})=>e===`stable`||e===`apartment`,e8=({body:e,time:t})=>e===`auto`?t===`night`?`moon`:`sun`:e;function t8(e){let t=typeof e==`object`&&e?e:{},n=(e,n)=>{var r,i;return(r=(i=e.find(([e])=>e===t[n]))==null?void 0:i[0])==null?wb[n]:r};return{backdrop:n(yb,`backdrop`),color:typeof t.color==`string`&&/^#[0-9a-f]{6}$/i.test(t.color)?t.color.toLowerCase():wb.color,time:n(bb,`time`),clouds:n(xb,`clouds`),weather:n(Sb,`weather`),body:n(Cb,`body`)}}var n8=`zoo.scenery`,r8={day:{sky:[0xe2f0f6,0xbfe0f1,9422570,6203100],tint:0xffffff,fill:[0xe6f1ff,9144931,1.7],sun:[0xfff1da,2.3],from:[5,9,6],glow:0},dawn:{sky:[0xffe6c4,0xf8cfc6,0xbfc9e6,8825304],tint:0xe6d6dc,fill:[0xf3e3ee,9075306,1.6],sun:[0xffdcb4,2.2],from:[7,6,4],glow:.35},dusk:{sky:[0xffb26b,0xee8a76,0x9a6aa0,4673676],tint:0xecc2b0,fill:[0xe9cfe0,8018512,1.45],sun:[0xffbd84,2.4],from:[7,5.5,5],glow:.75},night:{sky:[4215946,2833003,1713488,791603],tint:6583460,fill:[0xb4c6f2,3818080,1.25],sun:[0xcfdcff,1.7],from:[5,9,6],glow:1}},i8={day:[4169656,5223110,7655384,0xc4f3ee],dawn:[4886182,5939122,9420996,0xf0dccb],dusk:[4157326,5208728,9408422,0xf0b890],night:[1520218,1916265,2905216,6262716]},a8={water:1924988,underwater:3112856};function o8(e,t=!1){let n=r8[e.time],{backdrop:r}=e,i=t?1.12:1,o={tint:n6(n.tint),glow:n.glow,snow:0,fill:{sky:n6(n.fill[0]),ground:n6(n.fill[1]),intensity:n.fill[2]*(t?.88:1)},sun:{color:n6(n.sun[0]),intensity:n.sun[1]*i*(t?1.12:1),from:n.from}};if(r===`plain`){let t=n6(parseInt(e.color.slice(1),16));return a(a({},o),{},{sky:[t,t,t,t],below:t,fog:[500,501]})}if(r===`underwater`){let[t,r,i,s]=i8[e.time].map(n6);return a(a({},o),{},{sky:[t,r,i,s],below:a6(t,.8),fog:[9,34],glow:Math.max(.25,n.glow),tint:r6(o.tint,n6(9426656),.45),fill:a(a({},o.fill),{},{sky:r6(o.fill.sky,n6(0xa8ecf2),.5)}),sun:a(a({},o.sun),{},{color:r6(o.sun.color,n6(0xc8f6f4),.5),from:[2,11,4]})})}let s=Math.min(.75,(e.clouds===`many`?.3:0)+{none:0,leaves:0,rain:.5,snow:.35}[e.weather]),c=e=>{let t=o6(e)*.88;return r6(e,[t*.95,t,t*1.06],s)},[l,u,d,f]=n.sky.map(e=>c(n6(e))),p=Eb(e);return a(a({},o),{},{sky:[l,u,d,f],below:a8[r]===void 0?l:r6(n6(a8[r]),[0,0,0],.55*n.glow),fog:p?[40,120]:[18,84],tint:p?r6(o.tint,n6(0xfff0dc),.45+.25*n.glow):a6(o.tint,1-.12*s),snow:!p&&Tb(e)&&e.weather===`snow`&&r!==`water`?.8:0,fill:a(a({},o.fill),{},{sky:p?r6(o.fill.sky,n6(0xffecd4),.8*n.glow):o.fill.sky,intensity:o.fill.intensity*(p?1.12:1)}),sun:a(a({},o.sun),{},{intensity:o.sun.intensity*(1-.35*s),color:p?r6(o.sun.color,n6(0xffe8cc),.8*n.glow):r6(o.sun.color,[.9,.95,1],s*.5)})})}var s8={Still:0,Strip:1,Prop:2,Swimmer:3},c8=(1+Math.sqrt(5))/2,l8=[[-1,c8,0],[1,c8,0],[-1,-c8,0],[1,-c8,0],[0,-1,c8],[0,1,c8],[0,-1,-c8],[0,1,-c8],[c8,0,-1],[c8,0,1],[-c8,0,-1],[-c8,0,1]].map(([e,t,n])=>[e/1.902,t/1.902,n/1.902]),u8=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],d8=class{constructor(){this.data={position:[],normal:[],color:[],place:[],trait:[]},this.x=0,this.z=0,this.piece={kind:s8.Still,ground:0,sway:0,block:0,turn:0,size:1},this.cos=1,this.sin=0,this.glow=0}at(e,t,{kind:n=s8.Prop,ground:r=0,sway:i=0,block:a=0,turn:o=0,size:s=1}={}){return[this.x,this.z]=[e,t],this.piece={kind:n,ground:r,sway:i,block:a,turn:o,size:s},this.cos=Math.cos(o)*s,this.sin=Math.sin(o)*s,this}tri(e,t,n,r,i){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=Math.hypot(...s);if(c<1e-9)return;let l=i!==void 0&&s[0]*i[0]+s[1]*i[1]+s[2]*i[2]<0;s=[s[0]/c,s[1]/c,s[2]/c],l&&(s=[-s[0],-s[1],-s[2]]);let u=typeof r==`number`?n6(r):r,{size:d,ground:f,kind:p,sway:m,block:h}=this.piece;for(let r of l?[e,n,t]:[e,t,n])this.data.position.push(r[0]*this.cos+r[2]*this.sin,r[1]*d,r[2]*this.cos-r[0]*this.sin),this.data.normal.push((s[0]*this.cos+s[2]*this.sin)/d,s[1],(s[2]*this.cos-s[0]*this.sin)/d),this.data.color.push(...u),this.data.place.push(this.x,this.z,f,p),this.data.trait.push(m,this.glow,h*d)}quad(e,t,n,r,i,a){this.tri(e,t,n,i,a),this.tri(e,n,r,i,a)}box([e,t,n],[r,i,a],o,s=`-y`){let c=s.split(` `),l=(e,t,n,r,i,a)=>c.includes(e)||this.quad(t,n,r,i,o,a);l(`+x`,[r,t,n],[r,i,n],[r,i,a],[r,t,a],[1,0,0]),l(`-x`,[e,t,n],[e,i,n],[e,i,a],[e,t,a],[-1,0,0]),l(`+y`,[e,i,n],[r,i,n],[r,i,a],[e,i,a],[0,1,0]),l(`-y`,[e,t,n],[r,t,n],[r,t,a],[e,t,a],[0,-1,0]),l(`+z`,[e,t,a],[r,t,a],[r,i,a],[e,i,a],[0,0,1]),l(`-z`,[e,t,n],[r,t,n],[r,i,n],[e,i,n],[0,0,-1])}tube(e,t,n,r,i,a,o=!1){let s=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],c=Math.hypot(...s),[l,u,d]=s.map(e=>e/c),f=Math.abs(u)>.9?[1,0,0]:[d,0,-l],p=Math.hypot(...f),m=Math.abs(u)>.9?f8([1-l*l,-l*u,-l*d]):[f[0]/p,0,f[2]/p],h=[u*m[2]-d*m[1],d*m[0]-l*m[2],l*m[1]-u*m[0]],g=(e,t,n)=>{let r=n/i*Math.PI*2;return[0,1,2].map(n=>e[n]+t*(Math.cos(r)*m[n]+Math.sin(r)*h[n]))};for(let c=0;c<i;c++){let l=(c+.5)/i*Math.PI*2,u=[0,1,2].map(e=>Math.cos(l)*m[e]+Math.sin(l)*h[e]);n>0&&this.tri(g(e,n,c),g(e,n,c+1),g(t,r,c+1),a,u),r>0&&this.tri(g(e,n,c),g(t,r,c+1),g(t,r,c),a,u),o&&r>0&&this.tri(t,g(t,r,c),g(t,r,c+1),a,s)}}ball([e,t,n],[r,i,a],o){let s=l8.map(([o,s,c])=>[e+o*r,t+s*i,n+c*a]);for(let r=0;r<u8.length;r+=3){let[i,a,c]=[s[u8[r]],s[u8[r+1]],s[u8[r+2]]];this.tri(i,a,c,o,[(i[0]+a[0]+c[0])/3-e,(i[1]+a[1]+c[1])/3-t,(i[2]+a[2]+c[2])/3-n])}}blade(e,t,n,r){this.tri(e,t,n,r),this.tri(e,n,t,r)}build(){let{position:e,normal:t,color:n,place:r,trait:i}=this.data;return{position:Float32Array.from(e),normal:Float32Array.from(t),color:Float32Array.from(n),place:Float32Array.from(r),trait:Float32Array.from(i)}}};function f8([e,t,n]){let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]}var p8=.006,m8=.85+Math.PI+.13,h8=Math.PI/180,g8=class{constructor(){this.position=[],this.color=[],this.drift=[],this.discs=[],this.stops=[],this.drifting=0}vertex(e,t,n,r){let i=t*h8;this.position.push(Math.sin(e)*Math.cos(i)*80,Math.sin(i)*80,Math.cos(e)*Math.cos(i)*80),this.color.push(...n,r),this.drift.push(this.drifting)}dome(e,t){this.stops=e;for(let n=0;n<t;n++){let[r,i]=[n/t*Math.PI*2,(n+1)/t*Math.PI*2];for(let t=1;t<e.length;t++){let[[n,a],[o,s]]=[e[t-1],e[t]];for(let[e,t,c]of[[r,n,a],[i,n,a],[i,o,s],[r,n,a],[i,o,s],[r,o,s]])this.vertex(e,t,c,1)}}}disc(e,t,n,r,i,a,o=1,s=1,c=1){this.discs.push({azimuth:e,elevation:t,radius:n,top:r,bottom:i,middle:o,rim:s,squash:c,drifting:this.drifting>0});let l=1/Math.cos(t*h8),u=(n,a)=>{let[u,d]=[Math.sin(n)*a,Math.cos(n)*a*c];this.vertex(e-u*h8*l,t+d,r6(i,r,.5+.5*Math.cos(n)*(a>0)),a>0?s:o)};for(let e=0;e<a;e++)u(0,0),u(e/a*Math.PI*2,n),u((e+1)/a*Math.PI*2,n)}};function _8(e,t){let n=new g8,[r,i,a,o]=t.sky,s=t.below;if(!Tb(e)){if(n.dome([[-90,s],[-25,s],[0,r],[12,i],[30,a],[90,o]],24),e.backdrop===`underwater`){n.disc(m8-.1,17,26,o,o,28,.75,0,.7);for(let e=0;e<5;e++)y8(n,m8-.42+e*.15,o)}return v8(n)}n.dome([[-90,s],[-8,s],[-3,r],[0,r],[5,i],[14,a],[45,o],[90,o]],24);let c=c6(77);if(e.time===`night`){let t={none:110,few:90,many:20}[e.clouds];for(let e=0;e<t;e++)n.disc(c()*Math.PI*2,2+62*c()**1.5,.1+.13*c(),[1,1,.9],[1,1,.9],4,1,.7)}return b8(n,e,t),x8(n,e,t,c),v8(n)}var v8=({position:e,color:t,drift:n,stops:r,discs:i})=>({position:Float32Array.from(e),color:Float32Array.from(t),drift:Float32Array.from(n),stops:r,discs:i});function y8(e,t,n){for(let[r,i,a]of[[t,30,.4],[t+.05,30,.4],[t-.12,-4,0],[t+.05,30,.4],[t-.02,-4,0],[t-.12,-4,0]])e.vertex(r,i,n,a)}function b8(e,t,{sky:[,,n]}){let r=e8(t),i=t.time===`dusk`||t.time===`dawn`,a=m8,o=t.weather===`rain`||t.weather===`snow`?.55:1;if(r===`sun`){let[n,r]=i?[4.4,2.9]:t.time===`night`?[2.6,2.7]:[7,2],s=n6({day:0xfffbe0,dawn:0xfff0b8,dusk:0xffd070,night:0xff9a50}[t.time]),c=n6({day:0xfff3b0,dawn:0xffd38a,dusk:0xff9a50,night:0xe0582c}[t.time]);e.disc(a,n,r*5,c,c,28,.6*o,0),e.disc(a,n,r*1.9,c,c,28,.9*o,0),e.disc(a,n,r,s,r6(s,c,.5),28,o,o)}else if(r===`moon`){let r=n6(0xf7f3e2),i=t.time===`day`?.75:1;e.disc(a,7,7.5,r,r,24,.3*o,0),e.disc(a,7,2.1,r6(n,r,i),r6(n,a6(r,.82),i),28,o,o);for(let[t,r,s]of[[-.8,.5,.45],[.5,.95,.3],[.65,-.4,.55],[-.35,-.95,.35]]){let c=r6(n,n6(0xcfcab6),i);e.disc(a-t*h8,7+r,s,a6(c,.86),c,12,o,o)}}else if(r===`mars`){let[t,n]=[n6(0xe88a55),n6(0xa8482c)];e.disc(a,7.4,7.5,t,t,24,.28*o,0),e.disc(a,7.4,2.7,t,n,30,o,o);for(let[t,r,i,s]of[[-.9,.35,.95,.42],[.95,-.5,1,.35],[-.3,-1.4,.8,.3]])e.disc(a-t*h8,7.4+r,i,n,n,12,.7*o,.7*o,s);e.disc(a,9.72,.85,n6(0xfff4ec),n6(0xfff4ec),12,o,o,.33)}else r===`mushroom`&&function(e,t,n){let[r,i,a,o]=[0xfff0a0,0xf6a04a,0xb0604a,9067096].map(n6),s=(r,i,a,o,s,c=.85)=>e.disc(t-r*.85*h8,i*.78,a*.83,o,s,12,n,n,c);e.disc(t,5,15,i,i,24,.55*n,0);for(let e of[-4.4,-2.7,2.7,4.4])s(e,.6,1.5,i,a,.6);s(0,.7,2.6,i,a,.55);for(let e=1.2;e<7;e+=.8)s(.18*Math.sin(e*4),e,1.25-.05*e,i,a,.9);for(let e of[-1.5,1.5])s(e,4.3,.75,i,a,.5);s(0,4.2,1.6,r,i,.35);for(let[e,t,n]of[[-3.4,7.2,1.5],[3.4,7.2,1.5],[-1.7,6.9,1.6],[1.7,6.9,1.6]])s(e,t,n,a,o);for(let[e,t,n]of[[-2.5,8.5,1.9],[2.5,8.5,1.9],[0,8.2,2.4]])s(e,t,n,i,a);for(let[e,t,n]of[[-1.2,9.6,1.6],[1.3,9.7,1.5]])s(e,t,n,r,i)}(e,a,o)}function x8(e,t,{sky:[n]},r){if(t.clouds===`none`)return;let i=t.clouds===`many`,a=t.weather===`rain`?.6:t.weather===`snow`?.82:i?.93:1,o=n6({day:0xffffff,dawn:0xfff0e6,dusk:0xffc9a6,night:6978734}[t.time]),s=n6({day:0xc3d4e4,dawn:0xe0b4b8,dusk:0xa0708e,night:3490682}[t.time]),[c,l]=[r6(n,a6(o,a),.94),r6(n,a6(s,a),.9)];e.drifting=1;let u=i?19:6;for(let t=0;t<u;t++){let n=m8-.24+t/u*Math.PI*2+.2*(r()-.5),a=i?4+11*(t*.618%1):6+9*(t*.618%1),o=(i?1.5:1.15)*(.8+.5*r());for(let[t,i,s]of[[-3.2,0,1.3],[3.1,0,1.4],[-1.5,.9,1.7],[1.4,.7,1.8],[0,.1,2.2]])e.disc(n-t*o*h8,a+i*o,s*o*(.9+.25*r()),c,l,9,1,1,.62)}}var S8=class extends d8{constructor(e,t,n=48){super(),this.next=e,this.high=t,this.period=n}scatter(e,t,n,r){let i=this.high?Math.round(e*1.8):e;for(let e=0;e<i;e++)r((e%2?1:-1)*(t+(n-t)*this.next()**.8),((e+.7*this.next())/i-.5)*this.period,e)}floor(e,t=0){this.at(0,0,{kind:s8.Still});for(let[n,r,i]of e)this.quad([n,t,-70],[r,t,-70],[r,t,70],[n,t,70],i,[0,1,0])}ring(e,t,n,r,i,a=i,o=-1.5){this.at(0,0,{kind:s8.Still});let s=Array.from({length:t},(e,i)=>{let a=Math.abs(((i/t*Math.PI*2-m8)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI),o=Math.min(1,Math.max(0,1.1-a));return(n+(r-n)*this.next())*(1-.75*o)}),c=(n,r)=>[Math.sin(n/t*Math.PI*2)*e,r,Math.cos(n/t*Math.PI*2)*e];for(let e=0;e<t;e++){let[n,l]=[s[e],s[(e+1)%t]],u=c(e+.5,0).map(e=>-e),d=e=>a===i?e:Math.min(e,o+(r-o)*.62);this.quad(c(e,o),c(e+1,o),c(e+1,d(l)),c(e,d(n)),i,u),(d(n)<n||d(l)<l)&&this.quad(c(e,d(n)),c(e+1,d(l)),c(e+1,l),c(e,n),a,u)}}tuft(e,t,n,r={},i=3,o=.3){this.at(e,t,a({sway:.1,turn:this.next()*6,size:.7+.7*this.next()},r));for(let e=0;e<i;e++){let t=e/i*Math.PI*2,[r,a]=[Math.cos(t),Math.sin(t)];this.blade([-a*.05,0,r*.05],[a*.05,0,-r*.05],[r*.14,o*(1-e%2*.2),a*.14],n)}}flower(e,t,n,r=0){this.at(e,t,{sway:.12,ground:r,turn:this.next()*6,size:.8+.5*this.next()}),this.blade([-.02,0,0],[.02,0,0],[0,.3,0],6262597);for(let e=0;e<3;e++){let t=e/3*Math.PI*2;this.tri([0,.3,0],[Math.cos(t)*.11,.35,Math.sin(t)*.11],[Math.cos(t+1.5)*.11,.35,Math.sin(t+1.5)*.11],n,[0,1,0])}}tree(e,t,n,r,i=0){this.at(e,t,{sway:.025,block:1.3,size:n,ground:i,turn:this.next()*6}),this.tube([0,0,0],[0,1.6,0],.24,.17,5,8018492),this.ball([0,2.6,0],[1.2,1.2,1.2],r),this.ball([.75,2.1,.3],[.8,.75,.8],r),this.high&&this.ball([-.7,2.2,-.35],[.75,.7,.75],r)}pine(e,t,n,r=0,i=4156236){this.at(e,t,{sway:.02,block:1,size:n,ground:r}),this.tube([0,0,0],[0,.7,0],.16,.14,4,7031860),this.tube([0,.6,0],[0,2,0],1,.3,6,i),this.tube([0,1.6,0],[0,3.2,0],.72,0,6,i)}rock(e,t,n,r,i=0){this.at(e,t,{size:n,ground:i,block:n>.7?.9:0,turn:this.next()*6}),this.ball([0,.22,0],[.8,.55,.6],r)}};function C8(e,{x:t,z:n,height:r,edges:i,shade:a}){e.at(t,n);let o=(e,t,n)=>{let r=i[e%i.length],a=i[(e+1)%i.length],o=r.nx*a.nz-r.nz*a.nx,[s,c]=[r.distance-t,a.distance-t];return[(s*a.nz-c*r.nz)/o,n,(r.nx*c-a.nx*s)/o]},s=r6(n6(0xa9aaa2),n6(0xc7bfae),a);for(let t=0;t<i.length;t++){let n=i[(t+1)%i.length];e.quad(o(t,0,0),o(t+1,0,0),o(t+1,h6,r),o(t,h6,r),a6(s,.72),[n.nx,.5,n.nz]),t>0&&t<i.length-1&&e.tri(o(0,h6,r),o(t,h6,r),o(t+1,h6,r),s,[0,1,0])}}function w8(e,t,n,r,i){let a=e.period/2-r/2,o=Math.round(e.period/r),[s,c,l]=i.window;for(let a of[-1,1]){let u=[-a,0,0];for(let d=0;d<o;d++){e.at(a*t,(d+.5)*r,{kind:s8.Strip});let o=(t,n,r,i,a,o=0)=>e.quad([o,r,t],[o,r,n],[o,i,n],[o,i,t],a,u),[f,p]=[r/2,l/2];o(-f,f,0,s*.75,i.low),o(-f,f,s*.75,s,i.wall),o(-f,f,c,n,i.wall),o(-f,-p,s,c,i.wall),o(p,f,s,c,i.wall);let m=-a*.06;o(-p-.14,p+.14,s-.14,s,i.frame,m),o(-p-.14,p+.14,c,c+.14,i.frame,m);for(let e of[-p-.14,-.05,p])o(e,e+(e===-.05?.1:.14),s,c,i.frame,m);o(-p,p,(s+c)/2-.05,(s+c)/2+.05,i.frame,m)}}e.at(0,0,{kind:s8.Still});for(let r of[-1,1])e.quad([-t,0,r*a],[t,0,r*a],[t,s*.75,r*a],[-t,s*.75,r*a],i.low,[0,0,-r]),e.quad([-t,s*.75,r*a],[t,s*.75,r*a],[t,n,r*a],[-t,n,r*a],i.wall,[0,0,-r]);e.quad([-t,n,-a],[t,n,-a],[t,n,a],[-t,n,a],i.ceiling,[0,-1,0])}var T8={meadow:{draw:function(e){e.floor([[-70,70,0x9fbf6c]]),e.ring(44,30,2.4,6,8826218),e.ring(56,24,5,10,8364937),e.scatter(130,1.2,11,(t,n,r)=>e.tuft(t,n,r%3?8364111:9416280)),e.scatter(80,1.5,9,(t,n,r)=>e.flower(t,n,[0xffffff,0xf4c63d,0xe8707e,9404374][r%4])),e.scatter(9,9,18,(t,n,r)=>e.tree(t,n,1+.5*e.next(),[7313996,8366672,6261840][r%3])),e.scatter(8,5,10,(t,n)=>{e.at(t,n,{sway:.03,size:.8+.5*e.next(),block:.8}),e.ball([0,.4,0],[.8,.6,.7],7115848)})},terrain:d6},steppe:{draw:function(e){e.floor([[-70,70,0xcdb471]]),e.ring(50,18,1.5,7.5,0xb98f62),e.ring(43,26,.6,2,0xc3a263),e.scatter(120,1.2,12,(t,n,r)=>e.tuft(t,n,r%3?0xb3924a:0xdcc684,{sway:.16},3,.5)),e.scatter(9,9,18,(t,n)=>{e.at(t,n,{sway:.015,block:2,size:1+.35*e.next(),turn:e.next()*6}),e.tube([0,0,0],[.25,2,0],.19,.12,5,8085315),e.tube([.15,1.4,0],[-1,2.7,.2],.1,.06,4,8085315),e.tube([.25,2,0],[1,2.8,-.2],.1,.06,4,8085315),e.ball([.9,3,-.1],[1.5,.35,1.3],9083466),e.ball([-1,2.9,.2],[1.3,.32,1.1],8228678)}),e.scatter(6,5,10,(t,n)=>{e.at(t,n,{block:.7,size:.8+.5*e.next()}),e.tube([0,0,0],[.1,1.7,0],.55,.12,6,0xa5714a,!0),e.tube([.35,0,.2],[.5,1,.25],.35,.08,5,0xa5714a,!0)}),e.scatter(12,2.5,9,(t,n)=>e.rock(t,n,.3+.4*e.next(),0xb39a78))},terrain:d6},desert:{draw:function(e){e.floor([[-70,70,0xe8cd92]]),e.ring(38,16,1,4.2,0xe0be7c),e.ring(54,14,3,9.5,0xd9b072),e.at(-15,-52,{kind:s8.Still,turn:.5}),e.tube([0,-1,0],[0,11,0],12,0,4,0xdcb873),e.at(-52,-7,{kind:s8.Still,turn:.2}),e.tube([0,-1,0],[0,7.5,0],8,0,4,0xd6b06a),e.scatter(15,4.5,15,(t,n)=>{e.at(t,n,{block:.9,size:.8+.5*e.next(),turn:e.next()*6,sway:.006});let r=6262872;e.tube([0,0,0],[0,2.3,0],.27,.22,6,r),e.tube([0,2.3,0],[0,2.5,0],.22,.05,6,r,!0);for(let[t,n]of[[1,.9],[-1,1.25]])e.tube([.2*t,n,0],[.68*t,n+.08,0],.13,.14,5,r),e.tube([.66*t,n,0],[.66*t,n+.75,0],.15,.09,5,r,!0)}),e.scatter(22,1.6,10,(t,n)=>e.rock(t,n,.16+.4*e.next(),0xc79a63)),e.scatter(70,.2,11,(t,n)=>{e.at(t,n,{turn:.25*(e.next()-.5),size:.7+.8*e.next()}),e.quad([-.8,.012,0],[0,.012,-.06],[.8,.012,.03],[0,.012,.05],0xd8b877,[0,1,0])}),e.scatter(4,3.2,6,(t,n)=>{e.at(t,n,{turn:e.next()*6}),e.tube([-.4,.07,0],[.4,.07,0],.05,.05,4,0xf3ead6);for(let[t,n]of[[-.45,.06],[-.45,-.06],[.45,.06],[.45,-.06]])e.ball([t,.07,n],[.08,.07,.08],0xf3ead6)})},terrain:d6},stones:{draw:function(e){e.floor([[-70,70,8227427]]),e.ring(42,24,1.5,5,8033384),e.ring(55,18,4,11,9083540);for(let t of _6)C8(e,t);e.scatter(34,2.8,11,(t,n)=>e.rock(t,n,.25+.6*e.next(),9934991)),e.scatter(40,2.6,10,(t,n)=>e.tuft(t,n,7178828)),e.scatter(6,9,17,(t,n)=>e.pine(t,n,1.1+.6*e.next()))},terrain:b6},mountains:{draw:function(e){e.floor([[-70,70,9149048]],w6);let t=c6(5);for(let n=0;n<32;n++){let r=e.period/32;for(let i=0;i+1<x6.length;i++){e.at(0,n*r,{kind:s8.Strip});let[a,o]=[x6[i],x6[i+1]],[s,c,l,u]=[eb(i,n),eb(i+1,n),eb(i,n+1),eb(i+1,n+1)],d=Math.abs(a+o)<3?r6(n6(0xb7a688),n6(0xa99a80),t()):r6(n6(9412719),n6(0x9b9a88),t());e.tri([a,s,0],[o,c,0],[a,l,r],d,[0,1,0]),e.tri([o,u,r],[o,c,0],[a,l,r],a6(d,.95),[0,1,0])}}e.ring(40,22,4,9,8359818,8359818,-5),e.ring(56,26,8,19,8360872,0xffffff,-5);let n=(e,t)=>tb.height(e,t);e.scatter(26,2.6,11,(t,r)=>e.rock(t,r,.25+.75*e.next(),0x9a978e,n(t,r))),e.scatter(13,6,13,(t,r)=>e.pine(t,r,.9+.6*e.next(),n(t,r)-.1)),e.scatter(36,1.8,8,(t,r)=>e.tuft(t,r,8362581,{ground:n(t,r)-.02})),e.scatter(18,1.7,6,(t,r,i)=>e.flower(t,r,i%2?0xffffff:9078496,n(t,r)-.02))},terrain:tb},water:{draw:function(e){e.ring(57,20,-1,4.5,7183494);for(let[t,n,r]of[[-34,-22,1.25],[-19,-36,1],[30,-30,1.1],[-38,14,1]]){e.at(t,n,{kind:s8.Still,size:r}),e.ball([0,-.6,0],[6.5,1.8,5],0xecd79c),e.ball([-.6,.2,0],[4,1.7,3],8826204);for(let[t,n]of[[-1,-.9],[1.5,1]]){e.tube([t,1.2,0],[t+n,5,0],.2,.13,4,9071176);for(let r=0;r<6;r++){let i=r/6*Math.PI*2;e.blade([t+n,5.1,0],[t+n+Math.cos(i)*1.1-Math.sin(i)*.4,5.4,Math.sin(i)*1.1+Math.cos(i)*.4],[t+n+Math.cos(i)*2,4.3,Math.sin(i)*2],5214026)}}}e.scatter(4,11,17,(t,n,r)=>{e.at(t,n,{block:2,turn:.4*(r-1.5)}),e.quad([-.7,-.2,-1.3],[-.7,-.2,1.3],[-.9,.7,1.7],[-.9,.7,-1.7],0xd95f43,[-1,0,0]),e.quad([.7,-.2,-1.3],[.7,-.2,1.3],[.9,.7,1.7],[.9,.7,-1.7],0xd95f43,[1,0,0]),e.quad([-.7,-.2,1.3],[.7,-.2,1.3],[.9,.7,1.7],[-.9,.7,1.7],0xc4523a,[0,0,1]),e.quad([-.7,-.2,-1.3],[.7,-.2,-1.3],[.9,.7,-1.7],[-.9,.7,-1.7],0xc4523a,[0,0,-1]),e.quad([-.9,.6,-1.7],[.9,.6,-1.7],[.9,.6,1.7],[-.9,.6,1.7],0xb98a5c,[0,1,0]),e.tube([0,.5,.2],[0,4.4,.2],.06,.04,4,8018492),e.blade([0,4.3,.1],[0,1,.1],[0,1,-1.8],0xfff8ea),e.blade([0,3.8,.3],[0,1,.3],[0,1,1.5],r%2?0xf4c63d:0x9fd0e6)}),e.scatter(7,4.2,8,(t,n,r)=>{e.at(t,n,{block:.4});let i=r%2?0xe2503c:0xf4c63d;e.tube([0,-.2,0],[0,.45,0],.42,.32,7,i),e.tube([0,.45,0],[0,1.15,0],.32,.07,7,0xffffff,!0),e.glow=1,e.ball([0,1.22,0],[.11,.11,.11],0xffe9a0),e.glow=0}),e.scatter(10,6,15,(t,n)=>{e.at(t,n,{turn:e.next()*6}),e.ball([0,.1,0],[.17,.13,.3],0xffffff),e.ball([0,.33,.24],[.09,.1,.1],0xffffff),e.tube([0,.32,.31],[0,.3,.46],.035,0,3,0xf0a030)})},terrain:p6},underwater:{draw:function(e){e.floor([[-70,70,0xd9cc98]]),e.ring(27,22,1,5,6262678),e.scatter(26,2.6,13,(t,n,r)=>{e.at(t,n,{sway:.13,block:.4,turn:e.next()*6,size:.8+.7*e.next()});let i=r%3?5020252:8367690;for(let[t,n]of[[0,3],[.3,2.2],[-.28,1.7]])e.blade([t-.1,0,0],[t+.1,0,.03],[t+.13,n*.55,.12],i),e.blade([t-.12,n*.5,.02],[t+.13,n*.55,.12],[t,n,0],i),e.blade([t-.1,0,0],[t+.13,n*.55,.12],[t-.12,n*.5,.02],i)}),e.scatter(15,2.7,11,(t,n,r)=>{e.at(t,n,{size:.7+.8*e.next(),turn:e.next()*6,block:.6});let i=[0xf0785f,0xe58ab8,0xf2b04a,0xb983d6][r%4];if(r%2)e.ball([0,.25,0],[.55,.42,.55],i);else{e.tube([0,0,0],[0,.6,0],.13,.11,5,i);for(let[t,n]of[[.5,.1],[-.4,.3],[0,-.45]])e.tube([0,.45,0],[t,1.15,n],.1,.07,4,i,!0)}}),e.scatter(20,1.8,12,(t,n)=>e.rock(t,n,.25+.6*e.next(),9214612)),e.scatter(7,1.7,5,(t,n,r)=>{e.at(t,n,{turn:e.next()*6,size:.9});for(let t=0;t<5;t++){let n=t/5*Math.PI*2,i=(e,t,n)=>[Math.cos(e)*t,n,Math.sin(e)*t];e.tri([0,.08,0],i(n-.5,.12,.02),i(n,.32,.02),r%2?0xf08a4a:0xe0566a,[0,1,0]),e.tri([0,.08,0],i(n+.5,.12,.02),i(n,.32,.02),r%2?0xf08a4a:0xe0566a,[0,1,0])}}),e.scatter(20,3.6,13,(t,n,r)=>{e.at(t,n,{kind:s8.Swimmer,block:.5,ground:.7+3.4*e.next(),size:.7+.6*e.next(),sway:.05});let i=[0xffa63d,5222630,0xf6e05a,0xf47c9a][r%4];e.ball([0,0,0],[.1,.2,.34],i),e.blade([0,0,-.28],[0,.2,-.56],[0,-.2,-.56],i),e.blade([0,.15,.1],[0,.32,-.12],[0,.12,-.2],0xffffff)})},terrain:f6},city:{draw:function(e){let[t,n,r]=[9409690,0xc9c6bd,0x9db080];e.floor([[-70,-6.4,r],[-6.4,-3.6,n],[-3.6,3.6,t],[3.6,6.4,n],[6.4,70,r]]);for(let t=0;t<16;t++)e.at(0,(t/16-.5)*e.period,{kind:s8.Strip}),e.quad([-.09,.012,-.8],[.09,.012,-.8],[.09,.012,.8],[-.09,.012,.8],0xf4f2ea,[0,1,0]);for(let t=0;t<34;t++){let n=t/34*Math.PI*2;e.at(Math.sin(n)*50,Math.cos(n)*50,{kind:s8.Still,turn:n});let[r,i]=[3+3*e.next(),5+11*e.next()**2],a=[0x9fb0bf,0xb3b8c4,0xa7b9bd][t%3];e.quad([-r,-1,0],[r,-1,0],[r,i,0],[-r,i,0],a,[0,0,-1]),e.glow=1;for(let t=0;t<3;t++){let[t,n]=[(e.next()-.5)*r*1.5,1.5+(i-2.5)*e.next()];e.quad([t-.3,n,-.1],[t+.3,n,-.1],[t+.3,n+.8,-.1],[t-.3,n+.8,-.1],0xdfe6e6,[0,0,-1])}e.glow=0}for(let t=0;t<12;t++){let n=t%2?1:-1,r=((Math.floor(t/2)+(n>0?.5:.1))/6-.5)*e.period;e.at(n*10.2,r,{block:3.6,turn:n>0?Math.PI:0});let i=4.6+1.5*Math.floor(3*e.next()),a=[0xe9b48a,0xe6d3a0,0xa9c7c2,0xd99a8c,0xb9bfdc,0xd8e0c0][t%6];e.box([-2.4,0,-3.1],[2.4,i,3.1],a,`-y +y`),e.quad([2.7,i-.05,-3.3],[2.7,i-.05,3.3],[0,i+1.7,3.3],[0,i+1.7,-3.3],0xa85842,[1,1,0]),e.quad([-2.7,i-.05,-3.3],[-2.7,i-.05,3.3],[0,i+1.7,3.3],[0,i+1.7,-3.3],0xa85842,[-1,1,0]),e.tri([2.4,i,3.1],[-2.4,i,3.1],[0,i+1.6,3.1],a,[0,0,1]),e.tri([2.4,i,-3.1],[-2.4,i,-3.1],[0,i+1.6,-3.1],a,[0,0,-1]),e.quad([2.42,0,-.5],[2.42,0,.5],[2.42,1.9,.5],[2.42,1.9,-.5],7031352,[1,0,0]);for(let t=0;t*1.5+2<i;t++)for(let n of[-2.2,0,2.2]){let r=.9+t*1.5;(t!==0||n!==0)&&(e.glow=e.next()<.7?1:.1,e.quad([2.42,r,n-.45],[2.42,r,n+.45],[2.42,r+.95,n+.45],[2.42,r+.95,n-.45],0xcfe4ea,[1,0,0]),e.glow=0)}}e.scatter(8,4.3,4.3,(t,n)=>{e.at(t,n,{block:.3,turn:t>0?Math.PI:0}),e.tube([0,0,0],[0,3.8,0],.09,.06,5,5003872),e.box([-.05,3.7,-.06],[.9,3.8,.06],5003872),e.glow=1,e.ball([.85,3.6,0],[.24,.17,.2],0xfff2c4),e.glow=0}),e.scatter(5,5.6,5.8,(t,n)=>e.tree(t,n+2,.75,8234071)),e.scatter(6,3.1,3.2,(t,n,r)=>{e.at(t,n+3,{block:.9,turn:t>0?0:Math.PI});let i=[0xd9503f,4163512,0xf2c14a,6989162][r%4];e.box([-.55,.2,-1.2],[.55,.68,1.2],i),e.box([-.48,.68,-.75],[.48,1.12,.5],0xcfe0e6,`-y +y`),e.box([-.48,1.12,-.75],[.48,1.17,.5],i);for(let t of[-.75,.75])for(let n of[-.56,.56])e.tube([n*.8,.22,t],[n*1.04,.22,t],.22,.22,7,3093560,!0)})},terrain:d6},stable:{draw:function(e){let[t,n]=[8.5,6.4];e.floor([[-70,-t,0x9fbf6c],[-t,t,0xd3b06c],[t,70,0x9fbf6c]]),w8(e,t,n,5,{wall:0xa9764a,low:9067835,frame:7030060,ceiling:8214072,window:[2,4,1.9]});for(let r=0;r<6;r++){let i=r*5;e.at(0,i,{kind:s8.Strip}),e.box([-t,n-.5,-.17],[t,n,.17],7030060,`+y -x +x`);for(let r of[-1,1]){e.at(r*(t-.2),i,{block:.6}),e.box([-.18,0,-.2],[.18,n,.2],7030060,`-y +y`),e.at(r*(t-1.7),i,{block:1.7});for(let t of[.35,.95,1.55])e.box([-1.5,t,-.06],[1.5,t+.3,.06],9659967,``);e.box([-1.62,0,-.1],[-1.42,2,.1],7030060)}r%2||(e.at((r%4?1:-1)*3.6,i+1,{block:.4}),e.tube([0,n-.5,0],[0,4.6,0],.02,.02,3,4863270),e.glow=1,e.ball([0,4.45,0],[.2,.26,.2],0xffe2a0),e.glow=0)}e.scatter(9,5.6,7.2,(t,n,r)=>{e.at(t,n,{block:.9,turn:e.next()}),r%3==2?(e.tube([0,0,0],[0,.62,0],.32,.4,7,8362662),e.tube([0,.5,0],[0,.52,0],.36,.36,7,7321302,!0)):(e.box([-.75,0,-.45],[.75,.75,.45],0xe3bf5c),e.box([-.5,0,-.46],[-.42,.76,.46],0xa57c38),e.box([.42,0,-.46],[.5,.76,.46],0xa57c38),r%2&&e.box([-.6,.75,-.4],[.7,1.4,.42],0xdcb550))}),e.scatter(80,.2,7,(t,n)=>{e.at(t,n,{turn:e.next()*6,size:.7+.6*e.next()}),e.quad([-.25,.015,-.015],[.25,.015,-.015],[.25,.04,.02],[-.25,.015,.02],0xf0d389,[0,1,0])})},terrain:d6,period:30,walls:8.5},apartment:{draw:function(e){let[t,n]=[8.5,6.6];e.floor([[-70,-t,0x9fbf6c],[-t,t,0xc69a6b],[t,70,0x9fbf6c]]),w8(e,t,n,5,{wall:0xf1dfc2,low:0xcfe0d2,frame:0xffffff,ceiling:0xfaf6ec,window:[2,4.6,2.4]});for(let t=0;t<30;t++){e.at(0,t,{kind:s8.Strip});let n=t%2?.5:-.4;for(let t of[-6.6,-5,-3.6,3.6,5,6.6])e.quad([t+n,.01,0],[t+n+.03,.01,0],[t+n+.03,.01,1],[t+n,.01,1],0xa87c50,[0,1,0]);e.quad([-2.3,.014,0],[2.3,.014,0],[2.3,.014,1],[-2.3,.014,1],[6262682,7314854,6262682,0xe4d5b0,0xd08a62,0xe4d5b0][t%6],[0,1,0])}for(let n=0;n<12;n++){let r=n%2?1:-1;e.at(r*(t-.75),Math.floor(n/2)*5+(n%2?0:.02),{block:1.3,turn:r>0?Math.PI:0});let i=(Math.floor(n/2)+n%2*2)%4;if(i===0){let t=r>0?0xd9705a:6260400;e.box([-.7,.15,-1.5],[.7,.72,1.5],t),e.box([-.7,.72,-1.5],[-.28,1.6,1.5],t);for(let n of[-1.7,1.45])e.box([-.7,.1,n],[.7,1.05,n+.27],t);e.box([-.25,.75,-.9],[.05,1.25,-.35],0xf4d27a,``)}else if(i===1){e.box([-.6,0,-1.1],[-.1,4,1.1],0x9a6f49);for(let t=0;t<4;t++){let n=.3+t*.95;for(let r=0;r<4;r++)e.box([-.1,n,-.95+r*.48],[.06,n+.45+.15*e.next(),-.62+r*.48],[0xd9503f,4163512,0xf2c14a,6989162,9404374][(r+t)%5],`-y -x`)}}else if(i===2){e.tube([0,0,0],[0,.75,0],.32,.45,7,0xd07a4f);for(let t=0;t<7;t++){let n=t/7*Math.PI*2,[r,i]=[Math.cos(n),Math.sin(n)];e.blade([-i*.2+r*.35,1.9,r*.2+i*.35],[r*.8,2.7-t%2*.3,i*.8],[i*.2+r*.35,1.9,-r*.2+i*.35],6068826),e.blade([-i*.2+r*.35,1.9,r*.2+i*.35],[i*.2+r*.35,1.9,-r*.2+i*.35],[0,.7,0],5212752)}}else e.tube([0,0,0],[0,.08,0],.4,.36,8,5196357,!0),e.tube([0,0,0],[0,2.8,0],.05,.05,4,5196357),e.glow=.9,e.tube([0,2.6,0],[0,3.35,0],.62,.36,8,0xffe6ac,!0),e.glow=0}for(let t of[-1,1]){e.at(0,0,{kind:s8.Still});let n=t*(e.period/2-2.5-.06);e.quad([-1.9,2.3,n],[1.9,2.3,n],[1.9,4.9,n],[-1.9,4.9,n],9067835,[0,0,-t]),e.quad([-1.7,2.5,n-t*.02],[1.7,2.5,n-t*.02],[1.7,4.7,n-t*.02],[-1.7,4.7,n-t*.02],t>0?0xf4c98a:0x9fd0e6,[0,0,-t]),e.tri([-1.7,2.5,n-t*.04],[1.7,2.5,n-t*.04],[.4,3.9,n-t*.04],7314034,[0,0,-t])}},terrain:d6,period:30,walls:8.5}};function E8(e,t){if(e===`plain`)return{terrain:u6,mesh:null,period:u6.period,walls:0};let{draw:n,terrain:r,period:i=r.period,walls:a=0}=T8[e],o=new S8(c6(e.length*7919+e.charCodeAt(1)),t,i);return n(o),{terrain:r,mesh:o.build(),period:i,walls:a}}var ex={rain:270,snow:260,leaves:70,bubbles:60},tx={rain:[0xa9c4dc],snow:[0xffffff],leaves:[0xe8a23a,0xd9673a,0xc2442f,0xa8b04a,0xf0c74f],bubbles:[0xffffff]};function nx({backdrop:e,weather:t}){return e===`plain`?null:e===`underwater`?`bubbles`:t===`none`?null:t}var rx=.55;function ix(e,t,n,[r,i]){let a=r*r+i*i;if(n===0||a<.01)return 1;let o=(e*r+t*i)/a;if(o<.12)return 1;let s=Math.hypot(e-r*o,t-i*o);return ax(n+1,n+2.4,s)}var ax=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function ox({position:e,place:t,trait:n},r,i){let[a,o,s]=[e[r*3],e[r*3+1],e[r*3+2]],[c,l,u,d]=t.subarray(r*4,r*4+4),[f,,p]=n.subarray(r*3,r*3+3),m=l;if(d>s8.Still&&(m=m6(l-i.travel+(d===s8.Swimmer?i.time*rx:0),i.period)),d>=s8.Prop){let e=Math.min(1,(i.period/2-Math.abs(m))/3)*ix(c,m,p,i.eye);a=a*e+Math.sin(i.time*1.4+c+l)*f*o*e,o*=e,s=s*e+Math.cos(i.time*1.1+c*2)*f*.6*o,o+=i.swell*Math.sin(i.time*1.2+c*.7+l)}return[c+a,o+u+i.lift,m+s]}var sx=`
attribute vec4 place;
attribute vec3 trait;
uniform float travel, time, period, lift, swell;
uniform vec2 eye;
vec3 passingBy(vec3 p) {
  float along = place.y;
  if (place.w > 0.5) {
    float moved = place.y - travel + (place.w > 2.5 ? time * ${rx} : 0.0);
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
}`,cx=.8,lx=Math.PI/180,ux=class{constructor(e){this.scenery=e,this.atmosphere=o8(e),this.landscape=E8(e.backdrop,!1)}get terrain(){return this.landscape.terrain}drawBehind(e,t){this.drawSky(e,t);let{scenery:n}=this;Eb(n)&&this.drawParticles(e,t,1.2),n.backdrop===`water`&&this.drawSea(e,t),this.drawLand(e,t)}drawBefore(e,t){let{scenery:n,atmosphere:r}=this;if(n.backdrop===`water`){let{width:n,height:i,metre:a,hull:o,level:s,center:c}=t,l=this.down(t,s,t.distance),u=e=>l+a*.035*Math.sin(e/(a*.23));e.fillStyle=s6(r6(r.below,r.sky[2],.25),.72),e.beginPath(),e.moveTo(0,i);for(let t=0;t<=n+6;t+=6)e.lineTo(t,u(t));e.lineTo(n,i),e.fill();let d=n/2+(c[0]-o.z)*a;e.strokeStyle=s6(r6(r.sky[0],[1,1,1],.5),.9),e.lineCap=`round`;for(let[n,r,i]of t.wet?[[1.12,0,.05],[.8,.16,.035],[.5,.29,.03]]:[]){let t=o.halfLength*a*n;e.lineWidth=a*i,e.beginPath();for(let n=d-t;n<=d+t;n+=5)e.lineTo(n,u(n)+r*a);e.stroke()}}Eb(n)||this.drawParticles(e,t,1)}down({free:e,center:t,metre:n,distance:r},i,a){return e/2+(t[1]-i)*n*r/a}drawSky(e,t){let{width:n,height:r,free:i,metre:a,distance:o,time:s}=t,{stops:c,discs:l}=_8(this.scenery,this.atmosphere),u=a*o,d=-Math.PI/2+.76*Math.atan(n/2/u)-m8,f=e=>i/2-Math.tan(Math.min(80,Math.max(-80,e))*lx)*u,p=e.createLinearGradient(0,0,0,r);for(let e=c.length-1;e>0;e--){let[[t,n],[i,a]]=[c[e-1],c[e]],[o,s]=[f(i),f(t)];for(let e of[Math.max(0,Math.min(r,o)),Math.max(0,Math.min(r,s))])p.addColorStop(e/r,s6(r6(a,n,s>o?Math.min(1,Math.max(0,(e-o)/(s-o))):0)))}e.fillStyle=p,e.fillRect(0,0,n,r);for(let t of l){let r=t.azimuth+d+(t.drifting?s*p8:0),a=-Math.sin(r);if(a<.3)continue;let o=n/2-Math.cos(r)/a*u,c=i/2-Math.tan(t.elevation*lx)/a*u,l=Math.tan(t.radius*lx)*u;if(o<-l||o>n+l)continue;let f=r6(t.bottom,t.top,.5),p;t.middle===t.rim?(p=e.createLinearGradient(0,-l,0,l),p.addColorStop(0,s6(t.top,t.rim*.999)),p.addColorStop(1,s6(t.bottom,t.rim*.999))):(p=e.createRadialGradient(0,0,0,0,0,l),p.addColorStop(0,s6(f,t.middle*.999)),p.addColorStop(1,s6(f,t.rim*.999))),e.save(),e.translate(o,c),e.scale(1,t.squash),e.fillStyle=p,e.beginPath(),e.arc(0,0,l,0,Math.PI*2),e.fill(),e.restore()}}drawSea(e,t){let{width:n,height:r,metre:i,level:a,distance:o}=t,{sky:s,below:c,fog:l}=this.atmosphere,u=this.down(t,a,l[1]),d=e.createLinearGradient(0,u,0,r);d.addColorStop(0,s6(s[0])),d.addColorStop(.25,s6(r6(c,s[2],.55))),d.addColorStop(1,s6(r6(c,s[2],.25))),e.fillStyle=d,e.fillRect(0,u,n,r-u);let f=c6(12);e.strokeStyle=s6(r6(s[0],[1,1,1],.4),.55),e.lineCap=`round`;for(let r=0;r<44;r++){let r=o+14*f()**1.4-3,s=i*o/r,[c,l]=[f()*n,this.down(t,a,r)];e.lineWidth=s*.035,e.beginPath(),e.moveTo(c-s*.3,l),e.quadraticCurveTo(c,l-s*.09,c+s*.3,l),e.stroke()}}drawLand(e,t){let{width:n,height:r,free:i,metre:a,distance:o,center:s,travel:c,time:l,level:u}=t,{landscape:d,atmosphere:f,scenery:p}=this,{mesh:m,terrain:h,period:g}=d,_=p.backdrop===`water`;if(m){let d={travel:c,time:l,period:g,lift:_?u:-h.base(c),eye:[o,0],swell:0},{sky:p,tint:v,fog:y,snow:b,glow:x,fill:S,sun:C}=f,w=r6([1,1,1],a6(S.sky,1/Math.max(.2,o6(S.sky))),.35),T=[],E=(e,t)=>r6(e,p[0],Math.min(1,Math.max(0,(t-y[0])/(y[1]-y[0]))));for(let c=0;c<m.position.length/3;c+=3){let[l,u,f]=m.normal.subarray(c*3,c*3+3),p=m.place[c*4+3],h=[0,1,2].map(e=>ox(m,c+e,d)),[g,y,S]=h;if(l*(o-g[0])+u*(s[1]-g[1])+f*(s[0]-g[2])<=0||p>=s8.Prop&&ix(m.place[c*4],y[2],m.trait[c*3+2],d.eye)<.5)continue;let D=[0,1,2].map(e=>(g[e]+y[e]+S[e])/3),O=o-D[0],k=dx(h.map(([e,t,n])=>[o-e,t,n]));if(k.length<3)continue;let A=k.map(([e,t,r])=>[n/2+(s[0]-r)*a*o/e,i/2+(s[1]-t)*a*o/e]),[j,M]=[Math.min(...A.map(([e])=>e)),Math.max(...A.map(([e])=>e))],[N,ee]=[Math.min(...A.map(([,e])=>e)),Math.max(...A.map(([,e])=>e))];if(M<0||j>n||ee<0||N>r||(M-j)*(ee-N)<3)continue;let te=i6(i6([m.color[c*3],m.color[c*3+1],m.color[c*3+2]],v),w);b>0&&u>.55&&(te=r6(te,a6(v,.95),b));let ne=p===s8.Still?0:1-Math.min(1,Math.hypot(D[0]/1.5,(D[2]-.2)/2.7));te=a6(te,(.8+.2*u+.08*l)*(_||D[1]>.6?1:1-.45*ne)*Math.min(1.05,.45+.24*C.intensity));let P=m.trait[c*3+1]*x;P>0&&(te=r6(te,[1,.8,.42],Math.min(1,P)));let re=p===s8.Still;T.push({depth:O,still:re,points:A,color:re&&u>.99?this.floorPaint(e,t,D[1],e=>s6(E(te,e))):s6(E(te,O))})}T.sort((e,t)=>Number(t.still)-Number(e.still)||t.depth-e.depth);let D=!_;for(let{still:n,points:r,color:i}of T){D&&!n&&h.flat&&(this.drawShadow(e,t),D=!1),e.fillStyle=e.strokeStyle=i,e.lineWidth=.8,e.beginPath();for(let[t,n]of r)e.lineTo(t,n);e.closePath(),e.fill(),e.stroke()}D&&h.flat&&this.drawShadow(e,t)}else this.drawShadow(e,t)}floorPaint(e,t,n,r){let i=[90,70,50,38,28,20,14,9],a=i.map(e=>this.down(t,n,e)),o=e.createLinearGradient(0,a[0],0,a[a.length-1]);return a.forEach((e,t)=>o.addColorStop((e-a[0])/(a[a.length-1]-a[0]),r(i[t]))),o}drawShadow(e,{width:t,free:n,metre:r,center:i}){e.fillStyle=`rgba(20, 28, 24, 0.3)`,e.beginPath(),e.ellipse(t/2+(i[0]-.1)*r,n/2+i[1]*r,r*2.3,r*.16,0,0,Math.PI*2),e.fill()}drawParticles(e,{width:t,height:n,metre:r},i){let a=nx(this.scenery);if(!a)return;let o=c6(8),s=Math.round({rain:150,snow:150,leaves:34,bubbles:34}[a]*i);e.lineCap=`round`;for(let i=0;i<s;i++){let[s,c,l]=[o()*t,o()*n,r*(.7+.8*o())];if(e.beginPath(),a===`rain`)e.strokeStyle=`rgba(200, 220, 238, 0.6)`,e.lineWidth=Math.max(1,l*.02),e.moveTo(s,c),e.lineTo(s,c+l*.36),e.stroke();else if(a===`bubbles`)e.strokeStyle=`rgba(240, 255, 255, 0.75)`,e.lineWidth=Math.max(1,l*.015),e.arc(s,c,l*.06,0,Math.PI*2),e.stroke();else{let t=[0xe8a23a,0xd9673a,0xc2442f,0xa8b04a,0xf0c74f][i%5];e.fillStyle=a===`snow`?`rgba(255, 255, 255, 0.92)`:s6(n6(t)),e.ellipse(s,c,l*(a===`snow`?.045:.12),l*.045,a===`snow`?0:o()*Math.PI,0,Math.PI*2),e.fill()}}}};function dx(e){let t=[];return e.forEach((n,r)=>{let i=e[(r+1)%e.length];if(n[0]>=cx&&t.push(n),n[0]>=cx!=i[0]>=cx){let e=(cx-n[0])/(i[0]-n[0]);t.push([cx,n[1]+(i[1]-n[1])*e,n[2]+(i[2]-n[2])*e])}}),t}var fx=.157;function px(e,[t,n,r]){let{kind:i,length:a,width:o,ankle:s}=e;switch(i){case`leg`:{if(n>0||!s)return[t*o,n*o,r*o];let[e,i]=s,c=Math.min(o,.6*a/(1+e));return n>=e?[t*o,n/e*(-a+(1+e)*c),r*a]:[t*o,-a+(1+n)*c,i*a+(r-i)*o]}case`chain`:return[t*a,n*a,r*a];case`ear`:return[t*o,n*a,r*o];case`mouth`:case`torso`:return[t*o,n*o,r*a];case`whole`:return[t*o,n*o,r*o]}}function mx(e,t){let{origin:n,scale:r,side:i,pitch:a=0,spread:o=0}=e,[s,c,l]=px(e,t);o!==0&&([s,c]=[s*Math.cos(o)-c*Math.sin(o),c*Math.cos(o)+s*Math.sin(o)]);let[u,d]=[c*Math.cos(a)+l*Math.sin(a),l*Math.cos(a)-c*Math.sin(a)];return[n[0]+s*r*i,n[1]+u*r,n[2]+d*r]}function hx([e,t,n],{origin:r,side:i,spread:a=0}){if(a===0)return[e,t,n];let o=-i*(a-fx),[s,c]=[e-r[0],t-r[1]];return[r[0]+s*Math.cos(o)-c*Math.sin(o),r[1]+c*Math.cos(o)+s*Math.sin(o),n]}var gx=({scale:e,width:t},n)=>n*e*t,_x=.65,vx=[`legFrontLeft`,`legFrontRight`,`legHindLeft`,`legHindRight`];function yx([e,t,n],r){if(!r)return[e,t,n];let i=Math.cos(r.angle),a=Math.sin(r.angle),o=t-r.y,s=n-r.z;return[e,r.y+o*i-s*a,r.z+o*a+s*i]}function bx({frame:e,turn:t},n){return yx(mx(e,n),t)}var xx=Math.PI*2,{sin:Q,cos:Sx,max:Cx,min:wx,abs:Tx}=Math,Ex=(e,t,n)=>wx(n,Cx(t,e)),e5=new U(1,0,0),t5=n1.lands,[n5,r5,i5,a5,o5,s5,c5,l5,u5,d5,f5,p5,m5,h5]=p1.map(g1);function g5({legs:e,bones:t},n){let{upper:r,lower:i,foot:a}=e[n],[o,s,c]=[r,i,a].map(e=>t[e].rest);return Math.hypot(o[0]-s[0],o[1]-s[1],o[2]-s[2])+Math.hypot(s[0]-c[0],s[1]-c[1],s[2]-c[2])}function _5(e,t){if(e>=t){let n=(e-t)/(1-t);return 4*n*(1-n)}return-.42*(1-Tx(2*e/t-1)**(2*t/(.42*(1-t))))}var v5=class{constructor(e){this.gait={share:0,cadence:0,duty:0,stride:0,reach:0,rise:0},this.steps=new Float32Array(4),this.aside=new Float32Array(4),this.lift=0,this.bounce=0,this.shift=0,this.pitch=0,this.roll=0,this.yaw=0,this.curl=0,this.neck=0,this.wriggle=0,this.air=0,this.touch=0,this.footing=0,this.limbs=new Float32Array(16),this.arms=new Float32Array(8),this.wings=0,this.fins=0,this.wingFold=0,this.earFlap=0,this.earsBack=0,this.tail=0,this.tailWave=0,this.fluke=0,this.trunk=0,this.gape=0,this.effort=0,this.crouch=0,this.spin=0,this.room=1,this.plan=function(e){let{selection:t,legSlots:n,stance:r,pitch:i,swims:a,shapes:o,bones:s}=e,c=r===2,l=n.filter(e=>e.startsWith(`legFront`)).length,u=n.length-l,d=n.reduce((e,n)=>e+l3[t[n]].parts[n].motion.amplitude,0)/Cx(1,n.length),f=[`legHindLeft`,`legHindRight`].every(e=>n.includes(e)&&(t[e]===`frog`||t[e]===`rabbit`)),p=Cx(0,i-.14),m=new U(...s[0].rest),h=new xn().setFromAxisAngle(e5,p),[g,_,v]=[0,0,0];for(let e of o){if(![`chest`,`belly`,`rump`].includes(e.part))continue;let t=e.kind===`capsule`?Cx(...e.radii):wx(...e.radii);for(let n of e.kind===`capsule`?[e.from,e.to]:[e.center]){let e=new U(...n).sub(m).applyQuaternion(h).y;g=Cx(g,t-e),_-=e,v++}}_/=Cx(1,v);let y=e=>s.find(t=>t.name===e).rest,[b,x]=[y(`neck`),y(`head`)],S=Math.hypot(x[1]-b[1],x[2]-b[2]),C=Cx(0,Math.atan2(x[1]-b[1],x[2]-b[2])-i);return{style:c?`upright`:f?`hops`:`steps`,upright:c,swims:a,prone:p,belly:g,winged:s.some(e=>e.name.startsWith(`wings.`)),crawls:n.length===0&&!a,drags:!c&&!a&&(l===0||u===0),legs:wx(1,...n.map(t=>g5(e,t)/1.45)),agility:n.length>0?Ex((d-8)/32,.15,1):.6,middle:_,afloat:c?wx(0,sb(o,a)-.12-m.y+_):0,rootHeight:m.y,tuck:wx(2.9,1.45+1.5*C*wx(1,S/.8)),porpoise:t.tail===`dolphin`,single:n.length===1?vx.indexOf(n[0]):-1,wingFrequency:l3[t.wings].parts.wings.motion.frequency}}(e)}compose(e,t){let{plan:n,gait:r,steps:i}=this,{mix:a}=e;this.lift=this.bounce=this.shift=this.pitch=this.roll=this.yaw=this.curl=this.neck=this.wriggle=0,this.air=this.touch=this.earFlap=this.earsBack=this.tail=this.tailWave=this.fluke=this.trunk=this.gape=this.effort=this.crouch=this.wingFold=this.spin=this.footing=0,this.wings=.55,this.fins=.5,this.room=1,this.limbs.fill(0),this.arms.fill(0),this.aside.fill(0),r0(a,r);for(let t=0;t<4;t++){let o=0;for(let e=0;e<a.length;e++){let r=_1[e];r&&a[e]>0&&(o+=a[e]*c1(r,n.style,t))}i[t]=l1(e.phase-(r.share>0?o/r.share:0))}a[n5]>0&&this.stand(a[n5],e);for(let t of[r5,i5])a[t]>0&&this.walk(a[t],e,t===r5?.7:1);if(a[a5]>0&&this.trot(a[a5],e),a[o5]>0&&this.gallop(a[o5],e),a[s5]>0&&this.race(a[s5],e),a[c5]>0&&this.jump(a[c5],e,t),a[l5]>0&&this.stumble(a[l5],e),(a[u5]>0||e.turn>0)&&this.tumble(a[u5],e,t),a[d5]>0&&this.fall(a[d5],e,t),a[f5]>0&&this.fly(a[f5],e,t),a[p5]>0&&this.hover(a[p5],e,t),a[m5]>0&&this.swim(a[m5],e,t),a[h5]>0&&this.dive(a[h5],e,t),this.air>0){for(let e=0;e<16;e++)this.limbs[e]/=this.air;this.air=wx(1,this.air)}}limb(e,t,n,r,i,a){let{limbs:o}=this;o[e*4]+=t*n,o[e*4+1]+=t*r,o[e*4+2]+=t*i,o[e*4+3]+=t*a}limbAt(e,t,n,r,i,a){this.limb(e,t,n*Q(r),n*Sx(r)*Sx(i),n*Sx(r)*Q(i),a)}folded(e){return 1-e*(.11+.14*this.plan.agility)}arm(e,t,n,r,i,a=0){let{arms:o}=this;o[e*4]+=t*n,o[e*4+1]+=t*r,o[e*4+2]+=t*i,o[e*4+3]+=t*a}swingArms(e,t,n,r,i){for(let a of[0,1]){let o=Sx(xx*(this.steps[2+a]-this.gait.duty/2+.25));this.arm(a,e,n*o+.035*Q(t.time*1.26+a),fx,r+i*(1-o))}}stand(e,t){for(let n of[0,1])this.arm(n,e,.035*Q(t.time*1.26-n),fx,.28)}walk(e,t,n){let{plan:r}=this,i=xx*t.phase;this.effort+=e*n,this.neck+=e*.035*n*Q(i*2),this.bounce-=e*(.03+.014*Sx(i*2))*n,this.roll+=e*.019*n*Q(i),this.shift+=e*.018*n*Q(i-.6),this.wings+=e*.45*n,this.fins+=e*.5*n,this.swingArms(e,t,.42*n,.28,.21*n),r.single>=0&&this.oneLeg(e,.13),r.crawls&&this.crawl(e*n,t,1),r.swims&&this.glide(e*n,t,1)}trot(e,t){let{plan:n}=this,r=this.airborne(t,.46);this.effort+=e*1.15,this.bounce+=e*(.05*r-.05)*this.freedom,this.roll+=e*.02*Q(xx*t.phase),this.neck+=e*(.03*r-.06),this.tail+=e*.18,this.wings+=e*.6,n.upright&&(this.pitch+=e*.1),this.swingArms(e,t,.62,1.1,.12),n.single>=0&&this.oneLeg(e,.2),n.crawls&&this.crawl(e,t,1.4),n.swims&&this.glide(e,t,1.5)}gallop(e,t){let{plan:n}=this,r=xx*t.phase;if(this.effort+=e*1.3,this.earsBack+=e*.35,this.wings+=e*.9,this.tail+=e*(.45+.12*Q(r)),n.upright){let n=this.airborne(t,.4);this.bounce+=e*(.075*n-.03)*this.freedom,this.pitch+=e*.17,this.neck-=e*.18,this.roll+=e*.03*Q(r)}else{let t=Sx(r-xx*.2),i=Sx(r-xx*.93);this.bounce+=e*(.08*i-.07)*this.freedom,this.pitch-=e*(.12*t-.01)*this.freedom,this.curl+=e*(.05+.1*n.agility)*i*n.legs,this.neck+=e*(.09*t+.05)}this.swingArms(e,t,.85,1.45,.1),this.room+=e*.05,n.single>=0&&this.oneLeg(e,.26),n.crawls&&this.crawl(e,t,1.8),n.swims&&this.glide(e,t,2)}race(e,t){let{plan:n}=this,r=xx*t.phase;if(this.effort+=e*1.5,this.earsBack+=e*.9,this.gape+=e*.1,this.wings+=e*.7,this.wingFold+=e*.35,this.tail+=e*.75,n.upright){let n=this.airborne(t,.35);this.bounce+=e*(.07*n-.05)*this.freedom,this.pitch+=e*.3,this.neck-=e*.32,this.roll+=e*.035*Q(r)}else{let t=Sx(r-xx*.9);this.bounce+=e*(.05*Sx(r*2-xx*.8)-.12)*this.freedom,this.pitch-=e*.075*Sx(r-xx*.2)*this.freedom,this.curl+=e*(.07+.24*n.agility)*t*n.legs,this.neck+=e*(.2-.08*t)}this.swingArms(e,t,1.05,1.6,.08),this.room+=e*.08,n.single>=0&&this.oneLeg(e,.3),n.crawls&&this.crawl(e,t,2.2),n.swims&&this.glide(e,t,2.6)}jump(e,t,n){let{plan:r}=this,i=l1(t.phase),a=(n===`under`?.95:.72)*(t.calm?.45:1),o=_5(i,.5);this.effort+=e*1.4,this.crouch+=e*(.35+.5*r.agility),this.wings+=e*1.3,this.lift+=e*a*o*(o<0?this.freedom:r.drags?.6:1);let s=i>.5?Sx(xx*(i-.5)):-Sx(xx*i);this.pitch-=e*.16*s*this.freedom*(r.upright?-.4:1),this.curl+=e*(.1+.12*r.agility)*Cx(0,o)*r.legs,this.neck+=e*.12*s,this.tail+=e*.5*o,this.earsBack-=e*.5*s;for(let t of[0,1])this.arm(t,e,-.5-1.1*o,.35+.4*Cx(0,o),.7-.4*o);r.swims&&(this.glide(e,t,1.6),this.pitch-=e*.4*s),r.crawls&&(this.curl+=e*.25*-wx(0,o)),this.room+=e*.1}stumble(e,t){let{plan:n,steps:r}=this,i=xx*t.phase,a=t.phase%3-1.1,o=a>0&&a<1.2?e0(wx(1,a/.24))*e0(wx(1,(1.2-a)/.75)):0,s=Q(i*.5)*.6+Q(i*1.31+1)*.4,c=t.calm?.5:1;this.effort+=e*(1+.4*o),this.bounce-=e*(.05+.014*Sx(i*2)),this.lift-=e*c*o*(n.upright?.14:.3)*this.freedom,this.pitch+=e*c*o*(n.upright?.55:.31)*this.freedom,this.roll+=e*c*(.055*s+.1*o*Q(i*1.31)),this.yaw+=e*.05*s,this.shift+=e*c*.07*s,this.neck+=e*(.05*Q(i*2)-.35*o),this.tail+=e*o*.8,this.earsBack-=e*o*.6,this.gape+=e*o*.25,this.wings+=e*o*1.6;for(let n=0;n<4;n++){let i=Math.floor(t.phase-r[n]+.01),a=e0(Ex((r[n]-this.gait.duty)/(1-this.gait.duty),0,1));this.aside[n]+=e*c*.13*(y5(i+n*7)*(1-a)+y5(i+1+n*7)*a)}for(let t of[0,1]){let n=t?-1:1;this.arm(t,e,.4*Q(i+t*Math.PI)-1.2*o,.3+.9*o+.25*s*n,.4+.3*o,.35*o*Q(i*3))}n.single>=0&&this.oneLeg(e,.15),n.crawls&&this.crawl(e,t,1.2),n.swims&&(this.glide(e,t,1),this.pitch+=e*.4*o)}tumble(e,t,n){let{plan:r}=this,i=t.calm?.3*Q(t.time*1.4)*e:t.turn;this.pitch+=i,this.spin+=e,this.air+=e,this.touch+=n===`surface`?0:e,this.footing+=e,this.curl+=e*(.35+.25*r.agility),this.neck+=e*r.tuck,this.tail-=e*2.1,this.trunk+=e*.8,this.earsBack+=e*.3,this.effort+=e*.7;let a=Q(i);for(let t=0;t<4;t++){let n=t>=2;this.limbAt(t,e,this.folded(.95-.1*a),n?.06:.16,n?.12:.2,.45)}for(let t of[0,1])this.arm(t,e,-.9,.12,1.7);this.wings-=e*.45,this.wingFold+=e*1.1,this.room+=e*.12}fall(e,t,n){let{plan:r}=this,i=l1(t.phase),a=(n===`under`?1.4:2.5)*(t.calm?.35:1),o=_5(i,.16),s=n===`surface`?r.afloat-.1:r.belly-r.rootHeight+.02,c=i>.16?(i-.16)/.84:0,l=Cx(0,o),u=i<.16?Q(Math.PI*i/.16):0;this.touch+=n===`surface`?0:e*u;let d=Math.floor(t.phase),f=Q(Math.PI*c)**2*(t.calm?.35:1);this.spin+=e*.7,this.air+=e,this.lift+=e*(s+a*Cx(o,n===`surface`?-1:-.02)),this.pitch+=e*(r.prone+.4*f*y5(d)+.1*l),this.roll+=e*.55*f*y5(d+11),this.yaw+=e*.4*f*y5(d+23),this.neck-=e*(.35*r.prone+.3*l),this.curl-=e*.12*l,this.tail+=e*(.9*l+.1),this.trunk-=e*1.35,this.earFlap+=e*.5*l,this.gape+=e*.35*l,this.wings+=e*1.2*l,this.fins+=e*1.5,this.wriggle+=e*.5*l*Q(t.beat*7),this.effort+=e*.5;for(let n=0;n<4;n++){let i=Q(t.time*8.5+n*2.1);r.upright?this.limbAt(n,e,.95-.06*l,.3+.12*i*l,.02+.4*i*l-.3*l,.9):this.limbAt(n,e,.86-.12*i*l,1+.35*u+.16*i*l,(n<2?.35:-.35)+.4*l*Sx(t.time*8.5+n*2.1),.3)}for(let n of[0,1])this.arm(n,e,-1.2*l,1.35,.35+.3*l,.55*l*Q(t.time*9+n*2));this.room+=e*.22}fly(e,t,n){let{plan:r}=this,i=xx*t.phase;this.air+=e;let a=r.winged?xx*r.wingFrequency*t.beat:i;this.lift+=e*(this.dry(n)+1.15-.13*Q(a-.4)-(r.upright?.25:0)),this.pitch+=e*(r.prone-.05+.04*Sx(i));let o=Q(t.time*.6);this.roll+=e*.1*o*(t.calm?.4:1),this.yaw+=e*.07*Q(t.time*.6+.7),this.neck-=e*.72*r.prone,this.tail+=e*.35,this.earsBack+=e*.2,this.fins+=e*2,this.wriggle+=e*.5*Q(i),this.effort+=e*.6,this.wings+=e*2,r.winged||(this.earFlap+=e*Q(i));for(let t=0;t<4;t++){let n=t>=2;if(r.upright)this.limbAt(t,e,.93-.05*Q(i+t*Math.PI),.06,-.12+.16*Q(i*2+t*Math.PI),.9);else if(r.winged)this.limbAt(t,e,this.folded(n?.55:1),.08,(n?-.85:.35)+.1*Q(i+t),n?.7:.9);else{let r=i-(n?.9:0);this.limbAt(t,e,.9+.08*Sx(r),.95+.42*Q(r),(n?-.2:.2)+.35*Sx(r),.5-.25*Sx(r))}}for(let t of[0,1])r.winged?this.arm(t,e,.5,.2,.9):this.arm(t,e,-.1,1.45,.25+.2*Sx(i),.55*Q(i));this.room+=e*.16}hover(e,t,n){let{plan:r}=this,{time:i}=t;this.air+=e,this.lift+=e*(this.dry(n)+.75+.13*Q(i*.95)),this.pitch+=e*(.25*r.prone+.08*Q(i*.53+.5)),this.roll+=e*.09*Q(i*.41),this.yaw+=e*.14*Q(i*.29),this.shift+=e*.1*Q(i*.37),this.neck-=e*(.1+.06*Q(i*.7)),this.tail+=e*(.35+.15*Q(i*.8)),this.trunk-=e*.3,this.wings+=e*.5,this.fins+=e*.6;for(let t=0;t<4;t++){let n=i*.8+t*1.9;this.limbAt(t,e,this.folded(.35+.2*Q(n)),.2+.08*Q(n*.8),(t<2?.28:-.24)+.16*Sx(n),.55)}for(let t of[0,1])this.arm(t,e,-.75+.2*Q(i*.8+t*2),.65+.12*Q(i*.6+t),.55);this.room+=e*.1}swim(e,t,n){let{plan:r}=this,i=xx*t.phase;this.air+=e,this.lift+=e*(n===`surface`?r.afloat-.04:n===`under`?.55:.42),this.lift+=e*.05*Q(i*2),n!==`surface`&&(this.lift+=e*.1*Q(t.time*.8)),this.pitch+=e*(r.prone*.92-(r.swims?0:.07)+.035*Q(i*2+1)),this.roll+=e*.05*Q(i),this.neck-=e*(.7*r.prone+(r.swims?0:.12)),this.tail+=e*.25,this.effort+=e*.8,this.wingFold+=e*.5,this.trunk-=e*.75,this.glide(e,t,r.swims?1.9:.5);for(let t=0;t<4;t++)if(r.upright)this.limbAt(t,e,.95,.05,-.05+.24*Q(i*2+t*Math.PI),.95);else{let n=i-xx*t5[t];this.limbAt(t,e,this.folded(.5-.5*Q(n)),.1,.05+.6*Sx(n),.35-.35*Q(n))}for(let t of[0,1]){let n=i+t*Math.PI;this.arm(t,e,-1.55+1.25*Sx(n),.25+.55*Cx(0,Q(n)),.2+.5*Cx(0,Q(n)))}this.room+=e*.05}dive(e,t,n){let{plan:r}=this,i=xx*t.phase,a=t.calm?.5:1,[o,s]=n===`surface`?[r.afloat-.62,.85]:n===`under`?[1.05,.7]:[1.15,.65];this.air+=e,this.lift+=e*(o+a*s*Sx(i)),this.pitch+=e*(r.prone+a*.62*Q(i)),this.curl+=e*.14*Sx(i)*a,this.neck-=e*(.42*r.prone-.12-.18*Q(i+.7)),this.roll+=e*.07*Q(i*.5),this.tail+=e*.12,this.earsBack+=e*.9,this.effort+=e*.6,this.wings-=e*.3,this.wingFold+=+e,this.trunk-=e*1.7,this.glide(e,t,r.swims?1.9:1);for(let t=0;t<4;t++){let n=Q(i*4+(t<2?0:1));r.upright?this.limbAt(t,e,.97,.04,-.1+.16*Q(i*4+t*.4),1):this.limbAt(t,e,.9-.06*n,.14,-1+.16*n,.8)}for(let t of[0,1])this.arm(t,e,-2.75+.1*Q(i),.1,.05);this.room+=e*.1}dry(e){return e===`surface`?.65+(this.plan.upright?this.plan.afloat*.5:0):0}get freedom(){return this.plan.drags||this.plan.crawls?.2:this.plan.legs}airborne(e,t){return Sx(2*xx*(e.phase-t))}oneLeg(e,t){this.lift+=e*t*_5(this.steps[this.plan.single],wx(.6,this.gait.duty))}crawl(e,t,n){let r=xx*t.phase;this.air+=e,this.touch+=e,this.curl+=e*.16*Q(r),this.neck-=e*.22*(.5+.5*Q(r-.8)),this.wriggle+=e*.18*n*Q(r),this.tailWave+=e*.3}glide(e,t,n){let r=xx*t.phase,i=e*n**.5;this.plan.porpoise?(this.curl+=.16*i*Q(r),this.fluke+=.42*i):(this.wriggle+=.3*i*Q(r),this.tailWave+=.42*i),this.fins+=e*.5*n}};function y5(e){return l1(Q(e*12.9898+4.1)*43758.5453)*2-1}var b5=new U(1,0,0),x5=new U(0,1,0),S5=new U(0,0,1),C5=Math.PI/180,w5=.2,T5=10,E5=3.5,e7=122*C5,t7={front:.4,back:.4,side:.3,give:1},n7=.24,r7={y:0,across:0,along:0},i7={y:0,across:0,along:0},a7={from:0,to:0,share:-1};function o7(e,{frequency:t,amplitude:n,open:r=0}){let i=e0(Math.min(1,Math.max(0,1.6+2.2*Math.sin(e*.62+.9)))),a=Math.sin(e*t*Math.PI*2),o=r>=T5?i*(.88+.12*a):0;return{angle:i*Math.max(0,r+n*a)-E5*(1-i),pant:o}}var s7=class{constructor(e,t=u6){this.skeleton=e,this.terrain=t,this.rootOffset=0,this.stand={height:0,lean:0},this.carry=new U,this.tongueOffset=new U,this.footWorld=new xn,this.upperWorld=new xn,this.lowerWorld=new xn,this.target=new U,this.sideways=new U,this.knee=new U,this.shin=new U,this.parentTurn=new xn,this.footAir=new xn,this.turnA=new xn,this.heart=new U,this.hull=[],this.legAt=new Map,this.legBones=new Set;let{bones:n,legs:r}=e,i=n.map(e=>new U(...e.rest));this.local=n.map(()=>new xn),this.slide=new Float32Array(n.length),this.push=new Float32Array(n.length),this.tongue=n.findIndex(e=>e.name===`mouth.tongue0`),this.worldRotation=n.map(()=>new xn),this.worldPosition=i.map(e=>e.clone()),this.offsets=n.map((e,t)=>e.parent<0?i[t].clone():i[t].clone().sub(i[e.parent])),this.figure=new v5(e),this.drivers=n.map(e=>this.driverFor(e.name));for(let t of e.legSlots){let{upper:n,lower:a,foot:o,contact:s}=r[t],c=i[a].clone().sub(i[n]),l=i[o].clone().sub(i[a]),u=i[o].clone().sub(i[n]),d=i[n].z+u.z*(i[a].y-i[n].y)/u.y;this.legAt.set(n,{slot:t,upper:n,lower:a,foot:o,index:T_(t),side:t.endsWith(`Left`)?1:-1,contact:new U(...s),ankle:i[o].clone().sub(new U(...s)),restLength:u.length(),hipZ:i[n].z,restDir:u.clone().normalize(),upperLength:c.length(),lowerLength:l.length(),shortest:Math.sqrt(c.lengthSq()+l.lengthSq()+2*c.length()*l.length()*Math.cos((92+28*this.figure.plan.agility)*C5)),upperDir:c.normalize(),lowerDir:l.normalize(),bend:Math.sign(i[a].z-d)||1,amplitude:this.motionOf(t).amplitude*C5,sole:ob(e.shapes,o,s,i[o].y),step:{z:0,lift:0},rest:{y:0,across:0,along:0}});for(let e of[n,a,o])this.legBones.add(e)}this.heart.set(0,(e.belly[0]+e.chest[0])/2-i[0].y,(e.belly[1]+i[1].z+e.chest[1])/3-i[0].z),this.collectHull(i)}collectHull(e){let{shapes:t,details:n}=this.skeleton,r=(t,n,r,i=new xn)=>{this.legBones.has(t)||this.hull.push({bone:t,at:n.sub(e[t]),radii:r,turn:i})};for(let e of t)e.part===`nose`||e.part===`tail`&&!this.skeleton.swims||(e.kind===`capsule`?[e.from,e.to].forEach((t,n)=>r(e.bone,new U(...t),new U().setScalar(e.radii[n]))):r(e.bone,new U(...e.center),new U(...e.radii),new xn().setFromAxisAngle(b5,-e.pitch).multiply(this.turnA.setFromAxisAngle(x5,e.yaw))));for(let e of n){let{detail:t,slot:n}=e;if(t.kind!==`tube`||n===`wings`||n===`tail`||n===`nose`)continue;let i=this.skeleton.bones.findIndex(e=>e.name===`${n}.${t.bone}`);i>=0&&r(i,new U(...bx(e,t.points[t.points.length-1])),new U().setScalar(.02))}}update(e){let{figure:t,stand:n}=this;t.compose(e,this.terrain.medium);let r=.5+.5*Math.sin(e.time*1.5);this.standOn(e),this.rootOffset=n.height+t.lift+t.bounce-.012*r;let{bones:i}=this.skeleton,a=this.worldRotation[0].setFromAxisAngle(b5,-n.lean);t.yaw!==0&&a.multiply(this.turnA.setFromAxisAngle(x5,t.yaw)),a.multiply(this.turnA.setFromAxisAngle(b5,t.pitch)).multiply(this.turnA.setFromAxisAngle(S5,t.roll)),this.local[0].copy(a),this.worldPosition[0].copy(this.offsets[0]),this.worldPosition[0].x+=t.shift,this.worldPosition[0].y+=this.rootOffset;for(let n=1;n<i.length;n++){var o,s;if(this.legBones.has(n))continue;let r=i[n].parent;this.local[n].identity(),(o=(s=this.drivers)[n])==null||o.call(s,e,t,this.local[n]);let a=this.offsets[n];if(n===this.tongue){var c,l;let t=.12*o7(e.time,this.motionOf(`mouth`)).pant,r=(c=(l=this.skeleton.jaw)==null?void 0:l.angle)==null?0:c;this.push[n]=t*Math.cos(r),this.slide[n]=-t*Math.sin(r),a=this.tongueOffset.copy(a),a.z+=this.push[n],a.y+=this.slide[n]}this.worldPosition[n].copy(a).applyQuaternion(this.worldRotation[r]).add(this.worldPosition[r]),this.worldRotation[n].multiplyQuaternions(this.worldRotation[r],this.local[n])}this.carry.copy(this.heart).applyQuaternion(this.turnA.setFromAxisAngle(b5,n.lean).multiply(a)).sub(this.heart),this.carry.x+=t.shift,this.carry.y+=t.lift+this.keepAboveGround(),t.air<1&&this.keepReachable();for(let e of this.legAt.values())this.solveLeg(e,i[e.upper].parent)}moveBody(e,t=0){this.rootOffset+=e;for(let n=0;n<this.worldPosition.length;n++)this.legBones.has(n)||(this.worldPosition[n].y+=e,this.worldPosition[n].z+=t)}keepReachable(){let e=1-this.figure.air,[t,n]=[0,0];for(let e of this.legAt.values()){let r=1/(e.upperLength+e.lowerLength)**4;t+=r*(this.hipOf(e,this.skeleton.bones[e.upper].parent,this.knee).z-e.hipZ),n+=r}n>0&&this.moveBody(0,-t/n*e);let r=0,i=0;for(let e of this.legAt.values()){let t=this.skeleton.bones[e.upper].parent,n=this.hipOf(e,t,this.knee).sub(this.groundTarget(e,this.shin)),a=(e.upperLength+e.lowerLength)*.98,o=Math.sqrt(Math.max(0,a*a-n.x*n.x-n.z*n.z)),s=(1-e.step.lift)**2;r=Math.max(r,(n.y-n7*.88-o)*s);let c=Math.sqrt(Math.max(0,(e.shortest*1.01)**2-n.x*n.x-n.z*n.z));i=Math.max(i,(c-n.y-n7*.88)*s)}(r>0||i>0)&&this.moveBody((i-r)*e)}groundTarget({rest:e,ankle:t,contact:n,step:r,index:i},a){let{footWorld:o}=this;return e.across===0&&e.along===0?o.identity():o.setFromUnitVectors(x5,a.set(-e.across,1,-e.along).normalize()),a.copy(t).applyQuaternion(o).add(n),a.x+=this.figure.aside[i],a.y+=e.y,a.z+=r.z,a}get floor(){return this.figure.plan.crawls?this.stand.height:this.terrain.ridge}keepAboveGround(){let{figure:e,terrain:t}=this;if(e.air===0||t.medium===`surface`)return 0;let n=1/0;for(let{bone:e,at:t,radii:r,turn:i}of this.hull){let a=this.footAir.multiplyQuaternions(this.worldRotation[e],i),o=this.knee.copy(t).applyQuaternion(this.worldRotation[e]).y+this.worldPosition[e].y,s=2*(a.x*a.y+a.w*a.z)*r.x,c=(1-2*(a.x*a.x+a.z*a.z))*r.y,l=2*(a.y*a.z-a.w*a.x)*r.z;n=Math.min(n,o-Math.sqrt(s*s+c*c+l*l))}if(e.footing>0){let t=n;for(let e of this.legAt.values()){let n=this.skeleton.bones[e.upper].parent,r=this.airTarget(e,n,this.hipOf(e,n,this.knee),this.shin);t=Math.min(t,r.y-e.ankle.y)}n+=(t-n)*e.footing}let r=this.floor-n,i=e.touch/e.air,a=e.air*(i*r+(1-i)*Math.max(0,r));return a===0?0:(this.moveBody(a),a)}hipOf(e,t,n){return n.copy(this.offsets[e.upper]).applyQuaternion(this.worldRotation[t]).add(this.worldPosition[t])}airTarget({index:e,side:t,restLength:n},r,i,a){let{limbs:o}=this.figure;return a.set(t*o[e*4],-o[e*4+1],o[e*4+2]).multiplyScalar(n).applyQuaternion(this.worldRotation[r]).add(i)}contactPoint(e){let{foot:t,contact:n}=this.skeleton.legs[e];return new U(...n).sub(new U(...this.skeleton.bones[t].rest)).applyQuaternion(this.worldRotation[t]).add(this.worldPosition[t])}settle(e){let{height:t,lean:n}=this.stand;return n!==0&&e.sub(this.offsets[0]).applyAxisAngle(b5,-n).add(this.offsets[0]),e.y+=t,e}attach(e){return e.sub(this.offsets[0]).applyQuaternion(this.worldRotation[0]).add(this.worldPosition[0])}detach(e){return e.sub(this.worldPosition[0]).applyQuaternion(this.turnA.copy(this.worldRotation[0]).invert()).add(this.offsets[0])}standOn(e){let{terrain:t,stand:n,skeleton:r}=this,{stride:i}=r,{gait:a,steps:o,aside:s,air:c}=this.figure;for(let t of this.legAt.values())u1(o[t.index],a,t.step),t.step.z=(e.still?e.still.feet[t.slot]:t.step.z)*i,t.step.lift=e.still?0:t.step.lift*a.share;if(t.afloat||r.swims){n.height=t.swell*Math.sin(e.time*1.25),n.lean=.35*t.swell*Math.sin(e.time*.9+1);for(let{rest:e,contact:t,step:r}of this.legAt.values())e.y=n.height+Math.sin(n.lean)*(t.z+r.z),e.across=e.along=0;return}if(t.flat){n.height=n.lean=0;return}let l=t.base(e.ground),[u,d,f,p,m,h]=[0,0,0,0,0,0];for(let n of this.legAt.values()){let{contact:r,rest:c,sole:g}=n,_=d1(o[n.index],a,a7),v=r.x+s[n.index],y=e.ground+r.z;if(_.share>=0&&!e.still&&a.share>0){let e=e0(_.share);ib(t,v,y+_.from*i,g,c),ib(t,v,y+_.to*i,g,i7),c.y+=(i7.y-c.y)*e,c.across+=(i7.across-c.across)*e,c.along+=(i7.along-c.along)*e}else ib(t,v,y+n.step.z,g,c);c.y-=l,n.slot.startsWith(`legFront`)?(u+=r.z,d+=c.y,f++):(p+=r.z,m+=c.y,h++)}if(r.stance===2){n.height=h>0?m/h*(1-c)+t.ridge*c:0,n.lean=0;return}let g=n=>ib(t,0,e.ground+n,t7,r7).y-l,_=r.bones[1].rest[2];[u,d]=f>0?[u/f,d/f]:[r.chest[1],g(r.chest[1])],[p,m]=h>0?[p/h,m/h]:[_,g(_)];let v=(d-m)/Math.max(.5,u-p),y=this.figure.plan.crawls?1:1-c;n.lean=Math.atan(v)*y,n.height=(m+v*(this.offsets[0].z-p))*y+t.ridge*(1-y)}solveLeg(e,t){let{figure:n,footWorld:r,upperWorld:i,lowerWorld:a,target:o,sideways:s,knee:c,shin:l,parentTurn:u}=this,{step:d,rest:f,index:p}=e,m=this.hipOf(e,t,this.worldPosition[e.upper]),{air:h,gait:g}=n;if(this.slide[e.upper]=0,h<1){this.groundTarget(e,o);let a=s.set(0,1,0).applyQuaternion(this.worldRotation[t]),l=c.copy(o).sub(m),u=l.dot(a),_=l.lengthSq()-u*u,v=e=>u+Math.sqrt(Math.max(0,e*e-_)),y=n7*(1-n.crouch),b=Math.max(Math.min(y,Math.max(-.24,v(e.restLength))),Math.min(n7,v(e.shortest*1.005)));this.slide[e.upper]=Math.max(-.24,Math.min(b,v((e.upperLength+e.lowerLength)*.995)))*(1-h),m.addScaledVector(a,this.slide[e.upper]),r.multiply(i.setFromAxisAngle(b5,d.lift*e.amplitude)),o.copy(e.ankle).applyQuaternion(r).add(e.contact),o.x+=n.aside[p],o.z+=d.z,o.y+=f.y+d.lift*((.03+.33*e.amplitude)*Math.min(1,this.skeleton.stride)+g.rise)}h>0&&(this.airTarget(e,t,m,c),h<1?o.lerp(c,h):o.copy(c),this.terrain.medium!==`surface`&&(o.y=Math.max(o.y,f.y*(1-h)+this.floor*h+e.ankle.y))),u.copy(this.worldRotation[t]).invert();let _=o.sub(m).applyQuaternion(u),v=e.upperLength,y=e.lowerLength,b=Math.max(e.shortest,Math.min(_.length(),(v+y)*.99999)),x=i.setFromUnitVectors(e.restDir,_.normalize());_.copy(e.restDir);let S=(v*v-y*y+b*b)/(2*b),C=Math.sqrt(Math.max(0,v*v-S*S));s.set(0,0,e.bend),s.addScaledVector(_,-s.dot(_)).normalize(),c.copy(_).multiplyScalar(S).addScaledVector(s,C),l.copy(_).multiplyScalar(b).sub(c);let{local:w,worldRotation:T,worldPosition:E}=this;w[e.upper].setFromUnitVectors(e.upperDir,c.normalize()).premultiply(x),a.setFromUnitVectors(e.lowerDir,l.normalize()).premultiply(x),w[e.lower].copy(w[e.upper]).invert().multiply(a),T[e.upper].multiplyQuaternions(T[t],w[e.upper]),T[e.lower].multiplyQuaternions(T[e.upper],w[e.lower]),E[e.lower].copy(this.offsets[e.lower]).applyQuaternion(T[e.upper]).add(m),E[e.foot].copy(this.offsets[e.foot]).applyQuaternion(T[e.lower]).add(E[e.lower]);let D=i.setFromAxisAngle(b5,n.limbs[p*4+3]);h===1?w[e.foot].copy(D):(w[e.foot].copy(T[e.lower]).invert().multiply(r),h>0&&w[e.foot].slerp(D,h)),T[e.foot].multiplyQuaternions(T[e.lower],w[e.foot])}motionOf(e){return l3[this.skeleton.selection[e]].parts[e].motion}driverFor(e){let t=(e,t,n=0)=>Math.sin(e.time*t*Math.PI*2-n),n=new xn,r=(e,t,r)=>r===0?e:e.multiply(n.setFromAxisAngle(t,r));switch(e){case`pelvis`:return(e,t,n)=>r(n.setFromAxisAngle(b5,-t.curl),x5,t.wriggle);case`spine`:return(e,t,n)=>r(n.setFromAxisAngle(b5,.3*t.curl),x5,-.2*t.wriggle);case`chest`:return(e,t,n)=>r(n.setFromAxisAngle(b5,.7*t.curl),x5,-.35*t.wriggle);case`neck`:case`nape`:return(e,n,r)=>r.setFromAxisAngle(b5,.4*C5*t(e,.24)+.36*n.neck-.3*n.curl*(1-n.touch));case`head`:return(e,n,i)=>r(i.setFromAxisAngle(x5,2.5*(1-.6*Math.min(1,n.effort))*t(e,.09)*C5+.3*n.wriggle),b5,.28*n.neck)}let[i,a]=e.split(`.`);if(!a)return;let o=i,{frequency:s,amplitude:c,ears:l}=this.motionOf(o),u=c*C5;if(o.startsWith(`leg`)){if(this.skeleton.legSlots.includes(o))return;let e=o.endsWith(`Left`)?1:-1;if(!this.skeleton.bones.some(e=>e.name===`${o}.foot`))return(t,n,r)=>r.setFromAxisAngle(S5,e*u*n.fins*Math.sin(t.beat*s*Math.PI*2));let t=e>0?0:4,n=new U(Math.cos(_x),e*Math.sin(_x),0);if(a===`upper`){let{prone:n}=this.figure.plan,i=new U(0,Math.sin(n),Math.cos(n));return(n,{arms:a},o)=>{o.setFromAxisAngle(i,e*a[t+3]),r(r(o,b5,a[t]),S5,e*(a[t+1]-_x))}}return a===`lower`?(e,{arms:r},i)=>i.setFromAxisAngle(n,-r[t+2]):(e,t,r)=>r.setFromAxisAngle(n,62*C5)}if(o===`wings`){let e=a.endsWith(`L`)?1:-1,t=a.startsWith(`arm`)?0:a.startsWith(`hand`)?1:2,n=u*[1,1.2,.8][t];return(i,a,o)=>r(o.setFromAxisAngle(x5,t===0?e*a.wingFold:0),S5,e*n*a.wings*Math.sin(i.beat*s*Math.PI*2-t*.7))}if(o===`tail`||o===`nose`&&a.startsWith(`seg`)){let{shapes:n,bones:i}=this.skeleton,c=i.findIndex(t=>t.name===e),l=n.find(e=>e.bone===c);if((l==null?void 0:l.kind)!==`capsule`)return;let d=new U(...l.to).sub(new U(...l.from)).normalize().cross(b5).normalize(),f=Number(a.slice(3)),p=i.filter(e=>e.name.startsWith(`${o}.seg`)).length,m=1.6*(f+1)/p/2,h=o===`nose`;return(e,n,i)=>{if(i.setFromAxisAngle(d,u*m*t(e,s,f*.55)),h){r(i,b5,u*m*(.45+.3*Math.min(1,n.effort))*t(e,s*.7,f*.7+1)+n.trunk/p);return}let a=Math.sin(e.phase*Math.PI*2-.9-f*.7);r(r(i,b5,n.tail/p+n.fluke*m*a),x5,n.tailWave*m*a)}}if(o===`nose`)return(e,n,r)=>r.setFromAxisAngle(b5,u*t(e,s)*Math.max(0,t(e,.15)));if(a===`jaw`){var d,f;let e=this.motionOf(`mouth`),t=(d=(f=this.skeleton.jaw)==null?void 0:f.angle)==null?0:d;return(n,r,i)=>i.setFromAxisAngle(b5,o7(n.time,e).angle*C5+r.gape-t)}if(a.startsWith(`tongue`)){let e=this.motionOf(`mouth`),t=[-6,3,30][Number(a.slice(6))]*C5;return(n,r,i)=>i.setFromAxisAngle(b5,t*o7(n.time,e).pant)}if(l&&l!==`still`){let e=o===`earLeft`?1:-1,n=a===`tip`?.8:0,i=a===`tip`?.5:1;return l===`fan`?(o,c,l)=>{let d=o.still?a===`base`?o.still.ears*C5:0:-u*i*(.5+.5*t(o,s,n))+.45*i*c.earsBack;r(l.setFromAxisAngle(x5,e*d),S5,e*i*.8*c.earFlap)}:(a,o,c)=>{let l=Math.max(0,t(a,.17,e))**2,d=.5*Math.min(1.4,o.effort)*Math.sin(a.phase*Math.PI*4-n);r(c.setFromAxisAngle(S5,e*u*i*(l*t(a,s*2,n)+d)),b5,-.6*i*o.earsBack)}}if(a.endsWith(`Lid`)){let t=this.skeleton.details.find(({detail:t})=>t.kind===`eye`&&`${o}.${t.lidBone}`===e),n=(t==null?void 0:t.detail.kind)===`eye`?t.detail.yaw*t.frame.side*C5:0,r=new U(Math.cos(n),0,-Math.sin(n));return(e,t,n)=>n.setFromAxisAngle(r,-e7*(1-function(e,t){let n=(e+.4/t)%(1/t);return n<w5?Math.sin(Math.PI*n/w5):0}(e.time,s)))}}},c7={knee:[.18,.82],ankle:[.15,.7]};function l7(e,t,n,r,i,a,o,s,c,[l,u],d){let f=u7(a[1]-o[1],a[2]-o[2]),p=u7(s[1]-o[1],s[2]-o[2]),m=d7(f,p,c),h=m>Math.PI*1.05?d*.3:d;return{index:e,slot:t,kind:n,upper:r,lower:i,pivot:o,up:f,down:p,turn:c,angle:m,from:c7[n][0],to:c7[n][1],radius:l,radiusAbove:u,length:Math.hypot(a[1]-o[1],a[2]-o[2]),softness:h}}function u7(e,t){let n=Math.hypot(e,t)||1;return[e/n,t/n]}function d7(e,t,n){let r=Math.atan2(e[0]*t[1]-e[1]*t[0],e[0]*t[0]+e[1]*t[1])*n;return r<0?r+Math.PI*2:r}function f7({selection:e,frames:t,legSlots:n}){return n.flatMap(n=>{var r;let i=t[n],a=l3[e[n]].parts[n];return((r=a.muscles)==null?[]:r).map(e=>{var t;return{slot:n,role:e.role,from:mx(i,e.from),to:mx(i,e.to),height:gx(i,e.height),reach:gx(i,e.reach),tone:(t=a.tone)==null?0:t}})})}var p7=24,m7=Math.ceil((p7+2)/4),h7=.07,g7=1/120,_7={rise:.32,roll:.45},v7=class{constructor(e,t){this.frequency=e,this.damping=t,this.value=0,this.speed=0}step(e){let t=this.frequency*Math.PI*2;this.speed-=e,this.speed-=(t*t*this.value+2*this.damping*t*this.speed)*g7,this.value+=this.speed*g7}reset(){this.value=this.speed=0}},y7=class{constructor(e){this.fastest=e,this.last=NaN,this.slope=0,this.speed=0}moveTo(e,t){let n=Number.isNaN(this.last)||!(t>0)?0:(e-this.last)/t;this.slope=this.fastest*Math.tanh(n/this.fastest),this.last=e}kick(){let e=(this.slope-this.speed)*.25;return this.speed+=e,e}reset(e){this.last=e,this.slope=this.speed=0}},b7=class{constructor(e){this.data=new Float32Array(m7*16),this.ears=[0,0],this.springs={bellyY:new v7(1.9,.2),bellyX:new v7(1.6,.2),looseY:new v7(2.4,.22),looseX:new v7(2.1,.22),earLeft:new v7(2.2,.25),earRight:new v7(2.2,.25)},this.time=NaN,this.left=0,this.height=new y7(_7.rise),this.side=new y7(_7.roll),this.between=new xn,this.down=[0,0],this.joints=function(e){return e.legSlots.flatMap(t=>{var n;let r=vx.indexOf(t)*2,{upper:i,lower:a,foot:o,contact:s}=e.legs[t],c=t=>e.bones[t].rest,l=(n=l3[e.selection[t]].parts[t].softness)==null?.5:n,u=(t,n)=>{let r=e.shapes.find(e=>e.bone===t&&e.kind===`capsule`);return r?r.radii[n]:.1*d3},d=c(i)[2]+(c(o)[2]-c(i)[2])*(c(a)[1]-c(i)[1])/(c(o)[1]-c(i)[1]),f=c(a)[2]>=d?-1:1;return[l7(r,t,`knee`,i,a,c(i),c(a),c(o),f,[u(i,1),u(i,0)],l),l7(r+1,t,`ankle`,a,o,c(a),c(o),[s[0],s[1],s[2]+.04],-1,[u(a,1),u(a,0)],l*.6)]})}(e),this.muscles=f7(e),this.looseness=.6+this.joints.reduce((e,{softness:t})=>e+t,0)/Math.max(1,this.joints.length),this.chest=e.bones.findIndex(e=>e.name===`chest`)}update(e,t){let n=t.time-this.time,r=!(n>=0&&n<.5);this.time=t.time,this.updateJoints(e),this.updateMuscles(e,t,r?1:1-Math.exp(-n/h7)),this.updateSprings(e,r?NaN:n)}flexion(e){return this.data[e*8+3]}tensionOf(e){return this.data[64+e]}updateJoints(e){this.joints.forEach(t=>{let n=t.index,r=this.between.copy(e.worldRotation[t.upper]).invert().multiply(e.worldRotation[t.lower]),[i,a]=t.down,{x:o,y:s,z:c,w:l}=r,u=this.down;u[0]=(1-2*(o*o+c*c))*i+2*(s*c-l*o)*a,u[1]=2*(s*c+l*o)*i+(1-2*(o*o+s*s))*a;let d=d7(t.up,u,t.turn),f=e.worldPosition[t.lower],p=e.worldRotation[t.lower];this.data.set([f.x,f.y,f.z,t.angle-d],n*8),this.data.set([1-2*(p.y*p.y+p.z*p.z),2*(p.x*p.y+p.w*p.z),2*(p.x*p.z-p.w*p.y),0],n*8+4)})}updateMuscles({figure:e},t,n){let r=t.still?0:e.effort,i=e.gait.share*(1-e.air);this.muscles.forEach((t,a)=>{let o=this.flexion(vx.indexOf(t.slot)*2),s=function(e,t,n,r){let i=Math.min(1,Math.max(-.3,t/.8)),a=e===`flexor`?1.35*i-.3*n*r:e===`extensor`?.55*n*r-1.2*i:(1.25*n-.45)*r;return Math.min(1,Math.max(-1,a))}(t.role,o,i*function(e,t){if(e>=t)return 0;let n=e/t;return e0(Math.max(0,Math.min(1,Math.min(n,1-n)*6)))}(e.steps[T_(t.slot)],e.gait.duty),r),c=s>0?t.tone+(1-t.tone)*s:t.tone*(1+s)+s,l=64+a;this.data[l]+=(c-this.data[l])*n})}updateSprings(e,t){let{springs:n,height:r,side:i,looseness:a}=this,o=e.worldRotation[this.chest],s=2*(o.x*o.y+o.w*o.z);if(Number.isNaN(t)){for(let e of Object.values(n))e.reset();r.reset(e.rootOffset),i.reset(s),this.left=0}else for(r.moveTo(e.rootOffset,t),i.moveTo(s,t),this.left+=t;this.left>=.008332333333333334;){this.left-=g7;let e=r.kick()*a,t=i.kick()*a;n.bellyY.step(11*e),n.bellyX.step(-11*t),n.looseY.step(13*e),n.looseX.step(-14*t),n.earLeft.step(34*e-12*t),n.earRight.step(34*e+12*t)}let c=(e,t)=>t*Math.tanh(e/t),l=p7*4;this.data[l]=c(n.bellyX.value,.115),this.data[l+1]=c(n.bellyY.value,.115),this.data[l+4]=c(n.looseX.value,.09),this.data[l+5]=c(n.looseY.value,.09),this.ears[0]=c(n.earLeft.value,.32),this.ears[1]=c(n.earRight.value,.32)}};function x7({bones:e},t){let n=e.map(({rest:e},n)=>new G().makeRotationFromQuaternion(t.worldRotation[n]).setPosition(t.worldPosition[n]).multiply(new G().makeTranslation(-e[0],-e[1],-e[2])).elements),r=(e,[t,r,i],a)=>{let o=n[e];return[o[0]*t+o[4]*r+o[8]*i+o[12]*a,o[1]*t+o[5]*r+o[9]*i+o[13]*a,o[2]*t+o[6]*r+o[10]*i+o[14]*a]};return{move:r,blend:({boneIndices:e,boneWeights:t},n,i,a)=>{let o=[0,0,0];for(let s=0;s<4;s++){let c=t[n*4+s];if(c===0)continue;let l=r(e[n*4+s],i,a);for(let e=0;e<3;e++)o[e]+=l[e]*c}return o}}}var S7=.6,C7=.34,w7=.55;function T7(e,t,n,r,i,a){let{fold:o,muscles:s}=e,c=Math.floor(o[t*4]),l=o[t*4]-c,u=i[c*8+3],d=Math.min(1.6,Math.max(C7,1-u*o[t*4+2])),f=(1/Math.sqrt(d)-1)*l,p=e=>{let n=i[64+s[t*4+e]];return n>0?n:n*S7},m=p(0),h=p(2),g=m*s[t*4+1]+h*s[t*4+3],_=[n[0]+r[0]*g,n[1]+r[1]*g,n[2]+r[2]*g],v=[0,1,2].map(n=>r[n]-m*e.muscleSlopeA[t*3+n]-h*e.muscleSlopeB[t*3+n]-f*e.foldSlope[t*3+n]),y=a(_,1);if(l>0){let e=i.subarray(c*8,c*8+3),n=i.subarray(c*8+4,c*8+7),r=[y[0]-e[0],y[1]-e[1],y[2]-e[2]],a=r[0]*n[0]+r[1]*n[1]+r[2]*n[2],s=o[t*4+1],d=Math.sqrt(1-2*s*(1-s)*(1-Math.cos(u))),p=(1-l+l/d)*(1+f*o[t*4+3]),m=1+f*w7*Math.max(0,o[t*4+3]);for(let t=0;t<3;t++){let i=n[t]*a;y[t]=e[t]+(r[t]-i)*p+i*m}}for(let n=0;n<2;n++){let r=e.sway[t*2+n];for(let e=0;e<3;e++)y[e]+=i[(p7+n)*4+e]*r}let b=a(v,0),x=Math.hypot(b[0],b[1],b[2])||1;return{position:y,normal:[b[0]/x,b[1]/x,b[2]/x]}}var E7=[58,48,44],e9=.74,t9=.09,n9=t0(`walk`,{time:1,still:{feet:{legFrontLeft:.3,legFrontRight:-.38,legHindLeft:-.3,legHindRight:.38},ears:20}}),r9={trot:{phase:.96},gallop:{phase:.36},race:{phase:.38},jump:{phase:.68},stumble:{phase:1.42},roll:{turn:.9},fall:{phase:.45},fly:{phase:.1,beat:.35},hover:{time:1.6},swim:{phase:.1},dive:{phase:.17}};function i9(e){let t=r9[e];return t?t0(e,a({time:1},t)):n9}function a9(e,{terrain:t,travel:n,motion:r=`stand`},i){let o=new s7(e,t);o.update(a(a({},i9(r)),{},{ground:n}));let{carry:s,figure:c}=o;return a(a({},i),{},{target:i.target.clone().add(s),distance:i.distance*c.room})}function o9(e,t,{terrain:n,travel:r,motion:i=`stand`}={terrain:u6,travel:0}){let{skeleton:o,mesh:s,details:c}=e,l=new s7(o,n),u=a(a({},i9(i)),{},{ground:r});l.update(u);let d=new b7(o);d.update(l,u);let f=s.positions.length/3,p=f+c.bones.length,{positions:m,normals:h}=d9(e,l,d,p),[g,_,v,y]=[-1/0,1/0,-1/0,1/0];for(let e=0;e<p;e++)g=Math.max(g,m[e*3+2]),_=Math.min(_,m[e*3+2]),v=Math.max(v,m[e*3+1]),y=Math.min(y,m[e*3+1]);let b=Math.max(1,Math.round(t/95)),x=(b+2)/t;g+=x,v+=x;let S=Math.ceil((g-_+x)*t),C=Math.ceil((v-y+x)*t),w=new Float32Array(S*C).fill(-1/0),T=new Int32Array(S*C).fill(-1),E=new Float32Array(S*C),D=new Float32Array(S*C),O=s.indices.length/3,k=O+c.indices.length/3,A=(e,t)=>e<O?s.indices[e*3+t]:c.indices[(e-O)*3+t]+f;for(let e=0;e<k;e++){let[n,r,i]=[A(e,0)*3,A(e,1)*3,A(e,2)*3],a=(g-m[n+2])*t,o=(v-m[n+1])*t,s=(g-m[r+2])*t,c=(v-m[r+1])*t,l=(g-m[i+2])*t,u=(v-m[i+1])*t,d=(s-a)*(u-o)-(l-a)*(c-o);if(d===0)continue;let f=Math.min(S-1,Math.floor(Math.max(a,s,l))),p=Math.min(C-1,Math.floor(Math.max(o,c,u)));for(let t=Math.max(0,Math.ceil(Math.min(o,c,u)));t<=p;t++)for(let p=Math.max(0,Math.ceil(Math.min(a,s,l)));p<=f;p++){let f=((p-a)*(u-o)-(l-a)*(t-o))/d,h=((s-a)*(t-o)-(p-a)*(c-o))/d;if(f<0||h<0||f+h>1)continue;let g=m[n]*(1-f-h)+m[r]*f+m[i]*h,_=t*S+p;g<=w[_]||(w[_]=g,T[_]=e,E[_]=f,D[_]=h)}}let j=Uint8Array.from(o.bones,({name:e})=>+!!/Right\./.test(e)),M=new Uint8ClampedArray(S*C*4),N=o.surfaces.length,ee=o.surfaces.map(e=>{let{color:t,under:n=t,pattern:r}=b0(e);return{top:c9(t),under:c9(n),pattern:r&&{kind:r.kind,color:c9(r.color)}}});for(let e=0;e<C;e++)for(let t=0;t<S;t++){let n=e*S+t;if(s9(w,S,C,t,e,b)){M.set(E7,n*4),M[n*4+3]=255;continue}let r=T[n];if(r<0)continue;let[i,a,l]=[A(r,0),A(r,1),A(r,2)],u=E[n],d=D[n],p=1-u-d,m,g,_=1;if(r<O){let e=0,t=-1,n=0,r=0;for(let o=0;o<N;o++){let c=s.surfaceWeights[i*N+o]*p+s.surfaceWeights[a*N+o]*u+s.surfaceWeights[l*N+o]*d;c>t?([n,r]=[e,t],[e,t]=[o,c]):c>r&&([n,r]=[o,c])}let c=ee[e],f=r>.4?ee[n]:c;g=s.boneIndices[i*4];let v=h[i*3+1]*p+h[a*3+1]*u+h[l*3+1]*d;_=v>.62?1.1:v<-.3?.84:1;let y=h[i*3+2]*p+h[a*3+2]*u+h[l*3+2]*d,b=v*Math.cos(o.pitch)-y*Math.sin(o.pitch),x=b<-.12?`under`:`top`;if(m=l9(c[x],f[x]),c.pattern&&(b>-.3||c.under===c.top)){let e=e=>s.positions[i*3+e]*p+s.positions[a*3+e]*u+s.positions[l*3+e]*d;S0(c.pattern.kind,e(0),e(1),e(2))>.5&&(m=c.pattern.color)}}else{let e=(i-f)*3;m=[u9(c.colors[e]),u9(c.colors[e+1]),u9(c.colors[e+2])],g=c.bones[i-f]}j[g]&&(_*=e9),M[n*4]=m[0]*_,M[n*4+1]=m[1]*_,M[n*4+2]=m[2]*_,M[n*4+3]=255}return{width:S,height:C,pixels:M,front:g,top:v}}function s9(e,t,n,r,i,a){let o=e[i*t+r];for(let s=-a;s<=a;s+=a)for(let c=-a;c<=a;c+=a){let a=r+c,l=i+s;if(!(a<0||l<0||a>=t||l>=n)&&e[l*t+a]-o>t9)return!0}return!1}var c9=e=>[e>>16&255,e>>8&255,e&255],l9=(e,t)=>e===t?e:e.map((e,n)=>(e+t[n])/2);function u9(e){return 255*(e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055)}function d9({skeleton:e,mesh:t,details:n,tissue:r},i,a,o){let s=x7(e,i),c=new Float32Array(o*3),l=new Float32Array(o*3),u=t.positions.length/3,d=(e,t)=>[e[t*3],e[t*3+1],e[t*3+2]];for(let e=0;e<u;e++){let n=T7(r,e,d(t.positions,e),d(t.normals,e),a.data,(n,r)=>s.blend(t,e,n,r));c.set(n.position,e*3),l.set(n.normal,e*3)}return n.bones.forEach((e,t)=>{c.set(s.move(e,d(n.positions,t),1),(u+t)*3),l.set(s.move(e,d(n.normals,t),0),(u+t)*3)}),{positions:c,normals:l}}var f9=13e5;function p9(e,{front:t,top:n,width:r,height:i},o,s,c,l){let[u,d]=[r/o/2,i/o/2],f=.46*Math.min(c/u,l/d),p=e.distance*Math.max(1,s/f),m=Math.min(s,f),h=(e,t,n,r)=>{let i=Math.max(0,.47*r/m-n);return Math.min(t+i,Math.max(t-i,e))},g=e.target.clone();return g.z=h(g.z,t-u,u,c),g.y=h(g.y,n-d,d,l),a(a({},e),{},{distance:p,target:g})}var m9=class{constructor(e){this.canvas=e,this.picture=null}draw(e,t,n,{width:r,height:i,inset:a},{ground:o,time:s},c){let l=this.canvas.getContext(`2d`);if(!l)return;let u=new ux(t),d={terrain:u.terrain,travel:o,motion:c},f=a9(e.skeleton,d,n),p=Math.abs(f.target.y-n.target.y)<.9,m=i-a,h=e=>m/(2*Math.tan(35*Math.PI/360)*e),g=Math.min(2,window.devicePixelRatio||1);this.canvas.width=Math.round(r*g),this.canvas.height=Math.round(i*g),l.setTransform(g,0,0,g,0,0);let _=Math.min(h(f.distance)*g*2,Math.sqrt(f9/(5.4*3.5))),{profile:v,layer:y}=this.render(e,_,d);(e=>r9[e]!==void 0)(c)&&(f=p9(f,v,_,h(f.distance),r,m));let b=h(f.distance),{shapes:x,swims:S}=e.skeleton,C=sb(x,S),w={width:r,free:m,height:i,metre:b,distance:f.distance,center:[f.target.z,f.target.y],travel:o,time:s,level:C,hull:cb(x,C),wet:p};u.drawBehind(l,w),l.imageSmoothingQuality=`high`,l.drawImage(y,r/2+(f.target.z-v.front)*b,m/2+(f.target.y-v.top)*b,v.width*b/_,v.height*b/_),u.drawBefore(l,w)}release(){this.picture=null,this.canvas.width=this.canvas.height=0}render(e,t,n){let r=this.picture;if((r==null?void 0:r.data)===e&&r.scale===t&&r.at.terrain===n.terrain&&r.at.travel===n.travel&&r.at.motion===n.motion)return r;let i=o9(e,t,n),a=document.createElement(`canvas`);return a.width=i.width,a.height=i.height,a.getContext(`2d`).putImageData(new ImageData(i.pixels,i.width,i.height),0,0),this.picture={data:e,scale:t,at:n,profile:i,layer:a}}},h9=e=>e.toFixed(6),g9=`
  attribute vec4 fold;
  attribute vec4 muscles;
  attribute vec3 muscleSlopeA;
  attribute vec2 sway;
  #ifdef FINE_TISSUE
    attribute vec3 foldSlope;
    attribute vec3 muscleSlopeB;
  #endif
  vec4 animalData(int i) {
    int size = textureSize(boneTexture, 0).x;
    return texelFetch(boneTexture, ivec2(i % size, i / size), 0);
  }
  float muscleTension(float index) {
    int i = int(index + 0.5);
    float value = animalData(16 + i / 4)[i % 4];
    return value > 0.0 ? value : value * ${h9(S7)};
  }`,_9=`
  int jointIndex = int(floor(fold.x));
  float jointShare = fract(fold.x);
  vec4 jointPivot = jointShare > 0.0 ? animalData(jointIndex * 2) : vec4(0.0);
  float squeezeGain = (inversesqrt(clamp(1.0 - jointPivot.w * fold.z, ${h9(C7)}, 1.6)) - 1.0) * jointShare;
  float tensionA = muscles.y > 0.0 ? muscleTension(muscles.x) : 0.0;
  float tensionB = 0.0;
  #ifdef FINE_TISSUE
    if (muscles.w > 0.0) tensionB = muscleTension(muscles.z);
  #endif`,v9=`
  objectNormal -= tensionA * muscleSlopeA;
  #ifdef FINE_TISSUE
    objectNormal -= tensionB * muscleSlopeB + squeezeGain * foldSlope;
  #endif`,y9=`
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
    float lateral = 1.0 + squeezeGain * ${h9(w7)} * max(0.0, fold.w);
    skinned.xyz = jointPivot.xyz + (fromPivot - sideways) * radial + sideways * lateral;
  }
  if (sway.x > 0.0) skinned.xyz += animalData(${p7}).xyz * sway.x;
  if (sway.y > 0.0) skinned.xyz += animalData(${p7+1}).xyz * sway.y;
  transformed = (bindMatrixInverse * skinned).xyz;
  #if defined(USE_COLOR) || defined(USE_COLOR_ALPHA)
    // Little light reaches the flanks of a tense muscle and the bottom of a fold.
    float flank = min(1.0, length(muscleSlopeA) * abs(tensionA));
    float crease = fold.z > 0.0 ? clamp(squeezeGain * (1.0 - fold.w), 0.0, 1.0) : 0.0;
    vColor.rgb *= (1.0 - ${h9(.75)} * flank) * (1.0 - ${h9(.7)} * crease) * (1.0 + 2.2 * tensionA * muscles.y);
  #endif`;function b9(e,t){e.vertexShader=(t?`#define FINE_TISSUE
`:``)+e.vertexShader.replace(`#include <skinning_pars_vertex>`,`#include <skinning_pars_vertex>
${g9}`).replace(`#include <skinbase_vertex>`,`#include <skinbase_vertex>
${_9}`).replace(`#include <skinnormal_vertex>`,`${v9}
#include <skinnormal_vertex>`).replace(`#include <skinning_vertex>`,y9)}var x9=class extends _c{constructor(e,t,n){super([...Array.from({length:m7},()=>new pc),...e]),this.soft=t,this.root=n}update(){var e;super.update();let t=this.boneMatrices;if(!t)return;t.set(this.soft.data);let n=(e=this.root.parent)==null?void 0:e.matrixWorld.elements;if(n)for(let e=0;e<8;e++)for(let r=0;r<3;r++)t[e*8+r]+=n[12+r]}},S9={skin:[1,0,0,0,0,0],soft:[0,0,0,0,0,0],folds:[1,0,1,0,0,0],fur:[0,1,0,0,0,0],wet:[0,0,0,1,0,0],smooth:[0,0,0,1,0,0],scales:[0,0,0,0,1,0],feathers:[0,0,0,0,0,1]},C9=class{constructor(e,t){this.data=e,this.body=new To;let{mesh:n,paint:r,details:i,skeleton:a}=e,{colors:o}=r,s=i.bones.length,c=new Uint8Array(s*4),l=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*4]=i.bones[e],l[e*4]=1;if(this.triangles=(n.indices.length+i.indices.length)/3,t){eS(this.body,n.positions,n.normals,o,n.boneIndices,n.boneWeights,n.indices),w9(this.body,e.tissue,0,!0);let[t,s]=function(e,t){let n=t.map(e=>S9[b0(e).kind]),r=e.length/n.length,i=new Float32Array(r*4),a=new Float32Array(r*2);for(let t=0;t<r;t++)n.forEach((r,o)=>{let s=e[t*n.length+o];if(s!==0){for(let e=0;e<4;e++)i[t*4+e]+=r[e]*s;for(let e=0;e<2;e++)a[t*2+e]+=r[4+e]*s}});return[i,a]}(n.surfaceWeights,a.surfaces);this.body.setAttribute(`surfaceMix`,new so(t,4)),this.body.setAttribute(`surfaceMore`,new so(s,2)),T9(this.body,r,0),this.details=new To,eS(this.details,i.positions,i.normals,i.colors,c,l,i.indices),this.details.setAttribute(`gloss`,new so(i.gloss,1));return}this.details=null;let u=n.positions.length/3;eS(this.body,E9(n.positions,i.positions),E9(n.normals,i.normals),E9(o,i.colors),Uint8Array.from([...n.boneIndices,...c]),E9(n.boneWeights,l),Uint32Array.from([...n.indices,...i.indices.map(e=>e+u)])),w9(this.body,e.tissue,s,!1),T9(this.body,r,s)}dispose(){var e;this.body.dispose(),(e=this.details)==null||e.dispose()}};function w9(e,t,n,r){let i=(r,i)=>{let a=n>0?E9(t[r],new Float32Array(n*i)):t[r];e.setAttribute(r,new so(a,i))};i(`fold`,4),i(`muscles`,4),i(`muscleSlopeA`,3),i(`sway`,2),r&&(i(`foldSlope`,3),i(`muscleSlopeB`,3))}function T9(e,{patternColor:t,patternMix:n},r){e.setAttribute(`patternColor`,new so(E9(t,new Float32Array(r*3)),3)),e.setAttribute(`patternMix`,new so(E9(n,new Float32Array(r*4)),4))}function E9(e,t){let n=new Float32Array(e.length+t.length);return n.set(e),n.set(t,e.length),n}function eS(e,t,n,r,i,a,o){e.setAttribute(`position`,new so(t,3)),e.setAttribute(`normal`,new so(n,3)),e.setAttribute(`color`,new so(r,3)),e.setAttribute(`skinIndex`,new so(i.map(e=>e+m7),4)),e.setAttribute(`skinWeight`,new so(a,4)),e.setIndex(new so(o,1))}var tS=class{constructor(e,t,n,r){this.group=new vi;let{bones:i}=e.data.skeleton;this.bones=i.map(({name:e,parent:t,rest:n})=>{let r=new pc;r.name=e;let a=t<0?[0,0,0]:i[t].rest;return r.position.set(n[0]-a[0],n[1]-a[1],n[2]-a[2]),r}),this.earTips=[`earLeft.tip`,`earRight.tip`].map(e=>this.bones.find(t=>t.name===e)),this.heights=this.bones.map(e=>e.position.y),this.depths=this.bones.map(e=>e.position.z),i.forEach(({parent:e},t)=>{e>=0&&this.bones[e].add(this.bones[t])}),this.group.add(this.bones[0]),this.group.updateMatrixWorld(!0),this.boneSet=new x9(this.bones,n,this.bones[0]);for(let[n,i]of[[e.body,t.body],[e.details,t.details]]){if(!n)continue;let a=new fc(n,i);a.bind(this.boneSet,this.group.matrixWorld),a.frustumCulled=!1,a.castShadow=a.receiveShadow=r,r&&n===e.body&&t.bodyDepth&&(a.customDepthMaterial=t.bodyDepth),this.group.add(a)}}apply(e,t){for(let t=0;t<this.bones.length;t++)this.bones[t].quaternion.copy(e.local[t]),this.bones[t].position.y=this.heights[t]+e.slide[t],this.bones[t].position.z=this.depths[t]+e.push[t];this.bones[0].position.copy(e.worldPosition[0]),t&&this.earTips.forEach((e,n)=>e==null?void 0:e.rotateZ(n===0?t[n]:-t[n]))}dispose(){this.boneSet.dispose(),this.group.removeFromParent()}},nS=90,rS=24,iS=new U(0,1,0),aS=new G,oS=new xn,sS=new U,cS=new U,lS=class{constructor(e){this.group=new vi,this.shown=NaN,this.plane=new tc(new dl(60,48),new El({color:0x9fb573})),this.plane.rotation.x=-Math.PI/2,this.plane.receiveShadow=e,this.tufts=new Ec(new pl(.05,.22,4),new El({color:8362581}),nS),this.tufts.frustumCulled=!1,this.spots=Array.from({length:nS},(e,t)=>({x:(t*.618034%1-.5)*16,z:t/nS*rS,size:.6+t*7%10/12,turn:t})),this.group.add(this.plane,this.tufts),this.update(0)}update(e){e!==this.shown&&(this.shown=e,this.spots.forEach(({x:t,z:n,size:r,turn:i},a)=>{let o=((n-e)%rS+rS)%rS;oS.setFromAxisAngle(iS,i),sS.set(t,.1*r,o-rS/2),this.tufts.setMatrixAt(a,aS.compose(sS,oS,cS.setScalar(r)))}),this.tufts.instanceMatrix.needsUpdate=!0)}dispose(){this.plane.geometry.dispose(),this.plane.material.dispose(),this.tufts.geometry.dispose(),this.tufts.material.dispose(),this.tufts.dispose()}};function uS(e){e.vertexShader=e.vertexShader.replace(`void main() {`,`attribute vec3 patternColor;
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
diffuseColor.rgb = mix(diffuseColor.rgb, vPatternColor, patternShare(vPatternPlace, vPatternMix));`)}function dS(e){let t=e;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}function fS(e,t,n){let r=dS(n),i=Float32Array.from({length:e*t},r);return(n,r)=>{let a=(n%1+1)%1*e,o=(r%1+1)%1*t,[s,c]=[Math.floor(a)%e,Math.floor(o)%t],[l,u]=[(s+1)%e,(c+1)%t],d=a-Math.floor(a),f=o-Math.floor(o),p=d*d*(3-2*d),m=f*f*(3-2*f),h=i[c*e+s]*(1-p)+i[c*e+l]*p,g=i[u*e+s]*(1-p)+i[u*e+l]*p;return h*(1-m)+g*m}}function pS(e,t){let n=0,r=t*28;for(let t=Math.floor(r);t<=Math.floor(r)+1;t++){let i=e*20+(t%2+2)%2*.5,a=i-Math.floor(i)-.5,o=r-t,s=1-Math.hypot(a*1.9,o*.92);s>0&&(n=Math.max(n,.35+.65*o*Math.min(1,s*5)))}return Math.min(1,Math.max(0,n))}function mS(e=512){let t=function(e,t){let n=dS(t),r=Float32Array.from({length:968},n);return(t,n)=>{let i=t*e,a=n*e,o=9,s=9;for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let c=Math.floor(i)+n,l=Math.floor(a)+t,u=((l%e+e)%e*e+(c%e+e)%e)*2,d=Math.hypot(c+r[u]-i,l+r[u+1]-a);d<o?[o,s]=[d,o]:d<s&&(s=d)}return s-o}}(22,1),n=fS(8,8,2),r=fS(128,8,3),i=fS(256,16,4),a=fS(6,6,5),o=new Uint8Array(e*e*4);for(let s=0;s<e;s++)for(let c=0;c<e;c++){let l=c/e,u=s/e,d=(n(l,u)-.5)*.05,f=Math.min(1,t((l+d+1)%1,(u-d+1)%1)*3.2),p=(a(l,u)-.5)*.06,m=.6*r(l+p,u)+.4*i(l+p,u),h=(s*e+c)*4;o[h]=255*(.8*Math.sqrt(f)+.2*n(l*4,u*4)),o[h+1]=255*m,o[h+2]=255*a(l,u),o[h+3]=255*pS(l,u)}return o}var hS,gS=([e,t,n])=>new K().setRGB(e,t,n),_S=class{constructor(e,t){if(this.group=new vi,this.uniforms={travel:{value:0},time:{value:0},period:{value:48},lift:{value:0},swell:{value:0},eye:{value:new H},drift:{value:0}},this.hull={value:new U(0,1,1)},this.wet={value:1},this.atmosphere=o8(e,t),this.landscape=E8(e.backdrop,t),this.atSea=e.backdrop===`water`,this.needsBlob=!t&&!this.landscape.mesh,this.uniforms.period.value=this.landscape.period,this.uniforms.swell.value=this.atSea?.07:0,this.shade=t||this.atSea?0:.78,this.spot={value:this.shade},this.sky=this.add(this.skyGeometry(e),this.skyMaterial(),0),this.landscape.mesh){let n=this.add(this.landGeometry(),this.landMaterial(e),0);n.receiveShadow=t}else if(t){let e=this.add(new ml(24,24).rotateX(-Math.PI/2),new hl({opacity:.32}),1);e.receiveShadow=!0}this.atSea&&this.add(this.seaGeometry(t),this.seaMaterial(),2);let n=nx(e);n&&this.add(this.particleGeometry(n,t),this.particleMaterial(n),3)}update({travel:e,time:t,eye:n,level:r,hull:i,height:a}){let{uniforms:o,landscape:s}=this;o.travel.value=e%s.period,o.time.value=t%3600,o.lift.value=this.atSea?r:-s.terrain.base(e),o.eye.value.set(n.x,n.z),o.drift.value=t*p8%(Math.PI*2),this.hull.value.set(i.z,i.halfWidth,i.halfLength),this.wet.value=Math.max(0,1-Math.abs(a)/.9),this.spot.value=this.shade*vS(a),this.sky.position.copy(n)}dispose(){this.group.removeFromParent();for(let e of this.group.children)e.geometry.dispose(),e.material.dispose()}add(e,t,n){let r=new tc(e,t);return r.frustumCulled=!1,r.renderOrder=n,this.group.add(r),r}skyGeometry(e){let{position:t,color:n,drift:r}=_8(e,this.atmosphere);return yS({position:[t,3],color:[n,4],drift:[r,1]})}skyMaterial(){return new Cl({uniforms:{turn:this.uniforms.drift},vertexColors:!0,transparent:!0,depthWrite:!1,side:2,vertexShader:`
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
        }`})}landGeometry(){let{position:e,normal:t,color:n,place:r,trait:i}=this.landscape.mesh;return yS({position:[e,3],normal:[t,3],color:[n,3],place:[r,4],trait:[i,3]})}landMaterial(e){let{tint:t,glow:n,snow:r}=this.atmosphere,i=new El({vertexColors:!0,color:gS(t)}),a={glow:{value:n},snow:{value:r},spot:this.spot,caustics:{value:e.backdrop===`underwater`?.2:0}};return i.onBeforeCompile=e=>{Object.assign(e.uniforms,this.uniforms,a),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${sx}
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
totalEmissiveRadiance += vec3(1.0, 0.72, 0.36) * vGlow * glow;`)},i}seaGeometry(e){let t=e?48:28,n=[0,1.5,3,5,8,13,22,40,95],r=[],i=(e,n)=>[Math.sin(n/t*Math.PI*2)*e,0,Math.cos(n/t*Math.PI*2)*e];for(let e=1;e<n.length;e++)for(let a=0;a<t;a++){let[t,o,s,c]=[i(n[e-1],a),i(n[e],a),i(n[e],a+1),i(n[e-1],a+1)];r.push(...t,...o,...s),e>1&&r.push(...t,...s,...c)}return yS({position:[Float32Array.from(r),3]})}seaMaterial(){let{sky:e,below:t,fog:n}=this.atmosphere,r=gS(e[2]).lerp(gS(t),.45);return new Cl({uniforms:{travel:this.uniforms.travel,time:this.uniforms.time,lift:this.uniforms.lift,hull:this.hull,wet:this.wet,deep:{value:gS(t)},light:{value:r},horizon:{value:gS(e[0])},foam:{value:gS(e[0]).lerp(new K(1,1,1),.45)},haze:{value:new dr(n[0],n[1],0,0)}},transparent:!0,vertexShader:`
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
        }`})}particleGeometry(e,t){let{seed:n,corner:r,shade:i}=function(e,t){let n=c6(31),[r,i,a]=[[],[],[]],o=Math.round(ex[e]*(t?1.8:1));for(let t=0;t<o;t++){let o=[n(),n(),n()],s=n(),c=n6(tx[e][t%tx[e].length]);for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])r.push(...o),i.push(e,t,s),a.push(...c)}return{seed:Float32Array.from(r),corner:Float32Array.from(i),shade:Float32Array.from(a)}}(e,t);return yS({position:[n,3],corner:[r,3],shade:[i,3]})}particleMaterial(e){let{fill:t,glow:n}=this.atmosphere,r=gS(t.sky).lerp(new K(1,1,1),.5).multiplyScalar(1-.35*n);return new Cl({uniforms:{travel:this.uniforms.travel,time:this.uniforms.time,period:this.uniforms.period,eye:this.uniforms.eye,bright:{value:r},speed:{value:{rain:-10,snow:-1.1,leaves:-1.2,bubbles:.9}[e]},style:{value:{rain:0,snow:1,leaves:2,bubbles:3}[e]},walls:{value:this.landscape.walls}},transparent:!0,depthWrite:!1,side:2,vertexShader:`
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
        }`})}},vS=e=>1/(1+.55*Math.max(0,e));function yS(e){let t=new To;for(let[n,[r,i]]of Object.entries(e))t.setAttribute(n,new so(r,i));return t}var bS=0xcfe3ee,xS=.38,SS={z:0,halfWidth:1,halfLength:1},CS=class{constructor(e,t,n=Math.min(window.devicePixelRatio||1,t===`highQuality`?2:1)){this.mode=t,this.scene=new ea,this.camera=new cd(35,1,.1,200),this.ground=null,this.surroundings=null,this.fill=new Cu,this.geometry=null,this.animals=[],this.count=1,this.width=1,this.height=1,this.travel=0,this.level=0,this.hull=SS,this.follow=new U,this.followed=NaN,this.reach=0,this.aim=new U,this.shifted=n0();let r=t===`highQuality`;this.renderer=new C_({antialias:r,powerPreference:`high-performance`}),this.renderer.setPixelRatio(n),this.renderer.shadowMap.enabled=r,this.renderer.shadowMap.type=2,this.canvas=this.renderer.domElement,e==null||e.append(this.canvas),this.sun=new dd,this.sun.castShadow=r,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.radius=5,this.sun.shadow.normalBias=.03,Object.assign(this.sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:1,far:25}),this.scene.add(this.fill,this.sun,this.sun.target),this.materials=function(e){var t;if(e===`performance`){let e=new El({vertexColors:!0});return e.onBeforeCompile=e=>{b9(e,!1),uS(e)},{body:e,details:e,bodyDepth:null,dispose:()=>e.dispose()}}let n=new mc((t=hS)==null?hS=mS():t,512,512);n.wrapS=n.wrapT=g,n.magFilter=S,n.minFilter=w,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let r=function(e){let t=new Tl({vertexColors:!0});return t.onBeforeCompile=t=>{t.uniforms.skinMap={value:e},b9(t,!0),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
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
        normal = bumped(-vViewPosition, normal, relief);`),uS(t)},t}(n),i=function(){let e=new Tl({vertexColors:!0});return e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float gloss;
varying float vGloss;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGloss = gloss;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGloss;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = mix(0.9, 0.12, vGloss);`)},e}(),a=new eu;return a.onBeforeCompile=e=>b9(e,!0),{body:r,details:i,bodyDepth:a,dispose(){a.dispose(),r.dispose(),i.dispose(),n.dispose()}}}(t),this.blobTemplate=r?null:function(){let e=new dl(1,24),t=[],n=new K(1844754);for(let e=0;e<26;e++)t.push(n.r,n.g,n.b,e===0?.62:0);e.setAttribute(`color`,new uo(t,4));let r=new tc(e,new us({vertexColors:!0,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.set(0,.01,.2),r.scale.set(1.5,2.7,1),r}(),this.setScenery(null)}setScenery(e){var t,n,r;let i=this.mode===`highQuality`;if((t=this.surroundings)==null||t.dispose(),(n=this.ground)==null||n.group.removeFromParent(),(r=this.ground)==null||r.dispose(),this.surroundings=this.ground=null,e){this.surroundings=new _S(e,i),this.scene.add(this.surroundings.group);let{sky:t,fog:n,fill:r,sun:a}=this.surroundings.atmosphere,o=new K().setRGB(...t[0]);this.scene.background=o,this.scene.fog=new Ei(o,...n),this.fill.color.setRGB(...r.sky),this.fill.groundColor.setRGB(...r.ground),this.fill.intensity=r.intensity,this.sun.color.setRGB(...a.color),this.sun.intensity=a.intensity,this.sun.position.set(...a.from)}else this.ground=new lS(i),this.scene.add(this.ground.group),this.scene.background=new K(bS),this.scene.fog=new Ei(bS,14,48),this.fill.color.set(0xe6f1ff),this.fill.groundColor.set(9144931),this.fill.intensity=i?1.5:1.7,this.sun.color.set(0xfff1da),this.sun.intensity=i?2.9:2.3,this.sun.position.set(5,9,6);for(let e of this.animals)e.poser.terrain=this.terrain,e.blob&&(e.blob.visible=this.showsBlob)}get terrain(){var e,t;return(e=(t=this.surroundings)==null?void 0:t.landscape.terrain)==null?u6:e}get showsBlob(){var e,t;return(e=(t=this.surroundings)==null?void 0:t.needsBlob)==null||e}floorAt(e,t){let{terrain:n}=this;return n.afloat?this.level:n.flat?0:n.height(e,t+this.travel)-n.base(this.travel)}detach(e){var t,n;return(t=(n=this.animals[0])==null?void 0:n.poser.detach(e))==null?e:t}get eye(){return this.camera.position}static gpuName(){var e;let t=document.createElement(`canvas`).getContext(`webgl2`);if(!t)return``;let n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER));return(e=t.getExtension(`WEBGL_lose_context`))==null||e.loseContext(),r}get animalTriangles(){var e,t;return(e=(t=this.geometry)==null?void 0:t.triangles)==null?0:e}get drawn(){let{calls:e,triangles:t}=this.renderer.info.render;return{calls:e,triangles:t}}get memory(){let{geometries:e,textures:t}=this.renderer.info.memory;return{geometries:e,textures:t}}get lost(){return this.renderer.getContext().isContextLost()}setAnimal(e){this.clear(),this.geometry=new C9(e,this.mode===`highQuality`),this.level=sb(e.skeleton.shapes,e.skeleton.swims),this.hull=cb(e.skeleton.shapes,this.level),this.reach=wS(e.skeleton),this.fillAnimals()}clear(){var e;this.clearAnimals(),(e=this.geometry)==null||e.dispose(),this.geometry=null}setAnimalCount(e){if(e===this.count)return;this.count=e,this.clearAnimals(),this.fillAnimals();let t=5+3*(Math.sqrt(e)-1);Object.assign(this.sun.shadow.camera,{left:-t,right:t,top:t,bottom:-t}),this.sun.shadow.camera.updateProjectionMatrix()}resize(e,t,n){(e!==this.width||t!==this.height)&&this.renderer.setSize(e,t,!1),this.width=e,this.height=t;let r=Math.max(1,t-n);this.camera.aspect=e/r,this.camera.setViewOffset(e,r,0,0,e,t)}render(e,t){var n,r,i,o;for(let{instance:e,poser:n,soft:r,timeShift:i}of this.animals){let a=i?Object.assign(this.shifted,t):t;i&&(a.time+=i,a.beat+=i,a.phase+=i),n.update(a),r.update(n,a),e.apply(n,this.mode===`highQuality`?r.ears:null)}this.travel=t.ground,(n=this.ground)==null||n.update(t.ground);let s=this.count===1?(r=this.animals[0])==null?void 0:r.poser:void 0,c=this.aim.copy(e.target),{distance:l}=e;if(s){let{figure:e,carry:n}=s;s.settle(c),this.catchUp(n,t.time,xS+.9*e.spin),c.add(this.follow),l=Math.max(l*e.room,e.spin*this.reach)}if(this.camera.position.copy(hb(a(a({},e),{},{distance:l,target:c}))),this.follow.y!==0){let{position:e}=this.camera;e.y=Math.max(e.y,this.floorAt(e.x,e.z)+.25)}this.camera.lookAt(c);let u=(i=s==null?void 0:s.carry.y)==null?0:i;this.blobTemplate&&(this.blobTemplate.material.opacity=vS(u)),(o=this.surroundings)==null||o.update({travel:t.ground,time:t.time,eye:this.camera.position,level:this.level,hull:this.hull,height:u}),this.renderer.render(this.scene,this.camera)}catchUp(e,t,n){let r=t-this.followed;this.followed=t,r>=0&&r<.5?this.follow.lerp(e,1-Math.exp(-r/n)):this.follow.copy(e)}projectBone(e,t){var n;let r=(n=this.animals[0])==null?void 0:n.poser;if(!r)return null;let i=t.clone().applyQuaternion(r.worldRotation[e]).add(r.worldPosition[e]),a=i.distanceTo(this.camera.position),o=i.clone().project(this.camera);return o.z>1?null:{x:(o.x+1)/2*this.width,y:(1-o.y)/2*this.height,distance:a,point:i}}projectPoint(e){var t,n;let r=(t=(n=this.animals[0])==null?void 0:n.poser.attach(e.clone()))==null?e:t,i=r.distanceTo(this.camera.position),a=r.project(this.camera);if(a.z>1)return null;let o=this.width/this.camera.aspect/(2*Math.tan(35*Math.PI/360)*i);return{x:(a.x+1)/2*this.width,y:(1-a.y)/2*this.height,metre:o}}dispose(){var e,t,n,r;this.clear(),this.materials.dispose(),(e=this.ground)==null||e.dispose(),(t=this.surroundings)==null||t.dispose(),(n=this.blobTemplate)==null||n.geometry.dispose(),(r=this.blobTemplate)==null||r.material.dispose(),this.sun.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove()}fillAnimals(){let{geometry:e}=this;if(!e)return;let t=Math.ceil(Math.sqrt(this.count)),n=Math.ceil(this.count/t);for(let r=0;r<this.count;r++){let i=new b7(e.data.skeleton),a=new tS(e,this.materials,i,this.mode===`highQuality`),o=(r%t-(t-1)/2)*2.8,s=(Math.floor(r/t)-(n-1)/2)*5.8;a.group.position.set(o,0,s),this.scene.add(a.group);let c=null;this.blobTemplate&&(c=this.blobTemplate.clone(),c.position.x+=o,c.position.z+=s,c.visible=this.showsBlob,this.scene.add(c)),this.animals.push({instance:a,poser:new s7(e.data.skeleton,this.terrain),soft:i,blob:c,timeShift:r*.37})}}clearAnimals(){for(let{instance:e,blob:t}of this.animals)e.dispose(),t==null||t.removeFromParent();this.animals=[]}};function wS({shapes:e,bones:t}){let n=new U(...t[0].rest),r=new U,i=0;for(let t of e)for(let e of t.kind===`capsule`?[t.from,t.to]:[t.center])i=Math.max(i,r.set(...e).distanceTo(n)+Math.max(...t.radii));return i+.9}var TS={part:150,animal:240},ES={part:230,animal:340},eC=34,tC=class{constructor(e,t){this.random=e,this.calm=t,this.list=[],this.covering=!1,this.whole=!1,this.due=0,this.burst=!1}cover(e){this.covering=!0,this.whole=e,this.due=Math.max(this.due,26)}reveal(){this.covering&&(this.covering=!1,this.due=0,this.burst=!this.calm)}update(e,t){let n=this.whole?`animal`:`part`;this.covering&&(this.due+=ES[n]*e);let r=Math.floor(this.due);this.due-=r,this.burst&&(r+=eC);for(let e=0;e<r&&this.list.length<TS[n];e++){let e=t();e&&this.list.push(this.create(e,this.burst))}this.burst=!1;for(let t of this.list)t.age+=e,t.x+=t.vx*e,t.y+=t.vy*e,t.vx*=1-1.6*e,t.vy=t.vy*(1-1.6*e)+(t.kind===`spark`?26*e:0);for(let e=this.list.length-1;e>=0;e--)this.list[e].age>=this.list[e].life&&this.list.splice(e,1)}create({x:e,y:t,metre:n},r){let{random:i}=this,a=!this.calm&&(r||i()<.6),o=r?60+170*i():12+34*i(),s=i()*Math.PI*2;return{kind:a?`spark`:`glow`,x:e,y:t,vx:a?Math.cos(s)*o:0,vy:a?Math.sin(s)*o-24:0,size:a?9+21*i():Math.min(150,Math.max(26,n*(.3+.2*i()))),age:0,life:a?.5+.7*i():.45+.4*i(),hue:Math.floor(i()*3),spin:i()*Math.PI}}},nC=[`255, 206, 92`,`255, 250, 225`,`255, 176, 214`],rC=64,iC=class{constructor(e){this.canvas=e,this.glows=nC.map(e=>aC(t=>function(e,t){let n=rC/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(${t}, 0.95)`),r.addColorStop(.45,`rgba(${t}, 0.55)`),r.addColorStop(1,`rgba(${t}, 0)`),e.fillStyle=r,e.fillRect(0,0,rC,rC)}(t,e))),this.sparks=nC.map(e=>aC(t=>function(e,t){let n=rC/2;e.translate(n,n),e.fillStyle=`rgb(${t})`,e.strokeStyle=`rgba(176, 108, 20, 0.75)`,e.lineWidth=2.5,e.beginPath();for(let t=0;t<8;t++){let r=t%2?n*.3:n*.92,i=t*Math.PI/4;e.lineTo(Math.cos(i)*r,Math.sin(i)*r)}e.closePath(),e.stroke(),e.fill()}(t,e))),this.context=e.getContext(`2d`),this.dust=new tC(Math.random,window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)}get covering(){return this.dust.covering}get particles(){return this.dust.list.length}cover(e){this.dust.cover(e)}reveal(){this.dust.reveal()}clear(){this.dust.reveal(),this.dust.list.length=0,this.canvas.hidden=!0}frame(e,t,n,r){let{canvas:i,context:a,dust:o}=this;if(!a)return;o.update(e,r);let s=o.list.length===0;if(!(s&&i.hidden)){i.hidden=s,(i.width!==t||i.height!==n)&&(i.width=t,i.height=n),a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,t,n);for(let e of o.list){let t=e.age/e.life,n=Math.min(1,t*6)*(1-t*t);if(e.kind===`glow`)a.setTransform(1,0,0,1,e.x,e.y),a.globalAlpha=.5*n,a.drawImage(this.glows[e.hue],-e.size,-e.size,e.size*2,e.size*2);else{let t=.65+.35*Math.sin(e.age*22+e.spin*4),r=e.size*t,i=Math.cos(e.spin+e.age),o=Math.sin(e.spin+e.age);a.setTransform(i,o,-o,i,e.x,e.y),a.globalAlpha=n,a.drawImage(this.sparks[e.hue],-r,-r,r*2,r*2)}}}}};function aC(e){let t=document.createElement(`canvas`);t.width=t.height=rC;let n=t.getContext(`2d`);return n&&e(n),t}var oC={legFrontLeft:60,legFrontRight:-60,legHindLeft:110,legHindRight:-110,tail:145,nose:50,mouth:68,eyes:32,earLeft:65,earRight:-65,chest:42,belly:90,rump:135,head:48,horns:40,wings:60};function sC(e,t,n){let r=new U(1/0,1/0,1/0),i=r.clone().negate();for(let t of e){let e=Math.max(...t.radii);for(let a of t.kind===`capsule`?[t.from,t.to]:[t.center]){let o=n[t.part]?hx(a,n[t.part]):a;r.min(new U(...o).subScalar(e)),i.max(new U(...o).addScalar(e))}}for(let e of t){let{detail:t}=e,n=t.kind===`tube`?t.points:t.kind===`sheet`?t.rows.flat():[];for(let t of n){let n=new U(...hx(bx(e,t),e.frame));r.min(n),i.max(n)}}return{center:r.clone().add(i).multiplyScalar(.5),radius:r.distanceTo(i)/2}}function cC(e,t,n={}){let r=e[Math.floor(t()*e.length)],i=function(e,t){let n=()=>(t()*2-1)*.8;if(e.kind===`capsule`){let r=t(),i=e.radii[0]+(e.radii[1]-e.radii[0])*r;return new U(...e.from).lerp(new U(...e.to),r).add(new U(n()*i,n()*i,n()*i))}return new U(n()*e.radii[0],n()*e.radii[1],n()*e.radii[2]).applyAxisAngle(new U(0,1,0),e.yaw).applyAxisAngle(new U(1,0,0),-e.pitch).add(new U(...e.center))}(r,t),a=n[r.part];return a!=null&&a.spread?i.set(...hx([i.x,i.y,i.z],a)):i}var lC=1.43;function uC(e,t){let{center:n,radius:r}=sC(e.shapes,e.details,e.frames);return{target:n,distance:gb(r*.9,t),azimuth:.85,polar:lC}}function dC(e,t){return a(a({},uC(e,t)),{},{azimuth:Math.PI/2,polar:Math.PI/2})}function fC(e,t,n){let{center:r,radius:i}=sC(e.shapes.filter(e=>e.part===t),e.details.filter(e=>e.slot===t),e.frames);return{target:r,distance:gb(Math.max(i,.35)*(t===`mouth`?.92:1.15),n),azimuth:oC[t]*Math.PI/180,polar:t===`mouth`?1.6:1.38}}var pC=24,mC=9,hC=700,gC=class{constructor(){this.pointers=new Map,this.start={x:0,y:0,time:0},this.moved=!1}down(e,t,n,r){this.pointers.size===0?(this.start={x:t,y:n,time:r},this.moved=!1):this.moved=!0,this.pointers.set(e,{x:t,y:n})}move(e,t,n){let r=this.pointers.get(e);if(!r)return null;if(this.pointers.size===2){let r=this.spread();this.pointers.set(e,{x:t,y:n});let i=this.spread();return r>0&&i>0?{kind:`pinch`,factor:r/i}:null}return!this.moved&&Math.hypot(t-this.start.x,n-this.start.y)<mC?null:(this.moved=!0,this.pointers.set(e,{x:t,y:n}),this.pointers.size===1?{kind:`drag`,dx:t-r.x,dy:n-r.y}:null)}up(e,t){return!this.pointers.delete(e)||this.moved||this.pointers.size>0||t-this.start.time>hC?null:{kind:`tap`,x:this.start.x,y:this.start.y}}cancel(e){this.pointers.delete(e),this.moved=!0}spread(){let[e,t]=[...this.pointers.values()];return Math.hypot(e.x-t.x,e.y-t.y)}};function _C({selection:e,shaping:t}){let{removed:n,sizes:r,stance:i}=t;return a({version:1,parts:a({},e),removed:[...n],sizes:a({},r)},i&&{stance:i})}function vC(e){if(!xC(e)||SC(e,1)||!xC(e.parts))return null;let{parts:t,removed:n,sizes:r,stance:i}=e,o=n3.map(e=>t[e]).filter(CC);if(o.length===0)return null;let[s]=wC(o);return{selection:Object.fromEntries(n3.map(e=>[e,CC(t[e])?t[e]:s])),shaping:a({removed:Array.isArray(n)?n3.filter(e=>!a3(e)&&n.includes(e)):[],sizes:xC(r)?Object.fromEntries(n3.flatMap(e=>xC(r[e])?[[e,function(e){let t=e=>typeof e==`number`&&Number.isFinite(e)?Math.min(s3,Math.max(o3,e)):1;return{length:t(e.length),width:t(e.width)}}(r[e])]]:[])):{}},(i===2||i===4)&&{stance:i}),replaced:n3.filter(e=>t[e]!==void 0&&!CC(t[e]))}}function yC({selection:e,shaping:t}){return wC(n3.filter(e=>!t.removed.includes(e)).map(t=>e[t]))}function bC(e,t){let n=yC(e).slice(0,2).map(e=>l3[e].label).join(`-`),r=n;for(let e=2;t(r);e++)r=`${n} ${e}`;return r}var xC=e=>typeof e==`object`&&!!e&&!Array.isArray(e),SC=(e,t)=>typeof e.version==`number`&&e.version>t,CC=e=>r3.includes(e);function wC(e){var t;let n=new Map;for(let r of e)n.set(r,((t=n.get(r))==null?0:t)+1);return[...n].sort((e,t)=>t[1]-e[1]).map(([e])=>e)}var TC=`zoo.animals`,EC=`zoo.animals.damaged`,ew=`zoo.current`,tw=1,nw=e=>[...e.normalize(`NFC`).replace(/\s+/g,` `).trim()].slice(0,40).join(``).trim(),rw=(e,t)=>e.toLowerCase()===t.toLowerCase(),iw=class{constructor(e){this.storage=e}list(){let{entries:e,problem:t}=this.read();return{animals:e.map(e=>({name:e.name,savedAt:function(e){let t=typeof e==`string`?new Date(e):null;return t&&!Number.isNaN(t.getTime())?t:null}(e.savedAt),animal:vC(e.animal)})),problem:t}}save(e,t,n){return this.change(r=>{let i={name:e,savedAt:n.toISOString(),animal:_C(t)},a=ow(r,e);if(a<0)r.unshift(i);else return{ok:!0,undo:{entry:r.splice(a,1,i)[0],index:a}};return{ok:!0}})}rename(e,t){return this.change(n=>{let r=ow(n,e),i=ow(n,t);return r<0?{ok:!1,problem:`missing`}:i>=0&&i!==r?{ok:!1,problem:`taken`}:(n[r]=a(a({},n[r]),{},{name:t}),{ok:!0})})}remove(e){return this.change(t=>{let n=ow(t,e);return n<0?{ok:!1,problem:`missing`}:{ok:!0,undo:{entry:t.splice(n,1)[0],index:n}}})}restore({entry:e,index:t}){return this.change(n=>{let r=ow(n,e.name);return r>=0?n[r]=e:n.splice(t,0,e),{ok:!0}})}change(e){let{entries:t,problem:n,text:r}=this.read();if(n===`newer`||n===`blocked`)return{ok:!1,problem:n};let i=e(t);if(!i.ok)return i;n===`damaged`&&cw(this.storage,EC,r);let a=cw(this.storage,TC,JSON.stringify({version:tw,animals:t}));return a?{ok:!1,problem:a}:i}read(){let e;try{e=this.storage.getItem(TC)}catch(e){return{entries:[],problem:`blocked`,text:null}}if(e===null)return{entries:[],problem:null,text:e};let t=sw(e);if(xC(t)&&SC(t,tw))return{entries:[],problem:`newer`,text:e};if(!xC(t)||!Array.isArray(t.animals))return{entries:[],problem:`damaged`,text:e};let n=[];for(let e of t.animals.filter(xC)){let t=typeof e.name==`string`&&nw(e.name)||`Ohne Namen`,r=t;for(let e=2;ow(n,r)>=0;e++)r=`${t} ${e}`;n.push(a(a({},e),{},{name:r}))}return{entries:n,problem:n.length<t.animals.length?`damaged`:null,text:e}}};function aw(e,{animal:t,name:n}){cw(e,ew,JSON.stringify({name:n,animal:_C(t)}))}var ow=(e,t)=>e.findIndex(e=>rw(e.name,t));function sw(e){try{return JSON.parse(e)}catch(e){return null}}function cw(e,t,n){try{return e.setItem(t,n),null}catch(e){let t=e instanceof Error||xC(e)?String(e.name):``;return/quota/i.test(t)?`full`:`blocked`}}var lw=class{constructor(e,t,n){this.worker=e,this.onError=n,this.lastId=0,this.busy=!1,this.waiting=null,e.onmessage=({data:e})=>{(e.id===this.lastId||`preview`in e&&e.preview)&&(`error`in e?n(e.error):t(e)),this.next()},e.onerror=e=>{this.onError(e.message),this.next()}}request(e){this.waiting=a(a({},e),{},{id:++this.lastId}),this.busy||this.next()}next(){let e=this.waiting;this.waiting=null,this.busy=e!==null,e&&this.worker.postMessage(e)}};function uw({userAgent:e,gpu:t}){return/Android|Silk/i.test(e)||/SwiftShader|llvmpipe|Software/i.test(t)?`performance`:/Apple|GeForce|RTX|Radeon (RX|Pro)/i.test(t)?`highQuality`:`performance`}var dw=`zoo.renderMode`;function fw(e,t){try{e.setItem(dw,t)}catch(e){}}function pw(e){let t=/Silk\/([\d.]+)/.exec(e);if(t)return`Silk ${t[1]}`;let n=/Firefox\/([\d.]+)/.exec(e);if(n)return`Firefox ${n[1]}`;let r=/Chrome\/([\d.]+)/.exec(e);if(r)return`Chrome ${r[1]}`;let i=/Version\/([\d.]+).*Safari/i.exec(e);return i?`Safari ${i[1]}`:e}var mw=`zoo.motion`,hw=`zoo.showMarkers`,gw=`Dieser Browser kann Webseiten nicht im Vollbild zeigen. Lege Zoo stattdessen über „Teilen“ und „Zum Home-Bildschirm“ ab und starte es von dort.`,_w=1.5,vw=.9;function yw({mesh:e,details:t},n){let r=[e.positions,t.positions],i=new U(1/0,1/0,1/0),a=i.clone().negate(),o=new U;for(let e of r)for(let t=0;t<e.length;t+=3)o.fromArray(e,t),i.min(o),a.max(o);let s={target:i.clone().add(a).multiplyScalar(.5),distance:1,azimuth:Math.PI/2,polar:_w},c=hb(s).sub(s.target),l=new U(0,1,0).cross(c).normalize(),u=c.clone().cross(l),d=Math.tan(35*Math.PI/360)*vw;for(let e of r)for(let t=0;t<e.length;t+=3){o.fromArray(e,t).sub(s.target);let r=Math.max(Math.abs(o.dot(u))/d,Math.abs(o.dot(l))/(d*n));s.distance=Math.max(s.distance,r+o.dot(c))}return s}var bw=2,xw=class{constructor(e,t,n){this.createWorker=e,this.mode=t,this.level=n,this.worker=null,this.stage=null,this.cancel=null,this.disposed=!1}async render(e,t){let n=await this.build(e);if(await new Promise(e=>requestAnimationFrame(e)),this.disposed)throw Error(`Studio is closed`);if(!this.draw(n,t)&&(this.closeStage(),!this.draw(n,t)))throw this.closeStage(),Error(`WebGL context lost`)}dispose(){var e;this.disposed=!0,this.closeWorker(),this.closeStage(),(e=this.cancel)==null||e.call(this,Error(`Studio is closed`))}build(e){return new Promise((t,n)=>{var r;this.cancel=n;let i=(r=this.worker)==null?this.worker=this.createWorker():r;i.onmessage=({data:e})=>`error`in e?n(Error(e.error)):t(e),i.onerror=e=>{this.closeWorker(),n(Error(e.message))},i.postMessage({id:0,selection:u3(e),mode:this.mode,level:this.level})})}draw(e,t){var n;let r=(n=this.stage)==null?this.stage=new CS(null,this.mode,1):n;r.resize(t.width*bw,t.height*bw,0),r.setAnimal(e),r.render(yw(e,t.width/t.height),n0());let i=t.getContext(`2d`);if(!i)throw Error(`No 2D canvas`);i.drawImage(r.canvas,0,0,t.width,t.height);let a=!r.lost;return r.clear(),a}closeWorker(){var e;(e=this.worker)==null||e.terminate(),this.worker=null}closeStage(){var e;(e=this.stage)==null||e.dispose(),this.stage=null}},Sw=class{constructor(){this.order=[],this.results=new Map,this.running=null,this.session=0}stateOf(e){var t;return(t=this.results.get(e))==null?e===this.running?`running`:`waiting`:t}count(e){return[...this.results.values()].filter(t=>t===e).length}async run(e,t){this.stop();let n=this.session;for(let e of this.order)this.results.get(e)===`failed`&&this.results.delete(e);for(;;){let r=this.order.find(e=>!this.results.has(e));if(r===void 0)return!0;this.running=r,t(r);let i=`done`;try{await e(r)}catch(e){n===this.session&&console.warn(`No picture of ${r}:`,e),i=`failed`}if(n!==this.session)return!1;this.running=null,this.results.set(r,i),t(r)}}stop(){this.session++,this.running=null}reset(){this.stop(),this.results.clear()}},Cw={name:`Alphabetisch`,group:`Nach Gattung`,added:`Nach Erstellungsdatum`},ww=new Intl.Collator(`de`),Tw=`#modelle`,Ew=480,eT=360,tT=e=>document.getElementById(e),nT=class{constructor(e){this.host=e,this.cards={},this.queue=new Sw,this.order=tT(`gallery-order`),this.studio=null,this.quality=``,this.opened=!1,this.frames=0,this.order.replaceChildren(...Object.entries(Cw).map(([e,t])=>new Option(t,e))),this.order.addEventListener(`change`,()=>{this.arrange(),tT(`gallery`).scrollTop=0}),tT(`gallery-close`).addEventListener(`click`,()=>this.close()),window.addEventListener(`popstate`,()=>this.follow())}get isOpen(){return this.opened}get debug(){return{open:this.opened,busy:this.studio!==null,frames:this.frames,done:this.queue.count(`done`),failed:this.queue.count(`failed`)}}open(){this.opened||(history.pushState({gallery:!0},``,Tw),this.follow())}close(){var e;if(!this.opened)return;let t=((e=history.state)==null?void 0:e.gallery)===!0;t||history.replaceState(null,``,location.pathname+location.search),this.hide(),t&&history.back()}follow(){location.hash===Tw!==this.opened&&(this.opened?this.hide():this.show())}show(){this.opened=!0,this.host.toggled(!0);let{mode:e,level:t}=this.host.quality();if(this.quality!==`${e} ${t}`){this.quality=`${e} ${t}`,this.queue.reset();for(let e of r3)this.cards[e]=this.createCard(e)}this.arrange(),tT(`gallery`).hidden=!1,tT(`gallery`).scrollTop=0,tT(`gallery-close`).focus(),this.render(e,t)}hide(){this.opened=!1,this.queue.stop(),this.release(),tT(`gallery`).hidden=!0,this.host.toggled(!1)}async render(e,t){if(this.queue.count(`done`)===r3.length)return;let n=this.studio=new xw(()=>this.host.createWorker(),e,t);await this.queue.run(async e=>{await n.render(e,this.cards[e].canvas),this.frames++},e=>this.sync(e))&&this.release()}release(){var e;(e=this.studio)==null||e.dispose(),this.studio=null}arrange(){let e=function(e){let t=[...r3].sort((e,t)=>ww.compare(l3[e].label,l3[t].label));if(e===`name`)return[{title:null,species:t}];let n=t=>l3[t][e],r=[...new Set(r3.map(n))];return e===`added`&&r.sort().reverse(),r.map(r=>({title:e===`added`?r.split(`-`).reverse().join(`.`):r,species:t.filter(e=>n(e)===r)}))}(this.order.value);this.queue.order=e.flatMap(({species:e})=>e),tT(`gallery-list`).replaceChildren(...e.flatMap(({title:e,species:t})=>[...e?[Object.assign(document.createElement(`h3`),{textContent:e})]:[],...t.map(e=>this.cards[e].button)]));for(let e of r3)this.sync(e)}createCard(e){let t=document.createElement(`button`),n=document.createElement(`canvas`),r=document.createElement(`strong`),i=document.createElement(`small`);return n.width=Ew,n.height=eT,n.setAttribute(`aria-hidden`,`true`),r.textContent=l3[e].label,t.className=`model`,t.append(n,r,i),t.addEventListener(`click`,()=>{this.close(),this.host.choose(e)}),{button:t,canvas:n,note:i}}sync(e){let{button:t,note:n}=this.cards[e],r=this.queue.stateOf(e);t.dataset.state=r,n.textContent=r===`running`?`wird gerendert …`:r===`failed`?`nicht darstellbar`:``;let i=this.queue.count(`done`),a=this.queue.count(`failed`),o=r3.length;tT(`gallery-progress`).textContent=i+a<o?`${i+a} von ${o}`:a>0?`${i} Modelle, ${a} nicht darstellbar`:`${o} Modelle`}},rT={legFrontLeft:`Linkes Vorderbein`,legFrontRight:`Rechtes Vorderbein`,legHindLeft:`Linkes Hinterbein`,legHindRight:`Rechtes Hinterbein`,tail:`Schwanz`,nose:`Rüssel/Nase`,mouth:`Schnauze/Mund`,eyes:`Augen`,earLeft:`Linkes Ohr`,earRight:`Rechtes Ohr`,chest:`Brust`,belly:`Bauch`,rump:`Po`,head:`Kopf und Hals`,horns:`Hörner`,wings:`Flügel`},iT={legFrontLeft:[`lower`],legFrontRight:[`lower`],legHindLeft:[`lower`],legHindRight:[`lower`],tail:[`seg2`],nose:[`seg2`,`tip`],mouth:[`snout`,`jaw`],eyes:[`left`,`right`],earLeft:[`tip`],earRight:[`tip`],chest:[`chest`],belly:[`spine`],rump:[`pelvis`],head:[`nape`],horns:[`base`],wings:[`handL`,`handR`]},aT=class{constructor(e,t){this.on=t,this.hint=document.createElement(`p`),this.paused=!1,this.toggle=e(`motions-toggle`),this.pause=e(`motion-pause`),this.panel=e(`motions`);let n=document.createElement(`div`);n.className=`choices motions`;for(let[e,r]of f1){let i=document.createElement(`label`),a=Object.assign(document.createElement(`input`),{type:`radio`,name:`motion`,value:e}),o=document.createElement(`span`);o.textContent=r,a.addEventListener(`change`,()=>t.choose(e)),a.addEventListener(`click`,()=>this.paused&&t.choose(e)),i.append(a,o),n.append(i)}this.hint.id=`motions-hint`,this.panel.replaceChildren(n,this.hint),this.toggle.addEventListener(`click`,()=>this.show(!this.open)),this.pause.addEventListener(`click`,()=>t.pause(!this.paused))}get open(){return!this.panel.hidden}show(e){e!==this.open&&(this.panel.hidden=!e,this.toggle.setAttribute(`aria-expanded`,String(e)),this.on.toggled())}sync(e,t,n){this.paused=t,this.toggle.querySelector(`strong`).textContent=f1.find(([t])=>t===e)[1],this.pause.textContent=t?`Weiter`:`Pause`;for(let t of this.panel.querySelectorAll(`input`))t.checked=t.value===e;this.hint.textContent=e===`swim`&&n===`land`?`An Land schwimmt dein Tier durch die Luft. Wasser findest du unter „Umgebung“.`:e===`dive`&&n===`land`?`An Land taucht dein Tier durch die Luft. Wasser findest du unter „Umgebung“.`:``,this.hint.hidden=this.hint.textContent===``}},oT=(e,t=0)=>e.toFixed(t).replace(`.`,`,`);function sT(e){let t=(t,n)=>[t,...e.map(n)],n=o0[o0.length-1];return[t(`Mittlere Bildrate (FPS)`,e=>oT(e.single.averageFps,1)),t(`Bildzeit, 95 % (ms)`,e=>oT(e.single.p95,1)),t(`Dreiecke pro Tier`,e=>oT(e.triangles)),t(`Umbaudauer (ms)`,e=>oT(e.buildMs)),t(`Tiere mit mind. 30 FPS`,e=>e.maxAnimals===n?`${n} oder mehr`:String(e.maxAnimals))]}function cT(e,t){return[`Zoo Geschwindigkeitstest`,...sT(e).map(([e,t,n])=>`${e}: Performance ${t} | High Quality ${n}`),t].join(`
`)}var lT={full:`Der Speicher des Browsers ist voll. Lösche ein Tier und versuche es noch einmal.`,blocked:`Der Browser erlaubt kein Speichern, zum Beispiel in einem privaten Fenster.`,newer:`Diese Tiere stammen aus einer neueren Version. Bitte lade die Seite neu.`,taken:`Diesen Namen hat schon ein anderes Tier.`,missing:`Dieses Tier gibt es nicht mehr.`},uT={damaged:`Einige gespeicherte Tiere sind beschädigt und fehlen hier.`,newer:lT.newer,blocked:lT.blocked},dT={rename:`M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19zM14 6.5l3.5 3.5`,remove:`M5 7h14M10 7V4.5h4V7M7 7l1 12.5h8L17 7M10.5 10.5v5.5M13.5 10.5v5.5`},fT=e=>document.getElementById(e),pT=class{constructor(e,t){this.host=t,this.input=fT(`saved-name`),this.animals=[],this.renaming=null,this.undo=null,this.library=new iw(e),this.input.maxLength=40,this.input.addEventListener(`input`,()=>this.syncSaveButton()),fT(`saved-form`).addEventListener(`submit`,e=>{e.preventDefault(),this.save()}),fT(`saved-undo`).addEventListener(`click`,()=>{if(!this.undo)return;let{name:e}=this.undo.entry;this.report(this.library.restore(this.undo),`„${e}“ ist wieder da.`)})}open(){this.renaming=null;let e=this.refresh();this.say(e?uT[e]:``);let{animal:t,name:n}=this.host.current();this.input.value=n==null?bC(t,e=>this.isTaken(e)):n,this.syncSaveButton()}holds({selection:e,shaping:t}){let n=JSON.stringify([e,t]);return this.library.list().animals.some(({animal:e})=>e&&JSON.stringify([e.selection,e.shaping])===n)}isTaken(e){return this.animals.some(t=>rw(t.name,e))}save(){let{animal:e}=this.host.current(),t=nw(this.input.value)||bC(e,e=>this.isTaken(e)),n=this.library.save(t,e,new Date);n.ok&&(this.host.setName(t),this.input.value=t,this.input.blur()),this.report(n,n.ok&&n.undo?`„${t}“ ist überschrieben.`:`„${t}“ ist gespeichert.`)}load({name:e,animal:t}){t&&(this.host.show(t,e),this.input.value=e,this.refresh(),t.replaced.length>0?this.say(`Einige Teile dieses Tieres sind hier unbekannt und wurden ersetzt.`):this.host.close())}rename(e,t){let n=nw(t);if(!n){this.say(`Bitte gib einen Namen ein.`);return}let r=this.library.rename(e,n);if(r.ok){this.renaming=null;let t=this.host.current().name;t!==null&&rw(t,e)&&(this.host.setName(n),this.input.value=n)}this.report(r,`Der neue Name ist „${n}“.`),r.ok&&this.focusEntry(n)}remove(e){this.renaming=null,this.report(this.library.remove(e),`„${e}“ ist gelöscht.`),this.undo&&fT(`saved-undo`).focus()}report(e,t){e.ok?(this.refresh(),this.say(t,e.undo)):this.say(lT[e.problem])}say(e,t=null){this.undo=t,fT(`saved-message`).hidden=e===``,fT(`saved-text`).textContent=e,fT(`saved-undo`).hidden=t===null,e&&(fT(`saved`).scrollTop=0)}syncSaveButton(){fT(`saved-save`).textContent=this.isTaken(nw(this.input.value))?`Überschreiben`:`Speichern`}refresh(){let{animals:e,problem:t}=this.library.list();this.animals=e;let{name:n}=this.host.current();return fT(`saved-empty`).hidden=e.length>0,fT(`saved-list`).replaceChildren(...e.map(e=>e.name===this.renaming?this.renameRow(e.name):this.row(e,n!==null&&rw(n,e.name)))),this.syncSaveButton(),t}row(e,t){let n=document.createElement(`li`);n.dataset.name=e.name;let r=document.createElement(`button`),i=document.createElement(`strong`),a=document.createElement(`small`);i.textContent=e.name,a.textContent=mT(e),r.className=`load`,r.append(i,a),r.disabled=e.animal===null,t&&r.setAttribute(`aria-current`,`true`),r.addEventListener(`click`,()=>this.load(e));let o=hT(dT.rename,`„${e.name}“ umbenennen`);o.addEventListener(`click`,()=>{this.renaming=e.name,this.say(``),this.refresh();let t=fT(`saved-list`).querySelector(`input`);t.focus(),t.select()});let s=hT(dT.remove,`„${e.name}“ löschen`);return s.addEventListener(`click`,()=>this.remove(e.name)),n.append(r,o,s),n}renameRow(e){let t=document.createElement(`li`),n=document.createElement(`form`),r=document.createElement(`input`),i=document.createElement(`button`),a=document.createElement(`button`);r.value=e,r.maxLength=40,r.autocomplete=`off`,r.enterKeyHint=`done`,r.setAttribute(`aria-label`,`Neuer Name`),i.textContent=`OK`,i.className=`ok`,a.type=`button`,a.textContent=`Abbrechen`;let o=()=>{this.renaming=null,this.say(``),this.refresh(),this.focusEntry(e)};return a.addEventListener(`click`,o),n.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),o())}),n.addEventListener(`submit`,t=>{t.preventDefault(),this.rename(e,r.value),this.renaming!==null&&r.focus()}),n.append(r,i,a),t.append(n),t}focusEntry(e){var t;let n=[...fT(`saved-list`).children].find(t=>t.dataset.name===e);n==null||(t=n.querySelector(`button:enabled`))==null||t.focus()}};function mT({animal:e,savedAt:t}){if(!e)return`Nicht lesbar in dieser Version`;let n=yC(e).map(e=>l3[e].label),r=n.length>3?` und ${n.length-3} mehr`:``,i=t==null?void 0:t.toLocaleDateString(`de`,{timeZone:`Europe/Berlin`,day:`numeric`,month:`numeric`,year:`numeric`});return`${n.slice(0,3).join(`, `)}${r}${i?` · ${i}`:``}`}function hT(e,t){let n=document.createElement(`button`);return n.className=`icon`,n.setAttribute(`aria-label`,t),n.innerHTML=`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${e}" /></svg>`,n}var gT=[[`#8fc7d8`,`Hellblau`],[`#f4f1e8`,`Creme`],[`#f3c6cf`,`Rosa`],[`#b9d9a8`,`Hellgrün`],[`#f2c94c`,`Gelb`],[`#2f4858`,`Dunkelblau`],[`#1f2220`,`Schwarz`]],_T={meadow:0x9fbf6c,steppe:0xcdb471,desert:0xe8cd92,stones:0xa9aaa2,mountains:8359818,water:2981791,underwater:0xd9cc98,city:9409690,stable:9067835,apartment:0xc69a6b},vT=class{constructor(e,t,n){this.root=e,this.scenery=t,this.changed=n;let r=document.createElement(`div`);r.className=`paints`,r.id=`scenery-paints`;for(let[e,t]of gT){let n=document.createElement(`button`);n.setAttribute(`aria-label`,t),n.dataset.paint=e,n.style.background=e,n.addEventListener(`click`,()=>this.set({color:e})),r.append(n)}this.color=Object.assign(document.createElement(`input`),{type:`color`});let i=document.createElement(`label`);i.append(this.color,`Eigene Farbe`),this.color.addEventListener(`input`,()=>this.set({color:this.color.value})),r.append(i);let a=document.createElement(`p`);a.id=`scenery-hint`,e.replaceChildren(this.choice(`backdrop`,`Ort`,yb,`places`),r,this.choice(`time`,`Tageszeit`,bb,`pairs`),a,this.choice(`clouds`,`Wolken`,xb,`triples`),this.choice(`weather`,`Wetter`,Sb,`pairs`),this.choice(`body`,`Am Himmel`,Cb,`triples`)),this.sync()}set(e){this.scenery=a(a({},this.scenery),e),this.sync(),this.changed(this.scenery)}choice(e,t,n,r){let i=document.createElement(`fieldset`),a=document.createElement(`legend`);a.textContent=t;let o=document.createElement(`div`);o.className=`choices ${r}`;for(let[t,r]of n){let n=document.createElement(`label`),i=Object.assign(document.createElement(`input`),{type:`radio`,name:`scenery-${e}`,value:t});i.addEventListener(`change`,()=>this.set({[e]:t}));let a=document.createElement(`span`);e===`backdrop`&&a.append(Object.assign(document.createElement(`i`),{ariaHidden:`true`})),a.append(r),n.append(i,a),o.append(n)}return i.id=`scenery-${e}`,i.append(a,o),i}sync(){let{scenery:e,root:t}=this;for(let n of t.querySelectorAll(`input[type=radio]`)){n.checked=e[n.name.slice(8)]===n.value;let t=n.parentElement.querySelector(`i`);t&&(t.style.background=this.preview(n.value))}let n=e.backdrop===`plain`;t.querySelector(`#scenery-paints`).hidden=!n;for(let n of t.querySelectorAll(`[data-paint]`))n.setAttribute(`aria-pressed`,String(n.dataset.paint===e.color));this.color.value=e.color;let r=Tb(e);for(let e of[`clouds`,`weather`,`body`])t.querySelector(`#scenery-${e}`).hidden=!r;let i=t.querySelector(`#scenery-hint`);i.textContent=n?`Vor der einfarbigen Wand ist kein Himmel zu sehen.`:Eb(e)?`Himmel und Wetter siehst du hier durch die Fenster.`:`Unter Wasser ist kein Himmel zu sehen.`,i.hidden=r&&!Eb(e)}preview(e){if(e===`plain`)return this.scenery.color;let{sky:t,tint:n}=o8(a(a({},this.scenery),{},{backdrop:e})),r=n6(_T[e]);return`linear-gradient(${s6(t[2])} 0 20%, ${s6(t[0])} 58%, ${s6([r[0]*n[0],r[1]*n[1],r[2]*n[2]])} 58%)`}},yT=[`settings`,`parts`,`animals`,`saved`,`scenery`],$=e=>document.getElementById(e),bT=new U,xT=new U(0,.24,0),ST=`Pause
keine 3D-Bilder`,CT=200,wT=1.32,TT=class{constructor(e){var t,n;this.selection=u3(`elephant`),this.shaping=c3,this.savedName=null,this.remembered=``,this.restored=!1,this.replaced=null,this.reframe=!1,this.level=3,this.scenery=function(e){try{var t;return t8(JSON.parse((t=e.getItem(n8))==null?`null`:t))}catch(e){return wb}}(eE()),this.motionChoice=function(e){try{let t=e.getItem(mw);return m1(t)?t:`stand`}catch(e){return`stand`}}(eE()),this.motion=n0(),this.pausedFrom=null,this.redraw=0,this.resting=!1,this.looping=!1,this.frames=0,this.flat=new m9($(`flat`)),this.active=null,this.rig=null,this.build=null,this.buildWaiter=null,this.gestures=new gC,this.spots=[],this.lastFrame=0,this.frameWaiters=[],this.benchmarkView=null,this.benchmark=null,this.showMarkers=function(e){try{return e.getItem(hw)!==`no`}catch(e){return!0}}(eE()),this.dust=new iC($(`dust`)),this.changing=null,this.bottomInset=0,this.occluded=new Set,this.occlusionCheck=0,this.clearance=()=>1/0,this.statsFrames=0,this.statsSince=0,this.gpu=CS.gpuName(),this.mode=(t=function(e){try{let t=e.getItem(dw);return t===`performance`||t===`highQuality`?t:null}catch(e){return null}}(eE()))==null?uw({userAgent:navigator.userAgent,gpu:this.gpu}):t,this.stage=new CS($(`stage`),this.mode),this.stage.setScenery(this.scenery),this.builder=new lw(e(),e=>this.showBuild(e),e=>this.failBuild(e)),this.markers=n3.map(e=>this.createMarker(e)),this.bindControls(),this.bindShapeControls(),this.bindGestures($(`stage`)),this.createPartList(),this.createAnimalList(),this.saved=new pT(eE(),{current:()=>({animal:{selection:this.selection,shaping:this.shaping},name:this.savedName}),show:(e,t)=>this.showAnimal(e,t),setName:e=>{this.savedName=e,this.remember()},close:()=>this.togglePanel(null)}),this.motions=new aT($,{choose:e=>this.chooseMotion(e),pause:e=>e?this.pause():this.resume(),toggled:()=>{this.motions.open&&this.togglePanel(null,!0),this.layout(),this.resting&&this.drawFlat()}});let r=window.matchMedia(`(prefers-reduced-motion: reduce)`);this.motion.calm=r.matches,(n=r.addEventListener)==null||n.call(r,`change`,()=>this.motion.calm=r.matches),new vT($(`scenery`),this.scenery,e=>this.setScenery(e)),this.gallery=new nT({createWorker:e,quality:()=>({mode:this.mode,level:this.level}),toggled:e=>this.coverByGallery(e),choose:e=>this.showSpecies(e)}),this.restoreAnimal(),$(`build`).textContent=`Build 28 (5af750f), 26.12.2026, 02:05 Uhr`,function(e,t){let n=document,r=document.documentElement;if(window.matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches){e.hidden=!0;return}let i=()=>{var e;return!!((e=n.fullscreenElement)==null?n.webkitFullscreenElement:e)},a=()=>{e.setAttribute(`aria-pressed`,String(i())),e.setAttribute(`aria-label`,i()?`Vollbild beenden`:`Vollbild`)},o=0,s=()=>{t.textContent=gw,t.hidden=!t.hidden,clearTimeout(o),o=window.setTimeout(()=>t.hidden=!0,9e3)};e.addEventListener(`click`,async()=>{try{var e;i()?await(n.exitFullscreen?n.exitFullscreen():(e=n.webkitExitFullscreen)==null?void 0:e.call(n)):r.requestFullscreen?await r.requestFullscreen({navigationUI:`hide`}):r.webkitRequestFullscreen?r.webkitRequestFullscreen():s()}catch(e){s()}}),t.addEventListener(`click`,()=>t.hidden=!0),document.addEventListener(`fullscreenchange`,a),document.addEventListener(`webkitfullscreenchange`,a)}($(`fullscreen`),$(`hint`)),window.addEventListener(`resize`,()=>{this.layout(),this.resting&&(clearTimeout(this.redraw),this.redraw=window.setTimeout(()=>this.resting&&this.drawFlat(),150))}),document.addEventListener(`visibilitychange`,()=>{var e;document.hidden&&((e=this.benchmark)==null||e.abort())}),this.syncControls(),this.requestBuild(),this.startLoop(),this.gallery.follow()}get debug(){var e,t,n;return{mode:this.stage.mode,ready:this.build!==null&&$(`busy`).hidden,triangles:this.stage.animalTriangles,memory:this.stage.memory,drawn:this.stage.drawn,selection:(e=this.build)==null?void 0:e.data.skeleton.selection,shaping:(t=this.build)==null?void 0:t.data.skeleton.shaping,active:this.active,motion:this.motionChoice,resting:this.resting,frames:this.frames,level:this.level,scenery:this.scenery,view:(n=this.rig)==null?void 0:n.view,spots:this.spots,dust:this.dust.particles,gallery:this.gallery.debug}}requestBuild(e=null,t=!0){this.changing=this.dust.covering&&this.changing!==e?null:e,$(`busy`).hidden=!1,$(`busy`).classList.toggle(`spoken`,this.build!==null&&!this.resting),t&&this.build&&!this.benchmark&&!this.resting&&this.dust.cover(this.changing===null),this.builder.request({selection:this.selection,shaping:this.shaping,mode:this.mode,level:this.level})}requestPreview(){this.builder.request({selection:this.selection,shaping:this.shaping,mode:`performance`,level:1,preview:!0})}showBuild(e){var t;this.build={data:e},e.preview||($(`busy`).hidden=!0,this.remember()),this.dust.reveal(),this.stage.setAnimal(e);for(let t of this.markers){let n=iT[t.slot].map(n=>e.skeleton.bones.findIndex(e=>e.name===`${t.slot}.${n}`||a3(t.slot)&&e.name===n)).filter(e=>e>=0);t.bones=t.slot===`eyes`?n:n.slice(0,1)}let n=new e6(e.skeleton,0),r=this.clearance=(e,t,r)=>n.distance(e,t,r);this.rig?(this.rig.setClearance(r),this.active&&!e.preview&&this.rig.glideTo(a(a({},e.skeleton.frames[this.active]?fC(e.skeleton,this.active,this.aspect()):uC(e.skeleton,this.aspect())),{},{azimuth:this.rig.view.azimuth,polar:this.rig.view.polar}))):(this.layout(),this.rig=new vb(uC(e.skeleton,this.aspect())),this.rig.setClearance(r),this.rig.setFloor((e,t)=>this.stage.floorAt(e,t))),this.reframe&&!e.preview&&(this.reframe=!1,!this.active&&!this.pausedFrom&&this.rig.glideTo(a(a({},uC(e.skeleton,this.aspect())),{},{azimuth:this.rig.goal.azimuth,polar:this.rig.goal.polar}))),this.resting&&this.drawFlat(),(t=this.buildWaiter)==null||t.resolve(),this.buildWaiter=null}failBuild(e){!this.build&&this.restored?(this.restored=!1,this.savedName=null,this.selection=u3(`elephant`),this.shaping=c3,this.syncControls(),this.requestBuild()):($(`busy`).hidden=!0,this.dust.reveal(),this.buildWaiter?this.buildWaiter.reject(Error(e)):this.build||tE(`Beim Berechnen des Tieres ist ein Fehler aufgetreten: ${e}`),this.buildWaiter=null,this.build&&(this.selection=this.build.data.skeleton.selection,this.shaping=this.build.data.skeleton.shaping,this.savedName=null),this.syncControls())}restoreAnimal(){let e=function(e){try{var t;let n=sw((t=e.getItem(ew))==null?``:t),r=xC(n)?vC(n.animal):null;if(!xC(n)||!r)return null;let{selection:i,shaping:a}=r;return{animal:{selection:i,shaping:a},name:typeof n.name==`string`&&nw(n.name)||null}}catch(e){return null}}(eE());e&&({selection:this.selection,shaping:this.shaping}=e.animal,this.savedName=e.name,this.restored=!0),this.remembered=this.fingerprint({selection:this.selection,shaping:this.shaping})}remember(){if(!this.build)return;let{selection:e,shaping:t}=this.build.data.skeleton,n=this.fingerprint({selection:e,shaping:t});n!==this.remembered&&(this.remembered=n,aw(eE(),{animal:{selection:e,shaping:t},name:this.savedName}))}fingerprint(e){return JSON.stringify([e,this.savedName])}setMode(e){e!==this.stage.mode&&(this.mode=e,this.stage.dispose(),this.stage=new CS($(`stage`),e),this.benchmark||this.stage.setScenery(this.scenery),this.build&&this.stage.setAnimal(this.build.data),this.layout(),this.statsSince=0)}setScenery(e){this.scenery=e,function(e,t){try{e.setItem(n8,JSON.stringify(t))}catch(e){}}(eE(),e),this.stage.setScenery(e),this.syncMotion(),this.resting&&(clearTimeout(this.redraw),this.redraw=window.setTimeout(()=>this.resting&&this.drawFlat(),60))}chooseMotion(e){this.motionChoice=e,function(e,t){try{e.setItem(mw,t)}catch(e){}}(eE(),e),this.resume(),this.syncMotion()}get currentMotion(){return this.benchmark?`walk`:this.active?`stand`:this.motionChoice}select(e){if(e===this.active||(this.resume(),this.active=e,this.togglePanel(null),this.syncControls(),this.layout(),!this.rig||!this.build))return;let{skeleton:t}=this.build.data;this.rig.glideTo(e&&t.frames[e]?fC(t,e,this.aspect()):uC(t,this.aspect()))}createMarker(e){let t=document.createElement(`button`);return t.className=`marker`,t.setAttribute(`aria-label`,rT[e]),t.addEventListener(`click`,()=>this.select(e)),$(`markers`).append(t),{slot:e,button:t,bones:[]}}bindControls(){for(let e of document.querySelectorAll(`input[name=mode]`))e.addEventListener(`change`,()=>{this.setMode(e.value),fw(eE(),this.mode),this.requestBuild()});let e=$(`level`);e.addEventListener(`input`,()=>$(`level-value`).textContent=`${e.value} von 5`),e.addEventListener(`change`,()=>{this.level=Number(e.value),this.requestBuild()});for(let e of yT)$(`${e}-toggle`).addEventListener(`click`,()=>this.togglePanel(e));let t=$(`markers-toggle`);t.checked=this.showMarkers,t.addEventListener(`change`,()=>{this.showMarkers=t.checked,function(e,t){try{e.setItem(hw,t?`yes`:`no`)}catch(e){}}(eE(),this.showMarkers)}),$(`stats-toggle`).addEventListener(`change`,e=>{$(`stats`).hidden=!e.target.checked,this.resting&&($(`stats`).textContent=ST),this.statsSince=0}),$(`replaced-undo`).addEventListener(`click`,()=>{this.replaced&&this.showAnimal(this.replaced.animal,this.replaced.name),this.noteReplaced(null)}),$(`replaced-close`).addEventListener(`click`,()=>this.noteReplaced(null)),$(`part-ok`).addEventListener(`click`,()=>this.select(null)),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(this.gallery.isOpen?this.gallery.close():this.benchmark?this.benchmark.abort():yT.some(e=>$(e).hidden===!1)?this.togglePanel(null):this.select(null))}),$(`benchmark-start`).addEventListener(`click`,()=>void this.startBenchmark()),$(`benchmark-close`).addEventListener(`click`,()=>{this.benchmark?this.benchmark.abort():($(`benchmark`).hidden=!0,this.blockBackground(!1),$(`settings-toggle`).focus())}),$(`benchmark-copy`).addEventListener(`click`,()=>void this.copyReport())}togglePanel(e,t=!1){t||this.motions.show(!1);for(let t of yT){let n=t===e&&$(t).hidden===!0;$(t).hidden=!n,$(`${t}-toggle`).setAttribute(`aria-expanded`,String(n)),n&&t===`saved`&&this.saved.open()}}createPartList(){$(`parts`).replaceChildren(...n3.map(e=>{let t=document.createElement(`button`);return t.dataset.slot=e,t.append(rT[e],document.createElement(`small`)),t.addEventListener(`click`,()=>{e===this.active?this.togglePanel(null):this.select(e)}),t}))}createAnimalList(){let e=new Map;for(let n of r3){var t;let{group:r}=l3[n];e.set(r,[...(t=e.get(r))==null?[]:t,n])}let n=document.createElement(`button`);n.className=`all`,n.textContent=`Alle Modelle ansehen`,n.addEventListener(`click`,()=>this.gallery.open()),$(`animals`).replaceChildren(n,...[...e].flatMap(([e,t])=>{let n=document.createElement(`h3`);return n.textContent=e,[n,...t.map(e=>{let t=document.createElement(`button`);return t.textContent=l3[e].label,t.addEventListener(`click`,()=>{this.showSpecies(e),this.togglePanel(null)}),t})]}))}showSpecies(e){let t={selection:this.selection,shaping:this.shaping};!ET(t)&&!this.saved.holds(t)&&this.noteReplaced({animal:t,name:this.savedName}),this.showAnimal({selection:u3(e),shaping:c3},null)}noteReplaced(e){this.replaced=e,$(`replaced`).hidden=e===null}coverByGallery(e){if(this.blockBackground(e),e){var t;(t=this.benchmark)==null||t.abort(),this.togglePanel(null)}else this.resting||this.startLoop(),$(`animals-toggle`).focus()}showAnimal({selection:e,shaping:t},n){this.selection=e,this.shaping=t,this.savedName=n,this.select(null),this.resume(),this.syncControls(),this.reframe=!0,this.requestBuild()}syncPartList(){for(let e of $(`parts`).querySelectorAll(`button[data-slot]`)){let t=e.dataset.slot;e.querySelector(`small`).textContent=this.shaping.removed.includes(t)?`entfernt`:l3[this.selection[t]].label}}sizeOf(e){var t;return(t=this.shaping.sizes[e])==null?{length:1,width:1}:t}bindShapeControls(){for(let e of[`length`,`width`]){let t=$(`size-${e}`).querySelector(`input`),n=()=>{if(!this.active)return;let n=a(a({},this.sizeOf(this.active)),{},{[e]:Number(t.value)/100});this.shaping=a(a({},this.shaping),{},{sizes:a(a({},this.shaping.sizes),{},{[this.active]:n})}),this.syncShape(this.active)};t.addEventListener(`input`,()=>{n(),this.requestPreview()}),t.addEventListener(`change`,()=>{n(),this.requestBuild(this.active,!1)})}$(`part-reset`).addEventListener(`click`,()=>{if(!this.active)return;let e=this.shaping.sizes,t=this.active,{[t]:n}=e,r=function(e,t){if(e==null)return{};var n,r,i=function(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}(e,[t].map(c));this.shaping=a(a({},this.shaping),{},{sizes:r}),this.syncShape(this.active),this.requestBuild(this.active)}),$(`part-stance`).addEventListener(`click`,()=>{this.shaping=a(a({},this.shaping),{},{stance:this.stance()===2?4:2}),this.active&&this.syncShape(this.active),this.requestBuild()}),$(`part-remove`).addEventListener(`click`,()=>{this.active&&this.setRemoved(this.active,!this.shaping.removed.includes(this.active))})}stance(){var e;return(e=this.shaping.stance)==null?l3[this.selection.rump].stance:e}setRemoved(e,t){let n=this.shaping.removed.filter(t=>t!==e);this.shaping=a(a({},this.shaping),{},{removed:t?[...n,e]:n}),this.syncControls(),this.requestBuild(e)}syncShape(e){let t=e===`eyes`?{length:null,width:`Größe`}:e===`head`?{length:`Hals`,width:`Kopfgröße`}:{length:`Länge`,width:`Breite`},n=this.sizeOf(e),r=this.shaping.removed.includes(e);for(let e of[`length`,`width`]){let i=$(`size-${e}`);i.hidden=t[e]===null||r,i.querySelector(`span`).textContent=t[e],i.querySelector(`output`).textContent=`${Math.round(n[e]*100)} %`,i.querySelector(`input`).value=String(Math.round(n[e]*100))}$(`part-reset`).hidden=r||n.length===1&&n.width===1,$(`part-stance`).hidden=!e.startsWith(`leg`)||r,$(`part-stance`).textContent=this.stance()===2?`Auf 4 Beine stellen`:`Auf 2 Beine stellen`,$(`part-remove`).hidden=a3(e),$(`part-remove`).textContent=r?`Einsetzen`:`Entfernen`}syncMotion(){this.motions.sync(this.motionChoice,this.pausedFrom!==null,this.stage.terrain.medium)}syncControls(){var e;this.syncMotion();for(let e of document.querySelectorAll(`input[name=mode]`))e.checked=e.value===this.mode;$(`level`).value=String(this.level),$(`level-value`).textContent=`${this.level} von 5`;for(let{slot:e,button:t}of this.markers)t.setAttribute(`aria-pressed`,String(e===this.active));this.syncPartList();let t=this.active;if($(`part`).hidden=!t,$(`motion`).hidden=t!==null,!t)return;$(`part-name`).textContent=rT[t],this.syncShape(t);let n=this.shaping.removed.includes(t);$(`part-options`).replaceChildren(...r3.map(e=>{let r=document.createElement(`button`),i=document.createElement(`strong`),o=document.createElement(`small`);return i.textContent=l3[e].label,o.textContent=l3[e].parts[t].traits.form,r.append(i,o),r.setAttribute(`aria-pressed`,String(this.selection[t]===e&&!n)),r.addEventListener(`click`,()=>{(this.selection[t]!==e||this.shaping.removed.includes(t))&&(this.selection=a(a({},this.selection),{},{[t]:e}),this.setRemoved(t,!1))}),r})),(e=$(`part-options`).querySelector(`[aria-pressed=true]`))==null||e.scrollIntoView({block:`nearest`,inline:`center`})}bindGestures(e){let t=e=>{if(!(!e||this.benchmark||this.pausedFrom)){if(e.kind===`tap`){let t=function(e,t,n){let r=null,i=26;for(let a of e){let e=Math.hypot(a.x-t,a.y-n);e<=i&&(r=a.id,i=e)}return r}(this.spots,e.x,e.y);t?this.select(t):this.togglePanel(null)}else if(e.kind===`drag`){var t;(t=this.rig)==null||t.orbit(-e.dx*.008,-e.dy*.006)}else{var n;(n=this.rig)==null||n.zoom(e.factor)}}};e.addEventListener(`pointerdown`,t=>{t.button===0&&(e.setPointerCapture(t.pointerId),this.gestures.down(t.pointerId,t.clientX,t.clientY,t.timeStamp))}),e.addEventListener(`pointermove`,e=>t(this.gestures.move(e.pointerId,e.clientX,e.clientY))),e.addEventListener(`pointerup`,e=>t(this.gestures.up(e.pointerId,e.timeStamp))),e.addEventListener(`pointercancel`,e=>this.gestures.cancel(e.pointerId)),e.addEventListener(`wheel`,e=>{var t;e.preventDefault(),this.benchmark||this.pausedFrom||(t=this.rig)==null||t.zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.002))},{passive:!1})}inset(){if(this.benchmark)return 0;let e=this.active?$(`part`):this.motions.open?$(`motions`):$(`motion`);return window.innerHeight-e.getBoundingClientRect().top}aspect(){return window.innerWidth/Math.max(1,window.innerHeight-this.bottomInset)}layout(){this.bottomInset=this.inset(),this.stage.resize(window.innerWidth,window.innerHeight,this.bottomInset)}pause(){if(this.pausedFrom||!this.rig||!this.build){this.syncControls();return}let{goal:e}=this.rig;this.pausedFrom=a(a({},e),{},{distance:e.distance/uC(this.build.data.skeleton,this.aspect()).distance}),this.togglePanel(null),this.syncControls(),this.rig.glideTo(dC(this.build.data.skeleton,this.aspect()))}resume(){if(!this.pausedFrom||!this.rig||!this.build)return;let{skeleton:e}=this.build.data;this.resting&&this.rig.jumpTo(dC(e,this.aspect())),this.rig.glideTo(a(a({},this.pausedFrom),{},{distance:this.pausedFrom.distance*uC(e,this.aspect()).distance})),this.pausedFrom=null,$(`flat`).hidden=!0,$(`stage`).hidden=!1,this.syncControls(),this.resting&&(this.resting=!1,clearTimeout(this.redraw),this.flat.release(),this.startLoop())}startLoop(){this.lastFrame=performance.now(),this.statsSince=0,this.looping||(this.looping=!0,requestAnimationFrame(e=>this.frame(e)))}rest(){this.resting=!0,this.drawFlat(),$(`flat`).hidden=!1,$(`markers`).hidden=!0,this.spots=[],this.dust.clear(),$(`stats`).textContent=ST,setTimeout(()=>$(`stage`).hidden=this.resting,500)}drawFlat(){if(!this.build)return;let{data:e}=this.build,t={width:window.innerWidth,height:window.innerHeight,inset:this.bottomInset};this.flat.draw(e,this.scenery,dC(e.skeleton,this.aspect()),t,this.motion,this.motionChoice)}frame(e){if(this.gallery.isOpen){this.looping=!1;return}if(this.pausedFrom&&this.rig&&!this.rig.gliding&&$(`busy`).hidden){this.looping=!1,this.rest();return}this.frames++,requestAnimationFrame(e=>this.frame(e));let t=Math.min(.1,Math.max(0,(e-this.lastFrame)/1e3));if(this.lastFrame=e,this.rig){var n,r;this.rig.update(t),this.motion=a0(this.motion,t,this.currentMotion,(n=this.build)==null?void 0:n.data.skeleton.stride),this.stage.render((r=this.benchmarkView)==null?this.rig.view:r,this.motion),this.placeMarkers(e),this.dust.frame(t,window.innerWidth,window.innerHeight,()=>this.dustPoint()),this.updateStats(e)}let i=this.frameWaiters;this.frameWaiters=[];for(let t of i)t(e)}placeMarkers(e){if(this.benchmark||this.pausedFrom||!this.showMarkers){$(`markers`).hidden=!0,this.spots=[];return}$(`markers`).hidden=!1;let t=this.markers.map(({slot:e,button:t,bones:n})=>{let r=e===`eyes`?xT:bT,i=null;for(let e of n){let t=this.stage.projectBone(e,r);t&&(!i||t.distance<i.distance)&&(i=t)}return{slot:e,button:t,spot:i}});if(e-this.occlusionCheck>CT){this.occlusionCheck=e;let n=this.stage.detach(this.stage.eye.clone());this.occluded=new Set(t.filter(({slot:e,spot:t})=>t&&e!==this.active&&function(e,t,n){let r=t.x-e.x,i=t.y-e.y,a=t.z-e.z,o=Math.hypot(r,i,a),s=t=>n(e.x+r*t/o,e.y+i*t/o,e.z+a*t/o),c=0,l=0,u=!1;for(let e=0;e<pC&&l<Math.min(o,5.5);e++){let e=s(l),t=Math.max(Math.abs(e),.06);if(e<0){if(u||(c+=t)>.6)return!0}else c>0&&e>.05&&(u=!0);l+=t}return!1}(this.stage.detach(t.point.clone()),n,this.clearance)).map(({slot:e})=>e))}this.spots=[];for(let{slot:e,button:n,spot:r}of t){let i=this.occluded.has(e),a=i&&t.some(t=>t.slot!==e&&t.spot&&r&&!this.occluded.has(t.slot)&&Math.hypot(t.spot.x-r.x,t.spot.y-r.y)<52);n.hidden=!r||a,r&&!a&&(n.style.transform=`translate(${r.x.toFixed(1)}px, ${r.y.toFixed(1)}px)`,n.classList.toggle(`far`,i),this.spots.push({id:e,x:r.x,y:r.y}))}}dustPoint(){let{shapes:e,frames:t}=this.build.data.skeleton,n=this.changing?e.filter(e=>e.part===this.changing):e;return this.stage.projectPoint(cC(n.length>0?n:e,Math.random,t))}updateStats(e){if($(`stats`).hidden)return;if(this.statsSince===0){this.statsSince=e,this.statsFrames=0;return}this.statsFrames++;let t=e-this.statsSince;if(t<500)return;let n=Math.round(this.statsFrames*1e3/t),r=this.stage.animalTriangles.toLocaleString(`de`);$(`stats`).textContent=`${n} FPS
${r} Dreiecke
Umbau ${Math.round(this.build.data.duration)} ms`,this.statsSince=e,this.statsFrames=0}async startBenchmark(){if(this.benchmark||!this.build)return;this.resume(),this.syncControls();let e=this.benchmark=new AbortController,t={mode:this.mode,level:this.level};this.togglePanel(null),this.layout(),this.showBenchmark(`Test startet …`,!1),this.stage.setScenery(null),$(`benchmark-close`).focus();let n=1,r={prepare:async e=>{this.setMode(e),this.level=3;let t=new Promise((e,t)=>this.buildWaiter={resolve:e,reject:t});return this.requestBuild(),await t,{triangles:this.stage.animalTriangles,buildMs:this.build.data.duration}},setAnimalCount:e=>{this.stage.setAnimalCount(e),n=1+.55*(Math.sqrt(e)-1)},setCameraPath:e=>{let t=uC(this.build.data.skeleton,window.innerWidth/window.innerHeight);this.benchmarkView=a(a({},t),{},{distance:t.distance*n,azimuth:e*Math.PI*2,polar:wT})},nextFrame:()=>new Promise(e=>this.frameWaiters.push(e)),restore:()=>{this.benchmarkView=null,this.benchmark=null,this.stage.setAnimalCount(1);let e=this.mode!==t.mode||this.level!==t.level;this.setMode(t.mode),this.stage.setScenery(this.scenery),this.level=t.level,this.syncControls(),this.layout(),e&&this.requestBuild()}};try{let t=await d0(r,e.signal,(e,t)=>{let n=e===`performance`?`Performance`:`High Quality`;$(`benchmark-status`).textContent=`${n}: ${t===1?`1 Tier`:`${t} Tiere`} …`});this.showBenchmark(`Fertig.`,!0),$(`benchmark-result`).querySelector(`tbody`).replaceChildren(...sT(t).map(([e,...t])=>{let n=document.createElement(`tr`),r=document.createElement(`th`);return r.textContent=e,n.append(r,...t.map(e=>Object.assign(document.createElement(`td`),{textContent:e}))),n}));let n=cT(t,`Build 28 (5af750f), 26.12.2026, 02:05 Uhr
${pw(navigator.userAgent)}, ${this.gpu}, ${window.innerWidth} x ${window.innerHeight}, Faktor ${window.devicePixelRatio}`);$(`benchmark-text`).value=n,await o($(`benchmark-qr`),n).catch(console.warn)}catch(e){this.showBenchmarkMessage(e instanceof c0?`Der Test wurde unterbrochen und nicht gewertet.`:`Der Test ist fehlgeschlagen: ${e instanceof Error?e.message:e}`)}}showBenchmark(e,t){$(`benchmark`).hidden=!1,this.blockBackground(!0),$(`benchmark-result`).hidden=$(`benchmark-copy`).hidden=!t,this.showBenchmarkMessage(e),$(`benchmark-close`).textContent=t?`Schließen`:`Abbrechen`}blockBackground(e){for(let t of[`stage`,`markers`,`motion`,`motions`,`part`,`parts-toggle`,`animals-toggle`,`saved-toggle`,`scenery-toggle`,`settings-toggle`,`fullscreen`,`replaced`])$(t).inert=e}showBenchmarkMessage(e){$(`benchmark-status`).textContent=e,this.benchmark||($(`benchmark-close`).textContent=`Schließen`)}async copyReport(){let e=$(`benchmark-text`);try{await navigator.clipboard.writeText(e.value)}catch(t){e.select(),document.execCommand(`copy`)}$(`benchmark-copy`).textContent=`Kopiert`,setTimeout(()=>$(`benchmark-copy`).textContent=`Kopieren`,1500)}};function ET({selection:e,shaping:t}){return new Set(Object.values(e)).size===1&&t.removed.length===0&&Object.keys(t.sizes).length===0&&t.stance===void 0}function eE(){try{return window.localStorage}catch(e){let t=()=>{throw Error(`Storage is blocked`)};return{getItem:t,setItem:t}}}function tE(e){$(`failure`).hidden=!1,$(`failure-text`).textContent=`${e} Erkannter Browser: ${pw(navigator.userAgent)}.`}function nE(e){return new Worker(new URL(`mesh.worker-B9PdZa1P.js`,import.meta.url).href,{name:e==null?void 0:e.name})}try{window.zoo=new TT(()=>new nE)}catch(e){tE(document.createElement(`canvas`).getContext(`webgl2`)?`Beim Start ist ein Fehler aufgetreten: ${e instanceof Error?e.message:e}`:`Dieser Browser oder das Gerät unterstützt kein WebGL 2, das für die 3D-Darstellung nötig ist.`)}